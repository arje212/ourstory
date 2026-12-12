export const env = {};

export function waitUntil(promise) {
  Promise.resolve(promise).catch((error) => {
    console.error("Vercel background task failed", error);
  });
}
