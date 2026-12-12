import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Play, X } from "lucide-react";
import Starfield from "./Starfield";
import FireworksCanvas from "./FireworksCanvas";
import Reveal from "./Reveal";
import { Image } from "@/components/ui/image";

const EASE = [0.22, 1, 0.36, 1];
const NIGHT_SKY =
  "https://media.base44.com/images/public/6b1ce15e1516f11093648913/ea1b55aeb5643b2e097de6d558cec01b_generated_347d801b.png";

const isDirectVideo = (url) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url || "");

export default function Finale({ story }) {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | dark | count | reveal
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const timers = [];
    setPhase("dark");
    setCount(3);
    timers.push(
      window.setTimeout(() => {
        setPhase("count");
      }, 900),
    );
    timers.push(
      window.setTimeout(() => {
        setCount(2);
      }, 1750),
    );
    timers.push(
      window.setTimeout(() => {
        setCount(1);
      }, 2550),
    );
    timers.push(
      window.setTimeout(() => {
        setPhase("reveal");
      }, 3350),
    );
    return () => {
      document.body.style.overflow = "";
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    setPhase("idle");
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const paragraphs = (story.words.surpriseMessage || "").split("\n\n").filter(Boolean);

  return (
    <section id="finale" className="relative overflow-hidden bg-cream px-6 py-28 text-center sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <p className="text-[10px] uppercase tracking-widest-xl text-burgundy/40">
            A message from my heart
          </p>
          <h2 className="mt-6 font-heading text-[2.1rem] leading-[1.15] text-burgundy sm:text-5xl">
            {story.words.closingLine}
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-sm tracking-wide text-warmwhite shadow-[0_24px_50px_-22px_rgba(84,44,58,0.85)] transition-colors hover:bg-[#3A1F2A]"
          >
            One More Surprise?
            <Heart className="h-4 w-4 text-gold transition-transform group-hover:scale-110" fill="currentColor" />
          </motion.button>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="finale"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="fixed inset-0 z-[80] overflow-y-auto bg-[#0B0609]"
          >
            <div className="fixed inset-0">
              <Image
                src={NIGHT_SKY}
                alt=""
                className="h-full w-full opacity-70"
                fittingType="fill"
              />
              <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_100%,rgba(84,44,58,0.55),rgba(11,6,9,0.92))]" />
              <Starfield className="absolute inset-0 h-full w-full opacity-90" />
            </div>

            {phase === "reveal" && (
              <div className="pointer-events-none fixed inset-0">
                <FireworksCanvas variant="finale" className="h-full w-full" />
              </div>
            )}

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="fixed right-5 top-5 z-20 grid h-10 w-10 place-items-center rounded-full border border-[#F2D6D0]/25 text-[#F2D6D0]/70 transition-colors hover:text-[#FFFDFC]"
            >
              <X className="h-4 w-4" />
            </button>

            {phase !== "reveal" && (
              <button
                type="button"
                onClick={() => setPhase("reveal")}
                className="fixed bottom-8 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-[#F2D6D0]/45 transition-colors hover:text-[#E4C58A]"
              >
                Skip
              </button>
            )}

            <div className="relative z-10 flex min-h-[100svh] items-center justify-center px-6 py-20">
              <AnimatePresence mode="wait">
                {phase !== "reveal" ? (
                  <motion.div
                    key={`count-${count}`}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.15 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="text-center"
                  >
                    <p className="text-[10px] uppercase tracking-widest-xl text-[#E4C58A]/70">
                      Something is coming
                    </p>
                    <p className="mt-6 font-heading text-[26vw] leading-none text-[#FFFDFC] sm:text-[180px]">
                      {count}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="message"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
                    className="mx-auto max-w-2xl text-center"
                  >
                    <p className="font-hand text-2xl text-[#E9BFC5] sm:text-3xl">
                      {story.couple.herNickname ? `for ${story.couple.herNickname}` : "for you"}
                    </p>

                    <h2 className="mt-6 font-heading text-[2rem] leading-[1.2] text-[#FFFDFC] sm:text-[3.2rem]">
                      {story.words.finaleMessage}
                    </h2>

                    {paragraphs.length > 0 && (
                      <div className="mx-auto mt-8 max-w-lg space-y-4">
                        {paragraphs.map((paragraph, index) => (
                          <p
                            key={index}
                            className="text-sm leading-[1.9] text-[#F2D6D0]/75 sm:text-[15px]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}

                    {story.media.videoMessageUrl && (
                      <div className="mt-9">
                        {isDirectVideo(story.media.videoMessageUrl) ? (
                          <video
                            controls
                            playsInline
                            className="mx-auto w-full max-w-md rounded-lg border border-[#E4C58A]/25"
                            src={story.media.videoMessageUrl}
                          />
                        ) : (
                          <a
                            href={story.media.videoMessageUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[#E4C58A]/40 px-6 py-3 text-[10px] uppercase tracking-[0.26em] text-[#E4C58A] transition-colors hover:bg-[#E4C58A]/10"
                          >
                            <Play className="h-3 w-3" fill="currentColor" />
                            Watch my message
                          </a>
                        )}
                      </div>
                    )}

                    <div className="mx-auto mt-10 h-px w-24 bg-gradient-to-r from-transparent via-[#E4C58A]/60 to-transparent" />

                    <p className="mx-auto mt-8 max-w-md font-hand text-2xl leading-relaxed text-[#FFFDFC]/85">
                      {story.words.finalLine}
                    </p>

                    <button
                      type="button"
                      onClick={close}
                      className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#F2D6D0]/30 px-6 py-3 text-[10px] uppercase tracking-[0.26em] text-[#F2D6D0]/70 transition-colors hover:border-[#E4C58A]/60 hover:text-[#E4C58A]"
                    >
                      Back to our story
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}