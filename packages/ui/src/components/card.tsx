import React from "react";
import { clsx } from "clsx";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
  onClick?: () => void;
}

const paddingStyles: Record<NonNullable<CardProps["padding"]>, string> = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

export function Card({ children, className, padding = "md", hover = false, onClick }: CardProps) {
  const Component = onClick ? "button" : "div";

  return (
    <Component
      onClick={onClick}
      className={clsx(
        "rounded-lg border border-[#1f1f1f] bg-[#141414]",
        paddingStyles[padding],
        hover && "transition-colors hover:border-[#2a2a2a] hover:bg-[#1a1a1a]",
        onClick && "cursor-pointer text-left w-full",
        className
      )}
    >
      {children}
    </Component>
  );
}
