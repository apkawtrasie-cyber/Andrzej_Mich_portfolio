"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const techBars = [
  { label: "Web Apps", value: 92 },
  { label: "Mobile Native", value: 85 },
  { label: "UI/UX Design", value: 78 },
  { label: "Backend API", value: 70 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

export function Hero() {
  const { ref, isInView } = useScrollAnimation(0.05);

  const handleScrollDown = () => {
    const el = document.querySelector("#o-mnie");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-mint/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-mint/3 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #7DFFC4 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-4"
            >
              Full-Stack &amp; Mobile Developer
            </motion.p>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6"
            >
              Nowoczesne
              <br />
              rozwiązania{" "}
              <span className="text-mint">dla Twojego</span>
              <br />
              biznesu.
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-muted text-lg leading-relaxed max-w-lg mb-10"
            >
              Projektuję i wdrażam aplikacje webowe oraz mobilne, które
              realnie napędzają Twój biznes. Od startupu po enterprise –
              zawsze na czas i zgodnie z budżetem.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={() => {
                  document
                    .querySelector("#projekty")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-heading font-semibold group"
              >
                Sprawdź moje projekty
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  document
                    .querySelector("#o-mnie")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-heading font-semibold"
              >
                Więcej o mnie
              </Button>
            </motion.div>
          </div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex justify-center lg:justify-end"
          >
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-sm shadow-2xl">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest font-heading mb-1">
                    Doświadczenie
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-mint font-heading font-bold text-5xl">
                      10
                    </span>
                    <span className="text-muted text-sm">Lat</span>
                  </div>
                  <p className="text-foreground font-heading font-semibold text-sm mt-1">
                    na rynku
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-mint/10 flex items-center justify-center">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7DFFC4"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
              </div>

              <div className="space-y-5">
                {techBars.map((bar, i) => (
                  <div key={bar.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-foreground text-sm font-heading font-medium">
                        {bar.label}
                      </span>
                      <span className="text-mint text-sm font-heading font-bold">
                        {bar.value}%
                      </span>
                    </div>
                    <Progress value={isInView ? bar.value : 0} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-mint transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
