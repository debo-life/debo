import React from "react";
import {
  BookOpen,
  Mic,
  Music,
  Video,
  FileText,
  Link,
  Mail,
  Plug,
  MessageSquare,
  PenLine,
} from "lucide-react";
import type { SourceType } from "@debo/types";
import { clsx } from "clsx";

export interface SourceTypeIconProps {
  type: SourceType;
  size?: number;
  className?: string;
}

const iconMap: Record<SourceType, React.ComponentType<{ size?: number; className?: string }>> = {
  journal: BookOpen,
  voice: Mic,
  audio: Music,
  video: Video,
  file: FileText,
  link: Link,
  debo_mail: Mail,
  connector: Plug,
  chat: MessageSquare,
  manual: PenLine,
};

export function SourceTypeIcon({ type, size = 16, className }: SourceTypeIconProps) {
  const Icon = iconMap[type] ?? FileText;
  return <Icon size={size} className={clsx("text-[#a3a3a3]", className)} />;
}
