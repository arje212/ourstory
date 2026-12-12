import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Check, Loader2, Plus, Trash2 } from "lucide-react";
import MediaField from "./MediaField";

const inputClass =
  "w-full rounded-lg border border-burgundy/15 bg-warmwhite px-3 py-2 text-sm text-burgundy outline-none transition-colors placeholder:text-burgundy/30 focus:border-gold";

function Field({ field, value, onChange }) {
  if (field.type === "image" || field.type === "audio") {
    return (
      <MediaField
        value={value || ""}
        onChange={onChange}
        accept={field.type === "audio" ? "audio/*" : "image/*"}
      />
    );
  }
  if (field.type === "textarea") {
    return (
      <textarea
        rows={4}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={field.placeholder}
        className={`${inputClass} resize-y leading-relaxed`}
      />
    );
  }
  return (
    <input
      type={field.type === "date" ? "date" : "text"}
      value={value || ""}
      onChange={(event) => onChange(event.target.value)}
      placeholder={field.placeholder}
      className={inputClass}
    />
  );
}

function ItemCard({ entityName, item, fields, onSaved }) {
  const [draft, setDraft] = useState(item);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (key, value) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const save = async () => {
    setSaving(true);
    try {
      const payload = {};
      fields.forEach((field) => {
        payload[field.key] = draft[field.key] ?? "";
      });
      await base44.entities[entityName].update(item.id, payload);
      setSaved(true);
      onSaved?.();
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm("Delete this permanently?")) return;
    await base44.entities[entityName].delete(item.id);
    onSaved?.();
  };

  return (
    <div className="rounded-xl border border-burgundy/10 bg-cream/50 p-4">
      <div className="space-y-3">
        {fields.map((field) => (
          <div key={field.key}>
            <label className="mb-1 block text-[9px] uppercase tracking-[0.2em] text-burgundy/45">
              {field.label}
            </label>
            <Field field={field} value={draft[field.key]} onChange={(value) => update(field.key, value)} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-warmwhite transition-colors hover:bg-[#3A1F2A] disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
          Save
        </button>
        <button
          type="button"
          onClick={remove}
          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-burgundy/40 transition-colors hover:text-red-600"
        >
          <Trash2 className="h-3 w-3" />
          Delete
        </button>
        {saved && <span className="text-[10px] uppercase tracking-[0.18em] text-green-700">Saved</span>}
      </div>
    </div>
  );
}

export default function ListEditor({ entityName, items, fields, createDefaults, addLabel, onChanged }) {
  const [adding, setAdding] = useState(false);

  const add = async () => {
    setAdding(true);
    try {
      await base44.entities[entityName].create(createDefaults);
      await onChanged();
    } finally {
      setAdding(false);
    }
  };

  return (
    <div>
      <div className="space-y-3">
        {items.length === 0 && (
          <p className="rounded-xl border border-dashed border-burgundy/20 px-4 py-6 text-center text-xs text-burgundy/40">
            Nothing here yet.
          </p>
        )}
        {items.map((item) => (
          <ItemCard
            key={item.id}
            entityName={entityName}
            item={item}
            fields={fields}
            onSaved={onChanged}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={add}
        disabled={adding}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/15 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-burgundy/80 transition-colors hover:bg-gold/25 disabled:opacity-60"
      >
        {adding ? <Loader2 className="h-3 w-3 animate-spin" /> : <Plus className="h-3 w-3" />}
        {addLabel}
      </button>
    </div>
  );
}