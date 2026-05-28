import * as React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Card({
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={`
        rounded-lg border border-bg/50 bg-background
        shadow-sm [&_svg~*]:pointer-events-none [&_svg~*]:size-4
        ${className}
      `}
      {...props}
    />
  );
}