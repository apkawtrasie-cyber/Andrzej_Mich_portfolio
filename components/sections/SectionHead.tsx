import { Reveal } from "@/components/common/Reveal";

/** Nagłówek sekcji: "01 — REALIZACJE" + tytuł. */
export function SectionHead({
  n,
  label,
  title,
  as: Tag = "h2",
  light = false,
  children,
}: {
  n: string;
  label: string;
  title: string;
  as?: "h2" | "h3";
  light?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-14">
      <div>
        <Reveal>
          <p className={`eyebrow mb-4 ${light ? "!text-mint-bright" : ""}`}>
            {n} — {label}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <Tag
            className={`max-w-[18ch] text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] sm:max-w-[22ch] ${
              light ? "text-white" : ""
            }`}
          >
            {title}
          </Tag>
        </Reveal>
      </div>
      {children}
    </div>
  );
}
