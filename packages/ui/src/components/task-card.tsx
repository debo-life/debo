import React from "react";
import { clsx } from "clsx";
import type { Task } from "@debo/types";
import { Card } from "./card";
import { StatusBadge } from "./status-badge";
import { Badge } from "./badge";
import { Calendar, User } from "lucide-react";

export interface TaskCardProps {
  task: Task;
  className?: string;
  onClick?: () => void;
}

const priorityVariant: Record<string, "default" | "success" | "warning" | "danger" | "info"> = {
  low: "default",
  medium: "info",
  high: "warning",
  urgent: "danger",
};

export function TaskCard({ task, className, onClick }: TaskCardProps) {
  return (
    <Card hover={!!onClick} onClick={onClick} className={clsx("flex flex-col gap-2", className)}>
      <div className="flex items-center gap-2">
        <StatusBadge status={task.status} />
        <Badge variant={priorityVariant[task.priority] ?? "default"}>
          {task.priority}
        </Badge>
      </div>
      <h4 className="text-sm font-medium text-[#e5e5e5]">{task.title}</h4>
      {task.description && (
        <p className="line-clamp-2 text-xs text-[#a3a3a3]">{task.description}</p>
      )}
      <div className="flex items-center gap-3 text-xs text-[#737373]">
        {task.assignee && (
          <span className="flex items-center gap-1">
            <User size={12} />
            {task.assignee}
          </span>
        )}
        {task.dueDate && (
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>
    </Card>
  );
}
