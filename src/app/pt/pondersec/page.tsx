import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";

export const metadata: Metadata = {
  title: "PonderSec — Case Study Técnico e de Pesquisa",
  description: "Case study transparente de um protótipo colaborativo de LLM-as-a-judge para avaliação de respostas de cibersegurança.",
  alternates: { canonical: "/pt/pondersec/", languages: { en: "/pondersec/", "pt-BR": "/pt/pondersec/" } },
  openGraph: { locale: "pt_BR" },
  other: { "content-language": "pt-BR" },
};
export default function PonderSecPortuguesePage() { return <CaseStudy locale="pt" />; }
