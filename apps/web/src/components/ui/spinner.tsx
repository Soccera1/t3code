import { useGT } from "gt-react";
import { cva, type VariantProps } from "class-variance-authority";
import { observeVisibleAnimation } from "~/lib/visibleAnimation";
import { cn } from "~/lib/utils";

// No default size: inside a Button the parent's svg rule sizes the glyph.
const spinnerVariants = cva("motion-safe:visible-animate-spin", {
  variants: {
    size: {
      xs: "size-3",
      sm: "size-3.5",
      md: "size-4",
      lg: "size-5",
    },
    tone: {
      current: "",
      muted: "text-muted-foreground",
    },
  },
  defaultVariants: { tone: "current" },
});

function Spinner({
  className,
  size,
  tone,
  ...props
}: React.ComponentPropsWithoutRef<"svg"> & VariantProps<typeof spinnerVariants>) {
  const gt = useGT();
  return (
    <svg
      viewBox="0 0 32 32"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={gt`Loading`}
      ref={observeVisibleAnimation}
      className={cn(spinnerVariants({ size, tone }), className)}
      role="status"
      {...props}
    >
      <path d="M13 10H7v12h6v-6H7m11-6h7l-5 12" />
      <path d="M3 10A14 14 0 0 1 26 6M29 22A14 14 0 0 1 6 26" />
    </svg>
  );
}

export { Spinner };
