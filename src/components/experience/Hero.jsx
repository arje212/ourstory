import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Heart } from "lucide-react";
import Starfield from "./Starfield";
import { Image } from "@/components/ui/image";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero({ story }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const starsY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "46%"]);
  const contentFade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const headline = story?.words?.heroHeadline || "Two hearts. Two countries.";
  const words = headline.split(" ");
  const photo = story?.media?.couplePhotoUrl;

  return (
    <section
      ref={ref}
      id="hero"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: bgY }}
        className="absolute inset-0 -z-30 bg-[radial-gradient(120%_100%_at_72%_-5%,#7A4457_0%,#4A2936_38%,#2A1720_72%,#1C1016_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(70%_50%_at_15%_105%,rgba(228,197,138,0.22),transparent_70%)]"
      />
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: starsY }}
        className="absolute inset-0 -z-20"
      >
        <Starfield className="h-full w-full" />
      </motion.div>

      {/* Moon */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: EASE, delay: 0.4 }}
        className="absolute right-[8%] top-[14%] -z-10"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-20 w-20 rounded-full sm:h-28 sm:w-28"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_34%_28%,#FFFAF0_0%,#F0DCB4_52%,#C9A46A_100%)] shadow-[0_0_90px_18px_rgba(228,197,138,0.35)]" />
          <div className="absolute inset-0 rounded-full bg-[#542C3A]/10 mix-blend-multiply" />
        </motion.div>
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentFade }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-28 sm:px-8 lg:pt-32"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="inline-flex items-center gap-3 rounded-full border border-[#E4C58A]/25 bg-[#FFFDFC]/5 px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="h-1 w-1 rounded-full bg-[#E4C58A]" />
              <span className="text-[9px] uppercase tracking-widest-xl text-[#E4C58A] sm:text-[10px]">
                A Thousand Miles, One Heart
              </span>
            </motion.div>

            <h1 className="mt-7 font-heading text-[2.55rem] font-light leading-[1.03] tracking-[-0.02em] text-[#FFFDFC] sm:text-6xl lg:text-[4.6rem]">
              {words.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={{ opacity: 0, y: reduce ? 0 : 26, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 1.1,
                    delay: 0.35 + index * 0.075,
                    ease: EASE,
                  }}
                  className="mr-[0.28em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.95, ease: EASE }}
              className="mt-7 max-w-md text-[15px] leading-relaxed text-[#F2D6D0]/80 sm:text-base"
            >
              {story?.words?.heroSubline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.15, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <div className="flex items-center gap-2.5 rounded-full border border-[#E4C58A]/25 px-4 py-2">
                <span className="text-sm">🇵🇭</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F8F0E5]/90">
                  Philippines
                </span>
              </div>
              <span className="font-heading text-lg text-[#E4C58A]/70">×</span>
              <div className="flex items-center gap-2.5 rounded-full border border-[#E4C58A]/25 px-4 py-2">
                <span className="text-sm">🇹🇼</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F8F0E5]/90">
                  Taiwan
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 1.4 }}
              className="mt-6 font-hand text-xl text-[#E9BFC5]/85 sm:text-2xl"
            >
              {story?.words?.tagalogLine}
            </motion.p>
          </div>

          {/* Photo stack */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.4, delay: 0.6, ease: EASE }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]"
          >
            <div className="absolute -left-4 top-6 hidden h-full w-full rotate-[-6deg] rounded-[6px] bg-[#F8F0E5]/25 backdrop-blur-sm sm:block" />
            <div className="relative rotate-[2.5deg] rounded-[4px] bg-[#FFFDFC] p-3 pb-14 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
              {photo ? (
                <Image
                  src={photo}
                  alt="The two of us"
                  className="aspect-[4/5] w-full rounded-[2px]"
                  fittingType="fit"
                />
              ) : (
                <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[2px] bg-[linear-gradient(160deg,#F8F0E5_0%,#F2D6D0_45%,#E9BFC5_100%)]">
                  <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_20%,rgba(255,253,252,0.85),transparent_70%)]" />
                  <div className="relative flex flex-col items-center gap-3 text-[#542C3A]/55">
                    <Heart className="h-7 w-7" strokeWidth={1.1} />
                    <span className="font-hand text-xl">our photo</span>
                  </div>
                </div>
              )}
              <p className="absolute inset-x-0 bottom-4 text-center font-hand text-lg text-[#542C3A]/70">
                us, always
              </p>
            </div>
            <div className="absolute -bottom-6 -right-3 rotate-[-4deg] rounded-[4px] bg-[#E4C58A] px-4 py-2 shadow-lg">
              <span className="font-hand text-base text-[#3A1F2A]">1,162 km</span>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#us"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.6 }}
          className="mt-16 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#F2D6D0]/55 transition-colors hover:text-[#E4C58A] lg:mt-20"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          Scroll to our story
        </motion.a>
      </motion.div>
    </section>
  );
}