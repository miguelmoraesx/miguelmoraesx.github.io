import { PortfolioPage } from "@/components/portfolio-page";
import type { Metadata } from "next";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: content.en.metadata.title,
  description: content.en.metadata.description,
  alternates: { canonical: "/", languages: { en: "/", "pt-BR": "/pt/" } },
};

export default function HomePage() {
  return <PortfolioPage locale="en" />;
}
