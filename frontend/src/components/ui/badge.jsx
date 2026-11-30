import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-semibold",
    {
        variants: {
            variant: {
                default: "bg-muted text-foreground",
                pending: "bg-amber-100 text-amber-800",
                preparing: "bg-blue-100 text-blue-800",
                delivery: "bg-teal-100 text-teal-800",
                delivered: "bg-lime-100 text-lime-800"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }
);

export function Badge({ className, variant, ...props }) {
    return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
