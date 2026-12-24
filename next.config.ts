
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { API_IMAGE_HOST } from "./src/shared/lib/constants/image-host.constant";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: API_IMAGE_HOST,
        pathname: "/storage/**",
      },
      {
        protocol: "https",
        hostname: API_IMAGE_HOST,
        pathname: "/api/upload/**",
      },
    ],
  },
  typescript: {
  ignoreBuildErrors: true,
},
};

export default withNextIntl(nextConfig);
