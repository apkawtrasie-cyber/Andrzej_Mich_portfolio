import Link from "next/link";
import Image from "next/image";

/**
 * Oryginalne logo (logo_andrzej_mich.svg) — białe, projektowane pod ciemne tło,
 * dlatego na jasnej stronie osadzone jest w ciemnej „pigułce”.
 */
export function Logo({
  href,
  onClick,
  priority = false,
}: {
  href: string;
  onClick?: () => void;
  priority?: boolean;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="Andrzej Mich – Full-Stack Developer Portfolio"
      className="group inline-flex items-center rounded-xl bg-ink px-3.5 py-2 shadow-sm ring-1 ring-black/5 transition-transform duration-300 hover:scale-[1.03]"
    >
      <Image
        src="/logo_andrzej_mich.svg"
        alt="Andrzej Mich – Full-Stack Developer Portfolio"
        width={150}
        height={27}
        priority={priority}
        className="h-[26px] w-auto"
      />
    </Link>
  );
}
