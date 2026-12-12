import { motion } from "framer-motion";
import Reveal from "./Reveal";

const BOUNDS = { lonMin: 104, lonMax: 131, latMin: 3, latMax: 32 };

const project = (lat, lon) => ({
  x: ((lon - BOUNDS.lonMin) / (BOUNDS.lonMax - BOUNDS.lonMin)) * 760 + 20,
  y: ((BOUNDS.latMax - lat) / (BOUNDS.latMax - BOUNDS.latMin)) * 360 + 20,
});

function distanceKm(a, b) {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export default function DistanceSection({ story }) {
  const ph = story.places.ph;
  const tw = story.places.tw;
  const from = project(ph.lat, ph.lon);
  const to = project(tw.lat, tw.lon);
  const midY = (from.y + to.y) / 2;
  const route = `M ${from.x} ${from.y} C ${from.x - 96} ${midY + 34}, ${to.x + 96} ${midY - 34}, ${to.x} ${to.y}`;
  const km = distanceKm(ph, tw);

  return (
    <section
      id="distance"
      className="relative overflow-hidden bg-[radial-gradient(120%_120%_at_50%_0%,#4A2936_0%,#2A1720_55%,#1C1016_100%)] px-6 py-24 text-[#F8F0E5] sm:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#E4C58A]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest-xl text-[#E4C58A]/70">
            Philippines × Taiwan
          </p>
          <h2 className="mt-4 font-heading text-4xl leading-tight text-[#FFFDFC] sm:text-5xl">
            {story.words.distanceQuote}
          </h2>
        </div>

        <Reveal className="mt-14">
          <div className="relative rounded-[22px] border border-[#E4C58A]/20 bg-[#FFFDFC]/[0.03] p-4 backdrop-blur-sm sm:p-8">
            <svg viewBox="0 0 800 400" className="h-auto w-full" role="img" aria-label="A route between Manila and Taipei">
              <defs>
                <pattern id="dot-grid" width="26" height="26" patternUnits="userSpaceOnUse">
                  <circle cx="1.4" cy="1.4" r="1.1" fill="#F8F0E5" opacity="0.12" />
                </pattern>
                <radialGradient id="marker-glow">
                  <stop offset="0%" stopColor="#E4C58A" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#E4C58A" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="route-line" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E4C58A" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#E9BFC5" stopOpacity="0.75" />
                </linearGradient>
              </defs>

              <rect width="800" height="400" fill="url(#dot-grid)" />

              <path id="love-route" d={route} fill="none" stroke="url(#route-line)" strokeWidth="1.4" strokeDasharray="5 7">
                <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="6s" repeatCount="indefinite" />
              </path>

              <g>
                <circle cx={from.x} cy={from.y} r="30" fill="url(#marker-glow)" />
                <circle cx={from.x} cy={from.y} r="4.5" fill="#E4C58A" />
                <circle cx={from.x} cy={from.y} r="10" fill="none" stroke="#E4C58A" strokeWidth="0.8" opacity="0.55" />
                <text x={from.x + 18} y={from.y + 5} fill="#F8F0E5" fontSize="13" fontFamily="Cormorant Garamond, serif" letterSpacing="2">
                  MANILA
                </text>
                <text x={from.x + 18} y={from.y + 22} fill="#F2D6D0" fontSize="10" opacity="0.55" letterSpacing="3">
                  PHILIPPINES
                </text>
              </g>

              <g>
                <circle cx={to.x} cy={to.y} r="30" fill="url(#marker-glow)" />
                <circle cx={to.x} cy={to.y} r="4.5" fill="#E9BFC5" />
                <circle cx={to.x} cy={to.y} r="10" fill="none" stroke="#E9BFC5" strokeWidth="0.8" opacity="0.55" />
                <text x={to.x + 18} y={to.y + 5} fill="#F8F0E5" fontSize="13" fontFamily="Cormorant Garamond, serif" letterSpacing="2">
                  TAIPEI
                </text>
                <text x={to.x + 18} y={to.y + 22} fill="#F2D6D0" fontSize="10" opacity="0.55" letterSpacing="3">
                  TAIWAN
                </text>
              </g>

              <g>
                <path d="M0 -7 L5 5 L0 2.5 L-5 5 Z" fill="#FFFDFC" opacity="0.95" />
                <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                  <mpath href="#love-route" />
                </animateMotion>
              </g>
            </svg>

            <div className="mt-2 flex flex-col items-center gap-1 border-t border-[#E4C58A]/15 pt-5 text-center">
              <p className="font-heading text-2xl text-[#FFFDFC]">
                {km.toLocaleString("en-US")} km
              </p>
              <p className="text-[9px] uppercase tracking-[0.28em] text-[#F2D6D0]/45">
                As the crow flies · {ph.city} to {tw.city}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mx-auto max-w-lg text-sm leading-relaxed text-[#F2D6D0]/60"
          >
            The same moon, the same sea, the same eight o'clock. Somewhere over that line is
            a version of tonight where we are in the same room, arguing over whose lola makes
            the better adobo.
          </motion.p>
        </Reveal>
      </div>
    </section>
  );
}