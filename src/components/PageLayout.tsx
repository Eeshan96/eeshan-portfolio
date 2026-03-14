import { ReactNode } from "react";
import StickyHeader from "./StickyHeader";
import FooterSection from "./FooterSection";
import AnimatedBackground from "./AnimatedBackground";
interface PageLayoutProps {
  children: ReactNode;
}

const PageLayout = ({ children }: PageLayoutProps) => {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground antialiased">
      <AnimatedBackground />
      <StickyHeader />
      <main className="flex-1">{children}</main>
      <FooterSection />
    </div>
  );
};

export default PageLayout;
