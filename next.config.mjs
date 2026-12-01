/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/", destination: "/shop/index.html", permanent: false }
    ];
  }
};

export default nextConfig;
