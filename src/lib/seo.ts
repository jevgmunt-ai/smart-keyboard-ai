// Site address used for canonical links and og:url. Fixed value, never derived from the request.
export const SITE_URL = "https://smart-keyboard-ai.lovable.app";

type PageMeta = { title: string; description: string; path: string };

/** Head tags for one page: its own title, description, canonical link and share preview. */
export function pageHead({ title, description, path }: PageMeta) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
