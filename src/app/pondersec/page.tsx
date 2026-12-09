import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";

export const metadata: Metadata = {
  title: "PonderSec — Technical & Research Case Study",
  description: "A transparent case study of a collaborative LLM-as-a-judge prototype for evaluating cybersecurity answers.",
  alternates: { canonical: "/pondersec/", languages: { en: "/pondersec/", "pt-BR": "/pt/pondersec/" } },
};
export default function PonderSecPage() { return <CaseStudy locale="en" />; }
