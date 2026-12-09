import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download CV",
  description: "Baixe meu currículo otimizado para ATS em PDF e DOCX",
  robots: { index: false, follow: true },
};

import CVPageClient from "./CVPageClient";

export default function CVPage() {
  return <CVPageClient />;
}