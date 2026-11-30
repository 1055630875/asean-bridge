"use client";

import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { DomainGlyph } from "@/components/DomainGlyph";
import type { DomainIcon } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { FLAVOR_DETAIL } from "@/lib/flavor-detail";

export type FlavorRow = {
  key: string;
  label: string;
  value: string;
  kind: "text" | "score";
  image: string;
  asOf: string;
  sourceIssuer: string;
  sourceTitle: string;
  sourceUrl: string;
};

export type FlavorDomain = {
  code: string;
  name: string;
  blurb: string;
  icon: DomainIcon;
  rows: FlavorRow[];
};

type Active = FlavorRow & { domain: string; domainCode: string };

const COPY = {
  zh: {
    hint: "点开任意一行，查看介绍、图片与来源。",
    close: "关闭",
    source: "来源",
    asOf: "更新于",
    open: "OPEN ↗",
    context: "国家背景",
    desc: {
      food: (v: string, c: string, intro: string) =>
        `${v} 是 ${c} 餐桌上最直接的味觉入口。${intro}`,
      places: (v: string, c: string, intro: string) =>
        `${v} 值得单独留出半天到一天。${intro}`,
      culture: (v: string, c: string, intro: string) =>
        `理解 ${c} 的日常，可以从 ${v} 开始。${intro}`,
      travel: (v: string, c: string, intro: string) =>
        `落地后最先会用到的信息：${v}。${intro}`,
    } as Record<string, (v: string, c: string, intro: string) => string>,
    key: {
      "food.signature": (v, c) =>
        `「${v}」是 ${c} 最常被点名的组合。先按原味吃，再决定要不要加辣。`,
      "food.spice": (v) =>
        `辣度 ${v}。这里的辣通常和酸、甜、咸一起出现，不是单纯比谁更辣。`,
      "food.staple": (v) =>
        `主食是 ${v}；它决定这一餐偏米香、面香还是糯香。`,
      "food.street": (v) =>
        `街头先找 ${v}。看本地人排队的那一摊，通常比攻略可靠。`,
      "food.drink": (v) =>
        `配餐饮品是 ${v}；冰量和甜度都可以先跟摊主说。`,
      "food.breakfast": (v, c) =>
        `早餐线索：${v}。早市和路边摊通常比酒店餐厅更能看出 ${c} 的早晨。`,
      "food.dessert": (v) =>
        `甜点是 ${v}；东南亚的甜常和椰浆、糯米、冰一起出现，不是单纯的糖味。`,
      "food.dietary": (v) =>
        `点单前先记住：${v}。把这句话给摊主看，比临时解释更稳。`,
      "places.landmark": (v) =>
        `先看 ${v}。把它放在行程第一天，后面的城市会更容易读懂。`,
      "places.heritage": (v) =>
        `${v} 不是打卡点，而是这个国家讲述自己历史的方式；留出慢慢走的时间。`,
      "places.season": (v) =>
        `最适合的季节是 ${v}。旱季意味着路好走，也意味着人更多。`,
      "places.city": (v) =>
        `把 ${v} 当作落脚点，而不是中转站；住一晚，城市的节奏才会出来。`,
      "places.daytrip": (v) =>
        `一日游推荐 ${v}。早出发，避开正午和旅行团。`,
      "culture.religion": (v) =>
        `主要信仰是 ${v}。进庙先看门口告示，着装要求通常写在最显眼的地方。`,
      "culture.etiquette": (v) =>
        `记住 ${v}。这些动作比语言更快表达尊重。`,
      "culture.festival": (v) =>
        `代表节庆是 ${v}。日期每年会变，出发前再核对一次官方日历。`,
      "culture.greeting": (v) =>
        `问候语是 ${v}。先说这一句，再谈别的。`,
      "culture.language": (v) =>
        `主要语言是 ${v}。旅游区英语通常够用，离开主街备好翻译。`,
      "culture.dress": (v) =>
        `着装与禁忌：${v}。带一条围巾或长裤，进宗教场所时最实用。`,
      "travel.currency": (v) =>
        `货币是 ${v}。小额现金和电子支付都准备一点，路边摊不一定收卡。`,
      "travel.capital": (v) =>
        `首都是 ${v}。先记住它，订机票、办签证和填入境卡都会用到。`,
      "travel.english": (v) =>
        `英语普及度 ${v}。旅游区够用，离开主街就备好翻译和地址截图。`,
      "travel.tipping": (v) =>
        `小费习惯：${v}。先看账单是否已含服务费，不要重复给。`,
      "travel.transport": (v) =>
        `当地交通：${v}。高峰时段把打车软件和轨道交通一起开着比价。`,
      "travel.connect": (v) =>
        `网络与通信：${v}。落地先买本地 SIM 或 eSIM，比漫游稳定。`,
    } as Record<string, (v: string, c: string) => string>,
  },
  en: {
    hint: "Open any row for an introduction, image and source.",
    close: "Close",
    source: "Source",
    asOf: "Updated",
    open: "OPEN ↗",
    context: "Country context",
    desc: {
      food: (v: string, c: string, intro: string) =>
        `${v} is one of the most direct ways into ${c} on a plate. ${intro}`,
      places: (v: string, c: string, intro: string) =>
        `${v} deserves a half day to a full day. ${intro}`,
      culture: (v: string, c: string, intro: string) =>
        `To read everyday ${c}, start with ${v}. ${intro}`,
      travel: (v: string, c: string, intro: string) =>
        `The first practical thing you will use on the ground: ${v}. ${intro}`,
    } as Record<string, (v: string, c: string, intro: string) => string>,
    key: {
      "food.signature": (v, c) =>
        `"${v}" is the combination ${c} gets named for. Taste it plain first, then decide if it needs more heat.`,
      "food.spice": (v) =>
        `Heat ${v}. Here chili usually works with sour, sweet and salty notes rather than trying to be the hottest.`,
      "food.staple": (v) =>
        `The staple is ${v}; it sets whether the meal tastes of rice, noodles or glutinous grain.`,
      "food.street": (v) =>
        `Start with ${v} on the street. The stall with locals queuing is usually more reliable than a list.`,
      "food.drink": (v) =>
        `The drink to order is ${v}; ask for less ice or less sugar before it is poured.`,
      "food.breakfast": (v, c) =>
        `Breakfast leads with ${v}. The morning market or street stall usually says more about ${c} than the hotel dining room.`,
      "food.dessert": (v) =>
        `Dessert is ${v}; Southeast Asian sweets often lean on coconut, sticky rice and ice rather than sugar alone.`,
      "food.dietary": (v) =>
        `Before ordering, remember: ${v}. Showing this line to the vendor is steadier than improvising.`,
      "places.landmark": (v) =>
        `See ${v} first. Put it on day one and the rest of the city becomes easier to read.`,
      "places.heritage": (v) =>
        `${v} is not a photo stop but how the country tells its own history; leave time to walk slowly.`,
      "places.season": (v) =>
        `The best season is ${v}. Dry weather means easier roads and more people.`,
      "places.city": (v) =>
        `Treat ${v} as a place to stay, not just transit; one night lets the rhythm show.`,
      "places.daytrip": (v) =>
        `For a day trip, go to ${v}. Leave early and avoid midday tour buses.`,
      "culture.religion": (v) =>
        `The main faith is ${v}. Read the sign at the gate, where dress rules are usually stated.`,
      "culture.etiquette": (v) =>
        `Remember ${v}. These gestures say respect faster than words.`,
      "culture.festival": (v) =>
        `The signature festival is ${v}. Dates move each year, so verify the official calendar before booking.`,
      "culture.greeting": (v) =>
        `The greeting is ${v}. Say it first, then continue.`,
      "culture.language": (v) =>
        `The main language is ${v}. English usually works in tourist areas; keep translation for elsewhere.`,
      "culture.dress": (v) =>
        `Dress and taboos: ${v}. Carry a scarf or long trousers for religious sites.`,
      "travel.currency": (v) =>
        `The currency is ${v}. Keep some cash and a card, since street stalls may not accept cards.`,
      "travel.capital": (v) =>
        `The capital is ${v}. Remember it for flights, visas and arrival forms.`,
      "travel.english": (v) =>
        `English coverage is ${v}. Fine in tourist areas, so keep translation and address screenshots outside them.`,
      "travel.tipping": (v) =>
        `Tipping: ${v}. Check whether service is already on the bill before adding more.`,
      "travel.transport": (v) =>
        `Getting around: ${v}. At peak hours compare ride-hailing with rail.`,
      "travel.connect": (v) =>
        `Connectivity: ${v}. A local SIM or eSIM on arrival is steadier than roaming.`,
    } as Record<string, (v: string, c: string) => string>,
  },
  id: {
    hint: "Buka baris mana pun untuk melihat penjelasan, gambar, dan sumber.",
    close: "Tutup",
    source: "Sumber",
    asOf: "Diperbarui",
    open: "OPEN ↗",
    context: "Konteks negara",
    desc: {
      food: (v: string, c: string, intro: string) =>
        `${v} adalah salah satu pintu rasa paling langsung ke ${c}. ${intro}`,
      places: (v: string, c: string, intro: string) =>
        `${v} layak setengah hari sampai sehari. ${intro}`,
      culture: (v: string, c: string, intro: string) =>
        `Untuk memahami keseharian ${c}, mulai dari ${v}. ${intro}`,
      travel: (v: string, c: string, intro: string) =>
        `Informasi praktis pertama yang akan dipakai: ${v}. ${intro}`,
    } as Record<string, (v: string, c: string, intro: string) => string>,
    key: {
      "food.signature": (v, c) =>
        `"${v}" adalah kombinasi yang paling sering disebut untuk ${c}. Coba dulu tanpa tambahan, baru putuskan perlu lebih pedas atau tidak.`,
      "food.spice": (v) =>
        `Tingkat pedas ${v}. Di sini cabai biasanya berpadu dengan asam, manis dan asin, bukan sekadar mencari yang paling pedas.`,
      "food.staple": (v) =>
        `Makanan pokoknya ${v}; ini menentukan apakah hidangan terasa beras, mi atau ketan.`,
      "food.street": (v) =>
        `Mulai dari ${v} di jalan. Warung yang ramai oleh warga lokal biasanya lebih bisa dipegang daripada daftar daring.`,
      "food.drink": (v) =>
        `Minuman pendampingnya ${v}; minta es atau gula dikurangi sebelum dituang.`,
      "food.breakfast": (v, c) =>
        `Petunjuk sarapan: ${v}. Pasar pagi atau warung biasanya lebih menunjukkan pagi di ${c} daripada restoran hotel.`,
      "food.dessert": (v) =>
        `Hidangan manisnya ${v}; manisan Asia Tenggara sering bertumpu pada kelapa, ketan, dan es, bukan gula saja.`,
      "food.dietary": (v) =>
        `Sebelum memesan, ingat: ${v}. Menunjukkan kalimat ini ke penjual lebih aman daripada menjelaskan mendadak.`,
      "places.landmark": (v) =>
        `Lihat ${v} lebih dulu. Taruh di hari pertama agar kota selebihnya lebih mudah dibaca.`,
      "places.heritage": (v) =>
        `${v} bukan sekadar spot foto, tetapi cara negara ini bercerita tentang sejarahnya; sisakan waktu untuk berjalan pelan.`,
      "places.season": (v) =>
        `Musim terbaiknya ${v}. Cuaca kering berarti jalan lebih mudah dan wisatawan lebih ramai.`,
      "places.city": (v) =>
        `Jadikan ${v} tempat menginap, bukan hanya transit; satu malam cukup untuk merasakan ritmenya.`,
      "places.daytrip": (v) =>
        `Untuk perjalanan sehari, pilih ${v}. Berangkat pagi dan hindari bus tur tengah hari.`,
      "culture.religion": (v) =>
        `Agama utamanya ${v}. Baca papan di pintu masuk, aturan berpakaian biasanya tertulis di sana.`,
      "culture.etiquette": (v) =>
        `Ingat ${v}. Gerakan ini lebih cepat menyampaikan hormat daripada kata-kata.`,
      "culture.festival": (v) =>
        `Festival utamanya ${v}. Tanggalnya berubah tiap tahun, jadi cek kalender resmi sebelum memesan.`,
      "culture.greeting": (v) =>
        `Sapaanannya ${v}. Ucapkan dulu, baru lanjut.`,
      "culture.language": (v) =>
        `Bahasa utamanya ${v}. Bahasa Inggris biasanya cukup di area wisata; siapkan terjemahan untuk area lain.`,
      "culture.dress": (v) =>
        `Pakaian dan pantangan: ${v}. Bawa selendang atau celana panjang untuk tempat ibadah.`,
      "travel.currency": (v) =>
        `Mata uangnya ${v}. Siapkan uang tunai kecil dan kartu, karena lapak jalanan belum tentu menerima kartu.`,
      "travel.capital": (v) =>
        `Ibu kotanya ${v}. Ingat untuk penerbangan, visa, dan formulir kedatangan.`,
      "travel.english": (v) =>
        `Penggunaan bahasa Inggris ${v}. Cukup di area wisata, jadi simpan terjemahan dan tangkapan alamat untuk area lain.`,
      "travel.tipping": (v) =>
        `Kebiasaan tip: ${v}. Periksa apakah service charge sudah masuk sebelum menambah.`,
      "travel.transport": (v) =>
        `Transportasi lokal: ${v}. Saat jam sibuk bandingkan aplikasi transportasi dengan kereta.`,
      "travel.connect": (v) =>
        `Konektivitas: ${v}. SIM lokal atau eSIM saat tiba lebih stabil daripada roaming.`,
    } as Record<string, (v: string, c: string) => string>,
  },
};

export function FlavorExplorer({
  lang,
  countryName,
  intro,
  image,
  domains,
}: {
  lang: Lang;
  countryName: string;
  intro: string;
  image: string;
  domains: FlavorDomain[];
}) {
  const [active, setActive] = useState<Active | null>(null);
  const c = COPY[lang];

  return (
    <>
      <p className="mt-2 text-[10px] leading-relaxed text-muted">{c.hint}</p>

      <div className="mt-4 border-t border-line">
        {domains.map((domain) => (
          <section
            key={domain.code}
            className="grid gap-4 border-b border-line py-5 md:grid-cols-[210px_minmax(0,1fr)]"
          >
            <div className="flex items-start gap-2">
              <span className="mt-0.5 shrink-0 text-moss-mid">
                <DomainGlyph icon={domain.icon} />
              </span>
              <div>
                <h3 className="ed-display text-[20px] leading-tight text-ink">
                  {domain.name}
                </h3>
                <p className="ed-meta mt-1">{domain.blurb}</p>
              </div>
            </div>

            <div>
              {domain.rows.map((row) => (
                <button
                  key={row.key}
                  type="button"
                  onClick={() =>
                    setActive({
                      ...row,
                      domain: domain.name,
                      domainCode: domain.code,
                    })
                  }
                  className="group flex w-full items-baseline gap-3 border-b border-line/60 py-2.5 text-left last:border-0"
                >
                  <span className="ed-meta w-[8.5rem] shrink-0">
                    {row.label}
                  </span>
                  <span
                    className={
                      row.kind === "score"
                        ? "ed-score text-[18px]"
                        : "ed-fact text-[13px]"
                    }
                  >
                    {row.value}
                  </span>
                  <span className="ml-auto shrink-0 font-mono text-[9px] tracking-[0.12em] text-muted uppercase transition-colors group-hover:text-accent">
                    {c.open}
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center sm:p-6"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-line bg-paper"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label={c.close}
              className="absolute top-3 right-3 z-10 grid h-8 w-8 place-items-center border border-line-strong bg-paper text-ink hover:bg-paper-2"
            >
              <X size={15} />
            </button>

            <img
              src={active.image || image}
              alt={`${countryName} · ${active.label}`}
              className="aspect-[3/2] w-full border-b border-line object-cover"
            />

            <div className="p-6">
              <p className="ed-meta text-accent">
                {countryName} / {active.domain}
              </p>
              <h3 className="ed-display mt-2 text-[28px] text-ink">
                {active.label}
              </h3>
              <p
                className={
                  active.kind === "score"
                    ? "ed-score mt-1 text-[26px]"
                    : "ed-fact mt-1 text-[18px]"
                }
              >
                {active.value}
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
                {c.key[`${active.domainCode}.${active.key}`]?.(
                  active.value,
                  countryName,
                ) ??
                  c.desc[active.domainCode]?.(
                    active.value,
                    countryName,
                    intro,
                  ) ??
                  intro}
              </p>

              {FLAVOR_DETAIL[lang][`${active.domainCode}.${active.key}`] ? (
                <p className="mt-3 text-[12px] leading-relaxed text-muted">
                  {FLAVOR_DETAIL[lang][
                    `${active.domainCode}.${active.key}`
                  ]?.(active.value, countryName)}
                </p>
              ) : null}

              <div className="mt-4 border-t border-line pt-3">
                <p className="ed-meta">{c.context}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  {intro}
                </p>
              </div>

              <div className="mt-5 border-t border-line pt-3">
                <p className="ed-meta">
                  {c.source} / {c.asOf} {active.asOf}
                </p>
                <a
                  href={active.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] leading-relaxed text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  {active.sourceIssuer} · {active.sourceTitle}
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
