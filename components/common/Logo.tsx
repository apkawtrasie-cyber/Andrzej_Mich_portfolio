import Link from "next/link";

/** Logo: kwadrat "AM" + andrzejmich.ch (zgodne z nowym designem). */
export function Logo({ href, onClick, light = false }: { href: string; onClick?: () => void; light?: boolean }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="Andrzej Mich – andrzejmich.ch"
      className="inline-flex items-center gap-2.5 group"
    >
      <span
        className={`grid h-8 w-8 place-items-center rounded-lg font-heading text-[13px] font-bold transition-transform duration-300 group-hover:rotate-[-6deg] ${
          light ? "bg-mint-bright text-ink" : "bg-foreground text-background"
        }`}
      >
        AM
      </span>
      <span className={`font-heading text-[15px] font-semibold tracking-tight ${light ? "text-white" : "text-foreground"}`}>
        andrzej<span className={light ? "text-mint-bright" : "text-mint"}>mich</span>.ch
      </span>
    </Link>
  );
}
