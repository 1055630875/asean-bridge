import Link from "next/link";
import { CountryMap } from "@/components/CountryMap";
import {
  COUNTRIES,
  countryImage,
  getFact,
  type Country,
} from "@/lib/data";
import { t, type Lang } from "@/lib/i18n";

const REGION: Record<string, "maritime" | "mainland"> = {
  ID: "maritime",
  MY: "maritime",
  SG: "maritime",
  PH: "maritime",
  BN: "maritime",
  TH: "mainland",
  VN: "mainland",
  KH: "mainland",
  LA: "mainland",
  MM: "mainland",
};

const UI = {
  zh: {
    featured: "封面故事",
    remaining: "其余档案",
    read: "读档案",
    season: "最佳季节",
    maritime: "海洋东南亚",
    mainland: "中南半岛",
    photo: "PHOTO · PIXABAY",
    count: "02 / 10",
    indexCount: "08 / 10",
  },
  en: {
    featured: "Cover stories",
    remaining: "The remaining dossiers",
    read: "Read dossier",
    season: "Best season",
    maritime: "Maritime",
    mainland: "Mainland",
    photo: "PHOTO · PIXABAY",
    count: "02 / 10",
    indexCount: "08 / 10",
  },
  id: {
    featured: "Cerita sampul",
    remaining: "Dokumen lainnya",
    read: "Baca dokumen",
    season: "Musim terbaik",
    maritime: "Maritim",
    mainland: "Daratan",
    photo: "PHOTO · PIXABAY",
    count: "02 / 10",
    indexCount: "08 / 10",
  },
};

function firstSentence(value: string): string {
  return value.split(/[。.!?！？]/)[0]?.trim() ?? value;
}

function fact(country: Country, domain: string, key: string, lang: Lang) {
  return getFact(country.code, domain, key)?.value[lang] ?? "—";
}

function CountryFeature({
  lang,
  country,
  index,
}: {
  lang: Lang;
  country: Country;
  index: number;
}) {
  const copy = UI[lang];
  const dish = fact(country, "food", "signature", lang);
  const landmark = fact(country, "places", "landmark", lang);
  const season = fact(country, "places", "season", lang);

  return (
    <Link
      href={`/${lang}/countries/${country.code}`}
      className={`group flex flex-col ${
        index === 1 ? "border-t border-line md:border-t-0 md:border-l" : ""
      }`}
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-paper-2">
        <img
          src={countryImage(country.code)}
          alt={country.name[lang]}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.015]"
        />
        <span className="absolute top-4 left-4 bg-paper/95 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-ink">
          {copy.featured} {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-3 bottom-3 bg-ink/75 px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-paper">
          {copy.photo}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <span className="ed-meta text-accent">
            {country.code} · {REGION[country.code] === "maritime" ? copy.maritime : copy.mainland}
          </span>
          <span className="ed-meta">{country.currency}</span>
        </div>

        <h3 className="ed-display mt-3 text-[32px] leading-none text-ink sm:text-[38px]">
          {country.name[lang]}
        </h3>
        <p className="ed-display mt-3 text-[18px] leading-snug text-accent italic">
          “{firstSentence(country.blurb[lang])}”
        </p>

        <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-3">
          <div>
            <dt className="ed-meta">{t(lang, "country.dish")}</dt>
            <dd className="ed-fact mt-1 text-[11px] leading-snug">{dish}</dd>
          </div>
          <div className="sm:border-l sm:border-line sm:pl-3">
            <dt className="ed-meta">{t(lang, "country.landmark")}</dt>
            <dd className="ed-fact mt-1 text-[11px] leading-snug">{landmark}</dd>
          </div>
          <div className="sm:border-l sm:border-line sm:pl-3">
            <dt className="ed-meta">{copy.season}</dt>
            <dd className="ed-fact mt-1 text-[11px] leading-snug">{season}</dd>
          </div>
        </dl>

        <span className="ed-meta mt-auto pt-5 text-ink transition-colors group-hover:text-accent">
          {copy.read} ↗
        </span>
      </div>
    </Link>
  );
}

function CountryRow({
  lang,
  country,
  index,
}: {
  lang: Lang;
  country: Country;
  index: number;
}) {
  const copy = UI[lang];
  const dish = fact(country, "food", "signature", lang);
  const landmark = fact(country, "places", "landmark", lang);
  const wide = index === 0 || index === 4;

  return (
    <Link
      href={`/${lang}/countries/${country.code}`}
      className={`group grid items-center gap-3 border-b border-line py-5 sm:gap-5 ${
        wide
          ? "md:grid-cols-[3.5rem_18rem_minmax(0,1fr)_2rem]"
          : "md:grid-cols-[3.5rem_8rem_minmax(0,1fr)_2rem]"
      } grid-cols-[2rem_6rem_minmax(0,1fr)]`}
    >
      <span className="ed-meta self-start pt-1 text-accent">
        {String(index + 3).padStart(2, "0")}
      </span>

      <div className="aspect-[3/2] overflow-hidden bg-paper-2">
        <img
          src={countryImage(country.code)}
          alt={country.name[lang]}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="ed-meta">
            {country.code} ·{" "}
            {REGION[country.code] === "maritime" ? copy.maritime : copy.mainland}
          </span>
          <span className="ed-meta text-muted">{country.currency}</span>
        </div>
        <h3 className="ed-display mt-1 text-[24px] leading-tight text-ink">
          {country.name[lang]}
        </h3>
        <p className="mt-1 line-clamp-2 max-w-xl text-[12px] leading-relaxed text-muted">
          {firstSentence(country.blurb[lang])}
        </p>
        <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
          <div className="flex items-baseline gap-2">
            <dt className="ed-meta">{t(lang, "country.dish")}</dt>
            <dd className="ed-fact text-[11px]">{dish}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="ed-meta">{t(lang, "country.landmark")}</dt>
            <dd className="ed-fact text-[11px]">{landmark}</dd>
          </div>
        </dl>
      </div>

      <span className="ed-meta hidden justify-self-end text-muted transition-colors group-hover:text-accent md:block">
        ↗
      </span>
    </Link>
  );
}

export function CountryIndex({ lang }: { lang: Lang }) {
  const copy = UI[lang];
  const featured = COUNTRIES.slice(0, 2);
  const rest = COUNTRIES.slice(2);

  return (
    <div className="mt-6">
      <CountryMap lang={lang} />

      <div className="mt-10 flex items-end justify-between border-b border-line pb-3">
        <p className="ed-kicker">{copy.featured}</p>
        <p className="ed-meta">{copy.count}</p>
      </div>

      <div className="grid border-b border-line md:grid-cols-[1.15fr_0.85fr]">
        {featured.map((country, index) => (
          <CountryFeature
            key={country.code}
            lang={lang}
            country={country}
            index={index}
          />
        ))}
      </div>

      <div className="mt-10 flex items-end justify-between border-b border-line pb-3">
        <p className="ed-kicker">{copy.remaining}</p>
        <p className="ed-meta">{copy.indexCount}</p>
      </div>

      <div>
        {rest.map((country, index) => (
          <CountryRow
            key={country.code}
            lang={lang}
            country={country}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
