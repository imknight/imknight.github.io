import rss from "@astrojs/rss";
import { HOME, SITE } from "@consts";
import { getPublishedLogs } from "@lib/logs";
import { getProducts } from "@lib/products";

type Context = {
  site: string;
};

export async function GET(context: Context) {
  const logs = await getPublishedLogs();
  const products = await getProducts("Live");

  const items = [...logs, ...products].sort(
    (a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf()
  );

  return rss({
    title: SITE.NAME,
    description: HOME.DESCRIPTION,
    site: context.site,
    items: items.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      pubDate: item.data.date,
      link: item.collection === "products" ? item.data.link : `/logs/${item.id}/`,
    })),
  });
}
