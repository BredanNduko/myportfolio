import { profile } from "@/data/profile";

type Page = { title: string; description: string; path: string; image?: string };

export function seo({ title, description, path, image = "/og.png" }: Page) {
  const url = `${profile.siteUrl}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: `${profile.siteUrl}${image}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
