import Link from "next/link";
import { container } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className={cn(container, "py-24 md:py-32")}>
      <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-[380] leading-none tracking-[-0.025em]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-6 max-w-[34em] text-graphite">
        The link may be from an older version of this site. Everything current is listed on the{" "}
        <Link href="/" className="link text-ink">
          home page
        </Link>
        .
      </p>
    </section>
  );
}
