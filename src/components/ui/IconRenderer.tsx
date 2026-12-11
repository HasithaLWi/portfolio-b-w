import React from "react";
import {
  BarChart3,
  Database,
  Globe,
  Layers,
  Monitor,
  Smartphone,
} from "lucide-react";
import type { CapabilityIconKey } from "@/lib/data";

interface IconRendererProps {
  icon: CapabilityIconKey;
  className?: string;
}

export function IconRenderer({ icon, className }: IconRendererProps) {
  switch (icon) {
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "monitor":
      return <Monitor className={className} aria-hidden="true" />;
    case "barChart":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
  }
}
