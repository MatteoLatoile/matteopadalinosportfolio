import { SiteNav } from "@/components/site-nav";
import { MotionProvider } from "@/components/motion-provider";
import type { ReactNode } from "react";

export default function InteriorLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav hideOnHero={false} />
      <main id="contenu" className="relative z-10 min-h-screen pt-20">{children}</main>
      <MotionProvider />
    </>
  );
}
