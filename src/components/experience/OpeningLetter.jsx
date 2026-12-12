import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import Starfield from "./Starfield";

const EASE = [0.22, 1, 0.36, 1];

export default function OpeningLetter({ story, onOpen, onEnter }) {
  const [stage, setStage] = useState("closed"); // closed → opening → letter
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    document.body.style.overflow = hidden ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [hidden]);

  const handleOpen = () => {
    if (stage !== "closed") return;
    setStage("opening");
    onOpen?.();
    window.setTimeout(() => setStage("letter"), 1150);
  };

  const enter = () => {
    setHidden(true);
    onEnter?.();
  };

  const paragraphs = (story?.words?.openingLetter || "")
    .split("\n\n")
    .filter(Boolean);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          key="threshold"
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain text-[#FFFDFC]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.2, ease: EASE } }}
        >
          <div className="pointer-events-none fixed inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(130%_100%_at_50%_-10%,#6B3B4B_0%,#40232F_44%,#211219_100%)]" />
            <Starfield className="absolute inset-0 h-full w-full opacity-80" />
            <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E4C58A]/10 blur-[100px]" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#150b10] to-transparent" />
          </div>

          <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 py-12 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="text-[10px] uppercase tracking-widest-xl text-[#E4C58A] sm:text-[11px]"
            >
              A Thousand Miles, One Heart
            </motion.p>

            <AnimatePresence mode="wait">
              {stage !== "letter" ? (
                <motion.div
                  key="envelope"
                  className="flex w-full flex-col items-center"
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.5, ease: EASE } }}
                >
                  <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
                    className="mt-6 font-hand text-4xl text-[#FFFDFC] sm:text-5xl"
                  >
                    {story?.words?.greeting || "Hey, my love..."}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.7 }}
                    className="mt-5 max-w-md text-sm leading-relaxed text-[#F2D6D0]/85 sm:text-base"
                  >
                    I made something special for you. Even though we're miles
                    apart, there's a little place on the internet where it's
                    always just us.
                  </motion.p>

                  <div className="mt-10 mb-12 sm:mt-12" style={{ perspective: 1400 }}>
                    <motion.div
                      className="relative mx-auto h-[180px] w-[268px] sm:h-[220px] sm:w-[330px]"
                      animate={
                        stage === "closed"
                          ? { y: [0, -7, 0] }
                          : { y: 0, scale: 0.92, opacity: 0 }
                      }
                      transition={
                        stage === "closed"
                          ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
                          : { duration: 0.7, ease: EASE, delay: 0.45 }
                      }
                    >
                      <div className="absolute inset-0 rounded-[12px] bg-gradient-to-b from-[#F8F0E5] to-[#EBCFC7] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75)]" />
                      <motion.div
                        className="absolute inset-x-4 top-3 h-[140px] rounded-[6px] bg-[#FFFDFC] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.4)] sm:h-[170px]"
                        animate={stage === "opening" ? { y: -58 } : { y: 6 }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-[64%] rounded-b-[12px] bg-gradient-to-t from-[#E3B2BA] to-[#F2D6D0]"
                        style={{ clipPath: "polygon(0 0, 50% 40%, 100% 0, 100% 100%, 0 100%)" }}
                      />
                      <motion.div
                        className="absolute inset-x-0 top-0 h-[62%] origin-top"
                        animate={{ rotateX: stage === "closed" ? 0 : 168 }}
                        transition={{ duration: 1.05, ease: EASE }}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <div
                          className="h-full w-full bg-gradient-to-b from-[#F2D6D0] to-[#E9BFC5]"
                          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                        />
                      </motion.div>
                      <motion.div
                        className="absolute left-1/2 top-[44%] z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full bg-[#542C3A] shadow-[0_6px_18px_-4px_rgba(0,0,0,0.6)]"
                        animate={{
                          opacity: stage === "closed" ? 1 : 0,
                          scale: stage === "closed" ? 1 : 0.5,
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        <Heart className="h-4 w-4 text-[#E4C58A]" fill="currentColor" />
                      </motion.div>
                    </motion.div>
                  </div>

                  <motion.button
                    type="button"
                    onClick={handleOpen}
                    disabled={stage === "opening"}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1, ease: EASE }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#E4C58A] px-8 py-4 text-sm font-medium tracking-wide text-[#3A1F2A] shadow-[0_18px_40px_-16px_rgba(228,197,138,0.8)] transition-colors hover:bg-[#EFD3A1] disabled:opacity-70"
                  >
                    Open My Heart
                    <Heart className="h-4 w-4" fill="currentColor" />
                  </motion.button>

                  <button
                    type="button"
                    onClick={enter}
                    className="mt-6 text-[11px] uppercase tracking-[0.28em] text-[#F2D6D0]/50 transition-colors hover:text-[#E4C58A]"
                  >
                    Skip to our story
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="letter"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                  className="mt-8 w-full max-w-2xl"
                >
                  <div className="relative rounded-[18px] border border-[#E4C58A]/35 bg-[#FFFDFC] px-7 py-10 text-left shadow-[0_50px_120px_-40px_rgba(0,0,0,0.85)] sm:px-14 sm:py-14">
                    <div className="pointer-events-none absolute inset-0 rounded-[18px] paper opacity-60" />
                    <div className="relative">
                      <p className="font-hand text-3xl text-[#542C3A] sm:text-4xl">
                        {story?.words?.greeting || "Hey, my love..."}
                      </p>
                      <div className="mt-6 space-y-4">
                        {paragraphs.map((paragraph, index) => (
                          <motion.p
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.25 + index * 0.22, ease: EASE }}
                            className="text-[15px] leading-[1.85] text-[#542C3A]/85 sm:text-base"
                          >
                            {paragraph}
                          </motion.p>
                        ))}
                      </div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.35 + paragraphs.length * 0.22 }}
                        className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
                      >
                        <p className="font-hand text-2xl text-[#542C3A]/80">
                          {story?.words?.openingSignoff || "Always yours"}
                        </p>
                        <button
                          type="button"
                          onClick={enter}
                          className="group inline-flex items-center gap-2 rounded-full bg-[#542C3A] px-7 py-3.5 text-sm tracking-wide text-[#FFFDFC] transition-all hover:gap-3 hover:bg-[#3A1F2A]"
                        >
                          Step inside
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}