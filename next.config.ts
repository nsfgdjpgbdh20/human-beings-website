import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 問い合わせはトップのフォームにまとめた。以前のリンクから来た人もそこへ送る
  async redirects() {
    return [{ source: '/contact', destination: '/#contact', permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.st-note.com',
      },
      {
        protocol: 'https',
        hostname: '*.note.com',
      },
      {
        protocol: 'https',
        hostname: 'note.com',
      },
    ],
  },
};

export default nextConfig;
