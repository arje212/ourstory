import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { getStoryContent } from "@/lib/server-fns";
import SettingsForm from "@/components/studio/SettingsForm";
import ListEditor from "@/components/studio/ListEditor";

export const Route = createFileRoute("/_authed/studio")({
  component: Studio,
});

const TABS = [
  { key: "settings", label: "Us & words" },
  { key: "milestones", label: "Story" },
  { key: "letters", label: "Letters" },
  { key: "gallery", label: "Gallery" },
];

const MILESTONE_FIELDS = [
  { key: "title", label: "Title", type: "text", placeholder: "The day we met" },
  { key: "date", label: "Date", type: "date" },
  { key: "description", label: "What happened", type: "textarea", placeholder: "Tell it the way you'd tell her." },
  { key: "photoUrl", label: "Photo", type: "image" },
  { key: "videoUrl", label: "Video link", type: "text", placeholder: "https://" },
];

const LETTER_FIELDS = [
  { key: "title", label: "When to open it", type: "text", placeholder: "Open when you miss me" },
  { key: "note", label: "Small note under the title", type: "text", placeholder: "for the nights the bed feels too wide" },
  { key: "body", label: "The letter", type: "textarea", placeholder: "Write it like you're talking to her." },
];

const GALLERY_FIELDS = [
  { key: "photoUrl", label: "Photo", type: "image" },
  { key: "caption", label: "Caption", type: "text", placeholder: "that Sunday in the rain" },
  { key: "date", label: "Date", type: "date" },
  { key: "videoUrl", label: "Video link (optional)", type: "text", placeholder: "https://" },
];

function Studio() {
  const { user } = Route.useRouteContext();
  const [loading, setLoading] = useState(true);
  const [raw, setRaw] = useState({ settings: null, milestones: [], letters: [], gallery: [] });
  const [draft, setDraft] = useState({});
  const [tab, setTab] = useState("settings");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const load = async () => {
    const data = await getStoryContent();
    setRaw(data);
    setDraft(data.settings || {});
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    setSaving(true);
    setSaved(false);
    try {
      const payload = { ...draft };
      ["id", "created_date", "updated_date", "created_by", "created_by_id"].forEach((key) => {
        delete payload[key];
      });
      if (raw.settings?.id) {
        await base44.entities.StorySettings.update(raw.settings.id, payload);
      } else {
        await base44.entities.StorySettings.create(payload);
      }
      await load();
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const isAdmin = user?.role === "admin";

  return (
    <div className="min-h-screen bg-background px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-burgundy/45 transition-colors hover:text-burgundy"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to the site
        </Link>

        <h1 className="mt-6 font-heading text-4xl text-burgundy">The studio</h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-burgundy/55">
          Everything personal lives here. Save a change and it appears on the site right away.
        </p>

        {!isAdmin ? (
          <div className="mt-10 rounded-xl border border-burgundy/15 bg-warmwhite p-6">
            <p className="text-sm text-burgundy/70">
              Only the site's admin can edit these pages. Ask the site owner to give your
              account the admin role.
            </p>
          </div>
        ) : loading ? (
          <div className="mt-16 flex justify-center text-burgundy/40">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap gap-2">
              {TABS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    tab === item.key
                      ? "bg-burgundy text-warmwhite"
                      : "border border-burgundy/15 text-burgundy/55 hover:border-burgundy/35 hover:text-burgundy"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-8">
              {tab === "settings" && (
                <SettingsForm
                  draft={draft}
                  onChange={(key, value) => {
                    setDraft((current) => ({ ...current, [key]: value }));
                    setSaved(false);
                  }}
                  onSave={save}
                  saving={saving}
                  saved={saved}
                />
              )}

              {tab === "milestones" && (
                <ListEditor
                  entityName="Milestone"
                  items={raw.milestones}
                  fields={MILESTONE_FIELDS}
                  createDefaults={{ title: "A new memory", order: raw.milestones.length }}
                  addLabel="Add a memory"
                  onChanged={load}
                />
              )}

              {tab === "letters" && (
                <ListEditor
                  entityName="LoveLetter"
                  items={raw.letters}
                  fields={LETTER_FIELDS}
                  createDefaults={{ title: "Open when ...", order: raw.letters.length }}
                  addLabel="Add a letter"
                  onChanged={load}
                />
              )}

              {tab === "gallery" && (
                <ListEditor
                  entityName="GalleryPhoto"
                  items={raw.gallery}
                  fields={GALLERY_FIELDS}
                  createDefaults={{ order: raw.gallery.length }}
                  addLabel="Add a photo"
                  onChanged={load}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}