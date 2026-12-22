/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    // Área de apresentações: fora do Google (além da meta noindex da página).
    return [{ source: "/apresentacoes/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/apresentacoes", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    // A página Planos passou a se chamar Contratar; links antigos continuam funcionando.
    return [{ source: "/planos", destination: "/contratar", permanent: true }];
  },
};

module.exports = nextConfig;
