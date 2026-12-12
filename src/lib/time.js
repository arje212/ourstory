import {
  addMonths,
  addYears,
  differenceInCalendarDays,
  differenceInMonths,
  differenceInYears,
} from "date-fns";

export const MANILA = "Asia/Manila";
export const TAIPEI = "Asia/Taipei";

const pad = (value) => String(value).padStart(2, "0");

export function zonedParts(date, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
  const parts = formatter
    .formatToParts(date)
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
  return {
    time: `${parts.hour === "24" ? "00" : parts.hour}:${parts.minute}:${parts.second}`,
    clock: `${parts.hour === "24" ? "00" : parts.hour}:${parts.minute}`,
    weekday: parts.weekday,
    dateLabel: `${parts.day} ${parts.month}`,
  };
}

export function offsetMinutes(date, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts = formatter
    .formatToParts(date)
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour) % 24,
    Number(parts.minute),
    Number(parts.second),
  );
  return Math.round((asUtc - date.getTime()) / 60000);
}

export function hourOffsetBetween(date = new Date()) {
  return Math.round((offsetMinutes(date, TAIPEI) - offsetMinutes(date, MANILA)) / 60);
}

// "YYYY-MM-DD" → "12 March 2024" without any timezone shifting
export function formatDateLabel(value) {
  if (!value) return "";
  const [year, month, day] = String(value).split("-").map(Number);
  if (!year || !month || !day) return "";
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function shortDateLabel(value) {
  if (!value) return "";
  const [year, month, day] = String(value).split("-").map(Number);
  if (!year || !month || !day) return "";
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function relationshipDuration(startValue, now = new Date()) {
  if (!startValue) return null;
  const start = new Date(`${startValue}T00:00:00+08:00`);
  if (Number.isNaN(start.getTime())) return null;
  const totalDays = differenceInCalendarDays(now, start);
  if (totalDays < 0) return null;
  const years = differenceInYears(now, start);
  const afterYears = addYears(start, years);
  const months = differenceInMonths(now, afterYears);
  const afterMonths = addMonths(afterYears, months);
  const days = Math.max(0, differenceInCalendarDays(now, afterMonths));
  return { years, months, days, totalDays };
}

export function reunionCountdown(value, now = new Date()) {
  if (!value) return null;
  const target = new Date(`${value}T00:00:00+08:00`);
  if (Number.isNaN(target.getTime())) return null;
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { arrived: false, days, hours, minutes, seconds };
}

export const clockString = (parts) => parts?.time ?? `--:--:--`;

export function countdownString(countdown) {
  if (!countdown) return "";
  return `${countdown.days}d ${pad(countdown.hours)}h ${pad(countdown.minutes)}m ${pad(countdown.seconds)}s`;
}