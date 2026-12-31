import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.colinbaillie.com" },
    { url: "https://www.colinbaillie.com/discius" },
  ];
}
