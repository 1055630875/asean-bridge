import type { Lang } from "./i18n";

type DetailMap = Record<
  Lang,
  Record<string, (value: string, country: string) => string>
>;

export const FLAVOR_DETAIL: DetailMap = {
  zh: {
    "food.signature": () =>
      "先看它的组合方式，而不是单道菜名：主菜、蘸料、主食或饮品如何同桌出现。点套餐或小份，比一次点齐更容易吃懂比例；如果菜单只有英文，先看邻桌怎么配。",
    "food.spice": () =>
      "辣度不是孤立的数字。酸橙、鱼露、椰浆和糖会把辣包住；先试原味，再把参巴或辣椒酱分开加。怕辣先说少辣，爱吃辣也别一次加到底。",
    "food.staple": () =>
      "主食决定这一餐的结构：米、面、糯米或粉，各自配不同的汤、咖喱和烤物。看当地人怎么把主食和配菜放进同一口，再决定要不要加饭或换粉。",
    "food.street": () =>
      "街头摊的菜单越短，越可能把一件事做好。看油锅是否清亮、食材周转快不快、本地人是否排队，比评分可靠；想多试几摊就点小份。",
    "food.drink": () =>
      "冰量、甜度和温度会改变一顿饭的节奏。先说少冰或少糖，或让糖浆另放；热饮通常更接近本地喝法，冰饮更适合午后。",
    "food.breakfast": () =>
      "早市和茶室通常比酒店自助更接近日常。先逛一圈看价格和客流，再坐下；早餐分量通常不大，留出第二摊的空间。",
    "food.dessert": () =>
      "东南亚甜点常以椰浆、糯米、椰糖、冰和热带水果组合，不是单纯的糖味。大家分一份，先试原味，再决定要不要加椰浆或炼乳。",
    "food.dietary": () =>
      "禁忌和宗教、族群、地区有关，同一国家不同城市也会有差异。把禁忌写成短句给摊主看，并确认酱料、汤底和油是否共用；素食者尤其要问清鱼露和虾酱。",
    "places.landmark": () =>
      "地标决定城市的空间方向：老城、河岸、宗教轴线和现代天际线都从这里展开。第一天先看它，再逛周边街区；清晨和傍晚光线最好，也最容易避开团队客。",
    "places.heritage": () =>
      "世界遗产的价值在细节：浮雕、材料、排水、朝向，以及它和周边村落的关系。留出比拍照更多的时间，请一位本地讲解或提前读一段历史；禁止攀爬的区域不要越过围栏。",
    "places.season": () =>
      "旱季路好、能见度高，但人多价高；雨季相反，午后阵雨可能打乱行程。按看海、看庙、看火山分别确认最佳月份，把室内行程留给午后。",
    "places.city": () =>
      "住一晚，城市的节奏才会出来：早市、通勤、夜市和周末去处，和景点是两套系统。选住宿先看交通，不只看房价；靠近轨道或渡口通常更实用。",
    "places.daytrip": () =>
      "一日游最容易塞太多点。选一个核心目的地加一个顺路停靠，留出吃饭和休息；包车先确认过路费、停车费和等待时间，回程时间也写进行程。",
    "culture.religion": () =>
      "宗教在日常里是脱鞋、遮肩、绕塔方向、布施时间和祈祷声。进门前看告示；拍摄前征得同意；仪式进行中不要大声说话，也不要跨过供奉物。",
    "culture.etiquette": () =>
      "递接用右手、进庙脱鞋、不摸别人的头、不用脚指人。各地细节不同，原则是先观察再模仿；不确定时微笑、点头、稍微退后一步，通常比贸然伸手安全。",
    "culture.festival": () =>
      "节庆是当地人的宗教、家庭和社区时间，不是表演。日期每年会变，提前核对官方日历；拍游行站外围，泼水节保护手机和护照，佛寺区域通常禁止水战。",
    "culture.greeting": () =>
      "问候常伴随微笑、点头或双手合十，不是直接进入正题。先问候长辈或主人，再递名片、礼物；用右手递接，学一句当地语言的谢谢会更自然。",
    "culture.language": () =>
      "语言不只是单词表：先学问候、谢谢、多少钱和不要辣，点单和问路会顺很多。城市旅游区英语可用，乡镇和市场更依赖翻译软件与地址截图。",
    "culture.dress": () =>
      "肩膀、膝盖和脚通常是重点。带一条围巾或长裤进宗教场所；海边可以轻便，但进庙、进宫和正式餐厅要换一套，泳装不要带进街区。",
    "travel.currency": () =>
      "小额现金和电子支付都准备：路边摊、市场、乡村交通不一定收卡。换汇看汇率和手续费，ATM 注意发卡行和当地银行的双重费用；现金分开放。",
    "travel.capital": () =>
      "首都是签证、机票和入境卡上的标准答案，但它不一定是你落地或停留的城市。订行程时先确认抵达城市与首都的关系，别把“飞到首都”当成默认选项。",
    "travel.english": () =>
      "旅游区够用，离开主街就备好翻译和地址截图。把酒店地址、目的地和“多少钱”写成当地文字；离线包先下好，重要电话截图保存。",
    "travel.tipping": () =>
      "先看账单是否已含服务费，不要重复给。没有服务费时按 5–10% 或凑整；给纸币，打车、按摩、行李员可以分别准备小额纸币。",
    "travel.transport": () =>
      "高峰时段把打车软件和轨道交通一起开着比价；堵车时轨道更稳，但末班车时间要查。出租车确认打表或一口价，网约车核对车牌；摩托车便宜但风险更高。",
    "travel.connect": () =>
      "落地先买本地 SIM 或 eSIM，比漫游稳定；确认手机频段和实名登记要求。插座、电压也要看；重要账号开两步验证，公共 Wi-Fi 不登录网银，离线地图先下载。",
  },
  en: {
    "food.signature": () =>
      "Read the combination, not a single dish: main, dip, staple or drink and how they share the table. A set or small portion teaches the proportions faster than ordering everything at once.",
    "food.spice": () =>
      "Heat is never a standalone number. Lime, fish sauce, coconut and sugar wrap around it. Taste plain first, then add sambal or chili separately; ask for mild if you need it.",
    "food.staple": () =>
      "The staple sets the structure: rice, noodles, sticky rice or flour, each with its own soup, curry and grill. Watch how locals put staple and side into one bite before adding more.",
    "food.street": () =>
      "The shorter the street stall's menu, the more likely it does one thing well. Look at the oil, turnover and local queue rather than the rating; order small to try several stalls.",
    "food.drink": () =>
      "Ice, sugar and temperature change the rhythm of a meal. Ask for less ice or sugar, or syrup on the side; hot drinks are often closer to local habit, iced ones suit the afternoon.",
    "food.breakfast": () =>
      "Morning markets and tea shops are usually closer to daily life than a hotel buffet. Walk once to read prices and footfall, then sit; portions are small, so leave room for a second stall.",
    "food.dessert": () =>
      "Southeast Asian sweets often combine coconut, sticky rice, palm sugar, ice and fruit rather than sugar alone. Share one, taste it plain, then decide whether it needs more coconut or condensed milk.",
    "food.dietary": () =>
      "Taboos are tied to religion, ethnicity and region, and can differ between cities. Show a short written note to the vendor and check sauces, stock and shared oil; vegetarians should ask about fish sauce and shrimp paste.",
    "places.landmark": () =>
      "A landmark sets the city's spatial logic: old town, riverbank, religious axis and modern skyline all unfold from it. See it on day one, then walk the surrounding blocks; dawn and dusk have the best light.",
    "places.heritage": () =>
      "Heritage value lives in details: reliefs, materials, drainage, orientation and the relationship with nearby villages. Leave more time than a photo stop, take a local guide or read the history first, and respect closed areas.",
    "places.season": () =>
      "Dry season means easier roads and clearer views, but more people and higher prices; the wet season is the reverse, with afternoon showers. Check the best month by activity—beach, temples or volcano—and keep indoor plans for the afternoon.",
    "places.city": () =>
      "Stay a night and the city's rhythm appears: morning markets, commutes, night markets and weekend places are a separate system from sights. Choose lodging by transport, not only room rate; rail or ferry access is usually more useful.",
    "places.daytrip": () =>
      "Day trips fail by trying to fit too much. Pick one core destination plus one stop on the way, and leave time to eat and rest; confirm tolls, parking and waiting time before hiring a car, and note the return time.",
    "culture.religion": () =>
      "Religion is everyday: shoes off, shoulders covered, clockwise paths, alms times and prayer. Read the sign at the gate, ask before photographing, keep quiet during rites and never step over offerings.",
    "culture.etiquette": () =>
      "Use the right hand to give and receive, remove shoes in temples, do not touch heads or point with feet. Details vary; observe first, then copy. When unsure, smile, nod and step back—it is safer than reaching out.",
    "culture.festival": () =>
      "Festivals are religious, family and community time, not a performance. Dates move each year, so check the official calendar; watch processions from the edge, protect phone and passport at water festivals, and respect temple no-splash zones.",
    "culture.greeting": () =>
      "A greeting often comes with a smile, nod or palms together rather than straight to business. Greet elders or the host first, then offer cards or gifts with the right hand; one local thank-you goes a long way.",
    "culture.language": () =>
      "Language is more than vocabulary: learn hello, thank you, how much and no chili, and ordering and directions get easier. English works in tourist areas; towns and markets rely more on translation apps and address screenshots.",
    "culture.dress": () =>
      "Shoulders, knees and feet are usually the focus. Carry a scarf or long trousers for religious sites; beachwear is fine by the water, but temples, palaces and formal restaurants expect a change, and swimwear stays off the street.",
    "travel.currency": () =>
      "Carry some cash and a card: street stalls, markets and rural transport may not accept cards. Compare exchange rate and fee, watch double ATM charges, and split cash between bags rather than keeping it all with your passport.",
    "travel.capital": () =>
      "The capital is the standard answer on visas, tickets and arrival forms, but it may not be where you land or stay. Check how your arrival city relates to the capital rather than assuming they are the same.",
    "travel.english": () =>
      "Fine in tourist areas; outside the main street, keep translation and address screenshots ready. Write the hotel address, destination and “how much” in local script; download offline packs and save key phone numbers.",
    "travel.tipping": () =>
      "Check whether service is already on the bill before adding more. If not, 5–10% or rounding up is usual; give notes, and keep small bills for taxis, massages and luggage handlers.",
    "travel.transport": () =>
      "At peak hours compare ride-hailing with rail; rail is steadier in traffic, but check the last train. Confirm meter or fixed price in taxis, match the plate for app cars, and treat motorbike taxis as cheaper but riskier.",
    "travel.connect": () =>
      "Buy a local SIM or eSIM on arrival; it is steadier than roaming. Check phone bands and registration rules, plus plug and voltage. Turn on two-factor authentication, avoid banking on public Wi-Fi, and download offline maps.",
  },
  id: {
    "food.signature": () =>
      "Baca kombinasi, bukan satu hidangan: lauk, saus, makanan pokok atau minuman dan cara semuanya satu meja. Paket atau porsi kecil lebih cepat mengajarkan proporsi daripada memesan semua sekaligus.",
    "food.spice": () =>
      "Pedas bukan angka tunggal. Jeruk nipis, kecap ikan, kelapa dan gula membungkusnya. Coba dulu tanpa tambahan, lalu tambah sambal terpisah; minta tidak pedas bila perlu.",
    "food.staple": () =>
      "Makanan pokok menentukan struktur: nasi, mi, ketan atau tepung, masing-masing dengan kuah, kari dan bakarannya. Lihat cara warga menggabungkan pokok dan lauk dalam satu suapan.",
    "food.street": () =>
      "Semakin pendek menu warung, semakin mungkin satu hal dikerjakan baik. Lihat minyak, perputaran bahan dan antrean warga, bukan rating; pesan porsi kecil untuk mencoba beberapa lapak.",
    "food.drink": () =>
      "Es, gula dan suhu mengubah ritme makan. Minta es atau gula dikurangi, atau sirup terpisah; minuman panas biasanya lebih dekat kebiasaan lokal, yang dingin cocok sore hari.",
    "food.breakfast": () =>
      "Pasar pagi dan kedai teh biasanya lebih dekat keseharian daripada sarapan hotel. Berjalan dulu untuk membaca harga dan keramaian, lalu duduk; porsinya kecil, sisakan ruang untuk lapak kedua.",
    "food.dessert": () =>
      "Manisan Asia Tenggara sering menggabungkan kelapa, ketan, gula palem, es dan buah, bukan gula saja. Pesan satu untuk dibagi, coba tanpa tambahan, lalu putuskan perlu kelapa atau susu kental.",
    "food.dietary": () =>
      "Pantangan terkait agama, etnis dan daerah, dan bisa berbeda antarkota. Tunjukkan catatan singkat ke penjual dan tanyakan saus, kaldu dan minyak bersama; vegetarian perlu memastikan kecap ikan dan pasta udang.",
    "places.landmark": () =>
      "Landmark menentukan logika ruang kota: kota tua, tepi sungai, poros religi dan cakrawala modern. Lihat di hari pertama, lalu jelajahi blok sekitarnya; fajar dan senja memberi cahaya terbaik.",
    "places.heritage": () =>
      "Nilai warisan ada di detail: relief, bahan, drainase, orientasi dan hubungan dengan desa sekitar. Sisakan waktu lebih dari sekadar foto, ambil pemandu lokal atau baca sejarahnya, dan hormati area tertutup.",
    "places.season": () =>
      "Musim kering berarti jalan lebih mudah dan pandangan lebih jelas, tetapi lebih ramai dan mahal; musim hujan sebaliknya, dengan hujan sore. Cek bulan terbaik menurut kegiatan—pantai, pura atau gunung—dan simpan rencana indoor untuk sore.",
    "places.city": () =>
      "Menginap semalam membuat ritme kota muncul: pasar pagi, komuter, pasar malam dan akhir pekan adalah sistem lain dari objek wisata. Pilih penginapan berdasarkan transportasi, bukan hanya harga; akses kereta atau feri biasanya lebih berguna.",
    "places.daytrip": () =>
      "Perjalanan sehari gagal karena terlalu banyak titik. Pilih satu tujuan utama plus satu singgah, sisakan waktu makan dan istirahat; sebelum menyewa mobil, pastikan tol, parkir dan waktu tunggu, serta jam kembali.",
    "culture.religion": () =>
      "Agama adalah keseharian: lepas alas kaki, tutup bahu, arah mengelilingi, waktu sedekah dan doa. Baca papan di gerbang, minta izin sebelum memotret, jaga suara saat ritual dan jangan melangkahi sesajen.",
    "culture.etiquette": () =>
      "Gunakan tangan kanan untuk memberi dan menerima, lepas alas kaki di pura, jangan menyentuh kepala atau menunjuk dengan kaki. Detail berbeda; amati dulu, lalu tiru. Bila ragu, senyum, angguk dan mundur selangkah.",
    "culture.festival": () =>
      "Festival adalah waktu religi, keluarga dan komunitas, bukan pertunjukan. Tanggal berubah tiap tahun, jadi cek kalender resmi; tonton prosesi dari tepi, lindungi ponsel dan paspor saat festival air, dan hormati zona tanpa cipratan di pura.",
    "culture.greeting": () =>
      "Sapaan sering disertai senyum, angguk atau telapak bertemu, bukan langsung ke urusan. Sapa orang tua atau tuan rumah dulu, lalu beri kartu atau hadiah dengan tangan kanan; satu terima kasih lokal sangat membantu.",
    "culture.language": () =>
      "Bahasa bukan sekadar kosakata: pelajari halo, terima kasih, berapa harganya, dan tidak pedas, maka memesan dan bertanya arah jadi lebih mudah. Inggris berguna di area wisata; kota kecil dan pasar lebih bergantung pada aplikasi terjemahan.",
    "culture.dress": () =>
      "Bahu, lutut dan kaki biasanya menjadi fokus. Bawa selendang atau celana panjang untuk tempat ibadah; pakaian pantai boleh di tepi air, tetapi pura, istana dan restoran formal mengharapkan ganti, dan pakaian renang tetap di luar jalan.",
    "travel.currency": () =>
      "Bawa uang tunai kecil dan kartu: lapak jalanan, pasar dan transportasi desa belum tentu menerima kartu. Bandingkan kurs dan biaya, waspadai biaya ganda ATM, dan pisahkan uang tunai antar tas, jangan semua dengan paspor.",
    "travel.capital": () =>
      "Ibu kota adalah jawaban standar di visa, tiket, dan formulir kedatangan, tetapi belum tentu kota tempat Anda mendarat atau menginap. Periksa hubungan kota kedatangan dengan ibu kota, jangan anggap keduanya sama.",
    "travel.english": () =>
      "Cukup di area wisata; di luar jalan utama, siapkan terjemahan dan tangkapan alamat. Tulis alamat hotel, tujuan dan “berapa harganya” dalam aksara lokal; unduh paket offline dan simpan nomor penting.",
    "travel.tipping": () =>
      "Periksa apakah service charge sudah masuk sebelum menambah. Bila belum, 5–10% atau bulatkan biasanya cukup; beri uang kertas, dan simpan pecahan kecil untuk taksi, pijat dan porter.",
    "travel.transport": () =>
      "Saat jam sibuk bandingkan aplikasi transportasi dengan kereta; kereta lebih stabil saat macet, tetapi cek kereta terakhir. Pastikan argo atau harga tetap di taksi, cocokkan pelat mobil aplikasi, dan anggap ojek lebih murah tetapi lebih berisiko.",
    "travel.connect": () =>
      "Beli SIM lokal atau eSIM saat tiba; lebih stabil daripada roaming. Cek band ponsel dan aturan registrasi, plus colokan dan voltase. Aktifkan verifikasi dua langkah, hindari banking di Wi-Fi publik, dan unduh peta offline.",
  },
};
