"use client";

import React, { useEffect, useRef } from "react";

const VERTEX_SHADER = `#version 300 es
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const SPLAT_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTarget;
uniform vec2 uPoint;
uniform vec3 uColor;
uniform float uRadius;
uniform float uAspect;
void main() {
  vec2 p = vUv - uPoint;
  p.x *= uAspect;
  float d = exp(-dot(p, p) / uRadius);
  vec3 base = texture(uTarget, vUv).xyz;
  fragColor = vec4(base + uColor * d, 1.0);
}
`;

const ADVECT_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform float uDt;
uniform float uDissipation;
void main() {
  vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy;
  fragColor = uDissipation * texture(uSource, coord);
}
`;

const DIVERGENCE_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
void main() {
  float L = texture(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
  float R = texture(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
  float T = texture(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
  float B = texture(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
  float div = 0.5 * (R - L + T - B);
  fragColor = vec4(div, 0.0, 0.0, 1.0);
}
`;

const JACOBI_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexelSize;
void main() {
  float L = texture(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
  float R = texture(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
  float T = texture(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
  float B = texture(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
  float div = texture(uDivergence, vUv).x;
  float p = 0.25 * (L + R + B + T - div);
  fragColor = vec4(p, 0.0, 0.0, 1.0);
}
`;

const GRADIENT_SUBTRACT_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
void main() {
  float L = texture(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
  float R = texture(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
  float T = texture(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
  float B = texture(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
  vec2 vel = texture(uVelocity, vUv).xy;
  vel -= 0.5 * vec2(R - L, T - B);
  fragColor = vec4(vel, 0.0, 1.0);
}
`;

const RENDER_HERO_REVEAL_SHADER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uDensity;
uniform sampler2D uBehindTexture;
uniform vec3 uAccentColor;
uniform float uTime;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 warpedUv = vUv;
  float warpX = noise(vUv * 120.0 + uTime * 0.35) - 0.5;
  float warpY = noise(vUv * 120.0 + uTime * 0.35 + vec2(5.1, 8.2)) - 0.5;
  warpedUv += vec2(warpX, warpY) * 0.012;

  float density = clamp(texture(uDensity, warpedUv).x, 0.0, 1.0);
  if (density < 0.08) {
    fragColor = vec4(0.0);
    return;
  }

  float grain = noise(vUv * 260.0) * 0.055;
  float threshold = 0.32 + grain;
  float mask = smoothstep(threshold - 0.02, threshold + 0.02, density);
  float edge = smoothstep(threshold - 0.06, threshold, density) * (1.0 - mask);

  vec2 texUv = vec2(vUv.x, 1.0 - vUv.y);
  vec3 behindCol = texture(uBehindTexture, texUv).rgb;
  vec3 finalRgb = mix(behindCol, uAccentColor, edge * 0.7);
  float alpha = clamp(max(mask, edge * 0.65), 0.0, 1.0);

  fragColor = vec4(finalRgb, alpha);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [16 / 255, 185 / 255, 129 / 255];
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

function generateLightningPath(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  displace: number,
  path: { x: number; y: number }[]
) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist < 0.004) {
    path.push({ x: x1, y: y1 });
    return;
  }

  const nx = -dy / dist;
  const ny = dx / dist;
  const offset = (Math.random() - 0.5) * displace;
  const mx = (x0 + x1) * 0.5 + nx * offset;
  const my = (y0 + y1) * 0.5 + ny * offset;

  generateLightningPath(x0, y0, mx, my, displace * 0.5, path);
  generateLightningPath(mx, my, x1, y1, displace * 0.5, path);
}

interface Solver {
  splat: (
    x: number,
    y: number,
    cx: number,
    cy: number,
    cz: number,
    radius: number,
    isVelocity: boolean
  ) => void;
}

function drawLightning(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  displace: number,
  solver: Solver,
  taperScale: number,
  dx: number,
  dy: number
) {
  const path = [{ x: x0, y: y0 }];
  generateLightningPath(x0, y0, x1, y1, displace, path);

  const brushMain = 0.00026;
  const brushBranch = 0.00011;
  const forceRadius = 0.00013;
  const force = 26.0;

  for (let i = 1; i < path.length; i++) {
    const pt = path[i];
    solver.splat(pt.x, pt.y, 1.0, 0.0, 0.0, brushMain * taperScale, false);
    solver.splat(
      pt.x,
      pt.y,
      dx * force,
      dy * force,
      0.0,
      forceRadius * taperScale,
      true
    );

    if (Math.random() < 0.16 && path.length > 4) {
      const angle = (Math.random() - 0.5) * 1.4;
      const segDist = Math.hypot(x1 - pt.x, y1 - pt.y);
      const branchLen = (Math.random() * 0.35 + 0.15) * segDist;

      if (branchLen > 0.003) {
        const bx = pt.x + branchLen * Math.cos(angle);
        const by = pt.y + branchLen * Math.sin(angle);
        const branchPath = [{ x: pt.x, y: pt.y }];
        generateLightningPath(pt.x, pt.y, bx, by, displace * 0.4, branchPath);
        for (let j = 1; j < branchPath.length; j++) {
          const bpt = branchPath[j];
          solver.splat(
            bpt.x,
            bpt.y,
            0.9,
            0.0,
            0.0,
            brushBranch * taperScale * 0.65,
            false
          );
        }
      }
    }
  }
}

interface ExtractedDomLine {
  text: string;
  x: number;
  y: number;
}

/**
 * Reads exact line breaks and screen coordinates directly from the rendered DOM TextNode
 * so canvas text matches browser wrapping and kerning 1:1.
 */
function extractDomLines(el: HTMLElement, secRect: DOMRect): ExtractedDomLine[] {
  const textNode = el.firstChild;
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return [];
  const raw = textNode.textContent ?? "";
  if (!raw.trim()) return [];

  const range = document.createRange();
  const lines: ExtractedDomLine[] = [];
  let currentTop: number | null = null;
  let currentLineStart = 0;
  let currentLineLeft = 0;
  let currentLineHeight = 0;
  let lastWordEnd = 0;

  const matches = raw.matchAll(/\S+/g);
  for (const m of matches) {
    const start = m.index ?? 0;
    const end = start + m[0].length;
    range.setStart(textNode, start);
    range.setEnd(textNode, end);
    const rects = range.getClientRects();
    if (rects.length === 0) continue;
    const rect = rects[0];

    if (currentTop === null) {
      currentTop = rect.top;
      currentLineStart = start;
      currentLineLeft = rect.left;
      currentLineHeight = rect.height;
      lastWordEnd = end;
    } else if (Math.abs(rect.top - currentTop) > 4) {
      lines.push({
        text: raw.slice(currentLineStart, lastWordEnd).trim(),
        x: currentLineLeft - secRect.left,
        y: currentTop - secRect.top + currentLineHeight * 0.5,
      });
      currentTop = rect.top;
      currentLineStart = start;
      currentLineLeft = rect.left;
      currentLineHeight = rect.height;
      lastWordEnd = end;
    } else {
      lastWordEnd = end;
    }
  }

  if (currentTop !== null && lastWordEnd > currentLineStart) {
    lines.push({
      text: raw.slice(currentLineStart, lastWordEnd).trim(),
      x: currentLineLeft - secRect.left,
      y: currentTop - secRect.top + currentLineHeight * 0.5,
    });
  }

  range.detach?.();
  return lines;
}

export interface HeroLayoutTargets {
  sectionRef: React.RefObject<HTMLElement | null>;
  firstNameRef: React.RefObject<HTMLSpanElement | null>;
  lastNameRef: React.RefObject<HTMLSpanElement | null>;
  roleRef: React.RefObject<HTMLDivElement | null>;
  roleTextRef: React.RefObject<HTMLDivElement | null>;
  bioRef: React.RefObject<HTMLParagraphElement | null>;
  portraitBoxRef: React.RefObject<HTMLDivElement | null>;
}

interface HeroRevealCanvasProps {
  targets: HeroLayoutTargets;
  firstName: string;
  lastName: string;
  activeRole: string;
  bio: string;
  portraitSrc: string;
  accentHex?: string;
  frameCode: string;
  frameLabel: string;
}

const SIM_RES = 256;

export function HeroRevealCanvas({
  targets,
  firstName,
  lastName,
  activeRole,
  bio,
  portraitSrc,
  accentHex = "#10B981",
  frameCode,
  frameLabel,
}: HeroRevealCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const targetsRef = useRef(targets);
  const latestTextRef = useRef({
    firstName,
    lastName,
    activeRole,
    bio,
    frameCode,
    frameLabel,
  });
  const bakeTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetsRef.current = targets;
    latestTextRef.current = {
      firstName,
      lastName,
      activeRole,
      bio,
      frameCode,
      frameLabel,
    };
    bakeTriggerRef.current?.();
    const settledTimer = setTimeout(() => {
      bakeTriggerRef.current?.();
    }, 360);
    return () => clearTimeout(settledTimer);
  }, [targets, activeRole, firstName, lastName, bio, frameCode, frameLabel]);

  useEffect(() => {
    const currentTargets = targetsRef.current;
    const section = currentTargets.sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let contextLost = false;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    gl.getExtension("EXT_color_buffer_float");

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const createProgram = (vsSrc: string, fsSrc: string) => {
      const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
      const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
      const prog = gl.createProgram();
      if (!prog || !vs || !fs) return null;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return null;
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return prog;
    };

    const splatProgram = createProgram(VERTEX_SHADER, SPLAT_SHADER);
    const advectProgram = createProgram(VERTEX_SHADER, ADVECT_SHADER);
    const divergenceProgram = createProgram(VERTEX_SHADER, DIVERGENCE_SHADER);
    const jacobiProgram = createProgram(VERTEX_SHADER, JACOBI_SHADER);
    const gradSubProgram = createProgram(VERTEX_SHADER, GRADIENT_SUBTRACT_SHADER);
    const renderProgram = createProgram(VERTEX_SHADER, RENDER_HERO_REVEAL_SHADER);

    if (
      !splatProgram ||
      !advectProgram ||
      !divergenceProgram ||
      !jacobiProgram ||
      !gradSubProgram ||
      !renderProgram
    ) {
      return;
    }

    const uSplatTarget = gl.getUniformLocation(splatProgram, "uTarget");
    const uSplatPoint = gl.getUniformLocation(splatProgram, "uPoint");
    const uSplatColor = gl.getUniformLocation(splatProgram, "uColor");
    const uSplatRadius = gl.getUniformLocation(splatProgram, "uRadius");
    const uSplatAspect = gl.getUniformLocation(splatProgram, "uAspect");

    const uAdvectVelocity = gl.getUniformLocation(advectProgram, "uVelocity");
    const uAdvectSource = gl.getUniformLocation(advectProgram, "uSource");
    const uAdvectDt = gl.getUniformLocation(advectProgram, "uDt");
    const uAdvectDissipation = gl.getUniformLocation(advectProgram, "uDissipation");

    const uDivVelocity = gl.getUniformLocation(divergenceProgram, "uVelocity");
    const uDivTexelSize = gl.getUniformLocation(divergenceProgram, "uTexelSize");

    const uJacobiPressure = gl.getUniformLocation(jacobiProgram, "uPressure");
    const uJacobiDivergence = gl.getUniformLocation(jacobiProgram, "uDivergence");
    const uJacobiTexelSize = gl.getUniformLocation(jacobiProgram, "uTexelSize");

    const uGradPressure = gl.getUniformLocation(gradSubProgram, "uPressure");
    const uGradVelocity = gl.getUniformLocation(gradSubProgram, "uVelocity");
    const uGradTexelSize = gl.getUniformLocation(gradSubProgram, "uTexelSize");

    const uRenderDensity = gl.getUniformLocation(renderProgram, "uDensity");
    const uRenderBehind = gl.getUniformLocation(renderProgram, "uBehindTexture");
    const uRenderAccent = gl.getUniformLocation(renderProgram, "uAccentColor");
    const uRenderTime = gl.getUniformLocation(renderProgram, "uTime");

    interface FBO {
      texture: WebGLTexture;
      fbo: WebGLFramebuffer;
      attach: (id: number) => number;
    }
    interface DoubleFBO {
      read: FBO;
      write: FBO;
      swap: () => void;
    }

    const createFBO = (param: number): FBO => {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture();
      if (!texture) throw new Error("Texture failed");
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA16F,
        SIM_RES,
        SIM_RES,
        0,
        gl.RGBA,
        gl.HALF_FLOAT,
        null
      );

      const fbo = gl.createFramebuffer();
      if (!fbo) throw new Error("FBO failed");
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      );

      return {
        texture,
        fbo,
        attach(id: number) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    };

    const createDoubleFBO = (param: number): DoubleFBO => {
      let fbo1 = createFBO(param);
      let fbo2 = createFBO(param);
      return {
        get read() {
          return fbo1;
        },
        get write() {
          return fbo2;
        },
        swap() {
          const tmp = fbo1;
          fbo1 = fbo2;
          fbo2 = tmp;
        },
      };
    };

    let velocity: DoubleFBO;
    let density: DoubleFBO;
    let pressure: DoubleFBO;
    let divergence: FBO;
    try {
      velocity = createDoubleFBO(gl.LINEAR);
      density = createDoubleFBO(gl.LINEAR);
      pressure = createDoubleFBO(gl.NEAREST);
      divergence = createFBO(gl.NEAREST);
    } catch {
      return;
    }

    const behindTexture = gl.createTexture();
    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const setupAttr = (prog: WebGLProgram) => {
      const loc = gl.getAttribLocation(prog, "position");
      gl.enableVertexAttribArray(loc);
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    };

    let aspect = 1.6;
    const offscreen = document.createElement("canvas");

    type ExtendedCtx = CanvasRenderingContext2D & { letterSpacing?: string };

    const resetTypography = (ctx: CanvasRenderingContext2D) => {
      const ext = ctx as ExtendedCtx;
      if ("letterSpacing" in ext) ext.letterSpacing = "0px";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
    };

    const bakeBehindTexture = () => {
      if (contextLost || !behindTexture) return;
      const tRefs = targetsRef.current;
      const sec = tRefs.sectionRef.current;
      if (!sec) return;

      const w = sec.clientWidth;
      const h = sec.clientHeight;
      if (w === 0 || h === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      aspect = w / h;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const ctx = offscreen.getContext("2d");
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      resetTypography(ctx);

      // 1. Dark Obsidian Void Backdrop
      ctx.fillStyle = "#070709";
      ctx.fillRect(0, 0, w, h);

      // 2. Architectural Grid + Emerald Intersection Nodes
      const gridStep = 48;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.065)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 0; gx <= w; gx += gridStep) {
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, h);
      }
      for (let gy = 0; gy <= h; gy += gridStep) {
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(w, gy + 0.5);
      }
      ctx.stroke();

      ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
      ctx.lineWidth = 1;
      for (let gx = gridStep * 2; gx < w; gx += gridStep * 4) {
        for (let gy = gridStep * 2; gy < h; gy += gridStep * 4) {
          ctx.beginPath();
          ctx.moveTo(gx - 4, gy);
          ctx.lineTo(gx + 4, gy);
          ctx.moveTo(gx, gy - 4);
          ctx.lineTo(gx, gy + 4);
          ctx.stroke();
        }
      }

      const secRect = sec.getBoundingClientRect();
      const t = latestTextRef.current;

      // 3. Pixel-matched Blueprint Outline H1 Typography (isolated save/restore)
      const drawOutlineSpan = (
        el: HTMLSpanElement | null,
        label: string,
        strokeColor: string
      ) => {
        if (!el) return;
        ctx.save();
        resetTypography(ctx);

        const rect = el.getBoundingClientRect();
        const style = window.getComputedStyle(el);
        const x = rect.left - secRect.left;
        const y = rect.top - secRect.top + rect.height * 0.5;

        ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const ext = ctx as ExtendedCtx;
        if (
          "letterSpacing" in ext &&
          style.letterSpacing &&
          style.letterSpacing !== "normal"
        ) {
          ext.letterSpacing = style.letterSpacing;
        }

        ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
        ctx.fillText(label, x, y);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.6;
        ctx.strokeText(label, x, y);
        ctx.restore();
      };

      drawOutlineSpan(
        tRefs.firstNameRef.current,
        t.firstName,
        "rgba(255, 255, 255, 0.94)"
      );
      drawOutlineSpan(tRefs.lastNameRef.current, t.lastName, accentHex);

      // 4. Role Switcher Blueprint Line (exact DOM x/y + multi-line alignment)
      if (tRefs.roleRef.current) {
        ctx.save();
        resetTypography(ctx);

        const rowRect = tRefs.roleRef.current.getBoundingClientRect();
        const textBox = tRefs.roleTextRef.current;
        const textRect = textBox?.getBoundingClientRect() ?? rowRect;
        const textSpan = textBox?.querySelector("span");
        const rStyle = window.getComputedStyle(textSpan ?? tRefs.roleRef.current);

        ctx.font = `${rStyle.fontWeight} ${rStyle.fontSize} ${rStyle.fontFamily}`;
        const ext = ctx as ExtendedCtx;
        if (
          "letterSpacing" in ext &&
          rStyle.letterSpacing &&
          rStyle.letterSpacing !== "normal"
        ) {
          ext.letterSpacing = rStyle.letterSpacing;
        }

        ctx.fillStyle = accentHex;
        const chevron = tRefs.roleRef.current.querySelector("span");
        const chevronRect = chevron?.getBoundingClientRect() ?? rowRect;
        ctx.fillText(
          ">",
          chevronRect.left - secRect.left,
          chevronRect.top - secRect.top + chevronRect.height * 0.5
        );

        const roleLines = textSpan ? extractDomLines(textSpan, secRect) : [];
        if (roleLines.length > 0) {
          for (const line of roleLines) {
            ctx.fillText(line.text.toUpperCase(), line.x, line.y);
          }
        } else {
          ctx.fillText(
            t.activeRole.toUpperCase(),
            textRect.left - secRect.left,
            textRect.top - secRect.top + textRect.height * 0.5,
            Math.max(120, textRect.width)
          );
        }
        ctx.restore();
      }

      // 5. Blueprint Bio Paragraph (1:1 DOM Range Line Extraction)
      if (tRefs.bioRef.current) {
        ctx.save();
        resetTypography(ctx);

        const bEl = tRefs.bioRef.current;
        const bStyle = window.getComputedStyle(bEl);
        ctx.font = `${bStyle.fontWeight} ${bStyle.fontSize} ${bStyle.fontFamily}`;
        const ext = ctx as ExtendedCtx;
        if (
          "letterSpacing" in ext &&
          bStyle.letterSpacing &&
          bStyle.letterSpacing !== "normal"
        ) {
          ext.letterSpacing = bStyle.letterSpacing;
        } else if ("letterSpacing" in ext) {
          ext.letterSpacing = "0px";
        }
        ctx.fillStyle = "rgba(228, 228, 231, 0.88)";

        const lines = extractDomLines(bEl, secRect);
        for (const line of lines) {
          ctx.fillText(line.text, line.x, line.y);
        }
        ctx.restore();
      }

      // 6. Blueprint Portrait Frame
      if (tRefs.portraitBoxRef.current) {
        ctx.save();
        resetTypography(ctx);

        const pRect = tRefs.portraitBoxRef.current.getBoundingClientRect();
        const px = pRect.left - secRect.left;
        const py = pRect.top - secRect.top;
        const pw = pRect.width;
        const ph = pRect.height;

        ctx.fillStyle = "#0E0E11";
        ctx.fillRect(px, py, pw, ph);

        const grad = ctx.createRadialGradient(
          px + pw * 0.5,
          py + ph * 0.42,
          20,
          px + pw * 0.5,
          py + ph * 0.42,
          pw * 0.7
        );
        grad.addColorStop(0, "rgba(16, 185, 129, 0.14)");
        grad.addColorStop(1, "rgba(7, 7, 9, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(px, py, pw, ph);

        const img = portraitImgRef.current;
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(px, py, pw, ph);
          ctx.clip();

          const topOffset = 46;
          const availH = ph - topOffset;
          const imgRatio = img.naturalWidth / img.naturalHeight;
          let drawW = pw * 0.94;
          let drawH = drawW / imgRatio;
          if (drawH > availH) {
            drawH = availH;
            drawW = drawH * imgRatio;
          }
          const drawX = px + (pw - drawW) * 0.5;
          const drawY = py + ph - drawH;

          if (typeof ctx.filter === "string") {
            ctx.filter = "grayscale(100%) contrast(1.18) brightness(1.04)";
          }
          ctx.drawImage(img, drawX, drawY, drawW, drawH);
          ctx.filter = "none";

          ctx.fillStyle = "rgba(16, 185, 129, 0.045)";
          for (let sy = py + topOffset; sy < py + ph; sy += 6) {
            ctx.fillRect(px, sy, pw, 1);
          }
          ctx.restore();
        }

        ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);

        const monoFont = getComputedStyle(document.documentElement)
          .getPropertyValue("--font-jetbrains")
          .trim() || "monospace";

        const labelSize = pw < 380 ? 8.5 : 9.5;
        ctx.font = `600 10.5px ${monoFont}, monospace`;
        ctx.fillStyle = accentHex;
        ctx.fillText(t.frameCode, px + 14, py + 23);
        ctx.textAlign = "right";
        ctx.font = `500 ${labelSize}px ${monoFont}, monospace`;
        ctx.fillStyle = "rgba(161, 161, 170, 0.85)";
        ctx.fillText(t.frameLabel, px + pw - 14, py + 23, Math.max(80, pw - 96));

        const bLen = 14;
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, py + bLen);
        ctx.lineTo(px, py);
        ctx.lineTo(px + bLen, py);

        ctx.moveTo(px + pw - bLen, py);
        ctx.lineTo(px + pw, py);
        ctx.lineTo(px + pw, py + bLen);

        ctx.moveTo(px, py + ph - bLen);
        ctx.lineTo(px, py + ph);
        ctx.lineTo(px + bLen, py + ph);

        ctx.moveTo(px + pw - bLen, py + ph);
        ctx.lineTo(px + pw, py + ph);
        ctx.lineTo(px + pw, py + ph - bLen);
        ctx.stroke();

        ctx.restore();
      }

      ctx.restore();

      gl.bindTexture(gl.TEXTURE_2D, behindTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        offscreen
      );
    };

    bakeTriggerRef.current = bakeBehindTexture;

    const portraitImg = new window.Image();
    portraitImg.crossOrigin = "anonymous";
    portraitImg.src = portraitSrc;
    portraitImg.onload = () => bakeBehindTexture();
    portraitImgRef.current = portraitImg;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => bakeBehindTexture());
    }

    let resizeRaf = 0;
    const scheduleBake = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(bakeBehindTexture);
    };

    bakeBehindTexture();
    const resizeObserver = new ResizeObserver(scheduleBake);
    resizeObserver.observe(section);
    window.addEventListener("resize", scheduleBake);

    const splat: Solver["splat"] = (x, y, cx, cy, cz, radius, isVelocity) => {
      gl.viewport(0, 0, SIM_RES, SIM_RES);
      gl.useProgram(splatProgram);
      setupAttr(splatProgram);

      const target = isVelocity ? velocity : density;
      gl.uniform1i(uSplatTarget, target.read.attach(0));
      gl.uniform2f(uSplatPoint, x, y);
      gl.uniform3f(uSplatColor, cx, cy, cz);
      gl.uniform1f(uSplatRadius, radius);
      gl.uniform1f(uSplatAspect, aspect);

      gl.bindFramebuffer(gl.FRAMEBUFFER, target.write.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      target.swap();
    };

    const advect = (target: DoubleFBO, dt: number, dissipation: number) => {
      gl.viewport(0, 0, SIM_RES, SIM_RES);
      gl.useProgram(advectProgram);
      setupAttr(advectProgram);

      gl.uniform1i(uAdvectVelocity, velocity.read.attach(0));
      gl.uniform1i(uAdvectSource, target.read.attach(1));
      gl.uniform1f(uAdvectDt, dt);
      gl.uniform1f(uAdvectDissipation, dissipation);

      gl.bindFramebuffer(gl.FRAMEBUFFER, target.write.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      target.swap();
    };

    const computeDivergence = () => {
      gl.viewport(0, 0, SIM_RES, SIM_RES);
      gl.useProgram(divergenceProgram);
      setupAttr(divergenceProgram);

      gl.uniform1i(uDivVelocity, velocity.read.attach(0));
      gl.uniform2f(uDivTexelSize, 1.0 / SIM_RES, 1.0 / SIM_RES);

      gl.bindFramebuffer(gl.FRAMEBUFFER, divergence.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const solvePressure = () => {
      gl.viewport(0, 0, SIM_RES, SIM_RES);
      gl.useProgram(jacobiProgram);
      setupAttr(jacobiProgram);

      gl.uniform1i(uJacobiDivergence, divergence.attach(1));
      gl.uniform2f(uJacobiTexelSize, 1.0 / SIM_RES, 1.0 / SIM_RES);

      for (let i = 0; i < 16; i++) {
        gl.uniform1i(uJacobiPressure, pressure.read.attach(0));
        gl.bindFramebuffer(gl.FRAMEBUFFER, pressure.write.fbo);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        pressure.swap();
      }
    };

    const subtractGradient = () => {
      gl.viewport(0, 0, SIM_RES, SIM_RES);
      gl.useProgram(gradSubProgram);
      setupAttr(gradSubProgram);

      gl.uniform1i(uGradPressure, pressure.read.attach(0));
      gl.uniform1i(uGradVelocity, velocity.read.attach(1));
      gl.uniform2f(uGradTexelSize, 1.0 / SIM_RES, 1.0 / SIM_RES);

      gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.write.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      velocity.swap();
    };

    let prevX = 0;
    let prevY = 0;
    let isFirstMove = true;
    let strokeDistance = 0;
    let lastMoveTime = 0;
    let lastActivityTime = 0;

    const accentRgb = hexToRgb(accentHex);
    let rafId = 0;
    let isHeroVisible = true;
    const startTime = performance.now();
    let lastFrameTime = startTime;

    const step = () => {
      if (!isHeroVisible || contextLost) {
        rafId = 0;
        return;
      }
      const now = performance.now();

      // Auto-sleep simulation once strokes fade out to save GPU/battery when idle
      if (now - lastActivityTime > 7500) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      const time = (now - startTime) * 0.001;

      // Delta-time normalized decay so 120Hz/144Hz monitors behave identically to 60Hz
      const frameScale = dt * 60;
      const velDissipation = Math.pow(0.91, frameScale);
      const denDissipation = Math.pow(0.988, frameScale);

      advect(velocity, dt, velDissipation);
      advect(density, dt, denDissipation);
      computeDivergence();
      solvePressure();
      subtractGradient();

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      gl.useProgram(renderProgram);
      setupAttr(renderProgram);

      gl.uniform1i(uRenderDensity, density.read.attach(0));
      gl.activeTexture(gl.TEXTURE0 + 1);
      gl.bindTexture(gl.TEXTURE_2D, behindTexture);
      gl.uniform1i(uRenderBehind, 1);
      gl.uniform3f(uRenderAccent, accentRgb[0], accentRgb[1], accentRgb[2]);
      gl.uniform1f(uRenderTime, time % 1000.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disable(gl.BLEND);

      rafId = requestAnimationFrame(step);
    };

    const wakeLoop = () => {
      if (rafId === 0 && isHeroVisible && !contextLost) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const scratch = (clientX: number, clientY: number) => {
      const now = performance.now();
      if (now - lastMoveTime > 250) {
        isFirstMove = true;
        strokeDistance = 0;
      }
      lastMoveTime = now;
      lastActivityTime = now;
      wakeLoop();

      const rect = section.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const normX = (clientX - rect.left) / rect.width;
      const normY = 1.0 - (clientY - rect.top) / rect.height;

      if (!isFirstMove) {
        const dx = normX - prevX;
        const dy = normY - prevY;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.0005) {
          const taperScale = Math.min(1.0, (strokeDistance + dist) / 0.045);
          const displace = dist * 0.14;
          drawLightning(
            prevX,
            prevY,
            normX,
            normY,
            displace,
            { splat },
            taperScale,
            dx,
            dy
          );
          strokeDistance += dist;
        }
      } else {
        splat(normX, normY, 0.85, 0.0, 0.0, 0.00038, false);
        strokeDistance = 0;
      }

      prevX = normX;
      prevY = normY;
      isFirstMove = false;
    };

    // Only react to mouse/pen pointers so mobile vertical touch scrolling stays interference-free
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      scratch(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
      isFirstMove = true;
    };

    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onPointerLeave);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible = entry.isIntersecting;
        if (isHeroVisible && !contextLost) {
          if (lastActivityTime > 0 && performance.now() - lastActivityTime <= 7500) {
            wakeLoop();
          }
        } else {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(section);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleBake);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);

      const deleteDouble = (dfbo: DoubleFBO) => {
        gl.deleteFramebuffer(dfbo.read.fbo);
        gl.deleteTexture(dfbo.read.texture);
        gl.deleteFramebuffer(dfbo.write.fbo);
        gl.deleteTexture(dfbo.write.texture);
      };
      deleteDouble(velocity);
      deleteDouble(density);
      deleteDouble(pressure);
      gl.deleteFramebuffer(divergence.fbo);
      gl.deleteTexture(divergence.texture);
      if (behindTexture) gl.deleteTexture(behindTexture);
      if (posBuffer) gl.deleteBuffer(posBuffer);
      gl.deleteProgram(splatProgram);
      gl.deleteProgram(advectProgram);
      gl.deleteProgram(divergenceProgram);
      gl.deleteProgram(jacobiProgram);
      gl.deleteProgram(gradSubProgram);
      gl.deleteProgram(renderProgram);
    };
  }, [accentHex, portraitSrc]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 block h-full w-full"
    />
  );
}
