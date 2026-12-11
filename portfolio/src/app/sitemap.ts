import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-three-beta-p6hkmwedk9.vercel.app";

  const routes = [
    "",
    "#about",
    "#experience",
    "#projects",
    "#skills",
    "#certifications",
    "#contact",
    "/cv",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}