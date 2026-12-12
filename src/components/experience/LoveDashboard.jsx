import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import {
  MANILA,
  TAIPEI,
  countdownString,
  formatDateLabel,
  hourOffsetBetween,
  relationshipDuration,
  reunionCountdown,
  zonedParts,
} from "@/lib/time";

const EASE = [0.22, 1, 0.36, 1];

function ClockBlock({ city, country, flag, parts, align }) {
  return (
    <div className={align === "right" ? "text-center sm:text-right" : "text-center sm:text-left"}>
      <p className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.26em] text-burgundy/45 sm:justify-start">
        <span className="text-sm">{flag}</span>
        {city}
      </p>
      <p className="mt-3 font-heading text-5xl tabular-nums tracking-tight text-burgundy sm:text-6xl">
        {parts ? parts.clock : "--:--"}
      </p>
      <p className="mt-2 text-xs text-burgundy/50">
        {parts ? `${parts.weekday} · ${parts.dateLabel}` : country}
      </p>
      <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-burgundy/30">
        {country}
      </p>
    </div>
  );
}

function Stat({ label, children, hint }) {
  return (
    <div className="rounded-2xl border border-burgundy/10 bg-cream/60 px-5 py-6 text-center">
      <p className="text-[9px] uppercase tracking-[0.26em] text-burgundy/40">{label}</p>
      <div className="mt-3 font-heading text-2xl leading-tight text-burgundy">{children}</div>
      {hint && <p className="mt-1.5 text-[11px] text-burgundy/45">{hint}</p>}
    </div>
  );
}

export default function LoveDashboard({ story, isAdmin }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const manila = now ? zonedParts(now, MANILA) : null;
  const taipei = now ? zonedParts(now, TAIPEI) : null;
  const hoursApart = now ? hourOffsetBetween(now) : 0;
  const duration = now ? relationshipDuration(story?.dates?.startDate, now) : null;
  const countdown = now ? reunionCountdown(story?.dates?.reunionDate, now) : null;

  const emptyState = (label) =>
    isAdmin ? (
      <Link
        to="/studio"
        className="text-base text-burgundy/60 underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:text-burgundy"
      >
        {label}
      </Link>
    ) : (
      <span className="text-base text-burgundy/40">Not set yet</span>
    );

  return (
    <section id="us" className="relative overflow-hidden bg-cream px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest-xl text-burgundy/40">
            Live, right now
          </p>
          <h2 className="mt-4 font-heading text-4xl leading-tight text-burgundy sm:text-5xl">
            Our little universe
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-burgundy/55">
            Two cities, two clocks, and the same second passing through both of us.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-14 rounded-[24px] border border-burgundy/10 bg-warmwhite p-6 shadow-[0_40px_100px_-70px_rgba(84,44,58,0.9)] sm:p-10"
        >
          <div className="grid items-center gap-7 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
            <ClockBlock city="Manila" country="Philippines" flag="🇵🇭" parts={manila} align="left" />

            <div className="relative flex items-center justify-center py-1">
              <div className="absolute h-24 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent sm:hidden" />
              <div className="hidden h-px w-20 bg-gradient-to-r from-transparent via-gold/70 to-transparent sm:block" />
              <span className="relative grid h-9 w-9 place-items-center rounded-full border border-gold/50 bg-cream">
                <Plane className="h-3.5 w-3.5 text-burgundy/60" />
              </span>
            </div>

            <ClockBlock city="Taipei" country="Taiwan" flag="🇹🇼" parts={taipei} align="right" />
          </div>

          <p className="mt-8 text-center text-[10px] uppercase tracking-[0.28em] text-burgundy/35">
            {hoursApart === 0
              ? "Same clock, different shores"
              : `${Math.abs(hoursApart)} hours apart`}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Stat
              label="Together for"
              hint={duration ? `${duration.totalDays.toLocaleString("en-US")} days` : null}
            >
              {duration ? (
                <span className="tabular-nums">
                  {duration.years > 0 && `${duration.years}y `}
                  {duration.months}m {duration.days}d
                </span>
              ) : (
                emptyState("Add our start date")
              )}
            </Stat>

            <Stat
              label={story?.dates?.reunionLabel || "Our next reunion"}
              hint={story?.dates?.reunionDate ? formatDateLabel(story.dates.reunionDate) : null}
            >
              {countdown ? (
                countdown.arrived ? (
                  <span className="text-xl">Today. Finally.</span>
                ) : (
                  <span className="text-xl tabular-nums">{countdownString(countdown)}</span>
                )
              ) : (
                emptyState("Add our reunion")
              )}
            </Stat>

            <Stat label="Next time zone apart" hint="Manila and Taipei keep the same hour">
              <span className="text-xl tabular-nums">{Math.abs(hoursApart)}h</span>
            </Stat>
          </div>
        </motion.div>
      </div>
    </section>
  );
}