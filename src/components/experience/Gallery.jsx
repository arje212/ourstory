import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { shortDateLabel } from "@/lib/time";

const EASE = [0.22, 1, 0.36, 1];
const ROTATIONS = ["-1.4deg", "1.1deg", "-0.7deg", "1.6deg", "-1.1deg", "0.8deg"];

export default function Gallery({ story, isAdmin }) {
  const [active, setActive] = useState(null);
  const items = story.gallery;

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((index) => (index + 1) % items.length);
      if (event.key === "ArrowLeft") setActive((index) => (index - 1 + items.length) % items.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, items.length]);

  const current = active === null ? null : items[active];

  return (
    <section id="memories" className="relative bg-background px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-widest-xl text-burgundy/40">
              The scrapbook
            </p>
            <h2 className="mt-4 font-heading text-4xl leading-tight text-burgundy sm:text-5xl">
              Our memories
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-burgundy/55">
            Little squares of a life we keep building, one photo at a time.
          </p>
        </div>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 sm:gap-6 [&>*]:mb-4 sm:[&>*]:mb-6">
          {items.map((item, index) => (
            <motion.button
              key={item.key || index}
              type="button"
              onClick={() => setActive(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (index % 3) * 0.06, ease: EASE }}
              whileHover={{ scale: 1.02, rotate: 0 }}
              style={{ rotate: ROTATIONS[index % ROTATIONS.length] }}
              className="block w-full break-inside-avoid rounded-[4px] bg-warmwhite p-2.5 pb-11 text-left shadow-[0_20px_50px_-34px_rgba(84,44,58,0.9)] transition-shadow hover:shadow-[0_26px_60px_-30px_rgba(84,44,58,0.75)]"
            >
              <div className="relative overflow-hidden rounded-[2px]">
                {item.photoUrl ? (
                  <Image
                    src={item.photoUrl}
                    alt={item.caption || "Our memory"}
                    className={`w-full film ${index % 3 === 1 ? "aspect-[4/5]" : index % 3 === 2 ? "aspect-square" : "aspect-[5/6]"}`}
                    fittingType={item.placeholder ? "fill" : "fit"}
                  />
                ) : (
                  <div
                    className={`relative flex w-full items-center justify-center overflow-hidden bg-[linear-gradient(155deg,#F8F0E5,#F2D6D0_58%,#E9BFC5)] ${
                      index % 3 === 1 ? "aspect-[4/5]" : index % 3 === 2 ? "aspect-square" : "aspect-[5/6]"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2 text-burgundy/35">
                      <Heart className="h-5 w-5" strokeWidth={1.2} />
                      <span className="font-hand text-lg">our photo</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute inset-x-0 bottom-3 px-3 text-center">
                <p className="truncate font-hand text-lg text-burgundy/70">
                  {item.caption || "add a caption"}
                </p>
                {item.date && (
                  <p className="text-[9px] uppercase tracking-[0.2em] text-burgundy/30">
                    {shortDateLabel(item.date)}
                  </p>
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {isAdmin && items.some((item) => item.placeholder) && (
          <p className="mt-8 text-center text-[10px] uppercase tracking-[0.24em] text-burgundy/35">
            These are empty frames waiting for your photos
          </p>
        )}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[75] flex flex-col items-center justify-center bg-[#1C1016]/92 px-4 py-16 backdrop-blur"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close photo"
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-[#F2D6D0]/25 text-[#F2D6D0]/70 transition-colors hover:text-[#FFFDFC]"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              key={current.key || active}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-full w-full max-w-2xl rounded-[6px] bg-warmwhite p-3 pb-12 shadow-2xl"
            >
              {current.photoUrl ? (
                <Image
                  src={current.photoUrl}
                  alt={current.caption || "Our memory"}
                  className="max-h-[68vh] w-full rounded-[2px]"
                  fittingType="fit"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[2px] bg-[linear-gradient(150deg,#F8F0E5,#F2D6D0_58%,#E9BFC5)]">
                  <span className="font-hand text-2xl text-burgundy/45">our photo</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-3 px-4 text-center">
                <p className="font-hand text-xl text-burgundy/75">
                  {current.caption || "add a caption"}
                </p>
              </div>
            </motion.div>

            {items.length > 1 && (
              <div className="mt-6 flex items-center gap-6 text-[#F2D6D0]/70">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActive((index) => (index - 1 + items.length) % items.length);
                  }}
                  aria-label="Previous photo"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#F2D6D0]/25 transition-colors hover:text-[#FFFDFC]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-[10px] uppercase tracking-[0.3em]">
                  {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActive((index) => (index + 1) % items.length);
                  }}
                  aria-label="Next photo"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#F2D6D0]/25 transition-colors hover:text-[#FFFDFC]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}