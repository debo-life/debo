import React from "react";
import { clsx } from "clsx";
import type { MemoryItem } from "@debo/types";
import { Card } from "./card";
import { Badge } from "./badge";

export interface MemoryCardProps {
  memory: MemoryItem;
  className?: string;
  onClick?: () => void;
}

const typeBadgeVariant: Record<string, "default" | "success" | "warning" | "danger" | "info"> = {
  fact: "info",
  preference: "default",
  event: "success",
  promise: "warning",
  decision: "danger",
  task: "warning",
};

export function MemoryCard({ memory, className, onClick }: MemoryCardProps) {
  return (
    <Card hover={!!onClick} onClick={onClick} className={clsx("flex flex-col gap-2", className)}>
      <div className="flex items-center gap-2">
        <Badge variant={typeBadgeVariant[memory.type] ?? "default"}>
          {memory.type}
        </Badge>
        <span className="text-xs text-[#737373]">{memory.confidence.replace(/_/g, " ")}</span>
      </div>
      <p className="text-sm text-[#e5e5e5] leading-relaxed">{memory.content}</p>
      <span className="text-xs text-[#737373]">
        {new Date(memory.createdAt).toLocaleDateString()}
      </span>
    </Card>
  );
}
