import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import CursorEffect from "@/components/CursorEffect";
import ScrollExperience from "@/components/ScrollExperience";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <CursorEffect />
      <ScrollExperience />
      <Navigation />
      <main>{children}</main>
      <Footer />
      <ChatBot />
    </>
  );
}
