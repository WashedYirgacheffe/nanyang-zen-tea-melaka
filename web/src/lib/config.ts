export const SITE_CONFIG = {
  cfApiBase: (process.env.NEXT_PUBLIC_CF_API_BASE || "").replace(/\/$/, ""),
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "",
  r2MediaBase: (process.env.NEXT_PUBLIC_R2_MEDIA_BASE || "").replace(/\/$/, ""),
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "60120000000").replace(/\D/g, ""),
  address: {
    zh: "马来西亚马六甲鸡场街世遗核心区（青云亭与郑和文化馆旁 · 一楼能仁素食楼上）",
    en: "Jonker Street UNESCO Heritage Zone, near Cheng Hoon Teng Temple & Cheng Ho Cultural Museum, 75200 Melaka, Malaysia",
    grabCopy: "Cheng Hoon Teng Temple / Jonker Street Heritage Zone, 75200 Melaka, Malaysia",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Cheng+Hoon+Teng+Temple+Melaka+Malaysia",
  },
  hours: {
    zh: "周二至周日 10:00 - 18:00（周一静修整理，敬请提前预约）",
    en: "Tue - Sun, 10:00 - 18:00 (Closed Mon; advance booking recommended)",
  },
};

export function mediaUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (SITE_CONFIG.r2MediaBase) {
    return `${SITE_CONFIG.r2MediaBase}${cleanPath}`;
  }
  return cleanPath;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
