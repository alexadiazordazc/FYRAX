import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
};

/** Logo de FYRA con marca tipográfica */
export function Logo({ className, size = "md" }: LogoProps) {
  return (
    <span
      className={cn(
        "font-bold tracking-tight",
        sizes[size],
        className
      )}
    >
      FY<span className="text-fyra">RA</span>
    </span>
  );
}
