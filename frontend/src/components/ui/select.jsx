import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

export function Select({ value, onChange, options, className }) {
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={containerRef} className={cn("relative inline-block min-w-44", className)}>
            <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
                className="flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-sm text-foreground transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:border-primary"
            >
                <span className="truncate">{value}</span>
                <ChevronDown
                    className={cn(
                        "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150",
                        open && "rotate-180"
                    )}
                />
            </button>

            {open && (
                <ul
                    role="listbox"
                    className="absolute right-0 z-30 mt-1.5 w-full overflow-hidden rounded-md border border-border bg-card py-1 shadow-sm"
                >
                    {options.map((option) => {
                        const selected = option === value;
                        return (
                            <li key={option} role="option" aria-selected={selected}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        onChange(option);
                                        setOpen(false);
                                    }}
                                    className={cn(
                                        "flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-sm transition-colors hover:bg-muted",
                                        selected ? "font-medium text-primary" : "text-foreground"
                                    )}
                                >
                                    <span>{option}</span>
                                    {selected && <Check className="h-3.5 w-3.5 text-primary" />}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
