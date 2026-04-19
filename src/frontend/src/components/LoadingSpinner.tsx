interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  message?: string;
}

const sizes = {
  sm: "w-5 h-5 border-2",
  md: "w-8 h-8 border-2",
  lg: "w-12 h-12 border-3",
};

export function LoadingSpinner({ size = "md", message }: LoadingSpinnerProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3"
      data-ocid="loading_state"
    >
      <div
        className={`${sizes[size]} rounded-full border-primary/30 border-t-primary animate-spin`}
      />
      {message && <p className="text-muted-foreground text-sm">{message}</p>}
    </div>
  );
}
