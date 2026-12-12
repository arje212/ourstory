import { createServerFn } from "@tanstack/react-start";

const asArray = (value) => (Array.isArray(value) ? value : value?.items || []);

const byOrder = (a, b) => {
  const orderDiff = (a.order ?? 0) - (b.order ?? 0);
  if (orderDiff !== 0) return orderDiff;
  return String(a.created_date || "").localeCompare(String(b.created_date || ""));
};

/**
 * Public read of everything that shapes the experience.
 * Runs with the service role so visitors never hit an access rule, and returns
 * only this content — nothing personal about anyone.
 */
export const getStoryContent = createServerFn({ method: "GET" }).handler(
  async ({ context }) => {
    const db = context.getBase44().asServiceRole;
    const [settings, milestones, letters, gallery] = await Promise.all([
      db.entities.StorySettings.list(),
      db.entities.Milestone.list(),
      db.entities.LoveLetter.list(),
      db.entities.GalleryPhoto.list(),
    ]);

    return {
      settings: asArray(settings)[0] ?? null,
      milestones: [...asArray(milestones)].sort(byOrder),
      letters: [...asArray(letters)].sort(byOrder),
      gallery: [...asArray(gallery)].sort(byOrder),
    };
  },
);