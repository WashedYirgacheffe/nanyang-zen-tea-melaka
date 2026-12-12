export type Locale = "zh" | "en";

export const locales: Locale[] = ["zh", "en"];

export function isValidLocale(val: string): val is Locale {
  return val === "zh" || val === "en";
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    affinityTitle: string;
    affinityDescription: string;
  };
  nav: {
    brand: string;
    tea: string;
    incense: string;
    affinity: string;
    venue: string;
    book: string;
    switchLang: string;
    home: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subline: string;
    primaryCta: string;
    secondaryLink: string;
    stageViews: { key: string; label: string; image: string }[];
  };
  mission: {
    title: string;
    items: { title: string; body: string }[];
  };
  chapters: {
    title: string;
    intro: string;
    items: {
      id: string;
      title: string;
      summary: string;
      points: string[];
      image: string;
    }[];
  };
  incense: {
    title: string;
    intro: string;
    steps: { name: string; desc: string }[];
    affinityCta: string;
  };
  affinityPreview: {
    title: string;
    viewAll: string;
    intro: string;
  };
  venue: {
    title: string;
    intro: string;
    walkingTitle: string;
    walkingItems: { place: string; distance: string }[];
    toolsTitle: string;
    openMaps: string;
    copyGrab: string;
    copiedGrab: string;
    whatsappAsk: string;
    hoursLabel: string;
    parkingNote: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  booking: {
    title: string;
    intro: string;
    nameLabel: string;
    namePlaceholder: string;
    guestsLabel: string;
    programLabel: string;
    programs: string[];
    dateLabel: string;
    contactLabel: string;
    contactPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
    whatsappConfirm: string;
    reset: string;
    notice: string;
  };
  closing: {
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  affinity: {
    title: string;
    intro: string;
    tabs: { key: "all" | "tea" | "incense" | "books"; label: string }[];
    originLabel: string;
    notesLabel: string;
    methodLabel: string;
    requestBtn: string;
    drawerTitle: string;
    pickupLabel: string;
    pickupOptions: { value: "onsite" | "mail"; label: string }[];
    nameLabel: string;
    contactLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
    whatsappBtn: string;
    pledge: string;
    backHome: string;
  };
  footer: {
    pledge: string;
    copyright: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  zh: {
    meta: {
      title: "南洋禅茶文化传承中心 · 马六甲世遗公益禅修与茶香空间",
      description:
        "坐落于马来西亚马六甲鸡场街世界文化遗产核心区，纯公益免费开放。以南洋禅茶、马来沉香香道、正念静坐与亲子共修接引海内外有缘众生。",
      affinityTitle: "香与茶公益结缘 · 南洋禅茶文化传承中心",
      affinityDescription:
        "道场严选南洋禅茶、马来原生天然沉香与双语禅修读本，纯公益免费结缘与随喜护持，不作商业售卖。",
    },
    nav: {
      brand: "南洋禅茶文化传承中心",
      tea: "实修章节",
      incense: "马来香道",
      affinity: "香茶结缘",
      venue: "道场导览",
      book: "预约参访",
      switchLang: "EN",
      home: "返回首页",
    },
    hero: {
      headlineLine1: "以茶香入静，",
      headlineLine2: "归本心清凉",
      subline:
        "坐落于马六甲鸡场街青云亭旁，纯公益免费开放。以南洋禅茶、马来沉香打篆与静坐共修，陪伴海内外有缘人安顿身心。",
      primaryCta: "预约公益参访",
      secondaryLink: "浏览香茶结缘",
      stageViews: [
        { key: "facade", label: "鸡场街骑楼外景", image: "/images/venue_facade.jpg" },
        { key: "interior", label: "二楼静修茶席", image: "/images/zen_space_interior.jpg" },
        { key: "temple", label: "明代青云亭邻境", image: "/images/cheng_hoon_teng.jpg" },
      ],
    },
    mission: {
      title: "不立宗派，回归实修的南洋道场",
      items: [
        {
          title: "明代世遗文脉",
          body: "紧邻始建于明代的青云亭与郑和文化馆，周边福建与漳州会馆林立，延续南洋不断层的中华文化根脉。",
        },
        {
          title: "去神秘化实修",
          body: "不谈神通玄学，只以静坐呼吸、一盏清茶与一炉沉香，陪伴现代人舒缓焦虑、回归当下清明。",
        },
        {
          title: "纯公益免费开放",
          body: "全程不设收费门槛，联动一楼居士能仁素食护持修学生活，仅接受大众发心随喜护持。",
        },
      ],
    },
    chapters: {
      title: "三处日常修学，安顿身心",
      intro:
        "在鸡场街的喧嚣之外，推门上二楼，即可进入免费开放的南洋禅意空间。按个人因缘参与品茗、静坐或周末亲子共读。",
      items: [
        {
          id: "tea",
          title: "南洋禅茶共修",
          summary: "承接福建武夷、安溪与南洋数百年海上茶缘，以温润茶汤为方便法门，向本地民众与国际友人敞开清净茶席。",
          points: [
            "日常公益茶席免费预约入席，中英双语文化交流",
            "结合呼吸观照与二十分钟止语品茗，练习当下觉察",
            "公益接待海内外禅修团与各地师兄，联动一楼能仁素食",
          ],
          image: "/images/zen_tea.jpg",
        },
        {
          id: "incense-chapter",
          title: "马来沉香静心",
          summary: "依托马来西亚天然沉香原产地优势，将宋代古法打篆融入公益静心修学，在理灰与填粉之间训练沉稳专注力。",
          points: [
            "纯天然马来沉香原粉，零化学助燃与人工香精",
            "五步打篆仪轨直观易入门，深受国际友人与年轻群体喜爱",
            "燃香静坐二十分钟，感受沉香温润安神之力",
          ],
          image: "/images/incense_ceremony.jpg",
        },
        {
          id: "family",
          title: "海外亲子与双语读书会",
          summary: "发挥海外道场无年龄准入限制的优势，周末免费面向家长与孩子同步开放儿童静心营、香道与经典双语共读。",
          points: [
            "家长禅修与儿童静心营同步开展，避免家庭修学割裂",
            "中英文双语读书会，让当地华裔青年与国际友人轻松走近佛法",
            "免费结缘中心编印的双语禅修入门读本",
          ],
          image: "/images/zen_space_interior.jpg",
        },
      ],
    },
    incense: {
      title: "一炉马来沉香的五步定力练习",
      intro:
        "不需要任何基础，跟着义工完成五步古法打篆，让散乱的思绪随动作慢下来。",
      steps: [
        { name: "理灰", desc: "以香押轻抚白色炉灰，将起伏不平抚至平整如镜，隐喻安顿浮躁心绪。" },
        { name: "置篆", desc: "轻放莲花或祥云铜篆模于炉心，调匀呼吸，让动作回归沉稳细致。" },
        { name: "填粉", desc: "取天然马来沉香细粉逐勺填入篆纹，心无旁骛，训练高度专注力。" },
        { name: "起篆", desc: "双手稳持铜篆垂直提起，完整香印静现灰面，体会松紧适度的平衡。" },
        { name: "闻香", desc: "点燃香首，伴一缕清烟静坐品茗二十分钟，感受沉香温润安神之力。" },
      ],
      affinityCta: "浏览香与茶公益结缘页",
    },
    affinityPreview: {
      title: "道场风物，免费公益结缘",
      viewAll: "查看全部结缘风物",
      intro:
        "中心整理的闽南老茶、马来原生天然沉香与双语禅修读本均不作商业售卖，仅作现场免费结缘或登记由义工联系寄送。",
    },
    venue: {
      title: "马六甲鸡场街世遗步行圈",
      intro:
        "道场位于鸡场街历史区极具辨识度的翠绿转角老骑楼，一楼为居士护持的能仁素食，二楼为公益禅茶与香道静修空间。",
      walkingTitle: "5 分钟世遗黄金步行圈",
      walkingItems: [
        { place: "一楼 · 能仁素食（居士护持）", distance: "0 分钟 · 同楼联动" },
        { place: "郑和文化馆", distance: "步行约 2 分钟" },
        { place: "明代青云亭（世界遗产）", distance: "步行约 3 分钟" },
        { place: "鸡场街主街及福建、漳州会馆", distance: "步行约 3 至 5 分钟" },
      ],
      toolsTitle: "到场指引与交通提示",
      openMaps: "查看区域地图",
      copyGrab: "复制 Grab 叫车地址",
      copiedGrab: "已复制英文地址",
      whatsappAsk: "WhatsApp 联系义工",
      hoursLabel: "公益开放时间",
      parkingNote: "鸡场街周五至周日傍晚实行步行街封路，自驾建议停放于周边公共停车场后步行约 3 分钟抵达。",
    },
    faq: {
      title: "你可能想知道",
      items: [
        {
          q: "所有禅茶、香道与静坐共修真的完全免费吗？",
          a: "是的。本中心为纯公益佛教禅修与南洋传统文化传承空间，所有茶席、打篆香道、静坐共修与亲子读书会均不设任何收费门槛，亦不推销商品，仅随缘接受大众发心护持。",
        },
        {
          q: "没有任何禅修或宗教背景，可以直接参加吗？",
          a: "非常欢迎。道场不立宗派、不谈玄学，无论您是马六甲本地居民、国际旅人，还是希望舒缓工作压力的上班族，都可以把这里当作一处安静喝茶、练习呼吸与放松身心的空间。",
        },
        {
          q: "周末可以带小朋友一起参加吗？",
          a: "可以。海外道场没有年龄限制，我们特别鼓励家长带着孩子一起参与周末亲子香道、静心小游戏与双语读书会，让孩子从小培养专注力与平和心性。",
        },
        {
          q: "需要提前预约，还是逛鸡场街路过可以直接上楼？",
          a: "建议提前通过本页或 WhatsApp 登记，方便义工提前温壶备茶、准备香灰与蒲团；若路过鸡场街且当日有空席，亦欢迎直接从一楼能仁素食旁上楼随缘入席。",
        },
        {
          q: "结缘页展示的禅茶、沉香和读本如何领取？",
          a: "进入「香茶结缘」页面挑选所需风物并提交公益结缘登记，可选择到马六甲道场现场免费自取，或由义工通过 WhatsApp 与您联系安排寄送。",
        },
      ],
    },
    booking: {
      title: "预约公益参访与共修",
      intro: "填写以下信息即可登记参访，数据安全存档于道场后台，义工将通过 WhatsApp 与您确认具体时段。",
      nameLabel: "您的称呼",
      namePlaceholder: "请输入姓名或法名",
      guestsLabel: "同行人数",
      programLabel: "意向参与内容",
      programs: ["日常公益茶席", "马来沉香打篆静心", "禅茶静坐共修", "周末亲子禅修与读书会", "团体游学参访"],
      dateLabel: "意向日期",
      contactLabel: "WhatsApp 或微信号",
      contactPlaceholder: "例如 WhatsApp 号码或微信号",
      noteLabel: "备注说明（选填）",
      notePlaceholder: "如携带小朋友、需英文接待或团体人数说明",
      submit: "提交公益预约",
      submitting: "正在登记...",
      successTitle: "已收到您的公益参访登记",
      successDesc: "感谢发心与缘分。您可点击下方按钮直接发送预约信息给马六甲接待义工，以便更快确认席位。",
      whatsappConfirm: "通过 WhatsApp 通知义工",
      reset: "重新填写预约",
      notice: "本中心为纯公益禅修文化空间，所有茶席、香道与共修活动均不收取任何费用。",
    },
    closing: {
      headline: "一盏南洋清茶，静候有缘人",
      subline: "在马六甲百年鸡场街，随时推门进来喝一杯茶、点一炉香、静坐片刻。",
      primaryCta: "预约公益参访",
      secondaryCta: "浏览香茶结缘",
    },
    affinity: {
      title: "香与茶公益结缘",
      intro:
        "道场严选闽南禅茶、马来西亚原生天然沉香与双语禅修读本。全页不设标价与商业售卖，仅作清净结缘与随喜护持。",
      tabs: [
        { key: "all", label: "全部风物" },
        { key: "tea", label: "南洋禅茶" },
        { key: "incense", label: "马来沉香" },
        { key: "books", label: "禅修读本" },
      ],
      originLabel: "产地与渊源",
      notesLabel: "风味与特质",
      methodLabel: "结缘方式",
      requestBtn: "登记公益结缘",
      drawerTitle: "公益结缘登记",
      pickupLabel: "领取方式",
      pickupOptions: [
        { value: "onsite", label: "马六甲道场现场免费自取" },
        { value: "mail", label: "登记意向，由义工联系寄送" },
      ],
      nameLabel: "您的称呼",
      contactLabel: "WhatsApp 或微信号",
      noteLabel: "结缘留言（选填）",
      notePlaceholder: "可填写预计到场时间、收件城市或特别说明",
      submitBtn: "确认登记结缘",
      submitting: "正在提交登记...",
      successTitle: "结缘登记已提交",
      successDesc: "义工团队将尽快与您联系确认领取事宜。您也可直接通过 WhatsApp 与义工沟通。",
      whatsappBtn: "通过 WhatsApp 联系义工",
      pledge: "纯公益结缘 · 随喜护持，不作商业售卖",
      backHome: "返回主页",
    },
    footer: {
      pledge: "纯公益佛教禅修与南洋传统文化传承空间 · 免费开放 · 随喜护持",
      copyright: "南洋禅茶文化传承中心 · 马来西亚马六甲鸡场街",
    },
  },
  en: {
    meta: {
      title: "Nanyang Zen Tea & Incense Heritage Center · Melaka",
      description:
        "A non-profit Zen meditation, tea, and incense sanctuary in Melaka's Jonker Street UNESCO Heritage Zone. Free and open to all.",
      affinityTitle: "Tea & Incense Cultural Offerings · Nanyang Zen Center",
      affinityDescription:
        "Curated Nanyang Zen teas, natural Malaysian agarwood incense, and bilingual meditation booklets shared freely without commercial pricing.",
    },
    nav: {
      brand: "Nanyang Zen Heritage",
      tea: "Practice",
      incense: "Incense",
      affinity: "Offerings",
      venue: "Sanctuary",
      book: "Visit",
      switchLang: "中文",
      home: "Home",
    },
    hero: {
      headlineLine1: "Stillness in Tea,",
      headlineLine2: "Clarity in Breath",
      subline:
        "A non-profit Zen sanctuary steps from Cheng Hoon Teng Temple in Melaka. Free Nanyang tea, agarwood seal incense, and seated meditation open to all.",
      primaryCta: "Reserve a Free Visit",
      secondaryLink: "Explore Offerings",
      stageViews: [
        { key: "facade", label: "Jonker Heritage Facade", image: "/images/venue_facade.jpg" },
        { key: "interior", label: "Upstairs Tea Sanctuary", image: "/images/zen_space_interior.jpg" },
        { key: "temple", label: "Cheng Hoon Teng Neighbor", image: "/images/cheng_hoon_teng.jpg" },
      ],
    },
    mission: {
      title: "Non-Sectarian Practice Rooted in Melaka Heritage",
      items: [
        {
          title: "Ming Dynasty Lineage",
          body: "Steps from 17th-century Cheng Hoon Teng Temple and Cheng Ho Cultural Museum, grounded in Melaka's unbroken heritage.",
        },
        {
          title: "Practical Mindfulness",
          body: "Free from mysticism or sectarian walls. Simple seated breathwork, tea, and incense to ease modern stress and restore calm.",
        },
        {
          title: "Entirely Non-Profit",
          body: "Every session is complimentary. Paired with the vegetarian cafe downstairs and sustained solely by voluntary generosity.",
        },
      ],
    },
    chapters: {
      title: "Three Ways to Practice With Us",
      intro:
        "Step off bustling Jonker Street up to our quiet second-floor sanctuary. Join a tea table, press natural agarwood, or bring your family on weekends.",
      items: [
        {
          id: "tea",
          title: "Nanyang Zen Tea Table",
          summary: "Drawing from centuries of maritime tea heritage between Fujian and Melaka, welcoming locals and travelers free of charge.",
          points: [
            "Complimentary seated tastings of aged Fujian oolong and white tea",
            "Guided breath awareness paired with twenty minutes of silent tea drinking",
            "Group and study visits hosted alongside vegetarian meals downstairs",
          ],
          image: "/images/zen_tea.jpg",
        },
        {
          id: "incense-chapter",
          title: "Malaysian Agarwood Practice",
          summary: "Honoring Malaysia's native agarwood heritage through traditional seal incense crafting to train steady hands and calm focus.",
          points: [
            "Pure Malaysian agarwood powder with zero chemical accelerators",
            "Beginner-friendly five-step ritual appreciated by international visitors",
            "Twenty minutes of quiet seated awareness as natural woodsmoke rises",
          ],
          image: "/images/incense_ceremony.jpg",
        },
        {
          id: "family",
          title: "Weekend Family & Bilingual Circles",
          summary: "Open to parents and children together every weekend with free mindfulness activities, seal incense, and bilingual reading.",
          points: [
            "Simultaneous adult meditation and youth mindfulness sessions",
            "English and Mandarin reading circles welcoming local youth and visitors",
            "Complimentary bilingual meditation handbooks compiled by volunteers",
          ],
          image: "/images/zen_space_interior.jpg",
        },
      ],
    },
    incense: {
      title: "Five Steps of Seal Incense Focus",
      intro:
        "No experience needed. Follow our volunteers through five calm movements to settle a busy mind.",
      steps: [
        { name: "Level Ash", desc: "Gently smooth fine white ash with a brass press, settling restlessness into stillness." },
        { name: "Place Seal", desc: "Set the lotus bronze stencil at the center of the censer with calm, steady breathing." },
        { name: "Fill Powder", desc: "Spoon pure Malaysian agarwood powder into the carved grooves with unhurried focus." },
        { name: "Lift Stencil", desc: "Raise the bronze mold vertically to reveal an unbroken spiral of fragrant powder." },
        { name: "Sit & Breathe", desc: "Light the tip and rest in twenty minutes of quiet awareness as woodsmoke rises." },
      ],
      affinityCta: "Explore Tea & Incense Offerings",
    },
    affinityPreview: {
      title: "Sanctuary Offerings Shared Freely",
      viewAll: "View all offerings",
      intro:
        "Curated Fujian teas, pure Malaysian agarwood, and bilingual booklets are never sold commercially. Request free sanctuary pickup or volunteer delivery.",
    },
    venue: {
      title: "Jonker Street UNESCO Heritage Circle",
      intro:
        "Located inside a landmark emerald-green corner shophouse above Neng Ren Vegetarian Cafe in Melaka's historic district.",
      walkingTitle: "5-Minute Heritage Walking Circle",
      walkingItems: [
        { place: "Ground Floor · Neng Ren Vegetarian Cafe", distance: "0 min · Same building" },
        { place: "Cheng Ho Cultural Museum", distance: "2 min walk" },
        { place: "Cheng Hoon Teng Temple (UNESCO)", distance: "3 min walk" },
        { place: "Jonker Walk & Historic Clan Associations", distance: "3 to 5 min walk" },
      ],
      toolsTitle: "Arrival & Navigation Tools",
      openMaps: "See the area",
      copyGrab: "Copy Grab Pickup Address",
      copiedGrab: "Address Copied",
      whatsappAsk: "Ask Volunteers on WhatsApp",
      hoursLabel: "Open Hours",
      parkingNote: "Jonker Street closes to traffic Friday through Sunday evenings. Nearby public parking is a 3-minute walk away.",
    },
    faq: {
      title: "Common Questions",
      items: [
        {
          q: "Are tea, incense, and meditation sessions really free?",
          a: "Yes. This is a strictly non-profit Zen sanctuary. All sessions and reading circles are completely free with no commercial sales or hidden fees.",
        },
        {
          q: "Do I need any religious or meditation background to visit?",
          a: "Not at all. Our practice is non-sectarian and grounded in everyday mindfulness. Travelers, locals, and complete beginners are all warmly welcome.",
        },
        {
          q: "Can children join with their parents?",
          a: "Yes. Every weekend we welcome families together for gentle seal incense crafting, mindfulness exercises, and bilingual reading circles.",
        },
        {
          q: "Should I book ahead or can I walk in?",
          a: "Booking ahead helps volunteers prepare tea and cushions for your group, though walk-in visitors are also welcome whenever seats are open.",
        },
        {
          q: "How do I receive tea, incense, or meditation booklets?",
          a: "Visit our Offerings page to register for free pickup at the Melaka sanctuary or request volunteer contact for mailing.",
        },
      ],
    },
    booking: {
      title: "Reserve a Free Visit or Session",
      intro: "Submit your preferred time below. Our Melaka volunteers will confirm via WhatsApp or email.",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      guestsLabel: "Number of Guests",
      programLabel: "Preferred Session",
      programs: [
        "Open Zen Tea Table",
        "Malaysian Agarwood Seal Incense",
        "Silent Tea & Meditation",
        "Weekend Family Circle",
        "Group Cultural Visit",
      ],
      dateLabel: "Preferred Date",
      contactLabel: "WhatsApp or WeChat",
      contactPlaceholder: "Enter your WhatsApp or WeChat ID",
      noteLabel: "Notes (Optional)",
      notePlaceholder: "Children joining, preferred language, or group size",
      submit: "Submit Free Request",
      submitting: "Submitting...",
      successTitle: "Your Visit Request Is Received",
      successDesc: "Thank you for reaching out. Tap below to message our Melaka volunteers directly on WhatsApp for faster confirmation.",
      whatsappConfirm: "Confirm via WhatsApp",
      reset: "Make Another Request",
      notice: "This sanctuary is entirely non-profit. No fees are charged for tea, incense, or meditation sessions.",
    },
    closing: {
      headline: "A Quiet Cup Awaits in Melaka",
      subline: "Whenever you pass through Jonker Street, step upstairs for tea, incense, and a breath of calm.",
      primaryCta: "Reserve a Free Visit",
      secondaryCta: "Explore Offerings",
    },
    affinity: {
      title: "Tea & Incense Cultural Offerings",
      intro:
        "Curated Fujian teas, pure Malaysian agarwood, and bilingual meditation booklets shared freely by the sanctuary. No commercial pricing or online store.",
      tabs: [
        { key: "all", label: "All Offerings" },
        { key: "tea", label: "Nanyang Tea" },
        { key: "incense", label: "Agarwood Incense" },
        { key: "books", label: "Study Booklets" },
      ],
      originLabel: "Origin & Lineage",
      notesLabel: "Character & Notes",
      methodLabel: "How to Receive",
      requestBtn: "Request Offering",
      drawerTitle: "Request Cultural Offering",
      pickupLabel: "Receiving Method",
      pickupOptions: [
        { value: "onsite", label: "Free pickup at Melaka Sanctuary" },
        { value: "mail", label: "Request volunteer contact for delivery" },
      ],
      nameLabel: "Your Name",
      contactLabel: "WhatsApp or WeChat",
      noteLabel: "Message (Optional)",
      notePlaceholder: "Planned visit date, city, or brief note",
      submitBtn: "Submit Offering Request",
      submitting: "Submitting...",
      successTitle: "Offering Request Recorded",
      successDesc: "Our volunteers will follow up shortly. You may also message us directly on WhatsApp.",
      whatsappBtn: "Message Volunteers on WhatsApp",
      pledge: "Non-profit cultural sharing · Voluntary support only, never sold commercially",
      backHome: "Back to Home",
    },
    footer: {
      pledge: "Non-Profit Buddhist Zen & Nanyang Heritage Sanctuary · Free & Open to All",
      copyright: "Nanyang Zen Tea & Incense Heritage Center · Jonker Street, Melaka",
    },
  },
};
