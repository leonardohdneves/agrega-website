/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // A página Planos passou a se chamar Contratar; links antigos continuam funcionando.
    return [{ source: "/planos", destination: "/contratar", permanent: true }];
  },
};

module.exports = nextConfig;
