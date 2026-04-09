import { cn } from "@/lib/utils";

export function FlowFormActions({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-md px-4 pb-safe sm:px-6">
      <div
        className={cn(
          "pointer-events-auto rounded-t-[1.5rem] border border-border/80 bg-background/95 p-4 shadow-[0_-10px_30px_rgba(15,23,42,0.08)] backdrop-blur",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
