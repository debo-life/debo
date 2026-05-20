import React from "react";
import { clsx } from "clsx";
import type { AnswerCitation } from "@debo/types";
import { Card } from "./card";
import { SourceTypeIcon } from "./source-type-icon";

export interface CitationCardProps {
  citation: AnswerCitation;
  index?: number;
  className?: string;
}

export function CitationCard({ citation, index, className }: CitationCardProps) {
  return (
    <Card padding="sm" className={clsx("flex gap-3", className)}>
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#22c55e]/10 text-xs font-bold text-[#22c55e]">
        {index != null ? index + 1 : "#"}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <SourceTypeIcon type={citation.sourceType} size={14} />
          <span className="truncate text-sm font-medium text-[#e5e5e5]">
            {citation.sourceTitle}
          </span>
          <span className="ml-auto text-xs text-[#737373]">
            {Math.round(citation.relevance * 100)}% match
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-xs text-[#a3a3a3] leading-relaxed">
          "{citation.excerpt}"
        </p>
      </div>
    </Card>
  );
}
