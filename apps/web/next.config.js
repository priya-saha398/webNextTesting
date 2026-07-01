/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@repo/components",
    "@repo/fonts",
    "@repo/hooks",
    "@repo/lib",
    "@repo/ui",
  ],
};

export default nextConfig;
