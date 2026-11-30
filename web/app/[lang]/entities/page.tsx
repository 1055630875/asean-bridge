import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Ui";
import {
  ENTITIES,
  ENTITY_TYPES,
  entityImage,
} from "@/lib/entities";
import { getCountry } from "@/lib/data";
import { isLang, LANGS, t, type Lang } from "@/lib/i18n";

const UI = {
  zh: {
    kicker: "风物库 / ENTITY LIBRARY",
    title: "四十个具体的入口",
    sub: "从一道菜、一个地方、一个节庆或一座城市进入十国；每条都带来源，也能回到国家档案。",
    count: "40 ENTITIES · 10 COUNTRIES",
    back: "返回十国",
    open: "阅读",
  },
  en: {
    kicker: "ENTITY LIBRARY / FORTY ENTRIES",
    title: "Forty concrete ways in",
    sub: "Enter the ten countries through a dish, a place, a festival or a city — each entry carries a source and links back to the dossier.",
    count: "40 ENTITIES · 10 COUNTRIES",
    back: "Back to countries",
    open: "Read",
  },
  id: {
    kicker: "PUSTAKA ENTITAS / EMPAT PULUH ENTRI",
    title: "Empat puluh pintu masuk konkret",
    sub: "Masuk ke sepuluh negara lewat satu hidangan, satu tempat, satu festival, atau satu kota — tiap entri punya sumber dan tautan ke dokumen negara.",
    count: "40 ENTITAS · 10 NEGARA",
    back: "Kembali ke negara",
    open: "Baca",
  },
};

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: `${t(lang, "nav.entities")} · ASEAN Bridge` };
}

export default async function EntitiesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;
  const copy = UI[lang];

  return (
    <Container>
      <div className="py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="ed-kicker">{copy.kicker}</p>
            <h1 className="ed-display mt-3 max-w-3xl text-[34px] leading-tight text-ink sm:text-[52px]">
              {copy.title}
            </h1>
            <p className="ed-lede mt-4 max-w-2xl text-[14px]">{copy.sub}</p>
          </div>
          <div className="text-right">
            <p className="ed-meta">{copy.count}</p>
            <Link
              href={`/${lang}/countries`}
              className="ed-meta mt-2 inline-block text-ink-soft underline decoration-line-strong underline-offset-4 hover:text-accent"
            >
              {copy.back} ↗
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-line">
          {ENTITY_TYPES.map((type) => {
            const list = ENTITIES.filter((entity) => entity.type === type.code);
            return (
              <section key={type.code} className="border-b border-line py-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <h2 className="ed-display text-[26px] text-ink">
                    {type.name[lang]}
                  </h2>
                  <span className="ed-meta">
                    {String(list.length).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  {list.map((entity, index) => {
                    const country = getCountry(entity.country);
                    if (!country) return null;
                    return (
                      <Link
                        key={entity.id}
                        href={`/${lang}/entities/${entity.id}`}
                        className="group grid grid-cols-[2rem_7rem_minmax(0,1fr)_2rem] items-center gap-4 border-b border-line/70 py-4 last:border-0 sm:grid-cols-[2.5rem_10rem_minmax(0,1fr)_2rem]"
                      >
                        <span className="ed-meta self-start pt-1 text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="aspect-[3/2] overflow-hidden bg-paper-2">
                          <img
                            src={entityImage(entity)}
                            alt={entity.name[lang]}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3">
                            <span className="ed-meta">
                              {country.code} · {country.name[lang]}
                            </span>
                          </div>
                          <h3 className="ed-display mt-1 text-[23px] leading-tight text-ink">
                            {entity.name[lang]}
                          </h3>
                          <p className="mt-1 line-clamp-2 max-w-2xl text-[12px] leading-relaxed text-muted">
                            {entity.summary[lang]}
                          </p>
                        </div>
                        <span className="ed-meta hidden justify-self-end text-muted group-hover:text-accent sm:block">
                          ↗
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <p className="mt-8 max-w-2xl text-[10px] leading-relaxed text-muted">
          {t(lang, "demo.banner")}
        </p>
      </div>
    </Container>
  );
}
