import type { ReactNode } from "react";

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return <><script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='pt-BR'" }} />{children}</>;
}
