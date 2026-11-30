import type { Lang } from "./i18n";

export type L10n = Record<Lang, string>;

export const L = (zh: string, en: string, id: string): L10n => ({ zh, en, id });

/* ------------------------------------------------------------------ */
/* Countries                                                           */
/* ------------------------------------------------------------------ */

export type CountryStatus = "ready" | "partial" | "soon" | "unavailable";

/**
 * Countries with no usable source at all. Empty: the three countries that
 * previously lacked an official portal now use a third-party, browser-usable
 * reference (Baidu Baike) and are marked ready with tier-3 sources.
 */
export const UNAVAILABLE_COUNTRIES = new Set<string>();

export type Country = {
  code: string;
  name: L10n;
  capital: L10n;
  currency: string;
  locale: string;
  status: CountryStatus;
  blurb: L10n;
  officialUrl: string;
};

export const COUNTRIES: Country[] = [
  {
    code: "ID",
    name: L("印度尼西亚", "Indonesia", "Indonesia"),
    capital: L("雅加达", "Jakarta", "Jakarta"),
    currency: "IDR",
    locale: "id",
    status: "ready",
    blurb: L(
      "一万七千座岛，香料路线从这里出发。炒饭、沙爹、仁当只是入口，真正的线索是椰浆、花生酱和参巴辣酱。",
      "Seventeen thousand islands and the old spice route. Fried rice, satay and rendang are only the entry point; coconut milk, peanut sauce and sambal are the real thread.",
      "Tujuh belas ribu pulau dan jalur rempah. Nasi goreng, sate, dan rendang hanyalah pintu masuk; santan, saus kacang, dan sambal adalah benang merahnya.",
    ),
    officialUrl: "https://www.indonesia.travel",
  },
  {
    code: "MY",
    name: L("马来西亚", "Malaysia", "Malaysia"),
    capital: L("吉隆坡", "Kuala Lumpur", "Kuala Lumpur"),
    currency: "MYR",
    locale: "ms",
    status: "ready",
    blurb: L(
      "马来、华人与印度厨房在同一张桌上。椰浆饭是全民早餐，槟城与马六甲则把老城和街头小吃一起端上来。",
      "Malay, Chinese and Indian kitchens share one table. Nasi lemak is the national breakfast; Penang and Melaka serve old towns with street food.",
      "Dapur Melayu, Tionghoa, dan India berbagi satu meja. Nasi lemak jadi sarapan nasional; Penang dan Melaka menyajikan kota tua plus kuliner jalanan.",
    ),
    officialUrl: "https://www.malaysia.travel",
  },
  {
    code: "TH",
    name: L("泰国", "Thailand", "Thailand"),
    capital: L("曼谷", "Bangkok", "Bangkok"),
    currency: "THB",
    locale: "th",
    status: "ready",
    blurb: L(
      "酸、辣、甜、咸在一口里打架。曼谷的夜市从傍晚开到深夜，北部清迈的节奏则慢半拍。",
      "Sour, hot, sweet and salty in one bite. Bangkok's night markets run late; Chiang Mai in the north moves half a beat slower.",
      "Asam, pedas, manis, dan asin dalam satu suapan. Pasar malam Bangkok buka larut; Chiang Mai di utara bergerak lebih pelan.",
    ),
    officialUrl: "https://www.tourismthailand.org",
  },
  {
    code: "VN",
    name: L("越南", "Vietnam", "Vietnam"),
    capital: L("河内", "Hanoi", "Hanoi"),
    currency: "VND",
    locale: "vi",
    status: "ready",
    blurb: L(
      "从河内到胡志明市，一路往南口味越甜。河粉、法棍、烤肉米线是街头三件套，鱼露和青柠负责提味。",
      "From Hanoi to Ho Chi Minh City, the food gets sweeter as you go south. Pho, banh mi and bun cha are the street trio; fish sauce and lime do the lifting.",
      "Dari Hanoi ke Ho Chi Minh City, rasa makin manis ke selatan. Pho, banh mi, dan bun cha adalah trio jalanan; kecap ikan dan jeruk nipis mengangkat rasanya.",
    ),
    officialUrl: "https://vietnam.travel",
  },
  {
    code: "SG",
    name: L("新加坡", "Singapore", "Singapura"),
    capital: L("新加坡", "Singapore", "Singapura"),
    currency: "SGD",
    locale: "en",
    status: "ready",
    blurb: L(
      "小岛把东南亚的厨房压缩进熟食中心。海南鸡饭、辣椒螃蟹、叻沙各有拥趸，点一杯 kopi 就能坐一下午。",
      "A small island that compressed Southeast Asia's kitchens into hawker centres. Chicken rice, chili crab and laksa all have their camps; order a kopi and stay a while.",
      "Pulau kecil yang memadatkan dapur Asia Tenggara ke pusat jajanan. Nasi ayam Hainan, kepiting cabai, dan laksa punya penggemarnya; pesan kopi dan duduklah.",
    ),
    officialUrl: "https://www.visitsingapore.com",
  },
  {
    code: "PH",
    name: L("菲律宾", "Philippines", "Filipina"),
    capital: L("马尼拉", "Manila", "Manila"),
    currency: "PHP",
    locale: "fil",
    status: "ready",
    blurb: L(
      "七千多座岛，酸、咸、甜在同一个盘子里。阿斗波、烤乳猪和 halo-halo 是入门，真正的主角是米饭和街头炭火。",
      "Seven thousand islands where sour, salty and sweet share one plate. Adobo, lechon and halo-halo are the entry point; rice and charcoal grills are the real leads.",
      "Tujuh ribu pulau dengan rasa asam, asin, dan manis di satu piring. Adobo, lechon, dan halo-halo adalah pintu masuk; nasi dan arang jalanan adalah pemeran utamanya.",
    ),
    officialUrl: "https://baike.baidu.com/item/菲律宾",
  },
  {
    code: "BN",
    name: L("文莱", "Brunei", "Brunei"),
    capital: L("斯里巴加湾市", "Bandar Seri Begawan", "Bandar Seri Begawan"),
    currency: "BND",
    locale: "ms",
    status: "ready",
    blurb: L(
      "婆罗洲北岸的小国，饮食清淡偏甜。安布雅是西米做的蘸食，水村甘榜亚逸还保留着河上的日常。",
      "A small state on Borneo's north coast with a mild, sweet-leaning palate. Ambuyat is sago dipped in sauce; Kampong Ayer still keeps life on the river.",
      "Negara kecil di pantai utara Borneo dengan rasa ringan dan manis. Ambuyat adalah sagu yang dicocol; Kampong Ayer masih menjaga hidup di sungai.",
    ),
    officialUrl: "https://www.bruneitourism.com",
  },
  {
    code: "KH",
    name: L("柬埔寨", "Cambodia", "Kamboja"),
    capital: L("金边", "Phnom Penh", "Phnom Penh"),
    currency: "KHR",
    locale: "km",
    status: "ready",
    blurb: L(
      "高棉厨房不靠辣椒取胜，靠的是柠檬草、姜黄和椰浆。吴哥之外，洞里萨湖的水上村庄同样值得留一天。",
      "Khmer cooking wins with lemongrass, turmeric and coconut rather than chili. Beyond Angkor, the floating villages on Tonle Sap deserve a day.",
      "Masakan Khmer menang lewat serai, kunyit, dan santan, bukan cabai. Selain Angkor, desa terapung di Tonle Sap layak satu hari.",
    ),
    officialUrl: "https://www.tourismcambodia.com",
  },
  {
    code: "LA",
    name: L("老挝", "Laos", "Laos"),
    capital: L("万象", "Vientiane", "Vientiane"),
    currency: "LAK",
    locale: "lo",
    status: "ready",
    blurb: L(
      "糯米、拉普和一条慢下来的湄公河。清晨的布施、光西瀑布和琅勃拉邦的寺庙，把节奏压得很低。",
      "Sticky rice, laap and a slower Mekong. Morning alms, Kuang Si falls and Luang Prabang's temples keep the pace low.",
      "Nasi ketan, laap, dan Mekong yang lebih pelan. Sedekah pagi, Air Terjun Kuang Si, dan kuil Luang Prabang menjaga ritme tetap tenang.",
    ),
    officialUrl: "https://baike.baidu.com/item/老挝",
  },
  {
    code: "MM",
    name: L("缅甸", "Myanmar", "Myanmar"),
    capital: L("内比都", "Naypyidaw", "Naypyidaw"),
    currency: "MMK",
    locale: "my",
    status: "ready",
    blurb: L(
      "佛塔、湖上和茶叶沙拉。蒲甘的日出、茵莱湖的水上菜园、仰光的环线火车，构成了最日常的缅甸。",
      "Pagodas, lake life and tea-leaf salad. Bagan at sunrise, Inle Lake's floating gardens and Yangon's circle line make up everyday Myanmar.",
      "Pagoda, kehidupan danau, dan salad daun teh. Matahari terbit Bagan, kebun terapung Inle, dan kereta lingkar Yangon adalah Myanmar sehari-hari.",
    ),
    officialUrl: "https://baike.baidu.com/item/缅甸",
  },
];

export function getCountry(code: string): Country | undefined {
  return COUNTRIES.find((c) => c.code === code.toUpperCase());
}

export function countryImage(code: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${basePath}/images/${code.toUpperCase()}.jpg`;
}

export function countryDomainImage(code: string, domain: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const suffix = domain === "places" ? "" : `-${domain}`;
  return `${basePath}/images/${code.toUpperCase()}${suffix}.jpg`;
}

const KEY_IMAGES: Record<string, string> = {
  "food.spice": "key-spice",
  "food.staple": "key-staple",
  "food.street": "key-street",
  "food.drink": "key-drink",
  "food.breakfast": "key-breakfast",
  "food.dessert": "key-dessert",
  "food.dietary": "key-dietary",
  "places.season": "key-season",
  "places.daytrip": "key-daytrip",
  "culture.greeting": "key-greeting",
  "travel.currency": "key-currency",
  "travel.english": "key-english",
  "travel.tipping": "key-tipping",
  "travel.connect": "key-connect",
};

export function factImage(code: string, domain: string, key: string): string {
  const special = KEY_IMAGES[`${domain}.${key}`];
  if (special) {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    return `${basePath}/images/${special}.jpg`;
  }
  if (domain === "places" && key === "heritage") {
    return countryDomainImage(code, "culture");
  }
  if (domain === "places" && key === "city") {
    return countryDomainImage(code, "travel");
  }
  return countryDomainImage(code, domain);
}

/* ------------------------------------------------------------------ */
/* Themes and comparable rows                                          */
/* ------------------------------------------------------------------ */

export type DomainIcon = "food" | "places" | "culture" | "travel";

export type Domain = {
  code: string;
  name: L10n;
  blurb: L10n;
  icon: DomainIcon;
};

export const DOMAINS: Domain[] = [
  {
    code: "food",
    name: L("美食与味觉", "Food & flavours", "Kuliner"),
    blurb: L(
      "代表菜、辣度、主食、早餐、甜点",
      "Signature dishes, heat, staples, breakfast, sweets",
      "Hidangan khas, pedas, makanan pokok, sarapan, manisan",
    ),
    icon: "food",
  },
  {
    code: "places",
    name: L("景点与风景", "Places & scenery", "Tempat & lanskap"),
    blurb: L(
      "必去地标、世界遗产、季节",
      "Must-sees, heritage, seasons",
      "Wajib kunjung, warisan, musim",
    ),
    icon: "places",
  },
  {
    code: "culture",
    name: L("人文与习俗", "Culture & customs", "Budaya & adat"),
    blurb: L(
      "信仰、礼仪、节庆、语言",
      "Faith, etiquette, festivals, language",
      "Kepercayaan, etiket, festival, bahasa",
    ),
    icon: "culture",
  },
  {
    code: "travel",
    name: L("旅行实用", "Travel essentials", "Praktis"),
    blurb: L(
      "首都、货币、小费",
      "Capital, currency, tipping",
      "Ibu kota, mata uang, tip",
    ),
    icon: "travel",
  },
];

export function getDomain(code: string): Domain | undefined {
  return DOMAINS.find((d) => d.code === code);
}

export type RowKind = "text" | "score";

export type Row = {
  key: string;
  label: L10n;
  kind: RowKind;
  higherLabel?: { a: L10n; b: L10n };
};

export const DOMAIN_ROWS: Record<string, Row[]> = {
  food: [
    {
      key: "signature",
      label: L("代表菜", "Signature dish", "Hidangan khas"),
      kind: "text",
    },
    {
      key: "spice",
      label: L("辣度（编辑评分）", "Heat (editorial)", "Pedas (editorial)"),
      kind: "score",
      higherLabel: {
        a: L("A 更辣", "A hotter", "A lebih pedas"),
        b: L("B 更辣", "B hotter", "B lebih pedas"),
      },
    },
    {
      key: "staple",
      label: L("主食", "Staple", "Makanan pokok"),
      kind: "text",
    },
    {
      key: "street",
      label: L("街头必吃", "Street must-try", "Jajanan wajib"),
      kind: "text",
    },
    {
      key: "drink",
      label: L("国民饮品", "Signature drink", "Minuman khas"),
      kind: "text",
    },
    {
      key: "breakfast",
      label: L("早餐", "Breakfast", "Sarapan"),
      kind: "text",
    },
    {
      key: "dessert",
      label: L("甜点", "Dessert", "Hidangan manis"),
      kind: "text",
    },
    {
      key: "dietary",
      label: L("饮食禁忌 / 点单", "Dietary notes", "Catatan diet"),
      kind: "text",
    },
  ],
  places: [
    {
      key: "landmark",
      label: L("必去地标", "Must-see", "Wajib kunjung"),
      kind: "text",
    },
    {
      key: "heritage",
      label: L("世界遗产", "World heritage", "Warisan dunia"),
      kind: "text",
    },
    {
      key: "season",
      label: L("最佳季节", "Best season", "Musim terbaik"),
      kind: "text",
    },
    {
      key: "city",
      label: L("推荐落脚城市", "Where to base", "Kota pangkalan"),
      kind: "text",
    },
    {
      key: "daytrip",
      label: L("一日游", "Day trip", "Sehari"),
      kind: "text",
    },
  ],
  culture: [
    {
      key: "religion",
      label: L("主要信仰", "Main faith", "Kepercayaan utama"),
      kind: "text",
    },
    {
      key: "etiquette",
      label: L("社交礼仪", "Etiquette", "Etiket sosial"),
      kind: "text",
    },
    {
      key: "festival",
      label: L("代表性节庆", "Signature festival", "Festival ikonik"),
      kind: "text",
    },
    {
      key: "greeting",
      label: L("问候语", "Greeting", "Salam"),
      kind: "text",
    },
    {
      key: "dress",
      label: L("着装与禁忌", "Dress & taboos", "Busana & pantangan"),
      kind: "text",
    },
    {
      key: "language",
      label: L("主要语言", "Main language", "Bahasa utama"),
      kind: "text",
    },
  ],
  travel: [
    {
      key: "capital",
      label: L("首都", "Capital", "Ibu kota"),
      kind: "text",
    },
    {
      key: "currency",
      label: L("货币", "Currency", "Mata uang"),
      kind: "text",
    },
    {
      key: "english",
      label: L("英语普及（编辑评分）", "English (editorial)", "Bahasa Inggris (editorial)"),
      kind: "score",
      higherLabel: {
        a: L("A 更普及", "A more widespread", "A lebih luas"),
        b: L("B 更普及", "B more widespread", "B lebih luas"),
      },
    },
    {
      key: "tipping",
      label: L("小费习惯", "Tipping", "Kebiasaan tip"),
      kind: "text",
    },
    {
      key: "transport",
      label: L("当地交通", "Getting around", "Transportasi"),
      kind: "text",
    },
    {
      key: "connect",
      label: L("网络与插座", "SIM & plugs", "SIM & colokan"),
      kind: "text",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Sources                                                             */
/* ------------------------------------------------------------------ */

export type Source = {
  id: string;
  issuer: string;
  title: L10n;
  url: string;
  retrieved: string;
  tier: 1 | 2 | 3;
  countries: string[];
};

export const SOURCES: Source[] = [
  {
    id: "id_tourism",
    issuer: "Indonesia.travel",
    title: L("印尼官方旅游门户 · 目的地与美食（示例条目）", "Indonesia.travel · destinations and food (sample)", "Indonesia.travel · destinasi dan kuliner (contoh)"),
    url: "https://www.indonesia.travel/gb/en/home",
    retrieved: "2026-11-16",
    tier: 1,
    countries: ["ID"],
  },
  {
    id: "my_tourism",
    issuer: "Tourism Malaysia",
    title: L("马来西亚旅游局 · 美食与目的地（示例条目）", "Tourism Malaysia · food and destinations (sample)", "Tourism Malaysia · kuliner dan destinasi (contoh)"),
    url: "https://www.malaysia.travel",
    retrieved: "2026-11-03",
    tier: 1,
    countries: ["MY"],
  },
  {
    id: "th_tourism",
    issuer: "TAT Newsroom",
    title: L("泰国旅游局新闻室 · 美食、节庆与目的地（示例条目）", "TAT Newsroom · food, festivals and destinations (sample)", "TAT Newsroom · kuliner, festival, dan destinasi (contoh)"),
    url: "https://www.tatnews.org",
    retrieved: "2026-11-16",
    tier: 1,
    countries: ["TH"],
  },
  {
    id: "vn_tourism",
    issuer: "Ministry of Culture, Sports and Tourism",
    title: L("越南文化体育与旅游部 · 美食与目的地（示例条目）", "Vietnam Ministry of Culture, Sports and Tourism · food and destinations (sample)", "Kementerian Kebudayaan, Olahraga dan Pariwisata Vietnam · kuliner dan destinasi (contoh)"),
    url: "https://bvhttdl.gov.vn",
    retrieved: "2026-11-16",
    tier: 1,
    countries: ["VN"],
  },
  {
    id: "sg_tourism",
    issuer: "Singapore Tourism Board",
    title: L("新加坡旅游局 · 熟食中心与景点（示例条目）", "STB · hawker centres and attractions (sample)", "STB · pusat jajanan dan atraksi (contoh)"),
    url: "https://www.visitsingapore.com",
    retrieved: "2026-10-30",
    tier: 1,
    countries: ["SG"],
  },
  {
    id: "bn_tourism",
    issuer: "Brunei Tourism",
    title: L("文莱旅游局 · 水村与美食（示例条目）", "Brunei Tourism · water village and food (sample)", "Brunei Tourism · kampung air dan kuliner (contoh)"),
    url: "https://www.bruneitourism.com",
    retrieved: "2026-10-28",
    tier: 1,
    countries: ["BN"],
  },
  {
    id: "kh_tourism",
    issuer: "Ministry of Tourism Cambodia",
    title: L("柬埔寨旅游部 · 吴哥与高棉饮食（示例条目）", "Cambodia Ministry of Tourism · Angkor and Khmer food (sample)", "Kementerian Pariwisata Kamboja · Angkor dan kuliner Khmer (contoh)"),
    url: "https://mot.gov.kh",
    retrieved: "2026-11-16",
    tier: 1,
    countries: ["KH"],
  },
  {
    id: "unesco",
    issuer: "UNESCO World Heritage Centre",
    title: L("世界遗产名录 · 东南亚（示例条目）", "World Heritage List · Southeast Asia (sample)", "Daftar Warisan Dunia · Asia Tenggara (contoh)"),
    url: "https://whc.unesco.org",
    retrieved: "2026-10-30",
    tier: 2,
    countries: ["ID", "MY", "TH", "VN", "SG", "KH", "PH", "LA", "MM"],
  },
  {
    id: "ph_tourism",
    issuer: "百度百科（第三方）",
    title: L("菲律宾 · 国家概况（第三方来源）", "Philippines · country overview (third-party)", "Filipina · ikhtisar negara (pihak ketiga)"),
    url: "https://baike.baidu.com/item/菲律宾",
    retrieved: "2026-11-19",
    tier: 3,
    countries: ["PH"],
  },
  {
    id: "la_tourism",
    issuer: "百度百科（第三方）",
    title: L("老挝 · 国家概况（第三方来源）", "Laos · country overview (third-party)", "Laos · ikhtisar negara (pihak ketiga)"),
    url: "https://baike.baidu.com/item/老挝",
    retrieved: "2026-11-19",
    tier: 3,
    countries: ["LA"],
  },
  {
    id: "mm_tourism",
    issuer: "百度百科（第三方）",
    title: L("缅甸 · 国家概况（第三方来源）", "Myanmar · country overview (third-party)", "Myanmar · ikhtisar negara (pihak ketiga)"),
    url: "https://baike.baidu.com/item/缅甸",
    retrieved: "2026-11-19",
    tier: 3,
    countries: ["MM"],
  },
];

export function sourceById(id: string): Source | undefined {
  return SOURCES.find((s) => s.id === id);
}

export function sourcesForCountry(code: string): Source[] {
  return SOURCES.filter((s) => s.countries.includes(code));
}

/* ------------------------------------------------------------------ */
/* Facts (sample editorial data)                                       */
/* ------------------------------------------------------------------ */

export type Fact = {
  value: L10n;
  n?: number;
  asOf: string;
  sourceId: string;
};

const f = (
  zh: string,
  en: string,
  id: string,
  n: number | undefined,
  asOf: string,
  sourceId: string,
): Fact => ({ value: { zh, en, id }, n, asOf, sourceId });

export const FACTS: Record<string, Fact> = {
  /* Indonesia */
  "ID:food:signature": f("炒饭、仁当牛肉", "Nasi goreng, rendang", "Nasi goreng, rendang", undefined, "2026-11-05", "id_tourism"),
  "ID:food:spice": f("4 / 5", "4 / 5", "4 / 5", 4, "2026-11-05", "id_tourism"),
  "ID:food:staple": f("米饭", "Rice", "Nasi", undefined, "2026-11-05", "id_tourism"),
  "ID:places:landmark": f("婆罗浮屠、普兰巴南", "Borobudur, Prambanan", "Borobudur, Prambanan", undefined, "2026-11-05", "id_tourism"),
  "ID:places:heritage": f("婆罗浮屠、普兰巴南、科莫多", "Borobudur, Prambanan, Komodo", "Borobudur, Prambanan, Komodo", undefined, "2026-10-30", "unesco"),
  "ID:places:season": f("5–9 月旱季", "May–Sep, dry season", "Mei–Sep, musim kering", undefined, "2026-11-05", "id_tourism"),
  "ID:culture:religion": f("伊斯兰教为主", "Predominantly Muslim", "Mayoritas Islam", undefined, "2026-11-05", "id_tourism"),
  "ID:culture:etiquette": f("右手递接；进庙脱鞋围纱笼", "Right hand; shoes off and sarong in temples", "Tangan kanan; lepas alas kaki dan pakai sarung di pura", undefined, "2026-11-05", "id_tourism"),
  "ID:culture:festival": f("开斋节（3–4 月）、静居日（3 月）", "Eid al-Fitr (Mar–Apr), Nyepi (Mar)", "Idulfitri (Mar–Apr), Nyepi (Mar)", undefined, "2026-11-05", "id_tourism"),
  "ID:travel:currency": f("印尼盾 IDR", "Indonesian rupiah (IDR)", "Rupiah (IDR)", undefined, "2026-11-05", "id_tourism"),
  "ID:travel:english": f("2 / 5", "2 / 5", "2 / 5", 2, "2026-11-05", "id_tourism"),
  "ID:travel:tipping": f("不强制，服务费常见", "Not required; service charge common", "Tidak wajib; biaya layanan umum", undefined, "2026-11-05", "id_tourism"),
  "ID:food:street": f("沙爹、炸豆腐", "Satay, fried tofu", "Sate, tahu goreng", undefined, "2026-11-05", "id_tourism"),
  "ID:places:city": f("雅加达、日惹、巴厘岛", "Jakarta, Yogyakarta, Bali", "Jakarta, Yogyakarta, Bali", undefined, "2026-11-05", "id_tourism"),
  "ID:culture:greeting": f("Selamat pagi（早上好）", "Selamat pagi (good morning)", "Selamat pagi", undefined, "2026-11-05", "id_tourism"),
  "ID:travel:transport": f("Grab/Gojek 叫车，雅加达有 MRT", "Grab/Gojek; Jakarta has an MRT", "Grab/Gojek; Jakarta punya MRT", undefined, "2026-11-05", "id_tourism"),
  "ID:food:drink": f("冰茶（es teh）、Kopi tubruk", "Iced tea, kopi tubruk", "Es teh, kopi tubruk", undefined, "2026-11-05", "id_tourism"),
  "ID:places:daytrip": f("日惹—婆罗浮屠一日", "Yogyakarta–Borobudur day trip", "Yogyakarta–Borobudur sehari", undefined, "2026-11-05", "id_tourism"),
  "ID:culture:dress": f("进庙围纱笼、遮肩", "Sarong and covered shoulders in temples", "Sarung dan bahu tertutup di pura", undefined, "2026-11-05", "id_tourism"),
  "ID:travel:connect": f("插头 C/F，4G 普及", "Plugs C/F; 4G widely available", "Colokan C/F; 4G luas", undefined, "2026-11-05", "id_tourism"),

  /* Malaysia */
  "MY:food:signature": f("椰浆饭、叻沙", "Nasi lemak, laksa", "Nasi lemak, laksa", undefined, "2026-11-03", "my_tourism"),
  "MY:food:spice": f("4 / 5", "4 / 5", "4 / 5", 4, "2026-11-03", "my_tourism"),
  "MY:food:staple": f("米饭", "Rice", "Nasi", undefined, "2026-11-03", "my_tourism"),
  "MY:places:landmark": f("双子塔、乔治市老城", "Petronas Towers, George Town", "Menara Petronas, George Town", undefined, "2026-11-03", "my_tourism"),
  "MY:places:heritage": f("乔治市、马六甲", "George Town, Melaka", "George Town, Melaka", undefined, "2026-10-30", "unesco"),
  "MY:places:season": f("3–10 月，避开东北季风", "Mar–Oct, outside the northeast monsoon", "Mar–Okt, di luar monsun timur laut", undefined, "2026-11-03", "my_tourism"),
  "MY:culture:religion": f("伊斯兰教为主，多宗教并存", "Predominantly Muslim, multi-faith", "Mayoritas Islam, multi-agama", undefined, "2026-11-03", "my_tourism"),
  "MY:culture:etiquette": f("右手进食与递物；进庙脱鞋", "Right hand for food; shoes off in temples", "Tangan kanan; lepas alas kaki di kuil", undefined, "2026-11-03", "my_tourism"),
  "MY:culture:festival": f("开斋节（3–4 月）、屠妖节（10–11 月）、农历新年（1–2 月）", "Hari Raya (Mar–Apr), Deepavali (Oct–Nov), CNY (Jan–Feb)", "Hari Raya (Mar–Apr), Deepavali (Okt–Nov), Imlek (Jan–Feb)", undefined, "2026-11-03", "my_tourism"),
  "MY:travel:currency": f("林吉特 MYR", "Malaysian ringgit (MYR)", "Ringgit (MYR)", undefined, "2026-11-03", "my_tourism"),
  "MY:travel:english": f("4 / 5", "4 / 5", "4 / 5", 4, "2026-11-03", "my_tourism"),
  "MY:travel:tipping": f("不普遍", "Not expected", "Tidak lazim", undefined, "2026-11-03", "my_tourism"),
  "MY:food:street": f("槟城炒粿条、椰浆饭档", "Char kway teow, nasi lemak stalls", "Char kway teow, warung nasi lemak", undefined, "2026-11-03", "my_tourism"),
  "MY:places:city": f("吉隆坡、槟城、马六甲", "Kuala Lumpur, Penang, Melaka", "Kuala Lumpur, Penang, Melaka", undefined, "2026-11-03", "my_tourism"),
  "MY:culture:greeting": f("Selamat datang（欢迎）/ Apa khabar（你好吗）", "Selamat datang (welcome) / Apa khabar (how are you)", "Selamat datang / Apa khabar", undefined, "2026-11-03", "my_tourism"),
  "MY:travel:transport": f("Grab、LRT/MRT", "Grab, LRT/MRT", "Grab, LRT/MRT", undefined, "2026-11-03", "my_tourism"),
  "MY:food:drink": f("拉茶（teh tarik）、白咖啡", "Teh tarik, white coffee", "Teh tarik, kopi putih", undefined, "2026-11-03", "my_tourism"),
  "MY:places:daytrip": f("槟城乔治市一日", "George Town day trip", "George Town sehari", undefined, "2026-11-03", "my_tourism"),
  "MY:culture:dress": f("进清真寺遮盖手臂与腿", "Cover arms and legs in mosques", "Tutup lengan dan kaki di masjid", undefined, "2026-11-03", "my_tourism"),
  "MY:travel:connect": f("插头 G，网络稳定", "Plug G; reliable mobile data", "Colokan G; data stabil", undefined, "2026-11-03", "my_tourism"),

  /* Thailand */
  "TH:food:signature": f("泰式炒河粉、冬阴功", "Pad thai, tom yum", "Pad thai, tom yum", undefined, "2026-11-02", "th_tourism"),
  "TH:food:spice": f("5 / 5", "5 / 5", "5 / 5", 5, "2026-11-02", "th_tourism"),
  "TH:food:staple": f("香米", "Jasmine rice", "Beras melati", undefined, "2026-11-02", "th_tourism"),
  "TH:places:landmark": f("大皇宫、大城遗址", "Grand Palace, Ayutthaya", "Grand Palace, Ayutthaya", undefined, "2026-11-02", "th_tourism"),
  "TH:places:heritage": f("大城、素可泰", "Ayutthaya, Sukhothai", "Ayutthaya, Sukhothai", undefined, "2026-10-30", "unesco"),
  "TH:places:season": f("11–2 月凉季", "Nov–Feb, cool season", "Nov–Feb, musim dingin", undefined, "2026-11-02", "th_tourism"),
  "TH:culture:religion": f("上座部佛教", "Theravada Buddhism", "Buddhisme Theravada", undefined, "2026-11-02", "th_tourism"),
  "TH:culture:etiquette": f("合十礼；不摸头、不指人", "Wai greeting; don't touch heads or point", "Salam wai; jangan sentuh kepala atau menunjuk", undefined, "2026-11-02", "th_tourism"),
  "TH:culture:festival": f("泼水节（4 月）、水灯节（11 月）", "Songkran (Apr), Loy Krathong (Nov)", "Songkran (Apr), Loy Krathong (Nov)", undefined, "2026-11-02", "th_tourism"),
  "TH:travel:currency": f("泰铢 THB", "Thai baht (THB)", "Baht (THB)", undefined, "2026-11-02", "th_tourism"),
  "TH:travel:english": f("3 / 5", "3 / 5", "3 / 5", 3, "2026-11-02", "th_tourism"),
  "TH:travel:tipping": f("常见但非强制", "Common, not mandatory", "Umum, tidak wajib", undefined, "2026-11-02", "th_tourism"),
  "TH:food:street": f("芒果糯米饭、烤肉串", "Mango sticky rice, moo ping", "Ketan mangga, moo ping", undefined, "2026-11-02", "th_tourism"),
  "TH:places:city": f("曼谷、清迈、大城", "Bangkok, Chiang Mai, Ayutthaya", "Bangkok, Chiang Mai, Ayutthaya", undefined, "2026-11-02", "th_tourism"),
  "TH:culture:greeting": f("Sawadee khrap / kha（合十问候）", "Sawadee khrap / kha (with a wai)", "Sawadee khrap / kha (dengan wai)", undefined, "2026-11-02", "th_tourism"),
  "TH:travel:transport": f("BTS/MRT + 嘟嘟车", "BTS/MRT plus tuk-tuk", "BTS/MRT plus tuk-tuk", undefined, "2026-11-02", "th_tourism"),
  "TH:food:drink": f("泰式冰茶、椰子水", "Thai iced tea, coconut water", "Teh es Thailand, air kelapa", undefined, "2026-11-02", "th_tourism"),
  "TH:places:daytrip": f("大城遗址一日", "Ayutthaya day trip", "Ayutthaya sehari", undefined, "2026-11-02", "th_tourism"),
  "TH:culture:dress": f("进庙遮肩过膝", "Cover shoulders and knees in temples", "Tutup bahu dan lutut di kuil", undefined, "2026-11-02", "th_tourism"),
  "TH:travel:connect": f("插头 A/B/C，游客 SIM 便宜", "Plugs A/B/C; cheap tourist SIMs", "Colokan A/B/C; SIM turis murah", undefined, "2026-11-02", "th_tourism"),

  /* Vietnam */
  "VN:food:signature": f("河粉、法棍三明治", "Pho, banh mi", "Pho, banh mi", undefined, "2026-11-02", "vn_tourism"),
  "VN:food:spice": f("2 / 5", "2 / 5", "2 / 5", 2, "2026-11-02", "vn_tourism"),
  "VN:food:staple": f("米饭与米粉", "Rice and rice noodles", "Nasi dan mi beras", undefined, "2026-11-02", "vn_tourism"),
  "VN:places:landmark": f("下龙湾、会安古城", "Ha Long Bay, Hoi An", "Ha Long Bay, Hoi An", undefined, "2026-11-02", "vn_tourism"),
  "VN:places:heritage": f("下龙湾、会安、顺化", "Ha Long Bay, Hoi An, Hue", "Ha Long Bay, Hoi An, Hue", undefined, "2026-10-30", "unesco"),
  "VN:places:season": f("10–4 月，南北差异大", "Oct–Apr; north and south differ", "Okt–Apr; utara dan selatan berbeda", undefined, "2026-11-02", "vn_tourism"),
  "VN:culture:religion": f("佛教与民间信仰", "Buddhism and folk belief", "Buddhisme dan kepercayaan rakyat", undefined, "2026-11-02", "vn_tourism"),
  "VN:culture:etiquette": f("双手递物；进庙脱鞋", "Two hands; shoes off in temples", "Dua tangan; lepas alas kaki di kuil", undefined, "2026-11-02", "vn_tourism"),
  "VN:culture:festival": f("春节（Tet，1–2 月）", "Tet (Lunar New Year, Jan–Feb)", "Tet (Tahun Baru Imlek, Jan–Feb)", undefined, "2026-11-02", "vn_tourism"),
  "VN:travel:currency": f("越南盾 VND", "Vietnamese dong (VND)", "Dong (VND)", undefined, "2026-11-02", "vn_tourism"),
  "VN:travel:english": f("2 / 5", "2 / 5", "2 / 5", 2, "2026-11-02", "vn_tourism"),
  "VN:travel:tipping": f("逐渐普遍", "Increasingly common", "Makin umum", undefined, "2026-11-02", "vn_tourism"),
  "VN:food:street": f("烤肉米线、越南法棍", "Bun cha, banh mi", "Bun cha, banh mi", undefined, "2026-11-02", "vn_tourism"),
  "VN:places:city": f("河内、会安、胡志明市", "Hanoi, Hoi An, Ho Chi Minh City", "Hanoi, Hoi An, Ho Chi Minh City", undefined, "2026-11-02", "vn_tourism"),
  "VN:culture:greeting": f("Xin chào（你好）", "Xin chao (hello)", "Xin chao", undefined, "2026-11-02", "vn_tourism"),
  "VN:travel:transport": f("Grab 摩托、出租车", "Grab bikes, taxis", "Grab motor, taksi", undefined, "2026-11-02", "vn_tourism"),
  "VN:food:drink": f("滴漏咖啡（cà phê sữa đá）", "Vietnamese drip coffee", "Kopi tetes Vietnam", undefined, "2026-11-02", "vn_tourism"),
  "VN:places:daytrip": f("下龙湾一日", "Ha Long Bay day trip", "Ha Long Bay sehari", undefined, "2026-11-02", "vn_tourism"),
  "VN:culture:dress": f("进庙遮肩，着装整洁", "Cover shoulders in temples", "Tutup bahu di kuil", undefined, "2026-11-02", "vn_tourism"),
  "VN:travel:connect": f("插头 A/C，SIM 便宜", "Plugs A/C; cheap SIMs", "Colokan A/C; SIM murah", undefined, "2026-11-02", "vn_tourism"),

  /* Singapore */
  "SG:food:signature": f("海南鸡饭、辣椒螃蟹", "Chicken rice, chili crab", "Nasi ayam Hainan, kepiting cabai", undefined, "2026-10-30", "sg_tourism"),
  "SG:food:spice": f("3 / 5", "3 / 5", "3 / 5", 3, "2026-10-30", "sg_tourism"),
  "SG:food:staple": f("米饭与面", "Rice and noodles", "Nasi dan mi", undefined, "2026-10-30", "sg_tourism"),
  "SG:places:landmark": f("滨海湾、植物园", "Marina Bay, Botanic Gardens", "Marina Bay, Kebun Raya", undefined, "2026-10-30", "sg_tourism"),
  "SG:places:heritage": f("新加坡植物园", "Singapore Botanic Gardens", "Kebun Raya Singapura", undefined, "2026-10-30", "unesco"),
  "SG:places:season": f("全年皆宜", "Year-round", "Sepanjang tahun", undefined, "2026-10-30", "sg_tourism"),
  "SG:culture:religion": f("多元信仰并存", "Multi-faith", "Multi-agama", undefined, "2026-10-30", "sg_tourism"),
  "SG:culture:etiquette": f("排队；地铁内禁饮食", "Queue; no eating on the MRT", "Antre; dilarang makan di MRT", undefined, "2026-10-30", "sg_tourism"),
  "SG:culture:festival": f("农历新年（1–2 月）、开斋节（3–4 月）、屠妖节（10–11 月）", "CNY (Jan–Feb), Hari Raya (Mar–Apr), Deepavali (Oct–Nov)", "Imlek (Jan–Feb), Hari Raya (Mar–Apr), Deepavali (Okt–Nov)", undefined, "2026-10-30", "sg_tourism"),
  "SG:travel:currency": f("新加坡元 SGD", "Singapore dollar (SGD)", "Dolar Singapura (SGD)", undefined, "2026-10-30", "sg_tourism"),
  "SG:travel:english": f("5 / 5", "5 / 5", "5 / 5", 5, "2026-10-30", "sg_tourism"),
  "SG:travel:tipping": f("不期望", "Not expected", "Tidak diharapkan", undefined, "2026-10-30", "sg_tourism"),
  "SG:food:street": f("麦士威熟食中心、老巴刹", "Maxwell Food Centre, Lau Pa Sat", "Maxwell Food Centre, Lau Pa Sat", undefined, "2026-10-30", "sg_tourism"),
  "SG:places:city": f("市区、圣淘沙", "City centre, Sentosa", "Pusat kota, Sentosa", undefined, "2026-10-30", "sg_tourism"),
  "SG:culture:greeting": f("Hello / 你好 / Vanakkam", "Hello / Ni hao / Vanakkam", "Hello / Ni hao / Vanakkam", undefined, "2026-10-30", "sg_tourism"),
  "SG:travel:transport": f("地铁 MRT 覆盖全岛", "MRT across the island", "MRT menjangkau seluruh pulau", undefined, "2026-10-30", "sg_tourism"),
  "SG:food:drink": f("Kopi、甘蔗汁", "Kopi, sugarcane juice", "Kopi, jus tebu", undefined, "2026-10-30", "sg_tourism"),
  "SG:places:daytrip": f("圣淘沙一日", "Sentosa day trip", "Sentosa sehari", undefined, "2026-10-30", "sg_tourism"),
  "SG:culture:dress": f("日常休闲即可", "Casual is fine", "Kasual saja", undefined, "2026-10-30", "sg_tourism"),
  "SG:travel:connect": f("插头 G，SIM 需护照登记", "Plug G; SIM needs passport", "Colokan G; SIM perlu paspor", undefined, "2026-10-30", "sg_tourism"),

  /* Philippines */
  "PH:food:signature": f("阿斗波、烤乳猪", "Adobo, lechon", "Adobo, lechon", undefined, "2026-10-29", "ph_tourism"),
  "PH:food:spice": f("1 / 5", "1 / 5", "1 / 5", 1, "2026-10-29", "ph_tourism"),
  "PH:food:staple": f("米饭", "Rice", "Nasi", undefined, "2026-10-29", "ph_tourism"),
  "PH:places:landmark": f("长滩岛、巧克力山", "Boracay, Chocolate Hills", "Boracay, Chocolate Hills", undefined, "2026-10-29", "ph_tourism"),
  "PH:places:heritage": f("巴纳韦梯田、维甘老城", "Banaue terraces, Vigan", "Terasering Banaue, Vigan", undefined, "2026-10-30", "unesco"),
  "PH:places:season": f("12–5 月旱季", "Dec–May, dry season", "Des–Mei, musim kering", undefined, "2026-10-29", "ph_tourism"),
  "PH:culture:religion": f("天主教为主", "Predominantly Catholic", "Mayoritas Katolik", undefined, "2026-10-29", "ph_tourism"),
  "PH:culture:etiquette": f("尊重长辈，用 po / opo", "Respect elders; use po / opo", "Hormati orang tua; pakai po / opo", undefined, "2026-10-29", "ph_tourism"),
  "PH:culture:festival": f("圣婴节（1 月）、阿提阿提汉节（1 月）", "Sinulog (Jan), Ati-Atihan (Jan)", "Sinulog (Jan), Ati-Atihan (Jan)", undefined, "2026-10-29", "ph_tourism"),
  "PH:travel:currency": f("菲律宾比索 PHP", "Philippine peso (PHP)", "Peso (PHP)", undefined, "2026-10-29", "ph_tourism"),
  "PH:travel:english": f("4 / 5", "4 / 5", "4 / 5", 4, "2026-10-29", "ph_tourism"),
  "PH:travel:tipping": f("常见", "Common", "Umum", undefined, "2026-10-29", "ph_tourism"),
  "PH:food:street": f("鱼丸串、halo-halo", "Fishball skewers, halo-halo", "Sate bakso ikan, halo-halo", undefined, "2026-10-29", "ph_tourism"),
  "PH:places:city": f("马尼拉、宿务、长滩岛", "Manila, Cebu, Boracay", "Manila, Cebu, Boracay", undefined, "2026-10-29", "ph_tourism"),
  "PH:culture:greeting": f("Kumusta（你好）/ Magandang umaga（早安）", "Kumusta (hello) / Magandang umaga (good morning)", "Kumusta / Magandang umaga", undefined, "2026-10-29", "ph_tourism"),
  "PH:travel:transport": f("Grab、吉普尼", "Grab, jeepney", "Grab, jeepney", undefined, "2026-10-29", "ph_tourism"),
  "PH:food:drink": f("芒果冰沙、halo-halo", "Mango shake, halo-halo", "Es mangga, halo-halo", undefined, "2026-10-29", "ph_tourism"),
  "PH:places:daytrip": f("大雅台火山湖一日", "Tagaytay day trip", "Tagaytay sehari", undefined, "2026-10-29", "ph_tourism"),
  "PH:culture:dress": f("进教堂遮肩", "Cover shoulders in churches", "Tutup bahu di gereja", undefined, "2026-10-29", "ph_tourism"),
  "PH:travel:connect": f("插头 A/B，SIM 需注册", "Plugs A/B; SIM registration required", "Colokan A/B; SIM wajib registrasi", undefined, "2026-10-29", "ph_tourism"),

  /* Brunei */
  "BN:food:signature": f("安布雅、椰浆饭", "Ambuyat, nasi katok", "Ambuyat, nasi katok", undefined, "2026-10-28", "bn_tourism"),
  "BN:food:spice": f("2 / 5", "2 / 5", "2 / 5", 2, "2026-10-28", "bn_tourism"),
  "BN:food:staple": f("米饭与西米", "Rice and sago", "Nasi dan sagu", undefined, "2026-10-28", "bn_tourism"),
  "BN:places:landmark": f("奥马尔·阿里·赛义夫丁清真寺", "Omar Ali Saifuddien Mosque", "Masjid Omar Ali Saifuddien", undefined, "2026-10-28", "bn_tourism"),
  "BN:places:heritage": f("甘榜亚逸水村", "Kampong Ayer", "Kampong Ayer", undefined, "2026-10-30", "unesco"),
  "BN:places:season": f("全年，避开雨季", "Year-round; avoid the wet season", "Sepanjang tahun; hindari musim hujan", undefined, "2026-10-28", "bn_tourism"),
  "BN:culture:religion": f("伊斯兰教（国教）", "Islam (state religion)", "Islam (agama resmi)", undefined, "2026-10-28", "bn_tourism"),
  "BN:culture:etiquette": f("着装保守；公共场合不饮酒", "Modest dress; no alcohol in public", "Berpakaian sopan; tanpa alkohol di tempat umum", undefined, "2026-10-28", "bn_tourism"),
  "BN:culture:festival": f("开斋节（3–4 月）", "Hari Raya (Mar–Apr)", "Hari Raya (Mar–Apr)", undefined, "2026-10-28", "bn_tourism"),
  "BN:travel:currency": f("文莱元 BND", "Brunei dollar (BND)", "Dolar Brunei (BND)", undefined, "2026-10-28", "bn_tourism"),
  "BN:travel:english": f("3 / 5", "3 / 5", "3 / 5", 3, "2026-10-28", "bn_tourism"),
  "BN:travel:tipping": f("不期望", "Not expected", "Tidak diharapkan", undefined, "2026-10-28", "bn_tourism"),
  "BN:food:street": f("椰浆饭包（nasi katok）", "Nasi katok", "Nasi katok", undefined, "2026-10-28", "bn_tourism"),
  "BN:places:city": f("斯里巴加湾市", "Bandar Seri Begawan", "Bandar Seri Begawan", undefined, "2026-10-28", "bn_tourism"),
  "BN:culture:greeting": f("Assalamualaikum / Selamat datang", "Assalamualaikum / Selamat datang", "Assalamualaikum / Selamat datang", undefined, "2026-10-28", "bn_tourism"),
  "BN:travel:transport": f("出租车与网约车，公交较少", "Taxis and ride-hailing; limited buses", "Taksi dan ride-hailing; bus terbatas", undefined, "2026-10-28", "bn_tourism"),
  "BN:food:drink": f("拉茶、椰子水", "Teh tarik, coconut water", "Teh tarik, air kelapa", undefined, "2026-10-28", "bn_tourism"),
  "BN:places:daytrip": f("甘榜亚逸水村半日", "Kampong Ayer half-day", "Kampong Ayer setengah hari", undefined, "2026-10-28", "bn_tourism"),
  "BN:culture:dress": f("着装保守；公共场合不饮酒", "Modest dress; no alcohol in public", "Berpakaian sopan; tanpa alkohol", undefined, "2026-10-28", "bn_tourism"),
  "BN:travel:connect": f("插头 G，网络好", "Plug G; good coverage", "Colokan G; jaringan baik", undefined, "2026-10-28", "bn_tourism"),

  /* Cambodia */
  "KH:food:signature": f("阿莫克鱼、高棉红咖喱", "Fish amok, Khmer red curry", "Ikan amok, kari merah Khmer", undefined, "2026-10-27", "kh_tourism"),
  "KH:food:spice": f("2 / 5", "2 / 5", "2 / 5", 2, "2026-10-27", "kh_tourism"),
  "KH:food:staple": f("米饭", "Rice", "Nasi", undefined, "2026-10-27", "kh_tourism"),
  "KH:places:landmark": f("吴哥窟、洞里萨湖", "Angkor Wat, Tonle Sap", "Angkor Wat, Tonle Sap", undefined, "2026-10-27", "kh_tourism"),
  "KH:places:heritage": f("吴哥窟、柏威夏寺", "Angkor, Preah Vihear", "Angkor, Preah Vihear", undefined, "2026-10-30", "unesco"),
  "KH:places:season": f("11–3 月旱季", "Nov–Mar, dry season", "Nov–Mar, musim kering", undefined, "2026-10-27", "kh_tourism"),
  "KH:culture:religion": f("上座部佛教", "Theravada Buddhism", "Buddhisme Theravada", undefined, "2026-10-27", "kh_tourism"),
  "KH:culture:etiquette": f("合十礼；不摸头", "Sampeah greeting; don't touch heads", "Salam sampeah; jangan sentuh kepala", undefined, "2026-10-27", "kh_tourism"),
  "KH:culture:festival": f("高棉新年（4 月）、送水节（11 月）", "Khmer New Year (Apr), Water Festival (Nov)", "Tahun Baru Khmer (Apr), Festival Air (Nov)", undefined, "2026-10-27", "kh_tourism"),
  "KH:travel:currency": f("瑞尔 KHR，美元通用", "Riel (KHR); USD widely used", "Riel (KHR); USD umum", undefined, "2026-10-27", "kh_tourism"),
  "KH:travel:english": f("2 / 5", "2 / 5", "2 / 5", 2, "2026-10-27", "kh_tourism"),
  "KH:travel:tipping": f("小额小费常见", "Small tips common", "Tip kecil umum", undefined, "2026-10-27", "kh_tourism"),
  "KH:food:street": f("炸蜘蛛、高棉红咖喱", "Fried spiders, Khmer red curry", "Laba-laba goreng, kari merah Khmer", undefined, "2026-10-27", "kh_tourism"),
  "KH:places:city": f("暹粒、金边", "Siem Reap, Phnom Penh", "Siem Reap, Phnom Penh", undefined, "2026-10-27", "kh_tourism"),
  "KH:culture:greeting": f("Chum reap suor（合十问候）", "Chum reap suor (with a sampeah)", "Chum reap suor (dengan sampeah)", undefined, "2026-10-27", "kh_tourism"),
  "KH:travel:transport": f("嘟嘟车、Grab", "Tuk-tuk, Grab", "Tuk-tuk, Grab", undefined, "2026-10-27", "kh_tourism"),
  "KH:food:drink": f("冰咖啡、棕榈糖饮品", "Iced coffee, palm sugar drinks", "Kopi es, minuman gula palem", undefined, "2026-10-27", "kh_tourism"),
  "KH:places:daytrip": f("吴哥小圈一日", "Angkor small circuit", "Rute kecil Angkor", undefined, "2026-10-27", "kh_tourism"),
  "KH:culture:dress": f("进寺遮肩过膝", "Cover shoulders and knees at temples", "Tutup bahu dan lutut di kuil", undefined, "2026-10-27", "kh_tourism"),
  "KH:travel:connect": f("插头 A/C，SIM 便宜", "Plugs A/C; cheap SIMs", "Colokan A/C; SIM murah", undefined, "2026-10-27", "kh_tourism"),

  /* Laos */
  "LA:food:signature": f("拉普、糯米饭", "Laap, sticky rice", "Laap, nasi ketan", undefined, "2026-10-27", "la_tourism"),
  "LA:food:spice": f("3 / 5", "3 / 5", "3 / 5", 3, "2026-10-27", "la_tourism"),
  "LA:food:staple": f("糯米", "Sticky rice", "Nasi ketan", undefined, "2026-10-27", "la_tourism"),
  "LA:places:landmark": f("琅勃拉邦、石缸平原", "Luang Prabang, Plain of Jars", "Luang Prabang, Dataran Guci", undefined, "2026-10-27", "la_tourism"),
  "LA:places:heritage": f("琅勃拉邦、瓦普寺", "Luang Prabang, Wat Phou", "Luang Prabang, Wat Phou", undefined, "2026-10-30", "unesco"),
  "LA:places:season": f("11–3 月凉季", "Nov–Mar, cool season", "Nov–Mar, musim dingin", undefined, "2026-10-27", "la_tourism"),
  "LA:culture:religion": f("上座部佛教", "Theravada Buddhism", "Buddhisme Theravada", undefined, "2026-10-27", "la_tourism"),
  "LA:culture:etiquette": f("双手合十；脚不指人", "Nop greeting; feet never point at people", "Salam nop; kaki tidak menunjuk orang", undefined, "2026-10-27", "la_tourism"),
  "LA:culture:festival": f("泼水节（Pi Mai，4 月）、出夏节（10 月）", "Pi Mai (Apr), Ok Phansa (Oct)", "Pi Mai (Apr), Ok Phansa (Okt)", undefined, "2026-10-27", "la_tourism"),
  "LA:travel:currency": f("基普 LAK", "Lao kip (LAK)", "Kip (LAK)", undefined, "2026-10-27", "la_tourism"),
  "LA:travel:english": f("1 / 5", "1 / 5", "1 / 5", 1, "2026-10-27", "la_tourism"),
  "LA:travel:tipping": f("不普遍", "Not expected", "Tidak lazim", undefined, "2026-10-27", "la_tourism"),
  "LA:food:street": f("烤鸡、木瓜沙拉", "Ping gai, tam mak hoong", "Ping gai, tam mak hoong", undefined, "2026-10-27", "la_tourism"),
  "LA:places:city": f("琅勃拉邦、万象", "Luang Prabang, Vientiane", "Luang Prabang, Vientiane", undefined, "2026-10-27", "la_tourism"),
  "LA:culture:greeting": f("Sabaidee（你好）", "Sabaidee (hello)", "Sabaidee", undefined, "2026-10-27", "la_tourism"),
  "LA:travel:transport": f("嘟嘟车、双条车", "Tuk-tuk, songthaew", "Tuk-tuk, songthaew", undefined, "2026-10-27", "la_tourism"),
  "LA:food:drink": f("老挝咖啡、Beerlao", "Lao coffee, Beerlao", "Kopi Laos, Beerlao", undefined, "2026-10-27", "la_tourism"),
  "LA:places:daytrip": f("光西瀑布一日", "Kuang Si Falls day trip", "Air Terjun Kuang Si sehari", undefined, "2026-10-27", "la_tourism"),
  "LA:culture:dress": f("进寺遮肩", "Cover shoulders at temples", "Tutup bahu di kuil", undefined, "2026-10-27", "la_tourism"),
  "LA:travel:connect": f("插头 A/C，网络一般", "Plugs A/C; patchy coverage", "Colokan A/C; jaringan terbatas", undefined, "2026-10-27", "la_tourism"),

  /* Myanmar */
  "MM:food:signature": f("鱼汤米线、茶叶沙拉", "Mohinga, tea leaf salad", "Mohinga, salad daun teh", undefined, "2026-10-26", "mm_tourism"),
  "MM:food:spice": f("3 / 5", "3 / 5", "3 / 5", 3, "2026-10-26", "mm_tourism"),
  "MM:food:staple": f("米饭与米线", "Rice and rice noodles", "Nasi dan mi beras", undefined, "2026-10-26", "mm_tourism"),
  "MM:places:landmark": f("蒲甘、大金塔", "Bagan, Shwedagon", "Bagan, Shwedagon", undefined, "2026-10-26", "mm_tourism"),
  "MM:places:heritage": f("蒲甘、骠国古城", "Bagan, Pyu ancient cities", "Bagan, kota kuno Pyu", undefined, "2026-10-30", "unesco"),
  "MM:places:season": f("11–2 月凉季", "Nov–Feb, cool season", "Nov–Feb, musim dingin", undefined, "2026-10-26", "mm_tourism"),
  "MM:culture:religion": f("上座部佛教", "Theravada Buddhism", "Buddhisme Theravada", undefined, "2026-10-26", "mm_tourism"),
  "MM:culture:etiquette": f("进塔脱鞋；着装过膝", "Shoes off at pagodas; cover knees", "Lepas alas kaki di pagoda; pakaian menutup lutut", undefined, "2026-10-26", "mm_tourism"),
  "MM:culture:festival": f("泼水节（Thingyan，4 月）、点灯节（10–11 月）", "Thingyan (Apr), Tazaungdaing (Oct–Nov)", "Thingyan (Apr), Tazaungdaing (Okt–Nov)", undefined, "2026-10-26", "mm_tourism"),
  "MM:travel:currency": f("缅元 MMK", "Kyat (MMK)", "Kyat (MMK)", undefined, "2026-10-26", "mm_tourism"),
  "MM:travel:english": f("2 / 5", "2 / 5", "2 / 5", 2, "2026-10-26", "mm_tourism"),
  "MM:travel:tipping": f("小额小费常见", "Small tips common", "Tip kecil umum", undefined, "2026-10-26", "mm_tourism"),
  "MM:food:street": f("茶叶沙拉、炸豆饼", "Tea leaf salad, fried bean cakes", "Salad daun teh, kue kacang goreng", undefined, "2026-10-26", "mm_tourism"),
  "MM:places:city": f("仰光、蒲甘、曼德勒", "Yangon, Bagan, Mandalay", "Yangon, Bagan, Mandalay", undefined, "2026-10-26", "mm_tourism"),
  "MM:culture:greeting": f("Mingalaba（你好）", "Mingalaba (hello)", "Mingalaba", undefined, "2026-10-26", "mm_tourism"),
  "MM:travel:transport": f("出租车、网约车有限", "Taxis; ride-hailing is limited", "Taksi; ride-hailing terbatas", undefined, "2026-10-26", "mm_tourism"),
  "MM:food:drink": f("缅甸奶茶", "Myanmar milk tea", "Teh susu Myanmar", undefined, "2026-10-26", "mm_tourism"),
  "MM:places:daytrip": f("蒲甘日出半日", "Bagan sunrise half-day", "Sunrise Bagan setengah hari", undefined, "2026-10-26", "mm_tourism"),
  "MM:culture:dress": f("进塔脱鞋、过膝", "Shoes off at pagodas; cover knees", "Lepas alas kaki; tutup lutut", undefined, "2026-10-26", "mm_tourism"),
  "MM:travel:connect": f("插头 A/C/D，网络受限", "Plugs A/C/D; limited connectivity", "Colokan A/C/D; jaringan terbatas", undefined, "2026-10-26", "mm_tourism"),

  /* Food pilot: breakfast / dessert / dietary notes */
  "ID:food:breakfast": f("椰浆饭（nasi uduk）、鸡肉粥；清晨路边摊就开", "Nasi uduk, chicken congee; street stalls open early", "Nasi uduk, bubur ayam; warung buka pagi", undefined, "2026-11-30", "id_tourism"),
  "ID:food:dessert": f("Klepon、炸香蕉、es campur", "Klepon, fried banana, es campur", "Klepon, pisang goreng, es campur", undefined, "2026-11-30", "id_tourism"),
  "ID:food:dietary": f("穆斯林为主，猪肉少见；巴厘印度教社区可吃到猪肉。点单可说 tanpa babi（不要猪肉）", "Mostly Muslim, pork is uncommon; Bali's Hindu communities serve it. Say “tanpa babi” for no pork.", "Mayoritas Muslim, babi jarang; komunitas Hindu Bali menyajikannya. Bilang “tanpa babi”.", undefined, "2026-11-30", "id_tourism"),
  "MY:food:breakfast": f("椰浆饭、印度煎饼、拉茶", "Nasi lemak, roti canai, teh tarik", "Nasi lemak, roti canai, teh tarik", undefined, "2026-11-30", "my_tourism"),
  "MY:food:dessert": f("煎蕊、娘惹糕、炸香蕉", "Cendol, nyonya kuih, fried banana", "Cendol, kuih nyonya, pisang goreng", undefined, "2026-11-30", "my_tourism"),
  "MY:food:dietary": f("清真认证普遍；华人区可见猪肉；点单先看 halal 标识", "Halal certification is common; pork appears in Chinese areas; look for the halal mark.", "Sertifikasi halal umum; babi ada di area Tionghoa; cari tanda halal.", undefined, "2026-11-30", "my_tourism"),
  "TH:food:breakfast": f("泰式粥（jok）、油条、泰式咖啡", "Jok rice porridge, patongo, Thai coffee", "Bubur jok, patongo, kopi Thailand", undefined, "2026-11-30", "th_tourism"),
  "TH:food:dessert": f("芒果糯米饭、椰浆甜汤、蛋黄球", "Mango sticky rice, ruam mit, thong yot", "Mango sticky rice, ruam mit, thong yot", undefined, "2026-11-30", "th_tourism"),
  "TH:food:dietary": f("佛教为主，饮食无全国性禁忌；清真标识常见。素食说 kin jay，或 mai sai nam pla（不加鱼露）", "Mostly Buddhist with no national food taboo; halal marks are common. For vegan, say “kin jay” or “mai sai nam pla” (no fish sauce).", "Mayoritas Buddha, tanpa pantangan makanan nasional; tanda halal umum. Untuk vegan, bilang “kin jay” atau “mai sai nam pla” (tanpa kecap ikan).", undefined, "2026-11-30", "th_tourism"),
  "VN:food:breakfast": f("河粉、越式法棍、炼乳咖啡", "Pho, banh mi, cà phê sữa đá", "Pho, banh mi, kopi susu", undefined, "2026-11-30", "vn_tourism"),
  "VN:food:dessert": f("越南甜汤（chè）、焦糖布丁", "Chè sweet soups, bánh flan", "Sup manis chè, bánh flan", undefined, "2026-11-30", "vn_tourism"),
  "VN:food:dietary": f("鱼露（nước mắm）几乎每桌都有；素食说 ăn chay，并确认不加鱼露", "Fish sauce is on almost every table; say “ăn chay” for vegetarian and confirm no fish sauce.", "Kecap ikan hampir selalu ada; bilang “ăn chay” untuk vegetarian dan pastikan tanpa kecap ikan.", undefined, "2026-11-30", "vn_tourism"),
  "SG:food:breakfast": f("咖椰吐司、半熟蛋、咖啡或拉茶", "Kaya toast, soft-boiled eggs, kopi or teh", "Roti kaya, telur setengah matang, kopi atau teh", undefined, "2026-11-30", "sg_tourism"),
  "SG:food:dessert": f("红豆冰、煎蕊、南洋糕", "Ice kachang, chendol, kueh", "Ice kachang, chendol, kueh", undefined, "2026-11-30", "sg_tourism"),
  "SG:food:dietary": f("多元饮食：清真、印度教素食、中式猪肉并存；看摊位认证", "Halal, Hindu vegetarian and Chinese pork all coexist; check stall certifications.", "Halal, vegetarian Hindu, dan babi Tionghoa berdampingan; cek sertifikasi lapak.", undefined, "2026-11-30", "sg_tourism"),
  "PH:food:breakfast": f("Tapsilog、pandesal 面包、barako 咖啡", "Tapsilog, pandesal, kapeng barako", "Tapsilog, pandesal, kapeng barako", undefined, "2026-11-30", "ph_tourism"),
  "PH:food:dessert": f("Halo-halo、leche flan、bibingka", "Halo-halo, leche flan, bibingka", "Halo-halo, leche flan, bibingka", undefined, "2026-11-30", "ph_tourism"),
  "PH:food:dietary": f("天主教为主，猪肉常见；穆斯林地区有清真选择；素食可说 no meat", "Catholic majority, pork is common; halal options exist in Muslim areas; say “no meat” for vegetarian.", "Mayoritas Katolik, babi umum; ada pilihan halal di area Muslim; bilang “no meat” untuk vegetarian.", undefined, "2026-11-30", "ph_tourism"),
  "BN:food:breakfast": f("Nasi katok、烤糯米包、拉茶", "Nasi katok, pulut panggang, teh tarik", "Nasi katok, pulut panggang, teh tarik", undefined, "2026-11-30", "bn_tourism"),
  "BN:food:dessert": f("马来糕（kuih）、kelupis、wajid", "Malay kuih, kelupis, wajid", "Kuih Melayu, kelupis, wajid", undefined, "2026-11-30", "bn_tourism"),
  "BN:food:dietary": f("伊斯兰教为主，清真；猪肉和酒精很少见。点单认 halal 标识", "Predominantly Muslim and halal; pork and alcohol are rare. Look for the halal mark.", "Mayoritas Muslim dan halal; babi dan alkohol jarang. Cari tanda halal.", undefined, "2026-11-30", "bn_tourism"),
  "KH:food:breakfast": f("Kuy teav 米粉汤、num pang 法棍、冰咖啡", "Kuy teav noodle soup, num pang, iced coffee", "Kuy teav, num pang, kopi dingin", undefined, "2026-11-30", "kh_tourism"),
  "KH:food:dessert": f("Num kom、num kroch、椰浆糯米甜点", "Num kom, num kroch, coconut sticky-rice sweets", "Num kom, num kroch, manisan ketan kelapa", undefined, "2026-11-30", "kh_tourism"),
  "KH:food:dietary": f("佛教为主，无全国性禁忌；鱼露和虾酱常见。素食说 no fish sauce / no shrimp paste", "Mostly Buddhist with no national taboo; fish sauce and shrimp paste are common. Ask for no fish sauce or shrimp paste.", "Mayoritas Buddha, tanpa pantangan nasional; kecap ikan dan pasta udang umum. Minta tanpa keduanya.", undefined, "2026-11-30", "kh_tourism"),
  "LA:food:breakfast": f("Khao piak sen 米线汤、khao jee 烤糯米", "Khao piak sen, khao jee", "Khao piak sen, khao jee", undefined, "2026-11-30", "la_tourism"),
  "LA:food:dessert": f("Khao lam 竹筒糯米饭、nam van 甜汤", "Khao lam, nam van", "Khao lam, nam van", undefined, "2026-11-30", "la_tourism"),
  "LA:food:dietary": f("糯米饭是主食；鱼露、虾酱常见。素食说 no fish sauce / no meat", "Sticky rice is the staple; fish sauce and shrimp paste are common. Ask for no fish sauce or meat.", "Ketan adalah makanan pokok; kecap ikan dan pasta udang umum. Minta tanpa kecap ikan atau daging.", undefined, "2026-11-30", "la_tourism"),
  "MM:food:breakfast": f("Mohinga 鱼汤米线、e kya kway 油条、laphet thoke", "Mohinga, e kya kway, laphet thoke", "Mohinga, e kya kway, laphet thoke", undefined, "2026-11-30", "mm_tourism"),
  "MM:food:dessert": f("Shwe yin aye、moun 米糕、棕榈糖甜点", "Shwe yin aye, moun, jaggery sweets", "Shwe yin aye, moun, manisan gula palem", undefined, "2026-11-30", "mm_tourism"),
  "MM:food:dietary": f("佛教为主；部分民族/地区有清真；猪肉并非普遍。素食说 no meat / no fish sauce", "Mostly Buddhist; halal options exist in some communities; pork is not universal. Ask for no meat or fish sauce.", "Mayoritas Buddha; ada pilihan halal di sebagian komunitas; babi tidak universal. Minta tanpa daging atau kecap ikan.", undefined, "2026-11-30", "mm_tourism"),

  /* Country basics: capital + main language */
  "ID:travel:capital": f("雅加达", "Jakarta", "Jakarta", undefined, "2026-11-30", "id_tourism"),
  "ID:culture:language": f("印尼语（Bahasa Indonesia）", "Indonesian (Bahasa Indonesia)", "Bahasa Indonesia", undefined, "2026-11-30", "id_tourism"),
  "MY:travel:capital": f("吉隆坡", "Kuala Lumpur", "Kuala Lumpur", undefined, "2026-11-30", "my_tourism"),
  "MY:culture:language": f("马来语（Bahasa Melayu）", "Malay (Bahasa Melayu)", "Bahasa Melayu", undefined, "2026-11-30", "my_tourism"),
  "TH:travel:capital": f("曼谷", "Bangkok", "Bangkok", undefined, "2026-11-30", "th_tourism"),
  "TH:culture:language": f("泰语", "Thai", "Bahasa Thailand", undefined, "2026-11-30", "th_tourism"),
  "VN:travel:capital": f("河内", "Hanoi", "Hanoi", undefined, "2026-11-30", "vn_tourism"),
  "VN:culture:language": f("越南语", "Vietnamese", "Bahasa Vietnam", undefined, "2026-11-30", "vn_tourism"),
  "SG:travel:capital": f("新加坡", "Singapore", "Singapura", undefined, "2026-11-30", "sg_tourism"),
  "SG:culture:language": f("英语、马来语、华语、泰米尔语（均为官方语言）", "English, Malay, Mandarin and Tamil (all official)", "Inggris, Melayu, Mandarin, dan Tamil (semua resmi)", undefined, "2026-11-30", "sg_tourism"),
  "PH:travel:capital": f("马尼拉", "Manila", "Manila", undefined, "2026-11-30", "ph_tourism"),
  "PH:culture:language": f("菲律宾语（Filipino）、英语", "Filipino and English", "Filipino dan Inggris", undefined, "2026-11-30", "ph_tourism"),
  "BN:travel:capital": f("斯里巴加湾市", "Bandar Seri Begawan", "Bandar Seri Begawan", undefined, "2026-11-30", "bn_tourism"),
  "BN:culture:language": f("马来语", "Malay", "Bahasa Melayu", undefined, "2026-11-30", "bn_tourism"),
  "KH:travel:capital": f("金边", "Phnom Penh", "Phnom Penh", undefined, "2026-11-30", "kh_tourism"),
  "KH:culture:language": f("高棉语（Khmer）", "Khmer", "Bahasa Khmer", undefined, "2026-11-30", "kh_tourism"),
  "LA:travel:capital": f("万象", "Vientiane", "Vientiane", undefined, "2026-11-30", "la_tourism"),
  "LA:culture:language": f("老挝语（Lao）", "Lao", "Bahasa Lao", undefined, "2026-11-30", "la_tourism"),
  "MM:travel:capital": f("内比都", "Naypyidaw", "Naypyidaw", undefined, "2026-11-30", "mm_tourism"),
  "MM:culture:language": f("缅甸语（Burmese）", "Burmese", "Bahasa Burma", undefined, "2026-11-30", "mm_tourism"),

  /* Practical basics: visa / safety / health / airport / budget */
  "ID:travel:visa": f("中国护照通常需提前办签证或电子签；入境政策以印尼移民局为准", "Chinese passports usually need a visa or e-VOA; check Indonesian immigration.", "Paspor Tiongkok biasanya perlu visa atau e-VOA; cek imigrasi Indonesia.", undefined, "2026-11-30", "id_tourism"),
  "ID:travel:safety": f("总体适合旅行；注意飞车抢包、夜间偏僻路段和交通规则", "Generally safe; watch bag snatching, isolated night streets and traffic.", "Umumnya aman; waspadai begal, jalan sepi malam, dan lalu lintas.", undefined, "2026-11-30", "id_tourism"),
  "ID:travel:health": f("注意饮水、防晒和蚊虫；登革热风险按地区不同", "Watch water, sun and mosquitoes; dengue risk varies by region.", "Perhatikan air, matahari, dan nyamuk; risiko demam berdarah berbeda per daerah.", undefined, "2026-11-30", "id_tourism"),
  "ID:travel:airport": f("雅加达苏加诺-哈达 CGK；哈利姆 HLP", "Jakarta Soekarno-Hatta (CGK); Halim (HLP).", "Jakarta Soekarno-Hatta (CGK); Halim (HLP).", undefined, "2026-11-30", "id_tourism"),
  "ID:travel:budget": f("中等偏低：青旅和路边摊便宜，城市打车与酒类偏高", "Low-to-mid: hostels and street food are cheap; city transport and alcohol cost more.", "Menengah ke bawah: hostel dan makanan jalanan murah; transport kota dan alkohol lebih mahal.", undefined, "2026-11-30", "id_tourism"),
  "MY:travel:visa": f("中国护照通常需签证或电子签；以马来西亚移民局为准", "Chinese passports usually need a visa or e-visa; check Malaysian immigration.", "Paspor Tiongkok biasanya perlu visa atau e-visa; cek imigrasi Malaysia.", undefined, "2026-11-30", "my_tourism"),
  "MY:travel:safety": f("总体安全；注意摩托抢包、夜市人流和雨季积水", "Generally safe; watch motorbike bag snatching, crowded markets and wet-season flooding.", "Umumnya aman; waspadai begal motor, pasar ramai, dan banjir musim hujan.", undefined, "2026-11-30", "my_tourism"),
  "MY:travel:health": f("注意防晒、蚊虫和冰饮卫生；登革热按地区", "Watch sun, mosquitoes and ice hygiene; dengue varies by region.", "Perhatikan matahari, nyamuk, dan kebersihan es; demam berdarah berbeda per daerah.", undefined, "2026-11-30", "my_tourism"),
  "MY:travel:airport": f("吉隆坡 KLIA/KLIA2；梳邦 SZB", "Kuala Lumpur KLIA/KLIA2; Subang (SZB).", "Kuala Lumpur KLIA/KLIA2; Subang (SZB).", undefined, "2026-11-30", "my_tourism"),
  "MY:travel:budget": f("中等：住宿跨度大，槟城与马六甲通常低于吉隆坡", "Mid-range: lodging spans widely; Penang and Melaka usually cost less than KL.", "Menengah: harga penginapan bervariasi; Penang dan Melaka biasanya lebih murah dari KL.", undefined, "2026-11-30", "my_tourism"),
  "TH:travel:visa": f("中国护照是否免签会调整；出发前查泰国移民局", "Visa-free rules for Chinese passports change; check Thai immigration before booking.", "Aturan bebas visa untuk paspor Tiongkok berubah; cek imigrasi Thailand sebelum memesan.", undefined, "2026-11-30", "th_tourism"),
  "TH:travel:safety": f("旅游区总体安全；注意 tuk-tuk 报价、扒手和夜间", "Tourist areas are generally safe; watch tuk-tuk fares, pickpockets and night streets.", "Area wisata umumnya aman; waspadai tarif tuk-tuk, copet, dan jalan malam.", undefined, "2026-11-30", "th_tourism"),
  "TH:travel:health": f("注意防晒、蚊虫和街边冰饮；登革热按地区", "Watch sun, mosquitoes and street ice; dengue varies by region.", "Perhatikan matahari, nyamuk, dan es jalanan; demam berdarah berbeda per daerah.", undefined, "2026-11-30", "th_tourism"),
  "TH:travel:airport": f("曼谷素万那普 BKK；廊曼 DMK", "Bangkok Suvarnabhumi (BKK); Don Mueang (DMK).", "Bangkok Suvarnabhumi (BKK); Don Mueang (DMK).", undefined, "2026-11-30", "th_tourism"),
  "TH:travel:budget": f("中等：路边摊便宜，海岛和曼谷住宿偏高", "Mid-range: street food is cheap; islands and Bangkok lodging cost more.", "Menengah: makanan jalanan murah; pulau dan penginapan Bangkok lebih mahal.", undefined, "2026-11-30", "th_tourism"),
  "VN:travel:visa": f("中国护照需电子签或签证；以越南移民局为准", "Chinese passports need an e-visa or visa; check Vietnamese immigration.", "Paspor Tiongkok perlu e-visa atau visa; cek imigrasi Vietnam.", undefined, "2026-11-30", "vn_tourism"),
  "VN:travel:safety": f("总体安全；注意摩托抢包、过马路和夜间", "Generally safe; watch motorbike bag snatching, crossing roads and night streets.", "Umumnya aman; waspadai begal motor, menyeberang jalan, dan malam hari.", undefined, "2026-11-30", "vn_tourism"),
  "VN:travel:health": f("注意饮水、防晒和蚊虫；北部山区疟疾风险", "Watch water, sun and mosquitoes; malaria risk in northern highlands.", "Perhatikan air, matahari, dan nyamuk; risiko malaria di dataran tinggi utara.", undefined, "2026-11-30", "vn_tourism"),
  "VN:travel:airport": f("河内内排 HAN；胡志明新山一 SGN", "Hanoi Noi Bai (HAN); Ho Chi Minh City Tan Son Nhat (SGN).", "Hanoi Noi Bai (HAN); Ho Chi Minh Tan Son Nhat (SGN).", undefined, "2026-11-30", "vn_tourism"),
  "VN:travel:budget": f("偏低到中等：街头餐饮便宜，旺季机票和住宿上涨", "Low-to-mid: street food is cheap; peak-season flights and rooms rise.", "Menengah ke bawah: makanan jalanan murah; tiket dan kamar musim ramai naik.", undefined, "2026-11-30", "vn_tourism"),
  "SG:travel:visa": f("中国护照通常需签证；以新加坡移民局为准", "Chinese passports usually need a visa; check Singapore immigration.", "Paspor Tiongkok biasanya perlu visa; cek imigrasi Singapura.", undefined, "2026-11-30", "sg_tourism"),
  "SG:travel:safety": f("非常安全；注意交通规则、禁烟区和夜间", "Very safe; watch traffic rules, no-smoking zones and night streets.", "Sangat aman; perhatikan aturan lalu lintas, kawasan dilarang merokok, dan malam.", undefined, "2026-11-30", "sg_tourism"),
  "SG:travel:health": f("饮水安全；注意防晒、空调温差和蚊虫", "Tap water is safe; watch sun, air-conditioning shifts and mosquitoes.", "Air keran aman; perhatikan matahari, perbedaan AC, dan nyamuk.", undefined, "2026-11-30", "sg_tourism"),
  "SG:travel:airport": f("樟宜机场 SIN", "Changi Airport (SIN).", "Bandara Changi (SIN).", undefined, "2026-11-30", "sg_tourism"),
  "SG:travel:budget": f("偏高：住宿和酒类贵，小贩中心能把餐费压下来", "High: lodging and alcohol are costly; hawker centres keep meals affordable.", "Tinggi: penginapan dan alkohol mahal; hawker centre menekan biaya makan.", undefined, "2026-11-30", "sg_tourism"),
  "PH:travel:visa": f("中国护照需提前办签证；以菲律宾驻华使馆为准", "Chinese passports need a visa in advance; check the Philippine embassy.", "Paspor Tiongkok perlu visa lebih dulu; cek kedutaan Filipina.", undefined, "2026-11-30", "ph_tourism"),
  "PH:travel:safety": f("旅游区总体安全；注意扒手、夜间和台风季预警", "Tourist areas are generally safe; watch pickpockets, night streets and typhoon alerts.", "Area wisata umumnya aman; waspadai copet, malam, dan peringatan topan.", undefined, "2026-11-30", "ph_tourism"),
  "PH:travel:health": f("注意饮水、防晒、蚊虫；台风季看预警", "Watch water, sun and mosquitoes; check typhoon alerts in season.", "Perhatikan air, matahari, dan nyamuk; cek peringatan topan di musimnya.", undefined, "2026-11-30", "ph_tourism"),
  "PH:travel:airport": f("马尼拉 NAIA；克拉克 CRK", "Manila NAIA (MNL); Clark (CRK).", "Manila NAIA (MNL); Clark (CRK).", undefined, "2026-11-30", "ph_tourism"),
  "PH:travel:budget": f("偏低到中等：餐饮便宜，海岛交通和住宿偏高", "Low-to-mid: food is cheap; island transport and lodging cost more.", "Menengah ke bawah: makanan murah; transport pulau dan penginapan lebih mahal.", undefined, "2026-11-30", "ph_tourism"),
  "BN:travel:visa": f("中国护照需提前办签证或入境许可；以文莱移民局为准", "Chinese passports need a visa or entry permit; check Brunei immigration.", "Paspor Tiongkok perlu visa atau izin masuk; cek imigrasi Brunei.", undefined, "2026-11-30", "bn_tourism"),
  "BN:travel:safety": f("治安良好；注意周五礼拜时段和交通", "Very safe; note Friday prayer hours and road traffic.", "Sangat aman; perhatikan waktu salat Jumat dan lalu lintas.", undefined, "2026-11-30", "bn_tourism"),
  "BN:travel:health": f("饮水安全；注意防晒、蚊虫和空调温差", "Tap water is safe; watch sun, mosquitoes and air-conditioning shifts.", "Air keran aman; perhatikan matahari, nyamuk, dan perbedaan AC.", undefined, "2026-11-30", "bn_tourism"),
  "BN:travel:airport": f("文莱国际机场 BWN", "Brunei International Airport (BWN).", "Bandara Internasional Brunei (BWN).", undefined, "2026-11-30", "bn_tourism"),
  "BN:travel:budget": f("中等偏高：住宿选择少，餐饮和交通价格稳定", "Mid-to-high: limited lodging, stable food and transport prices.", "Menengah ke atas: pilihan penginapan terbatas, harga makanan dan transport stabil.", undefined, "2026-11-30", "bn_tourism"),
  "KH:travel:visa": f("可办电子签或落地签；以柬埔寨移民局为准", "E-visa or visa on arrival is available; check Cambodian immigration.", "E-visa atau visa on arrival tersedia; cek imigrasi Kamboja.", undefined, "2026-11-30", "kh_tourism"),
  "KH:travel:safety": f("旅游区总体安全；注意扒手、夜间和交通", "Tourist areas are generally safe; watch pickpockets, night streets and traffic.", "Area wisata umumnya aman; waspadai copet, malam, dan lalu lintas.", undefined, "2026-11-30", "kh_tourism"),
  "KH:travel:health": f("注意饮水、防晒和蚊虫；登革热与疟疾按地区", "Watch water, sun and mosquitoes; dengue and malaria vary by region.", "Perhatikan air, matahari, dan nyamuk; demam berdarah dan malaria berbeda per daerah.", undefined, "2026-11-30", "kh_tourism"),
  "KH:travel:airport": f("金边 PNH；暹粒 REP", "Phnom Penh (PNH); Siem Reap (REP).", "Phnom Penh (PNH); Siem Reap (REP).", undefined, "2026-11-30", "kh_tourism"),
  "KH:travel:budget": f("偏低：餐饮住宿便宜，门票和包车占大头", "Low: food and lodging are cheap; tickets and hired cars add up.", "Rendah: makanan dan penginapan murah; tiket dan sewa mobil menambah biaya.", undefined, "2026-11-30", "kh_tourism"),
  "LA:travel:visa": f("可办电子签或落地签；以老挝移民局为准", "E-visa or visa on arrival is available; check Lao immigration.", "E-visa atau visa on arrival tersedia; cek imigrasi Laos.", undefined, "2026-11-30", "la_tourism"),
  "LA:travel:safety": f("总体安全；注意夜间、摩托车和偏远地区", "Generally safe; watch night streets, motorbikes and remote areas.", "Umumnya aman; waspadai malam, motor, dan daerah terpencil.", undefined, "2026-11-30", "la_tourism"),
  "LA:travel:health": f("注意饮水、防晒和蚊虫；疟疾按地区", "Watch water, sun and mosquitoes; malaria varies by region.", "Perhatikan air, matahari, dan nyamuk; malaria berbeda per daerah.", undefined, "2026-11-30", "la_tourism"),
  "LA:travel:airport": f("万象瓦岱 VTE；琅勃拉邦 LPQ", "Vientiane Wattay (VTE); Luang Prabang (LPQ).", "Vientiane Wattay (VTE); Luang Prabang (LPQ).", undefined, "2026-11-30", "la_tourism"),
  "LA:travel:budget": f("偏低：住宿餐饮便宜，交通耗时", "Low: lodging and food are cheap; transport is slow.", "Rendah: penginapan dan makanan murah; transportasi lambat.", undefined, "2026-11-30", "la_tourism"),
  "MM:travel:visa": f("中国护照需提前办签证或电子签；以缅甸移民局为准", "Chinese passports need a visa or e-visa; check Myanmar immigration.", "Paspor Tiongkok perlu visa atau e-visa; cek imigrasi Myanmar.", undefined, "2026-11-30", "mm_tourism"),
  "MM:travel:safety": f("出行前查旅行提示；注意夜间、偏远地区和局势", "Check travel advisories; watch night streets, remote areas and the security situation.", "Cek imbauan perjalanan; waspadai malam, daerah terpencil, dan situasi keamanan.", undefined, "2026-11-30", "mm_tourism"),
  "MM:travel:health": f("注意饮水、防晒和蚊虫；疟疾与登革热按地区", "Watch water, sun and mosquitoes; malaria and dengue vary by region.", "Perhatikan air, matahari, dan nyamuk; malaria dan demam berdarah berbeda per daerah.", undefined, "2026-11-30", "mm_tourism"),
  "MM:travel:airport": f("仰光 RGN；曼德勒 MDL", "Yangon (RGN); Mandalay (MDL).", "Yangon (RGN); Mandalay (MDL).", undefined, "2026-11-30", "mm_tourism"),
  "MM:travel:budget": f("偏低：住宿餐饮便宜，现金和交通需准备", "Low: lodging and food are cheap; bring cash and plan transport.", "Rendah: penginapan dan makanan murah; bawa tunai dan rencanakan transport.", undefined, "2026-11-30", "mm_tourism"),
};

export function getFact(
  country: string,
  domain: string,
  key: string,
): Fact | undefined {
  if (UNAVAILABLE_COUNTRIES.has(country.toUpperCase())) return undefined;
  return FACTS[`${country}:${domain}:${key}`];
}

export function factsFor(
  country: string,
  domain: string,
): { row: Row; fact: Fact }[] {
  const rows = DOMAIN_ROWS[domain] ?? [];
  return rows
    .map((row) => ({ row, fact: getFact(country, domain, row.key) }))
    .filter((x): x is { row: Row; fact: Fact } => Boolean(x.fact));
}

/* ------------------------------------------------------------------ */
/* Verdict engine (demo)                                               */
/* ------------------------------------------------------------------ */

export type Verdict =
  | "same"
  | "different"
  | "a_higher"
  | "b_higher"
  | "unknown"
  | "not_comparable";

export function computeVerdict(row: Row, a?: Fact, b?: Fact): Verdict {
  if (!a || !b) return "unknown";
  if (row.kind === "text") {
    return a.value.zh.trim() === b.value.zh.trim() ? "same" : "different";
  }
  if (a.n === undefined || b.n === undefined) return "not_comparable";
  if (a.n === b.n) return "same";
  return a.n > b.n ? "a_higher" : "b_higher";
}

export function verdictLabel(lang: Lang, row: Row, verdict: Verdict): string {
  if ((verdict === "a_higher" || verdict === "b_higher") && row.higherLabel) {
    return verdict === "a_higher"
      ? row.higherLabel.a[lang]
      : row.higherLabel.b[lang];
  }
  const labels = {
    same: { zh: "相近", en: "Similar", id: "Mirip" },
    different: { zh: "各有特色", en: "Distinct", id: "Berbeda khas" },
    a_higher: { zh: "A 更高", en: "A higher", id: "A lebih tinggi" },
    b_higher: { zh: "B 更高", en: "B higher", id: "B lebih tinggi" },
    unknown: { zh: "资料不足", en: "Insufficient data", id: "Data kurang" },
    not_comparable: { zh: "难以比较", en: "Not comparable", id: "Tidak sebanding" },
  } as const;
  return labels[verdict][lang];
}

/* ------------------------------------------------------------------ */
/* Demo answer                                                         */
/* ------------------------------------------------------------------ */

export const DEMO_ANSWER: Record<
  Lang,
  { question: string; answer: string; citations: string[] }
> = {
  zh: {
    question: "印尼和越南的街头美食有什么不同？",
    answer:
      "结论：印尼街头美食重在「酱与香料」，越南更偏「清爽与鲜酸」，两者都适合从路边摊入门。\n\n印尼的炒饭、沙爹和仁当牛肉常以椰浆、花生酱和甜酱油打底，味道厚、层次多 [S1]。越南则以鱼露、青柠和新鲜香草提味，河粉、法棍三明治和烤肉米线是街头三件套 [S2]。\n\n如果怕辣，印尼的参巴辣酱通常单独给，可以先少放；越南整体辣度更温和 [S1][S2]。",
    citations: ["id_tourism", "vn_tourism"],
  },
  en: {
    question: "How does Indonesian street food differ from Vietnamese?",
    answer:
      "Bottom line: Indonesian street food is built on sambal and spice pastes, while Vietnamese food leans bright, herby and sour. Both are best started at a roadside stall.\n\nIn Indonesia, nasi goreng, satay and rendang rely on coconut milk, peanut sauce and sweet soy for a deep, layered taste [S1]. Vietnam lifts dishes with fish sauce, lime and fresh herbs; pho, banh mi and bun cha are the street trio [S2].\n\nIf you are heat-sensitive, sambal is usually served on the side in Indonesia, while Vietnamese food is generally milder [S1][S2].",
    citations: ["id_tourism", "vn_tourism"],
  },
  id: {
    question: "Apa bedanya kuliner jalanan Indonesia dan Vietnam?",
    answer:
      "Intinya: kuliner jalanan Indonesia bertumpu pada sambal dan bumbu, sementara Vietnam lebih segar, herbal, dan asam. Keduanya paling pas dimulai dari warung pinggir jalan.\n\nDi Indonesia, nasi goreng, sate, dan rendang memakai santan, saus kacang, dan kecap manis [S1]. Vietnam memakai kecap ikan, jeruk nipis, dan daun segar; pho, banh mi, dan bun cha adalah trio jalanannya [S2].\n\nJika tidak tahan pedas, sambal biasanya terpisah di Indonesia, sedangkan masakan Vietnam umumnya lebih ringan pedasnya [S1][S2].",
    citations: ["id_tourism", "vn_tourism"],
  },
};
