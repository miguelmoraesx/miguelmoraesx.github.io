import { Resume } from "@/components/resume";
export const metadata = { title: "Résumé · Miguel Moraes", alternates: { canonical: "/resume/" } };
export default function ResumePage() { return <Resume locale="en" />; }
