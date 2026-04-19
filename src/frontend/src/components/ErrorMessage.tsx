import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    <div
      className="glass rounded-xl p-6 flex flex-col items-center text-center gap-4"
      data-ocid="error_state"
    >
      <div className="p-3 rounded-full bg-destructive/10 text-destructive">
        <AlertCircle size={24} />
      </div>
      <div>
        <h3 className="font-display font-semibold text-foreground mb-1">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-2 text-primary text-sm hover:underline transition-smooth"
          data-ocid="error.retry_button"
        >
          <RefreshCw size={14} />
          Try again
        </button>
      )}
    </div>
  );
}
