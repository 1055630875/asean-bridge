import Link from "next/link";
import { COUNTRIES } from "@/lib/data";
import type { Lang } from "@/lib/i18n";

const POSITIONS: Record<string, { x: number; y: number }> = {
  MM: { x: 5, y: 8 },
  TH: { x: 19, y: 26 },
  LA: { x: 25, y: 17 },
  VN: { x: 36, y: 23 },
  KH: { x: 31, y: 34 },
  MY: { x: 22, y: 61 },
  SG: { x: 27, y: 70 },
  BN: { x: 58, y: 60 },
  ID: { x: 67, y: 80 },
  PH: { x: 78, y: 35 },
};

const UI = {
  zh: {
    kicker: "ATLAS / 十国索引",
    note: "示意图 · 非实际比例",
    mainland: "中南半岛",
    maritime: "海洋东南亚",
    equator: "赤道",
    open: "打开档案",
    hint: "点编号进入档案",
  },
  en: {
    kicker: "ATLAS / TEN DOSSIERS",
    note: "Schematic index · not to scale",
    mainland: "Mainland",
    maritime: "Maritime",
    equator: "Equator",
    open: "Open dossier",
    hint: "Tap a code to open",
  },
  id: {
    kicker: "ATLAS / SEPULUH DOKUMEN",
    note: "Indeks skematis · bukan skala",
    mainland: "Daratan",
    maritime: "Maritim",
    equator: "Khatulistiwa",
    open: "Buka dokumen",
    hint: "Ketuk kode untuk membuka",
  },
};

export function CountryMap({ lang }: { lang: Lang }) {
  const copy = UI[lang];

  return (
    <figure className="mt-8 border-y border-line bg-paper-2/40">
      <div className="relative h-[360px] overflow-hidden sm:h-[460px]">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(120, 105, 88, 0.28) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[20, 40, 60, 80].map((x) => (
            <line
              key={`x-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="100"
              stroke="currentColor"
              strokeWidth="0.12"
              className="text-line-strong"
            />
          ))}
          {[20, 40, 60, 80].map((y) => (
            <line
              key={`y-${y}`}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="currentColor"
              strokeWidth="0.12"
              className="text-line-strong"
            />
          ))}
          <line
            x1="0"
            y1="70"
            x2="100"
            y2="70"
            stroke="currentColor"
            strokeWidth="0.3"
            strokeDasharray="1.4 1.6"
            className="text-line-strong"
          />
        </svg>

        <span className="absolute top-[19%] left-4 ed-meta text-muted">
          10°N
        </span>
        <span className="absolute top-[78%] left-4 ed-meta text-muted">
          10°S
        </span>

        <div className="absolute top-5 right-5 text-right">
          <span className="ed-meta text-accent">{copy.kicker}</span>
          <span className="ed-meta text-muted">{copy.note}</span>
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
          <span className="ed-meta text-muted">{copy.equator} / 0°</span>
        </div>

        <div className="absolute top-1/2 left-5 -translate-y-1/2">
          <span className="ed-meta text-muted">{copy.mainland}</span>
        </div>
        <div className="absolute top-1/2 right-5 -translate-y-1/2 text-right">
          <span className="ed-meta text-muted">{copy.maritime}</span>
        </div>

        {COUNTRIES.map((country) => {
          const point = POSITIONS[country.code];
          if (!point) return null;

          return (
            <Link
              key={country.code}
              href={`/${lang}/countries/${country.code}`}
              title={`${country.name[lang]} · ${copy.open}`}
              aria-label={`${country.name[lang]} · ${copy.open}`}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              <span className="grid h-8 w-8 place-items-center border border-ink bg-paper font-mono text-[9px] tracking-[0.08em] text-ink transition-colors group-hover:bg-ink group-hover:text-paper sm:h-9 sm:w-9">
                {country.code}
              </span>
              <span
                className={`pointer-events-none absolute top-full mt-1 hidden whitespace-nowrap bg-paper/90 px-1 font-mono text-[9px] tracking-[0.04em] text-ink-soft sm:block ${
                  point.x < 12
                    ? "left-0"
                    : point.x > 74
                      ? "right-0"
                      : "left-1/2 -translate-x-1/2"
                }`}
              >
                {country.name[lang]}
              </span>
            </Link>
          );
        })}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3">
        <span className="ed-meta">
          {COUNTRIES.length} / 10 · {copy.kicker}
        </span>
        <span className="ed-meta text-muted">{copy.note}</span>
        <span className="ed-meta text-muted">{copy.hint}</span>
      </figcaption>
    </figure>
  );
}
