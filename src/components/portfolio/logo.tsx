import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markClassName?: string;
}

/**
 * Logo lockup — studio badge (brush-lettered "A" stamp) + wordmark.
 */
export function Logo({ className, markClassName }: LogoProps) {
  return (
    <Link
      href="#top"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Design Prose Studio — back to top"
    >
      <Image
        src="/logo-badge.png"
        alt=""
        width={40}
        height={40}
        priority
        className={cn(
          "shrink-0 rounded-full transition-transform duration-700 ease-out group-hover:rotate-[25deg]",
          markClassName
        )}
      />
      <span className="text-nav-label text-charcoal">
        Design Prose Studio<span className="text-ember">.</span>
      </span>
    </Link>
  );
}
