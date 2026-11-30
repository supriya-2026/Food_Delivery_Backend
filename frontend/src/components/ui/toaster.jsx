import { X } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import { cn } from "../../lib/utils";

export function Toaster() {
    const { toasts, dismiss } = useToast();

    if (toasts.length === 0) return null;

    return (
        <div
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 flex w-full max-w-sm flex-col gap-2"
        >
            {toasts.map((t) => (
                <div
                    key={t.id}
                    role="status"
                    className={cn(
                        "flex items-center justify-between gap-3 rounded-md border px-4 py-3 text-sm shadow-sm",
                        t.variant === "error"
                            ? "border-red-200 bg-red-50 text-destructive"
                            : "border-border bg-card text-foreground"
                    )}
                >
                    <span>{t.message}</span>
                    <button
                        type="button"
                        aria-label="Dismiss notification"
                        onClick={() => dismiss(t.id)}
                        className="cursor-pointer text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}
