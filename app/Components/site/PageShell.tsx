import type { ReactNode } from "react";
import { Footer } from "../Footer";
import { Header } from "../Header";

/** Set `darkHero` when the page opens with a dark section, so the menu above it is light. */
export function PageShell({ children, darkHero = false }: { children: ReactNode; darkHero?: boolean }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header darkHero={darkHero} />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
