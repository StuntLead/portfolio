import { cn } from "@/lib/utils";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/**
 * A homepage section: the heading sits in a narrow margin column on wide screens
 * (and stays in view while the content scrolls), with the content in the main column.
 */
export function Section({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("border-t border-rule", className)}>
      <div className={cn(container, "grid gap-x-12 gap-y-8 py-16 md:grid-cols-[11rem_1fr] md:py-24 lg:grid-cols-[13rem_1fr]")}>
        <h2 id={`${id}-heading`} className="font-serif text-heading md:sticky md:top-24 md:self-start">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
