import React from "react";
import { clsx } from "clsx";
import type { People } from "@debo/types";
import { Card } from "./card";
import { Avatar } from "./avatar";
import { Briefcase, Building2 } from "lucide-react";

export interface PersonCardProps {
  person: People;
  className?: string;
  onClick?: () => void;
}

export function PersonCard({ person, className, onClick }: PersonCardProps) {
  return (
    <Card hover={!!onClick} onClick={onClick} className={clsx("flex items-center gap-3", className)}>
      <Avatar name={person.name} size="md" />
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-medium text-[#e5e5e5]">{person.name}</h4>
        <div className="flex items-center gap-3 text-xs text-[#737373]">
          {person.role && (
            <span className="flex items-center gap-1">
              <Briefcase size={12} />
              {person.role}
            </span>
          )}
          {person.org && (
            <span className="flex items-center gap-1">
              <Building2 size={12} />
              {person.org}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
