import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play } from "lucide-react";
import { Image } from "@/components/ui/image";
import { formatDateLabel } from "@/lib/time";
import FireworksCanvas from "./FireworksCanvas";

const EASE = [0.22, 1, 0.36, 1];

function MilestoneRow({ milestone, index, isAdmin }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-110px" });
  const flip = index % 2 === 1;

  return (
    <div ref={ref} className="relative pl-12 md:pl-0">
      {/* node */}
      <span className="absolute left-[7px] top-8 z-10 grid h-3 w-3 place-items-center rounded-full border border-gold bg-cream md:left-1/2 md:-translate-x-1/2">
        <span className="h-1 w-1 rounded-full bg-burgundy/70" />
      </span>

      {inView && (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
          <FireworksCanvas variant="ambient" className="h-full w-full" />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-90px" }}
        transition={{ duration: 0.9, ease: EASE }}
        className="relative z-10 pb-14 md:grid md:grid-cols-2 md:gap-12 md:pb-20"
      >
        <div className={flip ? "md:col-start-2 md:pl-12" : "md:col-start-1 md:pr-12 md:text-right"}>
          <p className="text-[9px] uppercase tracking-[0.3em] text-burgundy/40">
            {milestone.date
              ? formatDateLabel(milestone.date)
              : `Chapter ${String(index + 1).padStart(2, "0")}`}
          </p>
          <h3 className="mt-3 font-heading text-2xl leading-snug text-burgundy sm:text-3xl">
            {milestone.title}
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-burgundy/65 md:inline-block">
            {milestone.description}
          </p>
          {milestone.placeholder && isAdmin && (
            <p className="mt-3 inline-block rounded-full border border-gold/50 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-burgundy/45">
              Sample · add yours in the studio
            </p>
          )}
          {milestone.videoUrl && (
            <a
              href={milestone.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-burgundy/60 transition-colors hover:text-burgundy"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full border border-burgundy/20">
                <Play className="h-3 w-3" fill="currentColor" />
              </span>
              Watch
            </a>
          )}
        </div>

        <div
          className={`mt-6 md:mt-0 ${
            flip ? "md:col-start-1 md:row-start-1 md:pr-12" : "md:col-start-2 md:pl-12"
          }`}
        >
          <div className="relative overflow-hidden rounded-[6px] border border-burgundy/10 bg-warmwhite p-2 shadow-[0_24px_60px_-40px_rgba(84,44,58,0.9)]">
            {milestone.photoUrl ? (
              <Image
                src={milestone.photoUrl}
                alt={milestone.title}
                className="aspect-[4/3] w-full rounded-[3px] film"
                fittingType="fit"
              />
            ) : (
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[3px] bg-[linear-gradient(150deg,#F8F0E5,#F2D6D0_55%,#E9BFC5)]">
                <span className="font-heading text-4xl text-burgundy/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Timeline({ story, isAdmin }) {
  return (
    <section id="story" className="relative bg-background px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest-xl text-burgundy/40">
            The archive of us
          </p>
          <h2 className="mt-4 font-heading text-4xl leading-tight text-burgundy sm:text-5xl">
            Our love story
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-burgundy/55">
            Every version of us, in order. Scroll gently.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute bottom-0 left-[13px] top-0 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent md:left-1/2 md:-translate-x-1/2" />
          {story.milestones.map((milestone, index) => (
            <MilestoneRow
              key={milestone.key || index}
              milestone={milestone}
              index={index}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      </div>
    </section>
  );
}