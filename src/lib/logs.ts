import { getCollection } from "astro:content";

export async function getPublishedLogs() {
  const logs = await getCollection("logs", ({ data }) => !data.draft);
  return logs.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
