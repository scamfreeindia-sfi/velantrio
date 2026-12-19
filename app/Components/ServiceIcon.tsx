import type { ComponentType } from "react";
import {
  Bot,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Headphones,
  Users2,
} from "lucide-react";

const serviceIcons: Record<string, ComponentType<{ className?: string }>> = {
  "offshore-teams": Users2,
  bpo: Headphones,
  "it-consulting": Cpu,
  "web-crm": Code2,
  "digital-operations": Briefcase,
  "data-management": Database,
  "ai-services": Bot,
};

export function ServiceIcon({
  id,
  className = "h-5 w-5",
}: {
  id: string;
  className?: string;
}) {
  const Icon = serviceIcons[id] ?? Database;
  return <Icon className={className} />;
}
