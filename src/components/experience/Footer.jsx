import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

export default function Footer({ story, isAdmin }) {
  return (
    <footer className="relative overflow-hidden bg-[#1C1016] px-6 py-14 text-center">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/40">
          <Heart className="h-3.5 w-3.5 text-gold" strokeWidth={1.4} />
        </span>

        <p className="mt-5 font-heading text-xl text-[#F8F0E5]">
          {story.couple.myName} <span className="text-gold">×</span> {story.couple.herName}
        </p>
        <p className="mt-2 text-[9px] uppercase tracking-[0.32em] text-[#F2D6D0]/40">
          Manila · Taipei · one heart
        </p>
        <p className="mt-6 font-hand text-lg text-[#F2D6D0]/55">
          No occasion. Just because I love her.
        </p>

        <div className="mt-8 flex items-center gap-5 text-[9px] uppercase tracking-[0.24em] text-[#F2D6D0]/30">
          <span>A Thousand Miles, One Heart</span>
          {isAdmin && (
            <Link to="/studio" className="transition-colors hover:text-gold">
              Studio
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}