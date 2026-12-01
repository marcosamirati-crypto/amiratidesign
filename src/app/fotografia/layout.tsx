import type { Metadata, Viewport } from "next";
import "@/styles/fotografia.css";

// O portfólio de fotografia vive fora do grupo (site): sem cabeçalho, rodapé, cursor ou botão de WhatsApp.
// Fundo branco: aqui quem tem cor são as fotos.
const title = "Fotografia — Portfólio do Amirati";
const description = "Fortaleza, 2025 — 2026. Praia, pedra, mar e gente, numa câmera pequena que carimba a data no canto.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/fotografia" },
  openGraph: {
    type: "website",
    siteName: "Portfólio do Amirati",
    title,
    description,
    locale: "pt_BR",
    url: "/fotografia",
    images: [{ url: "/fotografia/0501-1920.webp", width: 1920, height: 1080, alt: "Mar verde e um navio encalhado no horizonte" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/fotografia/0501-1920.webp"] },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function FotografiaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
