/** @type {import('next').NextConfig} */
const config = {
  images: { remotePatterns: [{ protocol: "https", hostname: "**.supabase.co" }] },
  experimental: { serverActions: { bodySizeLimit: "25mb" } },
  // Obra em 3D do TCC (arquivos estáticos em public/osipova). Fica em /osipova e fora do Google.
  // Protótipo do app I'Club (build estático em public/iclub). As telas do app (/iclub/inicio etc.)
  // caem no index.html; os arquivos de public/iclub são servidos antes destas regras.
  // App de teste do IPES (página única em public/ipes). Fica em /ipes e fora do Google.
  // Achado (proposta de rebranding do Mercado Mais Barato, página única em public/achado). Fica em /achado e fora do Google.
  // Survival or Dice, o RPG do Zito (app estático em public/zito + rotas /api/zito). Fica em /zito e fora do Google.
  // Rumble Club (caixinha da viagem pela América do Sul, página única em public/theclub). Fica em /theclub e fora do Google.
  // Fale Libras (app estático em public/falelibras, gerado por falelibras-src/). Fica em /falelibras e fora do Google.
  // Em alto e bom tom (gerador de peças do trabalho final sobre Gilmar de Carvalho, página única em public/altoebomtom). Fica em /altoebomtom e fora do Google.
  async rewrites() {
    return [
      { source: "/osipova", destination: "/osipova/index.html" },
      { source: "/iclub", destination: "/iclub/index.html" },
      { source: "/iclub/:path*", destination: "/iclub/index.html" },
      { source: "/ipes", destination: "/ipes/index.html" },
      { source: "/achado", destination: "/achado/index.html" },
      { source: "/zito", destination: "/zito/index.html" },
      { source: "/theclub", destination: "/theclub/index.html" },
      { source: "/falelibras", destination: "/falelibras/index.html" },
      { source: "/falelibras/revisao", destination: "/falelibras/revisao/index.html" },
      { source: "/falelibras/comunidade", destination: "/falelibras/comunidade/index.html" },
      // Base Future (evento do William Bermejo): /base = celular da plateia, /basefutureadmin = palco/telão.
      { source: "/base", destination: "/base/index.html" },
      { source: "/basefutureadmin", destination: "/basefutureadmin/index.html" },
      // BASE Use (redesign da página MCA da Base Educação, página única em public/baseuse). Fica em /baseuse e fora do Google.
      { source: "/baseuse", destination: "/baseuse/index.html" },
      { source: "/altoebomtom", destination: "/altoebomtom/index.html" },
    ];
  },
  // Página da MotaSat: o endereço oficial é /motasat. O antigo e a grafia com "o" levam para ele.
  async redirects() {
    return [
      { source: "/mota-macedo", destination: "/motasat", permanent: true },
      { source: "/motosat", destination: "/motasat", permanent: true },
    ];
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/osipova/:path*", headers: noindex },
      { source: "/iclub/:path*", headers: noindex },
      { source: "/ipes/:path*", headers: noindex },
      { source: "/achado", headers: noindex },
      { source: "/achado/:path*", headers: noindex },
      { source: "/zito", headers: noindex },
      { source: "/zito/:path*", headers: noindex },
      { source: "/theclub", headers: noindex },
      { source: "/theclub/:path*", headers: noindex },
      { source: "/falelibras", headers: noindex },
      { source: "/falelibras/:path*", headers: noindex },
      { source: "/base", headers: noindex },
      { source: "/base/:path*", headers: noindex },
      { source: "/basefutureadmin", headers: noindex },
      { source: "/basefutureadmin/:path*", headers: noindex },
      { source: "/baseuse", headers: noindex },
      { source: "/baseuse/:path*", headers: noindex },
      { source: "/altoebomtom", headers: noindex },
      { source: "/altoebomtom/:path*", headers: noindex },
      // o microfone só pode ser pedido por esta página (e nunca por iframes de terceiros)
      { source: "/falelibras", headers: [{ key: "Permissions-Policy", value: "microphone=(self)" }] },
    ];
  },
};

export default config;
