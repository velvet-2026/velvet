import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Энэ нь 'out' хавтсыг үүсгэх тохиргоо юм
  images: {
    unoptimized: true, // Статик экспортод зураг оновчлолыг унтраах хэрэгтэй
  },
};

export default nextConfig;
