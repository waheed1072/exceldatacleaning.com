/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // The admin editor is a plain HTML page in public/admin/.
  async rewrites() {
    return [{ source: "/admin/", destination: "/admin/index.html" }];
  },
};
export default nextConfig;
