import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import FireworksCanvas from "./FireworksCanvas";

const EASE = [0.22, 1, 0.36, 1];

function EnvelopeCard({ letter, index, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: EASE }}
      whileHover={{ y: -6 }}
      className="group relative w-full overflow-hidden rounded-[14px] border border-burgundy/10 bg-warmwhite p-6 text-left shadow-[0_24px_60px_-46px_rgba(84,44,58,0.95)] transition-shadow hover:shadow-[0_30px_70px_-40px_rgba(84,44,58,0.8)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[9px] uppercase tracking-[0.28em] text-burgundy/35">
            Letter {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-3 font-heading text-[1.35rem] leading-snug text-burgundy">
            {letter.title}
          </h3>
          {letter.note && (
            <p className="mt-2 font-hand text-lg text-burgundy/45">{letter.note}</p>
          )}
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/50 bg-cream transition-colors group-hover:bg-gold/25">
          <Heart className="h-3.5 w-3.5 text-burgundy/60" strokeWidth={1.4} />
        </span>
      </div>
      <p className="mt-6 flex items-center gap-2 text-[9px] uppercase tracking-[0.26em] text-burgundy/40 transition-colors group-hover:text-burgundy/70">
        <span className="h-px w-6 bg-current" />
        Open it
      </p>
    </motion.button>
  );
}

export default function OpenWhen({ story, isAdmin }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [burstKey, setBurstKey] = useState(0);

  const active = activeIndex === null ? null : story.letters[activeIndex];

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const open = (index) => {
    setActiveIndex(index);
    setBurstKey((key) => key + 1);
  };

  return (
    <section id="letters" className="relative overflow-hidden bg-cream px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest-xl text-burgundy/40">
            For whenever you need it
          </p>
          <h2 className="mt-4 font-heading text-4xl leading-tight text-burgundy sm:text-5xl">
            Open when...
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-burgundy/55">
            Six little letters for the days that ask for them. No wrong time to open one.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {story.letters.map((letter, index) => (
            <EnvelopeCard
              key={letter.key || index}
              letter={letter}
              index={index}
              onOpen={open}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key="letter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[75] flex items-center justify-center overflow-y-auto bg-[#1C1016]/80 px-4 py-10 backdrop-blur-md"
            onClick={() => setActiveIndex(null)}
          >
            <div className="pointer-events-none fixed inset-0">
              <FireworksCanvas variant="burst" runKey={burstKey} className="h-full w-full" />
            </div>

            {[0, 1, 2, 3, 4, 5].map((heart) => (
              <motion.span
                key={heart}
                aria-hidden="true"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: [0, 0.7, 0], y: -220 }}
                transition={{ duration: 5, delay: heart * 0.5, repeat: Infinity, repeatDelay: 1.5 }}
                className="pointer-events-none absolute bottom-10 text-[#E9BFC5]"
                style={{ left: `${12 + heart * 15}%` }}
              >
                <Heart className="h-4 w-4" fill="currentColor" />
              </motion.span>
            ))}

            <motion.article
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.6, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-xl rounded-[16px] border border-gold/30 bg-warmwhite px-7 py-10 shadow-[0_60px_140px_-50px_rgba(0,0,0,0.9)] sm:px-12 sm:py-14"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close letter"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-burgundy/15 text-burgundy/60 transition-colors hover:border-burgundy/40 hover:text-burgundy"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pointer-events-none absolute inset-0 rounded-[16px] paper opacity-50" />

              <div className="relative">
                <p className="text-[9px] uppercase tracking-[0.3em] text-burgundy/35">
                  {active.note || "A letter for you"}
                </p>
                <h3 className="mt-4 font-heading text-3xl leading-tight text-burgundy">
                  {active.title}
                </h3>
                <div className="mt-6 space-y-4">
                  {(active.body || "").split("\n\n").filter(Boolean).map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-[15px] leading-[1.9] text-burgundy/80"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <p className="mt-8 font-hand text-2xl text-burgundy/70">
                  {story?.words?.openingSignoff || "Always yours"}
                </p>
                {active.placeholder && isAdmin && (
                  <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-burgundy/35">
                    Sample letter · rewrite it in the studio
                  </p>
                )}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}