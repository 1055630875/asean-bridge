import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Ui";
import {
  ENTITIES,
  entityImage,
  entityTypeName,
  getEntity,
} from "@/lib/entities";
import { getCountry, sourceById } from "@/lib/data";
import { isLang, LANGS, t, type Lang } from "@/lib/i18n";

const UI = {
  zh: {
    kicker: "风物库 / ENTITY",
    back: "返回实体库",
    country: "国家",
    type: "类型",
    updated: "更新于",
    source: "来源",
    related: "同一国家的其他条目",
    openCountry: "打开国家档案",
    photo: "PHOTO · PIXABAY",
  },
  en: {
    kicker: "ENTITY LIBRARY / ENTITY",
    back: "Back to the library",
    country: "Country",
    type: "Type",
    updated: "Updated",
    source: "Source",
    related: "More from this country",
    openCountry: "Open country dossier",
    photo: "PHOTO · PIXABAY",
  },
  id: {
    kicker: "PUSTAKA ENTITAS / ENTITAS",
    back: "Kembali ke pustaka",
    country: "Negara",
    type: "Jenis",
    updated: "Diperbarui",
    source: "Sumber",
    related: "Entri lain dari negara ini",
    openCountry: "Buka dokumen negara",
    photo: "PHOTO · PIXABAY",
  },
};

export function generateStaticParams() {
  return LANGS.flatMap((lang) => ENTITIES.map((entity) => ({ lang, id: entity.id })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang: raw, id } = await params;
  if (!isLang(raw)) return {};
  const entity = getEntity(id);
  const country = entity ? getCountry(entity.country) : undefined;
  if (!entity || !country) return {};
  return { title: `${entity.name[raw]} · ${country.name[raw]}` };
}

export default async function EntityPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: raw, id } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;
  const entity = getEntity(id);
  if (!entity) notFound();

  const country = getCountry(entity.country);
  if (!country) notFound();

  const source = sourceById(entity.sourceId);
  const copy = UI[lang];
  const related = ENTITIES.filter(
    (item) => item.country === entity.country && item.id !== entity.id,
  );

  return (
    <Container>
      <div className="py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/${lang}/entities`}
            className="ed-meta inline-flex items-center gap-2 text-ink-soft hover:text-accent"
          >
            <ArrowLeft size={12} />
            {copy.back}
          </Link>
          <p className="ed-meta text-accent">{copy.kicker}</p>
        </div>

        <div className="mt-8 grid gap-8 border-y border-line py-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="ed-kicker">
              {entityTypeName(entity.type, lang)} · {country.name[lang]}
            </p>
            <h1 className="ed-display mt-3 text-[38px] leading-[1.05] text-ink sm:text-[52px]">
              {entity.name[lang]}
            </h1>
            <p className="ed-lede mt-5 max-w-xl text-[16px]">
              {entity.summary[lang]}
            </p>

            <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-ink-soft">
              {entity.body[lang]}
            </p>

            <div className="mt-8 flex flex-wrap gap-5">
              <Link
                href={`/${lang}/countries/${country.code}`}
                className="ed-btn"
              >
                {copy.openCountry} ↗
              </Link>
              <Link
                href={`/${lang}/entities`}
                className="ed-meta self-center text-ink-soft underline decoration-line-strong underline-offset-4 hover:text-accent"
              >
                {copy.back}
              </Link>
            </div>
          </div>

          <figure>
            <div className="aspect-[3/2] overflow-hidden bg-paper-2">
              <img
                src={entityImage(entity)}
                alt={entity.name[lang]}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2 flex items-center justify-between gap-3">
              <span className="ed-meta text-muted">
                {country.code} / {entityTypeName(entity.type, lang)}
              </span>
              <span className="ed-meta text-muted">{copy.photo}</span>
            </figcaption>
          </figure>
        </div>

        <div className="grid gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr]">
          <dl className="border-t border-line">
            {[
              { label: copy.country, value: country.name[lang] },
              { label: copy.type, value: entityTypeName(entity.type, lang) },
              { label: copy.updated, value: entity.asOf },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b border-line py-3"
              >
                <dt className="ed-meta">{row.label}</dt>
                <dd className="ed-fact text-[13px]">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <p className="ed-kicker">{copy.source}</p>
            {source ? (
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-start gap-2 text-[13px] leading-relaxed text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
              >
                <span className="ed-meta mt-1 text-accent">[1]</span>
                <span>
                  {source.issuer} · {source.title[lang]}
                  <ArrowUpRight size={12} className="ml-1 inline" />
                </span>
              </a>
            ) : (
              <p className="mt-3 text-[13px] text-muted">—</p>
            )}
            <p className="mt-3 max-w-md text-[10px] leading-relaxed text-muted">
              {t(lang, "demo.banner")}
            </p>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="border-t border-line pt-6">
            <p className="ed-kicker">{copy.related}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/${lang}/entities/${item.id}`}
                  className="group flex items-baseline justify-between gap-4 border-b border-line py-3"
                >
                  <span>
                    <span className="ed-meta text-accent">
                      {entityTypeName(item.type, lang)}
                    </span>
                    <span className="ed-display ml-3 text-[20px] text-ink">
                      {item.name[lang]}
                    </span>
                  </span>
                  <span className="ed-meta text-muted group-hover:text-accent">↗</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </Container>
  );
}
