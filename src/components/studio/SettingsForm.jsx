import MediaField from "./MediaField";

const inputClass =
  "w-full rounded-lg border border-burgundy/15 bg-warmwhite px-3 py-2 text-sm text-burgundy outline-none transition-colors placeholder:text-burgundy/30 focus:border-gold";

function Row({ label, hint, children }) {
  return (
    <div>
      <label className="mb-1 block text-[9px] uppercase tracking-[0.2em] text-burgundy/45">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-[10px] text-burgundy/35">{hint}</p>}
    </div>
  );
}

export default function SettingsForm({ draft, onChange, onSave, saving, saved }) {
  const set = (key) => (event) => onChange(key, event.target.value);

  return (
    <div className="space-y-10">
      <section>
        <h3 className="font-heading text-xl text-burgundy">The two of you</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Row label="Your name">
            <input className={inputClass} value={draft.myName || ""} onChange={set("myName")} placeholder="Your name" />
          </Row>
          <Row label="Her name">
            <input className={inputClass} value={draft.herName || ""} onChange={set("herName")} placeholder="Her name" />
          </Row>
          <Row label="Your nickname for her">
            <input className={inputClass} value={draft.herNickname || ""} onChange={set("herNickname")} placeholder="e.g. Love" />
          </Row>
          <Row label="Your nickname">
            <input className={inputClass} value={draft.myNickname || ""} onChange={set("myNickname")} placeholder="e.g. Yours" />
          </Row>
          <Row label="The day you became us" hint="Leave empty until you know the real date.">
            <input type="date" className={inputClass} value={draft.startDate || ""} onChange={set("startDate")} />
          </Row>
          <Row label="Next time you see each other" hint="Powers the countdown on the dashboard.">
            <input type="date" className={inputClass} value={draft.reunionDate || ""} onChange={set("reunionDate")} />
          </Row>
          <Row label="What to call that reunion">
            <input className={inputClass} value={draft.reunionLabel || ""} onChange={set("reunionLabel")} placeholder="Our next reunion" />
          </Row>
        </div>
      </section>

      <section>
        <h3 className="font-heading text-xl text-burgundy">Photos, music & video</h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Row label="Our photo (hero)" hint="Shown in the big polaroid at the top.">
            <MediaField value={draft.couplePhotoUrl || ""} onChange={(value) => onChange("couplePhotoUrl", value)} />
          </Row>
          <Row label="Song title">
            <input className={inputClass} value={draft.musicTitle || ""} onChange={set("musicTitle")} placeholder="Our song" />
          </Row>
          <Row label="Song file" hint="Upload an MP3 you own the rights to.">
            <MediaField
              value={draft.musicUrl || ""}
              onChange={(value) => onChange("musicUrl", value)}
              accept="audio/*"
            />
          </Row>
          <Row label="Video message link" hint="A YouTube, Drive or MP4 link for the finale.">
            <input className={inputClass} value={draft.videoMessageUrl || ""} onChange={set("videoMessageUrl")} placeholder="https://" />
          </Row>
        </div>
      </section>

      <section>
        <h3 className="font-heading text-xl text-burgundy">The words</h3>
        <div className="mt-4 space-y-4">
          <Row label="Opening greeting">
            <input className={inputClass} value={draft.greeting || ""} onChange={set("greeting")} placeholder="Hey, my love..." />
          </Row>
          <Row label="The opening letter" hint="Separate paragraphs with a blank line.">
            <textarea rows={7} className={`${inputClass} leading-relaxed`} value={draft.openingLetter || ""} onChange={set("openingLetter")} />
          </Row>
          <div className="grid gap-4 sm:grid-cols-2">
            <Row label="Sign-off">
              <input className={inputClass} value={draft.openingSignoff || ""} onChange={set("openingSignoff")} placeholder="Always yours" />
            </Row>
            <Row label="Hero headline">
              <input className={inputClass} value={draft.heroHeadline || ""} onChange={set("heroHeadline")} />
            </Row>
          </div>
          <Row label="Hero subline">
            <input className={inputClass} value={draft.heroSubline || ""} onChange={set("heroSubline")} />
          </Row>
          <Row label="Handwritten Tagalog line" hint="Shown small under the two flags.">
            <input className={inputClass} value={draft.tagalogLine || ""} onChange={set("tagalogLine")} placeholder="Kahit gaano kalayo, ikaw pa rin." />
          </Row>
          <Row label="Quote above the map">
            <input className={inputClass} value={draft.distanceQuote || ""} onChange={set("distanceQuote")} />
          </Row>
          <Row label="Line before the surprise button">
            <textarea rows={2} className={`${inputClass} leading-relaxed`} value={draft.closingLine || ""} onChange={set("closingLine")} />
          </Row>
          <Row label="Finale headline">
            <textarea rows={3} className={`${inputClass} leading-relaxed`} value={draft.finaleMessage || ""} onChange={set("finaleMessage")} />
          </Row>
          <Row label="The surprise message" hint="Blank line between paragraphs.">
            <textarea rows={6} className={`${inputClass} leading-relaxed`} value={draft.surpriseMessage || ""} onChange={set("surpriseMessage")} />
          </Row>
          <Row label="Last line">
            <textarea rows={2} className={`${inputClass} leading-relaxed`} value={draft.finalLine || ""} onChange={set("finalLine")} />
          </Row>
        </div>
      </section>

      <div className="sticky bottom-4 flex items-center gap-4 rounded-full border border-burgundy/10 bg-warmwhite/95 px-5 py-3 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="rounded-full bg-burgundy px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] text-warmwhite transition-colors hover:bg-[#3A1F2A] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save everything"}
        </button>
        {saved && <span className="text-[10px] uppercase tracking-[0.2em] text-green-700">Saved</span>}
      </div>
    </div>
  );
}