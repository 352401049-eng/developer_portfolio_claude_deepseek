import { type HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export default function Card({
  hover = false,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-lg border border-[var(--color-border)] bg-white ${
        hover ? "transition-transform hover:scale-[1.02]" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
