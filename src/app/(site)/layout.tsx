import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorLight from "@/components/CursorLight";
import Cursor from "@/components/Cursor";
import WhatsAppFab from "@/components/WhatsAppFab";
import "@/styles/mad.css";
import NavTone from "@/components/kv/NavTone";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <NavTone />
      <main>{children}</main>
      <Footer />
      <CursorLight />
      <Cursor />
      <WhatsAppFab />
    </>
  );
}
