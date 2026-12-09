import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: content.pt.metadata.title,
  description: content.pt.metadata.description,
  alternates: { canonical: "/pt/", languages: { en: "/", "pt-BR": "/pt/" } },
  openGraph: { locale: "pt_BR" },
  other: { "content-language": "pt-BR" },
};

export default function PortugueseHomePage() { return <PortfolioPage locale="pt" />; }
