import { profile } from "@/data/profile";
import { container } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className={cn(container, "flex flex-col gap-2 py-8 text-meta text-graphite sm:flex-row sm:items-center sm:justify-between")}>
        <p>
          {profile.name}, {profile.location}
        </p>
        <p>Set in Newsreader and Hanken Grotesk.</p>
      </div>
    </footer>
  );
}
