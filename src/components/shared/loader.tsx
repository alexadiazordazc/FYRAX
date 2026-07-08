import { cn } from "@/lib/utils";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizeMap = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-3",
};

/** Spinner de carga accesible */
export function Loader({ size = "md", className, label = "Cargando..." }: LoaderProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn("flex flex-col items-center gap-3", className)}
    >
      <div
        className={cn(
          "animate-spin rounded-full border-muted border-t-fyra",
          sizeMap[size]
        )}
      />
      {label && size !== "sm" && (
        <p className="text-sm text-muted-foreground">{label}</p>
      )}
    </div>
  );
}

/** Skeleton loader para tarjetas */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-muted",
        className
      )}
    />
  );
}

/** Overlay de carga a pantalla completa */
export function LoadingOverlay({ message }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <Loader size="lg" label={message} />
    </div>
  );
}
