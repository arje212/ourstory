import { useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import { Loader2, Upload, X } from "lucide-react";

export default function MediaField({ value, onChange, accept = "image/*", hint }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      onChange(file_url);
    } catch (err) {
      setError("That upload didn't work. Try a smaller file.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-burgundy/15 bg-cream">
          {value && accept.startsWith("image") ? (
            <Image src={value} alt="" className="h-full w-full" fittingType="fill" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[9px] uppercase tracking-[0.15em] text-burgundy/35">
              {value ? "file" : "empty"}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-burgundy/70 transition-colors hover:border-burgundy/45 hover:text-burgundy disabled:opacity-50"
          >
            {busy ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
            {value ? "Replace" : "Upload"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1 rounded-full border border-burgundy/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-burgundy/40 transition-colors hover:text-burgundy/70"
            >
              <X className="h-3 w-3" />
              Remove
            </button>
          )}
        </div>
      </div>
      <input ref={inputRef} type="file" accept={accept} onChange={upload} className="hidden" />
      {hint && !error && <p className="mt-1.5 text-[10px] text-burgundy/35">{hint}</p>}
      {error && <p className="mt-1.5 text-[10px] text-red-600">{error}</p>}
    </div>
  );
}