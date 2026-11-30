import { L, type L10n } from "./data";

export type EntityType = "dish" | "place" | "festival" | "city";

export type Entity = {
  id: string;
  country: string;
  type: EntityType;
  name: L10n;
  summary: L10n;
  body: L10n;
  sourceId: string;
  asOf: string;
};

export const ENTITY_TYPES: { code: EntityType; name: L10n }[] = [
  { code: "dish", name: L("一道菜", "Dish", "Hidangan") },
  { code: "place", name: L("一个地方", "Place", "Tempat") },
  { code: "festival", name: L("一个节庆", "Festival", "Festival") },
  { code: "city", name: L("一座城市", "City", "Kota") },
];

export function entityImage(entity: Entity): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const suffix =
    entity.type === "dish"
      ? "-food"
      : entity.type === "festival"
        ? "-culture"
        : entity.type === "city"
          ? "-travel"
          : "";
  return `${basePath}/images/${entity.country}${suffix}.jpg`;
}

export const ENTITIES: Entity[] = [
  {
    id: "nasi-goreng",
    country: "ID",
    type: "dish",
    name: L("印尼炒饭", "Nasi goreng", "Nasi goreng"),
    summary: L(
      "从街边 warung 到酒店早餐都能点到，甜酱油是它的底色。",
      "From a street warung to a hotel breakfast, sweet soy sauce is the baseline.",
      "Dari warung sampai sarapan hotel, kecap manis adalah dasarnya.",
    ),
    body: L(
      "印尼炒饭用隔夜饭、甜酱油、红葱和参巴快炒，常配煎蛋、虾片与腌黄瓜。它不算某一地的专利，而是全国都能吃到的一张日常底稿。",
      "It is day-old rice flashed with sweet soy, shallot and sambal, usually with a fried egg, crackers and pickles. Not the property of one region, it is a national everyday baseline.",
      "Nasi goreng dimasak cepat dengan kecap manis, bawang merah, dan sambal, biasanya dengan telur mata sapi, kerupuk, dan acar. Bukan milik satu daerah, melainkan dasar keseharian nasional.",
    ),
    sourceId: "id_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "bromo",
    country: "ID",
    type: "place",
    name: L("布罗莫火山", "Mount Bromo", "Gunung Bromo"),
    summary: L(
      "在火山口边缘看日出，是爪哇最像异星的清晨。",
      "Sunrise over the crater rim is Java at its most otherworldly.",
      "Matahari terbit di bibir kawah adalah pagi Jawa yang paling seperti dunia lain.",
    ),
    body: L(
      "布罗莫位于东爪哇 Bromo Tengger Semeru 国家公园，通常从 Cemoro Lawang 凌晨出发。旱季路况更稳，但清晨接近零度，需带厚外套。",
      "It sits in Bromo Tengger Semeru National Park and is usually reached from Cemoro Lawang before dawn. Dry-season roads are steadier, but dawn is near freezing, so bring a warm layer.",
      "Terletak di Taman Nasional Bromo Tengger Semeru dan biasanya dicapai dari Cemoro Lawang sebelum fajar. Jalan lebih stabil di musim kering, tetapi pagi hampir membeku, jadi bawa jaket.",
    ),
    sourceId: "id_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "nyepi",
    country: "ID",
    type: "festival",
    name: L("静居日", "Nyepi", "Nyepi"),
    summary: L(
      "巴厘岛全天静默、机场停航的一天，用安静迎接新年。",
      "A day when Bali goes silent and the airport closes to welcome the new year.",
      "Sehari ketika Bali hening dan bandara tutup untuk menyambut tahun baru.",
    ),
    body: L(
      "Nyepi 前一天有 Ogoh-ogoh 纸偶游行，节日当天不点灯、不出门、不喧哗。具体日期按巴厘历每年不同。",
      "The eve brings Ogoh-ogoh effigy parades; on the day itself there are no lights, no travel and no noise. The date follows the Balinese calendar and changes yearly.",
      "Malam sebelumnya ada pawai ogoh-ogoh; pada hari itu tidak ada lampu, perjalanan, atau keramaian. Tanggalnya mengikuti kalender Bali dan berubah tiap tahun.",
    ),
    sourceId: "id_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "nasi-lemak",
    country: "MY",
    type: "dish",
    name: L("椰浆饭", "Nasi lemak", "Nasi lemak"),
    summary: L(
      "椰浆饭是马来西亚的全民早餐，甜辣参巴是灵魂。",
      "Nasi lemak is the national breakfast, and sweet-spicy sambal is its soul.",
      "Nasi lemak adalah sarapan nasional, dan sambal manis-pedas adalah jiwanya.",
    ),
    body: L(
      "椰浆蒸饭配参巴、江鱼仔、花生、黄瓜和水煮蛋，常以香蕉叶包裹。从路边摊到餐厅都能找到，不同州属会加不同配菜。",
      "Coconut rice comes with sambal, anchovies, peanuts, cucumber and boiled egg, often wrapped in banana leaf. It ranges from roadside stalls to restaurants, with regional additions.",
      "Nasi santan disajikan dengan sambal, ikan bilis, kacang, timun, dan telur rebus, sering dibungkus daun pisang. Ada dari warung sampai restoran, dengan tambahan khas daerah.",
    ),
    sourceId: "my_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "petronas-towers",
    country: "MY",
    type: "place",
    name: L("双子塔", "Petronas Towers", "Menara Petronas"),
    summary: L(
      "双子塔是吉隆坡最直接的天际线，也是这座城市的名片。",
      "The twin towers are Kuala Lumpur's most direct skyline and signature.",
      "Menara kembar adalah garis langit Kuala Lumpur yang paling langsung.",
    ),
    body: L(
      "452 米的双塔由 Cesar Pelli 设计，天桥连接两塔。白天看结构与光影，晚上看整点灯光；观景台需提前预约。",
      "The 452-metre towers by Cesar Pelli are linked by a skybridge. See the structure by day and the lights by night; observation decks need advance booking.",
      "Menara setinggi 452 meter karya Cesar Pelli dihubungkan jembatan langit. Lihat strukturnya siang hari dan lampunya malam; dek observasi perlu dipesan.",
    ),
    sourceId: "my_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "thaipusam",
    country: "MY",
    type: "festival",
    name: L("大宝森节", "Thaipusam", "Thaipusam"),
    summary: L(
      "大宝森节的黑风洞游行，是马来西亚最强烈的宗教现场之一。",
      "The Thaipusam procession to Batu Caves is one of Malaysia's most intense religious scenes.",
      "Prosesi Thaipusam ke Batu Caves adalah salah satu adegan religius paling intens di Malaysia.",
    ),
    body: L(
      "信徒从吉隆坡市区游行到黑风洞，以银 chariot、卡瓦第（kavadi）和打破椰壳表达还愿。场面拥挤，拍摄前先征得同意。",
      "Devotees process from Kuala Lumpur to Batu Caves, carrying kavadi and breaking coconuts as vows. It is crowded; ask before photographing.",
      "Umat berprosesi dari Kuala Lumpur ke Batu Caves, membawa kavadi dan memecah kelapa sebagai nazar. Sangat padat; minta izin sebelum memotret.",
    ),
    sourceId: "my_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "pad-thai",
    country: "TH",
    type: "dish",
    name: L("泰式炒河粉", "Pad Thai", "Pad Thai"),
    summary: L(
      "泰式炒河粉是泰国最容易入口的一道国民菜。",
      "Pad Thai is Thailand's most approachable national dish.",
      "Pad Thai adalah hidangan nasional Thailand yang paling mudah didekati.",
    ),
    body: L(
      "米粉、罗望子、鱼露、花生和豆芽在锅里快速平衡酸甜咸；点单时可选蛋、虾或豆腐。它常被当作街头菜，但各地做法差异很大。",
      "Rice noodles, tamarind, fish sauce, peanuts and beansprouts are balanced fast in the wok; choose egg, shrimp or tofu. It is street food, but every region makes it differently.",
      "Mi beras, asam, kecap ikan, kacang, dan tauge diseimbangkan cepat di wajan; pilih telur, udang, atau tahu. Ini makanan jalanan, tetapi tiap daerah berbeda.",
    ),
    sourceId: "th_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "wat-arun",
    country: "TH",
    type: "place",
    name: L("郑王庙", "Wat Arun", "Wat Arun"),
    summary: L(
      "郑王庙的中央塔在昭披耶河西岸，是曼谷最上镜的日落点。",
      "Wat Arun's central prang on the Thonburi bank is Bangkok's most photogenic sunset spot.",
      "Prong utama Wat Arun di tepi Thonburi adalah spot matahari terbenam paling fotogenik di Bangkok.",
    ),
    body: L(
      "塔身镶满彩色瓷片，可沿陡峭台阶登到中层。对岸的 Wat Pho 或河边码头是看日落的好位置；坐船比打车更稳。",
      "The prang is covered in coloured porcelain, with steep stairs to the middle level. Wat Pho opposite or a river pier are good sunset viewpoints; the boat is steadier than traffic.",
      "Prong dilapisi pecahan porselen warna, dengan tangga curam ke tingkat tengah. Wat Pho di seberang atau dermaga sungai adalah titik sunset yang baik; naik perahu lebih stabil.",
    ),
    sourceId: "th_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "songkran",
    country: "TH",
    type: "festival",
    name: L("泼水节", "Songkran", "Songkran"),
    summary: L(
      "泼水节把整个泰国变成一场持续数天的水战。",
      "Songkran turns the whole country into a water fight for several days.",
      "Songkran mengubah seluruh Thailand menjadi perang air selama beberapa hari.",
    ),
    body: L(
      "4 月 13–15 日前后，人们用清水浴佛、向长辈行滴水礼；街头则变成水枪战场。曼谷是最大现场，清迈更传统。",
      "Around 13–15 April, water is poured over Buddha images and elders' hands, while the streets become a water battle. Bangkok is the biggest scene; Chiang Mai is more traditional.",
      "Sekitar 13–15 April, air dituangkan ke patung Buddha dan tangan orang tua, sementara jalan menjadi medan perang air. Bangkok paling besar; Chiang Mai lebih tradisional.",
    ),
    sourceId: "th_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "pho",
    country: "VN",
    type: "dish",
    name: L("河粉", "Pho", "Pho"),
    summary: L(
      "河粉是越南的日常底味，汤底决定一碗粉的层次。",
      "Pho is Vietnam's everyday baseline; the broth decides its depth.",
      "Pho adalah dasar keseharian Vietnam; kuahnya menentukan kedalamannya.",
    ),
    body: L(
      "牛骨、八角、桂皮和鱼露熬汤，配生牛肉、河粉、香草与青柠。河内偏清汤原味，胡志明市更甜、配料更多。",
      "Beef bones, star anise, cinnamon and fish sauce make the broth, served with raw beef, rice noodles, herbs and lime. Hanoi keeps it clear; Ho Chi Minh City is sweeter and more loaded.",
      "Tulang sapi, pekak, kayu manis, dan kecap ikan menjadi kuah, disajikan dengan daging sapi mentah, mi beras, herba, dan jeruk nipis. Hanoi lebih bening; Ho Chi Minh lebih manis dan lengkap.",
    ),
    sourceId: "vn_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "hoi-an",
    country: "VN",
    type: "place",
    name: L("会安古城", "Hoi An Ancient Town", "Kota Tua Hoi An"),
    summary: L(
      "会安的老城与灯笼，是越南中部最完整的时间切片。",
      "Hoi An's old town and lanterns are central Vietnam's most complete slice of time.",
      "Kota tua dan lampion Hoi An adalah potongan waktu paling utuh di Vietnam tengah.",
    ),
    body: L(
      "15–19 世纪的贸易港留下会馆、木屋和日本廊桥；夜里灯笼倒映在秋盆河。古城核心步行区限制机动车，适合傍晚慢慢走。",
      "The 15th–19th century trading port left assembly halls, timber houses and the Japanese bridge; at night lanterns reflect in the Thu Bon. The core is largely car-free, made for an evening walk.",
      "Pelabuhan dagang abad 15–19 meninggalkan balai, rumah kayu, dan Jembatan Jepang; malamnya lampion memantul di Sungai Thu Bon. Inti kota hampir bebas mobil, cocok untuk jalan sore.",
    ),
    sourceId: "unesco",
    asOf: "2026-11-30",
  },
  {
    id: "tet",
    country: "VN",
    type: "festival",
    name: L("春节（Tết）", "Tet", "Tet"),
    summary: L(
      "春节（Tết）是越南一年中最重要的团聚与祭祖时刻。",
      "Tet is Vietnam's most important season for reunion and ancestral rites.",
      "Tet adalah masa terpenting di Vietnam untuk berkumpul dan menghormati leluhur.",
    ),
    body: L(
      "家家清扫、贴春联、备年粽（bánh chưng），并到祠堂祭祖。节前返乡潮会让交通紧张，城市店铺也会连休数日。",
      "Homes are cleaned, red couplets hung, bánh chưng prepared and ancestral altars tended. The pre-Tet travel rush strains transport, and city shops close for days.",
      "Rumah dibersihkan, kertas merah dipasang, bánh chưng disiapkan, dan altar leluhur dirawat. Arus mudik sebelum Tet membuat transportasi padat, dan toko kota tutup beberapa hari.",
    ),
    sourceId: "vn_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "chili-crab",
    country: "SG",
    type: "dish",
    name: L("辣椒螃蟹", "Chili crab", "Kepiting cabai"),
    summary: L(
      "辣椒螃蟹是新加坡湿市场文化里最著名的一道硬菜。",
      "Chili crab is the most famous heavy dish of Singapore's wet-market culture.",
      "Kepiting cabai adalah hidangan besar paling terkenal dari budaya pasar basah Singapura.",
    ),
    body: L(
      "青蟹用番茄、辣椒、蛋液勾芡，常配炸馒头蘸汁。价格随蟹重浮动，点单先确认时价与重量。",
      "Mud crab is cooked in a tomato-chili gravy thickened with egg, usually with fried mantou for dipping. Prices move with crab weight, so confirm both before ordering.",
      "Kepiting bakau dimasak dalam saus tomat-cabai yang dikentalkan telur, biasanya dengan mantou goreng. Harga mengikuti bobot kepiting, jadi pastikan keduanya sebelum memesan.",
    ),
    sourceId: "sg_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "marina-bay-sands",
    country: "SG",
    type: "place",
    name: L("滨海湾金沙", "Marina Bay Sands", "Marina Bay Sands"),
    summary: L(
      "三座塔楼托起一艘船，是新加坡最容易被认出的轮廓。",
      "Three towers carry a ship — Singapore's most recognisable silhouette.",
      "Tiga menara menopang kapal — siluet Singapura yang paling mudah dikenali.",
    ),
    body: L(
      "空中花园观景台、ArtScience Museum 与滨海湾步道构成一组连续的城市景观。日落前上观景台，之后沿水岸走到 Gardens by the Bay。",
      "The SkyPark, ArtScience Museum and the bay promenade form one continuous urban scene. Go up before sunset, then walk the waterfront to Gardens by the Bay.",
      "SkyPark, ArtScience Museum, dan promenade teluk membentuk satu lanskap kota. Naik sebelum sunset, lalu jalan ke Gardens by the Bay.",
    ),
    sourceId: "sg_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "chinese-new-year-sg",
    country: "SG",
    type: "festival",
    name: L("新加坡春节", "Chinese New Year in Singapore", "Tahun Baru Tionghoa di Singapura"),
    summary: L(
      "新加坡的春节，是牛车水灯海与组屋团圆饭同时发生。",
      "Chinese New Year here is Chinatown light-up and HDB reunion dinners at once.",
      "Tahun Baru Tionghoa di sini adalah lampu Chinatown dan makan malam reuni di HDB sekaligus.",
    ),
    body: L(
      "牛车水年货市场、春到河畔和妆艺大游行是主要现场；组屋区也会挂灯笼。捞鱼生（lo hei）是本地春节餐桌上的固定动作。",
      "The Chinatown market, River Hongbao and Chingay are the main stages; HDB estates hang lanterns too. Lo hei, the raw-fish toss, is the fixed table ritual.",
      "Pasar Chinatown, River Hongbao, dan Chingay adalah panggung utama; kawasan HDB juga memasang lampion. Lo hei, lemparan ikan mentah, adalah ritual meja yang tetap.",
    ),
    sourceId: "sg_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "adobo",
    country: "PH",
    type: "dish",
    name: L("阿斗波", "Adobo", "Adobo"),
    summary: L(
      "阿斗波是菲律宾最家常的一道菜，酸、咸、蒜香。",
      "Adobo is the Philippines' most home-cooked dish: sour, salty, garlicky.",
      "Adobo adalah hidangan rumahan paling khas Filipina: asam, asin, beraroma bawang.",
    ),
    body: L(
      "鸡肉或猪肉用醋、酱油、蒜、月桂叶和黑胡椒炖到收汁；各岛做法不同，有的加椰奶或土豆。它常配白饭，是判断一家菲律宾餐馆的基准。",
      "Chicken or pork braises in vinegar, soy, garlic, bay and pepper until glossy; islands vary with coconut milk or potato. Served with rice, it is the benchmark of any Filipino kitchen.",
      "Ayam atau babi direbus dalam cuka, kecap, bawang, daun salam, dan lada hingga mengkilap; tiap pulau punya variasi. Disajikan dengan nasi, ini patokan dapur Filipina.",
    ),
    sourceId: "ph_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "el-nido",
    country: "PH",
    type: "place",
    name: L("爱妮岛", "El Nido", "El Nido"),
    summary: L(
      "爱妮岛的海上石灰岩，是菲律宾海岛风景的极端版本。",
      "El Nido's limestone karsts are the extreme version of a Philippine island.",
      "Karst batu kapur El Nido adalah versi ekstrem pulau Filipina.",
    ),
    body: L(
      "从 El Nido 镇出发跳岛，常见路线包括 Big Lagoon、Small Lagoon 和 Secret Beach。泻湖内禁止机动船，需换小艇或游泳进入。",
      "Island-hopping from town usually covers Big Lagoon, Small Lagoon and Secret Beach. Motorboats are barred inside the lagoons, so you switch to a small boat or swim.",
      "Island hopping dari kota biasanya mencakup Big Lagoon, Small Lagoon, dan Secret Beach. Perahu motor dilarang di laguna, jadi pindah ke perahu kecil atau berenang.",
    ),
    sourceId: "ph_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "sinulog",
    country: "PH",
    type: "festival",
    name: L("圣婴节", "Sinulog", "Sinulog"),
    summary: L(
      "圣婴节（Sinulog）把宿务变成连续数日的鼓点与游行。",
      "Sinulog turns Cebu into days of drums and processions.",
      "Sinulog mengubah Cebu menjadi hari-hari penuh drum dan prosesi.",
    ),
    body: L(
      "1 月第三个周日前后，队伍以传统 Sinulog 舞步前进，口号是 Viva Pit Señor。主游行和街头派对非常拥挤，需提前订住宿。",
      "Around the third Sunday of January, groups move in the traditional Sinulog step chanting Viva Pit Señor. The main parade and street parties are packed, so book lodging early.",
      "Sekitar Minggu ketiga Januari, kelompok bergerak dengan langkah Sinulog sambil menyerukan Viva Pit Señor. Parade dan pesta jalanan sangat padat, pesan penginapan lebih awal.",
    ),
    sourceId: "ph_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "ambuyat",
    country: "BN",
    type: "dish",
    name: L("安布雅", "Ambuyat", "Ambuyat"),
    summary: L(
      "安布雅是文莱最独特的本地主食，黏稠、无味，全靠蘸酱。",
      "Ambuyat is Brunei's most distinctive staple: sticky, bland, entirely about the dip.",
      "Ambuyat adalah makanan pokok paling khas Brunei: lengket, tawar, dan bergantung pada saus.",
    ),
    body: L(
      "用西米淀粉搅成透明胶状，用竹叉卷起蘸酸辣酱汁。它更像一种口感体验，常配鱼、蔬菜和参巴。",
      "Sago starch is stirred into a clear gel, twirled with a bamboo fork and dipped in a sour-spicy sauce. It is more texture than flavour, served with fish, vegetables and sambal.",
      "Pati sagu diaduk menjadi gel bening, digulung dengan garpu bambu dan dicelup saus asam-pedas. Lebih soal tekstur daripada rasa, disajikan dengan ikan, sayur, dan sambal.",
    ),
    sourceId: "bn_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "omar-ali-mosque",
    country: "BN",
    type: "place",
    name: L("奥马尔·阿里·赛义夫丁清真寺", "Omar Ali Saifuddien Mosque", "Masjid Omar Ali Saifuddien"),
    summary: L(
      "奥马尔·阿里·赛义夫丁清真寺是斯里巴加湾的水上地标。",
      "The Omar Ali Saifuddien Mosque is Bandar Seri Begawan's landmark on the water.",
      "Masjid Omar Ali Saifuddien adalah landmark Bandar Seri Begawan di atas air.",
    ),
    body: L(
      "金顶、白色大理石和人工湖倒影构成文莱最熟悉的画面。非礼拜时间可参观，着装需遮盖手臂和腿。",
      "A gold dome, white marble and a reflecting lagoon make Brunei's most familiar image. Non-Muslims may visit outside prayer times; cover arms and legs.",
      "Kubah emas, marmer putih, dan laguna pantul membentuk citra Brunei yang paling dikenal. Non-Muslim boleh berkunjung di luar waktu salat; tutup lengan dan kaki.",
    ),
    sourceId: "bn_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "hari-raya",
    country: "BN",
    type: "festival",
    name: L("开斋节", "Hari Raya Aidilfitri", "Hari Raya Aidilfitri"),
    summary: L(
      "开斋节是文莱一年中最重要的家庭与王室公开活动。",
      "Hari Raya is Brunei's most important season of family and palace openness.",
      "Hari Raya adalah musim terpenting Brunei untuk keluarga dan keterbukaan istana.",
    ),
    body: L(
      "斋月结束后，民众开放家门接待亲友，王宫 Istana Nurul Iman 也会在特定日期开放。街头与商场装饰以绿色和金色为主。",
      "After Ramadan, homes open to visitors and the Istana Nurul Iman opens on set days. Streets and malls turn green and gold.",
      "Setelah Ramadan, rumah terbuka untuk tamu dan Istana Nurul Iman dibuka pada hari tertentu. Jalan dan mal bernuansa hijau dan emas.",
    ),
    sourceId: "bn_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "fish-amok",
    country: "KH",
    type: "dish",
    name: L("阿莫克鱼", "Fish amok", "Ikan amok"),
    summary: L(
      "阿莫克鱼是柬埔寨最常被点名的国菜，椰浆与香茅的柔香。",
      "Fish amok is Cambodia's most named national dish: coconut and lemongrass, softly.",
      "Ikan amok adalah hidangan nasional Kamboja yang paling sering disebut: kelapa dan serai yang lembut.",
    ),
    body: L(
      "鱼肉裹以 kroeung 香料酱、椰浆和蛋，用香蕉叶蒸熟。它不像泰国咖喱那么辣，更适合配白饭慢慢吃。",
      "Fish is folded into kroeung paste, coconut milk and egg, then steamed in banana leaf. It is milder than a Thai curry and made to eat slowly with rice.",
      "Ikan dilumuri pasta kroeung, santan, dan telur, lalu dikukus dalam daun pisang. Lebih lembut daripada kari Thailand dan cocok dimakan perlahan dengan nasi.",
    ),
    sourceId: "kh_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "angkor-wat",
    country: "KH",
    type: "place",
    name: L("吴哥窟", "Angkor Wat", "Angkor Wat"),
    summary: L(
      "吴哥窟是柬埔寨的国家象征，也是东南亚最庞大的宗教建筑群。",
      "Angkor Wat is Cambodia's national symbol and Southeast Asia's largest religious complex.",
      "Angkor Wat adalah simbol nasional Kamboja dan kompleks religius terbesar di Asia Tenggara.",
    ),
    body: L(
      "12 世纪由苏耶跋摩二世兴建，最初供奉毗湿奴，后转为佛教。日出常在小池边拍摄，但真正值得留时间的是回廊浮雕与外围寺庙。",
      "Built in the 12th century under Suryavarman II, it began as a Vishnu temple and became Buddhist. Sunrise is shot by the reflecting pool, but the bas-reliefs and outer temples deserve the time.",
      "Dibangun abad ke-12 di bawah Suryavarman II, awalnya untuk Wisnu lalu menjadi Buddha. Sunrise difoto di kolam pantul, tetapi relief dan pura luar layak diberi waktu.",
    ),
    sourceId: "unesco",
    asOf: "2026-11-30",
  },
  {
    id: "khmer-new-year",
    country: "KH",
    type: "festival",
    name: L("高棉新年", "Khmer New Year", "Tahun Baru Khmer"),
    summary: L(
      "高棉新年在 4 月，把浴佛、堆沙塔和家庭团聚放在一起。",
      "Khmer New Year in April combines bathing Buddha, sand mounds and family.",
      "Tahun Baru Khmer di April menggabungkan mandi Buddha, gundukan pasir, dan keluarga.",
    ),
    body: L(
      "金边和暹粒的寺庙会挤满人，年轻人回乡下探亲。节日期间部分店铺休息，交通也会更拥挤。",
      "Temples in Phnom Penh and Siem Reap fill up as young people return to the provinces. Some shops close and transport gets busier.",
      "Pura di Phnom Penh dan Siem Reap penuh saat anak muda pulang kampung. Sebagian toko tutup dan transportasi lebih padat.",
    ),
    sourceId: "kh_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "larb",
    country: "LA",
    type: "dish",
    name: L("拉普", "Larb", "Larb"),
    summary: L(
      "拉普是老挝的国菜级沙拉，酸、辣、香草和烤米香。",
      "Larb is Laos at national-dish level: sour, hot, herby, toasted-rice fragrant.",
      "Larb adalah hidangan nasional Laos: asam, pedas, beraroma herba dan beras sangrai.",
    ),
    body: L(
      "碎肉（猪、牛或鸡）与鱼露、青柠、辣椒、薄荷和烤米粉拌在一起。它常配糯米饭和生菜，口感比看起来更清爽。",
      "Minced pork, beef or chicken is tossed with fish sauce, lime, chili, mint and toasted rice powder. Served with sticky rice and lettuce, it is lighter than it looks.",
      "Daging cincang dicampur kecap ikan, jeruk nipis, cabai, mint, dan bubuk beras sangrai. Disajikan dengan ketan dan selada, terasa lebih ringan dari penampilannya.",
    ),
    sourceId: "la_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "luang-prabang",
    country: "LA",
    type: "place",
    name: L("琅勃拉邦", "Luang Prabang", "Luang Prabang"),
    summary: L(
      "琅勃拉邦的清晨布施，是老挝最安静也最日常的仪式。",
      "The morning alms round in Luang Prabang is Laos at its quietest and most everyday.",
      "Pemberian sedekah pagi di Luang Prabang adalah Laos yang paling tenang dan sehari-hari.",
    ),
    body: L(
      "天刚亮，僧人沿街托钵，信众跪坐布施糯米饭。游客可远观，但不要用闪光灯、不要挡住队伍，也不要购买“布施套餐”。",
      "At first light monks walk for alms and locals kneel with sticky rice. Visitors may watch from a distance, but should not use flash, block the line or buy “alms packages”.",
      "Saat fajar para biksu berjalan menerima sedekah dan warga berlutut dengan ketan. Pengunjung boleh melihat dari jauh, tetapi jangan memakai flash, menghalangi, atau membeli “paket sedekah”.",
    ),
    sourceId: "unesco",
    asOf: "2026-11-30",
  },
  {
    id: "boun-pi-mai",
    country: "LA",
    type: "festival",
    name: L("泼水节（Boun Pi Mai）", "Boun Pi Mai", "Boun Pi Mai"),
    summary: L(
      "泼水节（Boun Pi Mai）是老挝的新年，也是全年最热的返乡季。",
      "Boun Pi Mai is the Lao new year and the hottest homecoming season of the year.",
      "Boun Pi Mai adalah tahun baru Laos dan musim pulang kampung terpadat.",
    ),
    body: L(
      "4 月中旬，寺庙浴佛、家人泼水祝福；琅勃拉邦还有选美和游行。城市交通与住宿会紧张，提前订房。",
      "In mid-April, temples bathe Buddha images and families pour water blessings; Luang Prabang adds beauty contests and processions. Transport and rooms tighten, so book ahead.",
      "Pertengahan April, pura memandikan patung Buddha dan keluarga menuang air berkat; Luang Prabang menambah kontes dan prosesi. Transportasi dan kamar mengetat, pesan lebih awal.",
    ),
    sourceId: "la_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "mohinga",
    country: "MM",
    type: "dish",
    name: L("鱼汤米线", "Mohinga", "Mohinga"),
    summary: L(
      "鱼汤米线是缅甸的国民早餐，也是街头最稳定的一碗。",
      "Mohinga is Myanmar's national breakfast and the most reliable bowl on the street.",
      "Mohinga adalah sarapan nasional Myanmar dan semangkuk paling andal di jalan.",
    ),
    body: L(
      "鱼汤以姜黄、香茅、鱼露和豆粉熬稠，配米线、炸豆饼和水煮蛋。清晨摊档最地道，午后可能卖完。",
      "Fish broth is thickened with turmeric, lemongrass, fish sauce and chickpea flour, served with noodles, fritters and egg. Morning stalls are best; it may sell out by afternoon.",
      "Kuah ikan dikentalkan dengan kunyit, serai, kecap ikan, dan tepung buncis, disajikan dengan mi, gorengan, dan telur. Warung pagi paling enak; sore bisa habis.",
    ),
    sourceId: "mm_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "bagan",
    country: "MM",
    type: "place",
    name: L("蒲甘", "Bagan", "Bagan"),
    summary: L(
      "蒲甘的佛塔群在日出时从雾里出现，是缅甸最著名的画面。",
      "Bagan's pagodas emerge from mist at sunrise — Myanmar's most famous image.",
      "Pagoda Bagan muncul dari kabut saat matahari terbit — citra Myanmar paling terkenal.",
    ),
    body: L(
      "11–13 世纪的佛教都城留下数千座塔寺；如今不能随意登塔，需在指定观景点看日出。旱季（11–2 月）能见度最好。",
      "The 11th–13th century Buddhist capital left thousands of temples; climbing is now restricted, so use designated viewpoints. The dry season (Nov–Feb) has the clearest air.",
      "Ibu kota Buddha abad 11–13 meninggalkan ribuan pura; memanjat kini dibatasi, gunakan titik pandang resmi. Musim kering (Nov–Feb) paling cerah.",
    ),
    sourceId: "unesco",
    asOf: "2026-11-30",
  },
  {
    id: "thingyan",
    country: "MM",
    type: "festival",
    name: L("泼水节（Thingyan）", "Thingyan", "Thingyan"),
    summary: L(
      "泼水节（Thingyan）是缅甸的新年，也是一场全城的水战。",
      "Thingyan is Myanmar's new year and a city-wide water fight.",
      "Thingyan adalah tahun baru Myanmar dan perang air seluruh kota.",
    ),
    body: L(
      "4 月中旬，人们用清水洗佛、向长辈行礼；街头则有泼水台和音乐。近年局势与旅行限制需出发前查官方信息。",
      "In mid-April, water is poured over Buddha images and elders are honoured; streets add water stages and music. Check current travel advisories before going.",
      "Pertengahan April, air dituangkan ke patung Buddha dan orang tua dihormati; jalan menambah panggung air dan musik. Cek imbauan perjalanan terbaru sebelum berangkat.",
    ),
    sourceId: "mm_tourism",
    asOf: "2026-11-30",
  },
];

const CITY_ENTITIES: Entity[] = [
  {
    id: "bangkok",
    country: "TH",
    type: "city",
    name: L("曼谷", "Bangkok", "Bangkok"),
    summary: L(
      "泰国最像首都的首都：寺庙、夜市和购物中心挤在同一张地图上。",
      "Thailand's most capital-like capital: temples, night markets and malls on one map.",
      "Ibu kota yang paling terasa ibu kota: pura, pasar malam, dan mal di satu peta.",
    ),
    body: L(
      "BTS 和 MRT 能绕开最严重的堵车；老城靠船和步行，暹罗商圈靠轨道。第一次来可以把寺庙放早晨、夜市放晚上，中间留给空调和咖啡。",
      "The BTS and MRT bypass the worst traffic; the old town works by boat and foot, Siam by rail. Put temples in the morning and markets at night, with air-conditioning and coffee in between.",
      "BTS dan MRT menghindari macet terburuk; kota tua cocok dengan perahu dan jalan kaki, Siam dengan kereta. Taruh pura di pagi hari, pasar malam di malam hari.",
    ),
    sourceId: "th_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "hanoi",
    country: "VN",
    type: "city",
    name: L("河内", "Hanoi", "Hanoi"),
    summary: L(
      "老城、还剑湖和一碗河粉，构成越南最密集的日常。",
      "Old Quarter, Hoan Kiem Lake and a bowl of pho: Vietnam's densest everyday.",
      "Kota Tua, Danau Hoan Kiem, dan semangkuk pho: keseharian Vietnam yang paling padat.",
    ),
    body: L(
      "老城适合步行，但过马路要匀速、不要突然退；还剑湖清晨有晨练，晚上有夜市。机场到市区距离不短，预留一小时以上。",
      "The Old Quarter is walkable, but cross at a steady pace and never step back; Hoan Kiem has exercise at dawn and a night market later. The airport is not close—allow over an hour.",
      "Kota Tua bisa dijelajahi kaki, tetapi menyeberang dengan langkah tetap dan jangan mundur; Hoan Kiem punya senam pagi dan pasar malam. Bandara cukup jauh—sisakan lebih dari satu jam.",
    ),
    sourceId: "vn_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "kuala-lumpur",
    country: "MY",
    type: "city",
    name: L("吉隆坡", "Kuala Lumpur", "Kuala Lumpur"),
    summary: L(
      "双子塔、老街区与多元厨房，把马来西亚压缩进一座城。",
      "Petronas, old quarters and mixed kitchens compress Malaysia into one city.",
      "Petronas, kawasan lama, dan dapur beragam memadatkan Malaysia dalam satu kota.",
    ),
    body: L(
      "轻轨和地铁覆盖主要商圈，但换乘不如新加坡顺；老城区适合步行。双子塔观景台和 Batu Caves 最好错峰，午后雷雨很常见。",
      "Rail covers the main districts but transfers are less smooth than Singapore; the old core is walkable. Time the towers and Batu Caves away from peaks, and expect afternoon storms.",
      "Kereta melayani distrik utama tetapi transitnya tidak semulus Singapura; pusat lama cocok jalan kaki. Atur waktu Menara dan Batu Caves di luar jam ramai, waspadai hujan sore.",
    ),
    sourceId: "my_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "singapore",
    country: "SG",
    type: "city",
    name: L("新加坡", "Singapore", "Singapura"),
    summary: L(
      "一座用规划把热带、移民和金融装进城市国家的岛。",
      "An island city-state that planned tropical heat, migration and finance into one grid.",
      "Negara kota pulau yang merencanakan panas tropis, migrasi, dan finansial dalam satu jaringan.",
    ),
    body: L(
      "MRT 几乎能到所有主要区域，EZ-Link/银行卡直接刷；步行加遮雨连廊，午后阵雨也不怕。小贩中心先找排队最短的摊，再找座位。",
      "The MRT reaches almost everywhere and takes contactless cards; covered walkways make afternoon showers manageable. At hawker centres, find the shortest queue first, then a seat.",
      "MRT menjangkau hampir semua area dan menerima kartu nirsentuh; lorong beratap membantu saat hujan sore. Di hawker centre, cari antrean terpendek dulu, lalu tempat duduk.",
    ),
    sourceId: "sg_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "jakarta",
    country: "ID",
    type: "city",
    name: L("雅加达", "Jakarta", "Jakarta"),
    summary: L(
      "东南亚最庞大的都市之一：堵车、商场、街头摊和旧港并存。",
      "One of Southeast Asia's largest metros: traffic, malls, street stalls and the old port together.",
      "Salah satu metropolis terbesar Asia Tenggara: macet, mal, lapak jalanan, dan pelabuhan lama bersama.",
    ),
    body: L(
      "MRT 和 TransJakarta 能绕开一部分堵车，但跨区通行仍要留足时间；Grab/Gojek 比路边拦车透明。老城 Kota Tua 适合半天，商场是本地人的日常客厅。",
      "The MRT and TransJakarta avoid some traffic, but cross-city trips still need buffer time; Grab/Gojek is more transparent than hailing. Kota Tua suits a half day; malls are the local living room.",
      "MRT dan TransJakarta menghindari sebagian macet, tetapi perjalanan lintas kota tetap butuh waktu; Grab/Gojek lebih transparan. Kota Tua cocok setengah hari; mal adalah ruang tamu warga.",
    ),
    sourceId: "id_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "manila",
    country: "PH",
    type: "city",
    name: L("马尼拉", "Manila", "Manila"),
    summary: L(
      "西班牙老城、巨型商场和吉普尼，把菲律宾的层次摊开。",
      "Spanish Intramuros, mega-malls and jeepneys lay out the layers of the Philippines.",
      "Intramuros Spanyol, mal raksasa, dan jeepney membentangkan lapisan Filipina.",
    ),
    body: L(
      "Intramuros 适合步行，但跨区移动容易被堵车拖慢；轻轨覆盖有限。机场航站楼之间距离远，转机至少留三小时，并确认航站楼。",
      "Intramuros is walkable, but cross-city trips stall in traffic and rail coverage is limited. Airport terminals are far apart; allow three hours for connections and confirm the terminal.",
      "Intramuros cocok jalan kaki, tetapi perjalanan lintas kota tersendat dan jangkauan kereta terbatas. Terminal bandara berjauhan; sisakan tiga jam untuk transit dan pastikan terminalnya.",
    ),
    sourceId: "ph_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "phnom-penh",
    country: "KH",
    type: "city",
    name: L("金边", "Phnom Penh", "Phnom Penh"),
    summary: L(
      "湄公河与洞里萨河交汇处的首都，皇宫和伤痕记忆并置。",
      "The capital where the Mekong and Tonle Sap meet, royal palace and painful memory side by side.",
      "Ibu kota pertemuan Mekong dan Tonle Sap, istana dan memori kelam berdampingan.",
    ),
    body: L(
      "皇宫、河岸和中央市场可以一天走完；Tuol Sleng 与 Choeung Ek 需要更安静的时间。市区 tuk-tuk 便宜，但上车前确认价格或使用应用。",
      "The palace, riverside and Central Market fit one day; Tuol Sleng and Choeung Ek need quieter time. City tuk-tuks are cheap—agree the fare or use an app before boarding.",
      "Istana, tepi sungai, dan Pasar Sentral cukup sehari; Tuol Sleng dan Choeung Ek butuh waktu tenang. Tuk-tuk kota murah—sepakat harga atau pakai aplikasi sebelum naik.",
    ),
    sourceId: "kh_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "vientiane",
    country: "LA",
    type: "city",
    name: L("万象", "Vientiane", "Vientiane"),
    summary: L(
      "湄公河边的慢首都：寺庙、夜市和法式旧街都不着急。",
      "A slow capital by the Mekong: temples, night market and old French streets in no hurry.",
      "Ibu kota lambat di tepi Mekong: pura, pasar malam, dan jalan lama Prancis tanpa tergesa.",
    ),
    body: L(
      "市区不大，步行和自行车就能覆盖主要寺庙与河岸；夜市沿湄公河展开。去琅勃拉邦可坐夜巴或火车，火车票要提前买。",
      "The centre is small enough for walking and bicycles, covering the main temples and riverfront; the night market runs along the Mekong. For Luang Prabang, book the train or night bus ahead.",
      "Pusat kota cukup kecil untuk jalan kaki dan sepeda, mencakup pura utama dan tepi sungai; pasar malam di sepanjang Mekong. Untuk Luang Prabang, pesan kereta atau bus malam lebih awal.",
    ),
    sourceId: "la_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "yangon",
    country: "MM",
    type: "city",
    name: L("仰光", "Yangon", "Yangon"),
    summary: L(
      "大金塔、殖民旧楼和环线火车，构成缅甸最密集的城市切片。",
      "Shwedagon, colonial blocks and the circle line make Myanmar's densest urban slice.",
      "Shwedagon, bangunan kolonial, dan kereta lingkar membentuk potongan kota terpadat Myanmar.",
    ),
    body: L(
      "大金塔最好在傍晚去，预留脱鞋和安检时间；环线火车适合看城外日常，但车况旧、耗时。市区堵车，过马路要耐心。",
      "Go to Shwedagon in the late afternoon and allow time for shoes-off and security; the circle line shows everyday outskirts, but is old and slow. Traffic is heavy—cross roads patiently.",
      "Datang ke Shwedagon sore hari dan sisakan waktu untuk lepas alas kaki serta pemeriksaan; kereta lingkar menunjukkan pinggiran sehari-hari, tetapi tua dan lambat. Lalu lintas padat—menyeberang dengan sabar.",
    ),
    sourceId: "mm_tourism",
    asOf: "2026-11-30",
  },
  {
    id: "bandar-seri-begawan",
    country: "BN",
    type: "city",
    name: L("斯里巴加湾市", "Bandar Seri Begawan", "Bandar Seri Begawan"),
    summary: L(
      "文莱的首都，清真寺、水村和安静到有点不真实的街道。",
      "Brunei's capital: mosque, water village and streets quiet enough to feel unreal.",
      "Ibu kota Brunei: masjid, kampung air, dan jalan yang sunyi hingga terasa tidak nyata.",
    ),
    body: L(
      "清真寺和水村可以半天看完，晚上沿河散步；市内公交班次少，打车/Grab 更实际。周五中午礼拜时段，部分店铺会短暂关门。",
      "The mosque and water village fit a half day, with an evening walk by the river; city buses are infrequent, so taxis or Grab are more practical. Some shops close briefly around Friday midday prayers.",
      "Masjid dan kampung air cukup setengah hari, lalu jalan sore di tepi sungai; bus kota jarang, jadi taksi atau Grab lebih praktis. Sebagian toko tutup sebentar saat salat Jumat.",
    ),
    sourceId: "bn_tourism",
    asOf: "2026-11-30",
  },
];

ENTITIES.push(...CITY_ENTITIES);

export function getEntity(id: string): Entity | undefined {
  return ENTITIES.find((entity) => entity.id === id);
}

export function entitiesForCountry(code: string): Entity[] {
  return ENTITIES.filter((entity) => entity.country === code);
}

export function entityTypeName(type: EntityType, lang: "zh" | "en" | "id"): string {
  return ENTITY_TYPES.find((item) => item.code === type)?.name[lang] ?? type;
}
