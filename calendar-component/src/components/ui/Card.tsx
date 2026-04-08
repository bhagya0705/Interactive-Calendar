import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  shadow?: "sm" | "md" | "lg" | "xl";
}

export default function Card({ children, className = "", shadow = "lg" }: CardProps) {
  const shadows = {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg shadow-gray-300/50 dark:shadow-gray-900/50",
    xl: "shadow-xl shadow-gray-400/50 dark:shadow-black/50",
  };

  return (
    <div
      className={`rounded-xl bg-white dark:bg-gray-800 ${shadows[shadow]} ${className}`}
    >
      {children}
    </div>
  );
}
