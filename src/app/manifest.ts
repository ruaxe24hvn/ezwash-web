import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.brandName,
    short_name: SITE_CONFIG.brandName,
    description:
      "Hệ sinh thái làm sạch tự động 24/7: Rửa xe 24h, Giặt sấy tự động và sản phẩm Tẩy rửa, Nước rửa & Nước giặt của Công ty TNHH EZ Wash.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#001C48",
    icons: [
      {
        src: SITE_CONFIG.images.logo,
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
