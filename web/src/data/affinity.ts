import { Locale } from "@/lib/i18n";

export type AffinityCategory = "tea" | "incense" | "books";

export interface AffinityItem {
  id: string;
  category: AffinityCategory;
  image: string;
  zh: {
    name: string;
    subtitle: string;
    origin: string;
    notes: string;
    method: string;
    story: string;
  };
  en: {
    name: string;
    subtitle: string;
    origin: string;
    notes: string;
    method: string;
    story: string;
  };
}

export const AFFINITY_ITEMS: AffinityItem[] = [
  {
    id: "wuyi-rock-oolong",
    category: "tea",
    image: "/images/affinity_rock_tea.jpg",
    zh: {
      name: "武夷古法岩茶结缘罐",
      subtitle: "传统炭焙 · 温润醇厚",
      origin: "福建武夷山正岩产区，由护持师兄依古法炭焙手作分装。",
      notes: "干茶条索紧结，汤色橙红透亮，入口岩韵甘醇，饮后喉韵清凉安神。",
      method: "道场现场免费结缘 · 亦支持登记由义工联系寄送",
      story: "一盏温润老岩茶，最适合南洋雨后或静坐之前温脾暖胃。愿此茶香随有缘人回到日常生活，提醒片刻觉察。",
    },
    en: {
      name: "Wuyi Charcoal-Roasted Oolong",
      subtitle: "Traditional roast · Warm mineral finish",
      origin: "Sourced from Wuyi Mountain, Fujian and hand-packed by sanctuary volunteers.",
      notes: "Clear amber infusion with subtle roasted stone fruit aroma and a calm, grounding finish.",
      method: "Free pickup at Melaka sanctuary or request volunteer delivery",
      story: "Ideal before seated meditation or during quiet tropical afternoons, bringing a moment of mindful stillness into daily life.",
    },
  },
  {
    id: "aged-white-tea",
    category: "tea",
    image: "/images/zen_tea.jpg",
    zh: {
      name: "福鼎陈年老白茶饼",
      subtitle: "自然日光萎凋 · 温和降燥",
      origin: "福建福鼎高山老树白茶，自然陈化五年，适合南洋湿热气候常饮。",
      notes: "枣香与药香交融，茶性平和不伤胃，可焖泡亦适合家庭共饮。",
      method: "道场现场免费结缘 · 限量随缘分享",
      story: "老白茶不揉不炒，顺应自然本性，正如禅修不加造作、如实观照当下身心。",
    },
    en: {
      name: "Aged Fuding White Tea Cake",
      subtitle: "Sun-dried five years · Cooling and gentle",
      origin: "High-mountain white tea from Fuding, Fujian, naturally aged for Melaka's warm climate.",
      notes: "Soft jujube sweetness and herbal calm; gentle on the stomach for daily family brewing.",
      method: "Complimentary sharing at the sanctuary while supplies last",
      story: "Minimally processed and shaped only by sun and time, reflecting effortless awareness in everyday practice.",
    },
  },
  {
    id: "malaysian-agarwood-sticks",
    category: "incense",
    image: "/images/affinity_agarwood_sticks.jpg",
    zh: {
      name: "马来原生沉香天然线香",
      subtitle: "零化学助燃 · 清雅安神",
      origin: "精选马来西亚本土天然沉香木粉，仅以天然楠木皮粘粉调和制香。",
      notes: "烟气细腻微甜，带淡淡草木清凉感，静坐、阅读或睡前燃一支即可安神定气。",
      method: "道场现场免费结缘 · 亦支持登记由义工联系寄送",
      story: "拒绝化学香精与助燃剂，让每一缕升起的沉香都回归大地本真，护持清净静坐空间。",
    },
    en: {
      name: "Pure Malaysian Agarwood Sticks",
      subtitle: "Zero synthetic additives · Calming woodsmoke",
      origin: "Crafted from wild Malaysian agarwood powder bound solely with natural plant bark.",
      notes: "Delicate sweet resinous aroma with cool forest clarity, suited for meditation and reading.",
      method: "Free pickup at Melaka sanctuary or request volunteer delivery",
      story: "Unbleached and free of chemical accelerators, honoring the natural stillness of Malaysian agarwood.",
    },
  },
  {
    id: "seal-incense-set",
    category: "incense",
    image: "/images/incense_ceremony.jpg",
    zh: {
      name: "入门古法打篆随身香具",
      subtitle: "莲花铜篆 · 亲子静心共修",
      origin: "道场定制轻量铜篆、香押与天然沉香香粉小盒，方便在家延续静心功课。",
      notes: "适合家长与孩子在周末共同练习理灰、填粉与起篆，培养沉稳专注力。",
      method: "参与道场香道共修后免费结缘",
      story: "将道场里二十分钟的专注与宁静带回家中书桌，让一炉篆香成为每日安顿身心的温和提醒。",
    },
    en: {
      name: "Home Seal Incense Practice Set",
      subtitle: "Lotus bronze stencil · Family mindfulness",
      origin: "Compact bronze lotus mold, ash press, and pure agarwood powder curated for home practice.",
      notes: "Designed for parents and children to practice steady hands and calm breathing together.",
      method: "Shared freely with participants after an in-person incense session",
      story: "Carries the quiet focus of the sanctuary table back into your home study.",
    },
  },
  {
    id: "bilingual-zen-booklets",
    category: "books",
    image: "/images/affinity_zen_books.jpg",
    zh: {
      name: "中英双语禅修入门读本",
      subtitle: "呼吸观照 · 日常正念指南",
      origin: "由中心义工团队整理编印，兼顾海外华裔青年与英文母语读者。",
      notes: "内容平实清晰，涵盖打坐姿势、呼吸觉察、情绪安顿与亲子共读指引。",
      method: "道场免费赠送 · 支持海外读书会批量结缘",
      story: "响应海外图书馆与读书会需求，以当代平实语言介绍佛陀本怀，让正念智慧跨越语言边界。",
    },
    en: {
      name: "Bilingual Zen Meditation Booklets",
      subtitle: "Breath awareness · Everyday clarity",
      origin: "Compiled and printed by volunteers for English-speaking visitors and overseas youth.",
      notes: "Plain-language guide covering seated posture, mindful breathing, stress relief, and family reading.",
      method: "Free gift at the sanctuary; bulk copies available for reading circles",
      story: "Created to make authentic, non-sectarian Buddhist mindfulness accessible across languages and generations.",
    },
  },
];

export function getLocalizedAffinity(item: AffinityItem, locale: Locale) {
  return item[locale];
}
