import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://gabrielulick.com.br";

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