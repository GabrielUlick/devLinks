import { Layers, Star, Code, Globe, Server, Smartphone, Brain } from "lucide-react";
import projects from "@/content/projects/projects";

export const categories = [
  { id: "all", name: "Todos", nameEn: "All", icon: Layers },
  { id: "featured", name: "Destaque", nameEn: "Featured", icon: Star },
  { id: "fullstack", name: "Fullstack", nameEn: "Fullstack", icon: Code },
  { id: "frontend", name: "Frontend", nameEn: "Frontend", icon: Globe },
  { id: "backend", name: "Backend", nameEn: "Backend", icon: Server },
  { id: "mobile", name: "Mobile", nameEn: "Mobile", icon: Smartphone },
  { id: "ai", name: "IA/ML", nameEn: "AI/ML", icon: Brain },
];

export const categoryColors: Record<string, string> = {
  fullstack: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  frontend: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  backend: "bg-green-500/10 text-green-400 border-green-500/20",
  mobile: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  ai: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  featured: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export const localProjectAssets: Record<string, { hero: string; gallery?: string[] }> = {
  "harpia-ecommerce": {
    hero: "/images/projects/harpia/harpia-005.png",
    gallery: Array.from({ length: 11 }, (_, index) =>
      `/images/projects/harpia/harpia-${String(index).padStart(3, "0")}.png`
    ),
  },
  "siad-landing": { hero: "/images/LandingPageSiad.gif" },
  "crud-animal": { hero: "/images/CrudAnimalVideo.gif" },
  "pokemon-listing": { hero: "/images/ListagemPokemonVideo.gif" },
  "cep-api-search": { hero: "/images/BuscadorAPIVideo.gif" },
};

export { projects };