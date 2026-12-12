import { useEffect, useState } from "react";
import { defaultStory } from "@/content/story";
import { getStoryContent } from "@/lib/server-fns";

const pick = (value, fallback) => {
  const text = typeof value === "string" ? value.trim() : value;
  return text ? value : fallback;
};

function buildStory(data) {
  if (!data) return defaultStory;
  const s = data.settings || {};
  const words = defaultStory.words;

  const milestones = (data.milestones || [])
    .filter((item) => item && (item.title || item.description))
    .map((item, index) => ({
      key: item.id || `m-${index}`,
      date: item.date || "",
      title: item.title || "Untitled memory",
      description: item.description || "",
      photoUrl:
        item.photoUrl ||
        defaultStory.milestones.find(
          (milestone) => milestone.title.toLowerCase() === (item.title || "").toLowerCase(),
        )?.photoUrl ||
        "",
      videoUrl: item.videoUrl || "",
      placeholder: false,
    }));

  const letters = (data.letters || [])
    .filter((item) => item && item.title)
    .map((item, index) => ({
      key: item.id || `l-${index}`,
      title: item.title,
      note: item.note || "",
      body: item.body || "",
      placeholder: false,
    }));

  const gallery = (data.gallery || [])
    .filter((item) => item && (item.photoUrl || item.caption))
    .map((item, index) => ({
      key: item.id || `g-${index}`,
      photoUrl: item.photoUrl || "",
      caption: item.caption || "",
      date: item.date || "",
      videoUrl: item.videoUrl || "",
      placeholder: false,
    }));
  const savedGalleryUrls = new Set(gallery.map((item) => item.photoUrl));
  const bundledGallery = defaultStory.gallery.filter(
    (item) => item.photoUrl && !savedGalleryUrls.has(item.photoUrl),
  );
  gallery.unshift(...bundledGallery);

  return {
    couple: {
      myName: pick(s.myName, defaultStory.couple.myName),
      herName: pick(s.herName, defaultStory.couple.herName),
      myNickname: pick(s.myNickname, defaultStory.couple.myNickname),
      herNickname: pick(s.herNickname, defaultStory.couple.herNickname),
    },
    dates: {
      startDate: s.startDate || "",
      reunionDate: s.reunionDate || "",
      reunionLabel: pick(s.reunionLabel, defaultStory.dates.reunionLabel),
    },
    media: {
      couplePhotoUrl: s.couplePhotoUrl || defaultStory.media.couplePhotoUrl,
      musicTitle: pick(s.musicTitle, defaultStory.media.musicTitle),
      musicUrl: s.musicUrl || defaultStory.media.musicUrl,
      videoMessageUrl: s.videoMessageUrl || "",
    },
    words: {
      greeting: pick(s.greeting, words.greeting),
      openingLetter: pick(s.openingLetter, words.openingLetter),
      openingSignoff: pick(s.openingSignoff, words.openingSignoff),
      heroHeadline: pick(s.heroHeadline, words.heroHeadline),
      heroSubline: pick(s.heroSubline, words.heroSubline),
      tagalogLine: pick(s.tagalogLine, words.tagalogLine),
      distanceQuote: pick(s.distanceQuote, words.distanceQuote),
      closingLine: pick(s.closingLine, words.closingLine),
      finaleMessage: pick(s.finaleMessage, words.finaleMessage),
      finalLine: pick(s.finalLine, words.finalLine),
      surpriseMessage: pick(s.surpriseMessage, words.surpriseMessage),
    },
    milestones: milestones.length ? milestones : defaultStory.milestones,
    letters: letters.length ? letters : defaultStory.letters,
    gallery: gallery.length ? gallery : defaultStory.gallery,
    places: defaultStory.places,
  };
}

/**
 * Story content: the defaults render immediately, then the saved content
 * (if any) replaces them. A failed fetch simply keeps the defaults.
 */
export function useStory() {
  const [story, setStory] = useState(defaultStory);

  useEffect(() => {
    let alive = true;
    getStoryContent()
      .then((data) => {
        if (alive) setStory(buildStory(data));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return story;
}

export default useStory;