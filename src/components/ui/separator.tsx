import * as React from "react";

interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export function Separator({
  className = "",
  orientation = "horizontal",
  ...props
}: SeparatorProps) {
  return (
    <hr
      className={`
        ${orientation === "horizontal"
          ? "h-0 bg-border"
          : "w-0 bg-border"}
        ${className}
      `}
      {...props}
    />
  );
}