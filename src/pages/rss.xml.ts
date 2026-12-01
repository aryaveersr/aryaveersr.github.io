import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET = (async ({ site = "" }) => {
  const blog = await getCollection("blog");

  return rss({
    title: "aryaveersr's blog",
    description:
      "My thoughts on various topics and interesting tidbits I feel like sharing.",
    site,
    items: blog.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date_published,
      link: `/blog/${post.id}`,
    })),
  });
}) satisfies APIRoute;
