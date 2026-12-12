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
    headline: string;
    subline: string;
    cta: string;
  };
  mission: {
    title: string;
    items: { title: string; body: string }[];
  };
  tea: {
    title: string;
    intro: string;
    items: { title: string; detail: string }[];
    cta: string;
  };
  incense: {
    title: string;
    intro: string;
    steps: { name: string; desc: string }[];
    highlights: { title: string; detail: string }[];
    affinityCta: string;
  };
  venue: {
    title: string;
    intro: string;
    captions: {
      facade: string;
      temple: string;
      interior: string;
    };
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
      tea: "南洋禅茶",
      incense: "马来香道",
      affinity: "香茶结缘",
      venue: "场地导览",
      book: "预约参访",
      switchLang: "EN",
      home: "返回首页",
    },
    hero: {
      headline: "以茶香入静，归本心清凉",
      subline:
        "马六甲鸡场街世遗核心区纯公益禅修空间，面向海内外大众免费开放禅茶、香道与静坐共修。",
      cta: "预约公益参访",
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
          body: "不谈神通玄学，只以静坐呼吸、一盏清茶与一炉沉香，陪伴现代人舒缓焦虑、安顿身心。",
        },
        {
          title: "纯公益免费开放",
          body: "全程不设收费门槛，联动一楼居士能仁素食护持修学生活，仅接受大众发心随喜护持。",
        },
      ],
    },
    tea: {
      title: "南洋禅茶：以茶会友，以静修心",
      intro:
        "承接福建武夷、安溪与南洋数百年海上茶缘，以温润茶汤为方便法门，向马六甲本地民众、年轻一代及国际友人敞开清净茶席。",
      items: [
        {
          title: "日常公益茶席",
          detail: "免费预约入席，品饮闽南老茶与南洋清茶，茶艺义工提供中英双语文化交流。",
        },
        {
          title: "禅茶静坐共修",
          detail: "结合呼吸观照、实修打坐与二十分钟止语品茗，在日常行住坐卧中练习当下觉察。",
        },
        {
          title: "海内外游学参访接待",
          detail: "公益接待各地师兄、海外共修组与文化参访团，联动一楼能仁素食护持半日修学。",
        },
      ],
      cta: "前往香茶结缘图鉴",
    },
    incense: {
      title: "马来香道：借香摄心，护念亲子",
      intro:
        "马来西亚是全球天然沉香核心产区。中心将宋代古法打篆融入公益静心修学，让大人与孩子在手稳心静之间体会禅意定力。",
      steps: [
        { name: "理灰", desc: "以香押轻抚白色炉灰，将起伏不平抚至平整如镜，隐喻安顿浮躁心绪。" },
        { name: "置篆", desc: "轻放莲花或祥云铜篆模于炉心，调匀呼吸，让动作回归沉稳细致。" },
        { name: "填粉", desc: "取天然马来沉香细粉逐勺填入篆纹，心无旁骛，训练高度专注力。" },
        { name: "起篆", desc: "双手稳持铜篆垂直提起，完整香印静现灰面，体会松紧适度的平衡。" },
        { name: "闻香", desc: "点燃香首，伴一缕清烟静坐品茗二十分钟，感受沉香温润安神之力。" },
      ],
      highlights: [
        {
          title: "海外周末亲子禅修与双语读书会",
          detail: "发挥海外无年龄限制的优势，周末免费面向家长与孩子同步开放儿童静心营、香道体验与经典共读。",
        },
        {
          title: "清净香茶与禅修法宝免费结缘",
          detail: "中心整理的天然沉香、禅茶与中英禅修读本均不作商业售卖，欢迎至结缘页登记领取或随喜护持。",
        },
      ],
      affinityCta: "浏览香与茶结缘页",
    },
    venue: {
      title: "实体道场巡礼与马六甲世遗导览",
      intro:
        "道场位于鸡场街历史核心区极具辨识度的翠绿转角老骑楼，一楼为居士护持的能仁素食，二楼为静谧禅茶香道空间。",
      captions: {
        facade: "实体建筑外景：马六甲鸡场街区翠绿转角老骑楼（一楼能仁素食，二楼禅茶香道）",
        temple: "步行约 3 分钟可达明代世界文化遗产青云亭",
        interior: "二楼南洋百叶窗禅茶静修空间视觉参考",
      },
      walkingTitle: "5 分钟世遗黄金步行圈",
      walkingItems: [
        { place: "一楼 · 能仁素食（居士护持）", distance: "0 分钟 · 同楼联动" },
        { place: "郑和文化馆", distance: "步行约 2 分钟" },
        { place: "明代青云亭（世界遗产）", distance: "步行约 3 分钟" },
        { place: "鸡场街主街及福建、漳州会馆", distance: "步行约 3 至 5 分钟" },
      ],
      toolsTitle: "到场导航与交通指引",
      openMaps: "打开 Google Maps 导航",
      copyGrab: "复制 Grab 叫车英文地址",
      copiedGrab: "已复制英文地址",
      whatsappAsk: "WhatsApp 联系义工问路",
      hoursLabel: "公益开放时间",
      parkingNote: "鸡场街周五至周日傍晚起实行步行街封路，自驾前往建议停放于周边公共停车场后步行入街。",
    },
    booking: {
      title: "预约公益参访与共修",
      intro: "全程免费开放。填写以下信息即可登记参访，提交后义工将通过 WhatsApp 或邮件与您确认时段。",
      nameLabel: "您的称呼",
      namePlaceholder: "请输入姓名或法名",
      guestsLabel: "同行人数",
      programLabel: "意向参与内容",
      programs: ["日常公益茶席", "马来沉香打篆静心", "禅茶静坐共修", "周末亲子禅修与读书会", "团体游学参访"],
      dateLabel: "意向日期",
      contactLabel: "WhatsApp 或微信号",
      contactPlaceholder: "例如 +60 12-xxx xxxx 或微信号",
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
      copyright: "南洋禅茶文化传承中心 · 马来西亚马六甲",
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
      tea: "Zen Tea",
      incense: "Incense",
      affinity: "Offerings",
      venue: "Sanctuary",
      book: "Visit",
      switchLang: "中文",
      home: "Home",
    },
    hero: {
      headline: "Stillness in Tea, Clarity in Breath",
      subline:
        "A non-profit Zen sanctuary in Melaka's Jonker Street UNESCO Heritage Zone. Free tea, agarwood incense, and mindful meditation open to all.",
      cta: "Reserve a Free Visit",
    },
    mission: {
      title: "Non-Sectarian Practice Rooted in Melaka Heritage",
      items: [
        {
          title: "Ming Dynasty Lineage",
          body: "Steps from the 17th-century Cheng Hoon Teng Temple and Cheng Ho Cultural Museum, grounded in Melaka's unbroken heritage.",
        },
        {
          title: "Practical Mindfulness",
          body: "Free from mysticism or sectarian walls. Simple seated meditation, tea, and incense to ease modern stress and restore calm.",
        },
        {
          title: "Entirely Non-Profit",
          body: "Every session is free of charge. Connected with the vegetarian cafe downstairs and sustained solely by voluntary generosity.",
        },
      ],
    },
    tea: {
      title: "Nanyang Zen Tea: Mindful Presence in Every Cup",
      intro:
        "Drawing from centuries of maritime tea heritage between Fujian and Melaka, our second-floor tea table welcomes locals, travelers, and families free of charge.",
      items: [
        {
          title: "Daily Open Tea Table",
          detail: "Complimentary seated tastings of aged Fujian oolong and white tea with bilingual cultural hosting.",
        },
        {
          title: "Silent Tea & Seated Meditation",
          detail: "Guided breath awareness followed by twenty minutes of silent tea drinking to cultivate calm clarity.",
        },
        {
          title: "Group & Study Visits",
          detail: "Welcoming overseas meditation groups and cultural visitors, paired with wholesome vegetarian meals downstairs.",
        },
      ],
      cta: "Explore Tea & Incense Offerings",
    },
    incense: {
      title: "Malaysian Agarwood & Seal Incense Practice",
      intro:
        "Malaysia is home to the world's finest natural agarwood. Pressing traditional seal incense trains steady hands, deep focus, and quiet joy for adults and children alike.",
      steps: [
        { name: "Level Ash", desc: "Gently smooth fine white incense ash with a brass press, settling restlessness into stillness." },
        { name: "Place Seal", desc: "Set the lotus or cloud bronze stencil at the center of the censer with calm, steady breathing." },
        { name: "Fill Powder", desc: "Spoon pure Malaysian agarwood powder into the carved grooves with unhurried focus." },
        { name: "Lift Stencil", desc: "Raise the bronze mold vertically to reveal an unbroken spiral of fragrant powder." },
        { name: "Sit & Breathe", desc: "Light the tip and rest in twenty minutes of quiet awareness as gentle woodsmoke rises." },
      ],
      highlights: [
        {
          title: "Weekend Family Meditation & Bilingual Reading",
          detail: "Open to parents and children together every weekend with free mindfulness games, seal incense crafting, and bilingual reading circles.",
        },
        {
          title: "Free Cultural Offerings & Study Booklets",
          detail: "Our curated teas, pure Malaysian agarwood, and bilingual meditation guides are never sold commercially and are shared freely by request.",
        },
      ],
      affinityCta: "View Tea & Incense Offerings",
    },
    venue: {
      title: "Visit the Heritage Shophouse in Melaka",
      intro:
        "Housed inside a landmark emerald-green corner shophouse in Jonker Street's UNESCO zone, directly above Neng Ren Vegetarian Cafe.",
      captions: {
        facade: "Corner heritage shophouse in Jonker Street: Vegetarian Cafe on floor 1, Zen Tea & Incense Sanctuary on floor 2",
        temple: "3-minute walk to Ming-era Cheng Hoon Teng Temple",
        interior: "Second-floor Nanyang louvered timber sanctuary reference",
      },
      walkingTitle: "5-Minute Heritage Walking Circle",
      walkingItems: [
        { place: "Ground Floor · Neng Ren Vegetarian Cafe", distance: "0 min · Same building" },
        { place: "Cheng Ho Cultural Museum", distance: "2 min walk" },
        { place: "Cheng Hoon Teng Temple (UNESCO)", distance: "3 min walk" },
        { place: "Jonker Walk & Historic Clan Associations", distance: "3 to 5 min walk" },
      ],
      toolsTitle: "Arrival & Navigation Tools",
      openMaps: "Open in Google Maps",
      copyGrab: "Copy Grab Pickup Address",
      copiedGrab: "Address Copied",
      whatsappAsk: "Ask Volunteers on WhatsApp",
      hoursLabel: "Open Hours",
      parkingNote: "Jonker Street closes to cars Friday through Sunday evenings. Drivers may park at nearby public lots and walk 3 minutes.",
    },
    booking: {
      title: "Reserve a Free Visit or Session",
      intro: "All sessions are complimentary. Submit your preferred time and our Melaka volunteers will confirm via WhatsApp or email.",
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
      contactPlaceholder: "e.g. +60 12-xxx xxxx",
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
      copyright: "Nanyang Zen Tea & Incense Heritage Center · Melaka, Malaysia",
    },
  },
};
