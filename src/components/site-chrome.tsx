import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "الرئيسية", exact: true },
  { to: "/sky", label: "خريطة السماء", exact: false },
  { to: "/moon", label: "أطوار القمر", exact: false },
  { to: "/planets", label: "دليل الكواكب", exact: false },
  { to: "/iss", label: "محطة الفضاء", exact: false },
  { to: "/scholars", label: "روّاد المرصد", exact: false },
] as const;

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke="var(--gold)" strokeOpacity="0.55" strokeWidth="1.4" />
      <circle cx="20" cy="20" r="11" fill="none" stroke="var(--gold)" strokeOpacity="0.35" strokeWidth="1" />
      <path
        d="M20 2 A18 18 0 0 1 20 38 A13 13 0 0 0 20 2"
        fill="var(--gold)"
        fillOpacity="0.85"
      />
      <circle cx="20" cy="20" r="2.2" fill="var(--gold)" />
    </svg>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-night-deep/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <BrandMark className="h-8 w-8" />
          <span className="font-display text-2xl leading-none text-gold text-glow">مِرصاد</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="التنقّل الرئيسي">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{
                className: "rounded-full bg-secondary px-4 py-2 text-sm text-gold",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-md border border-border p-2 text-gold md:hidden"
          aria-expanded={open}
          aria-label="القائمة"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <nav className="border-t border-border px-5 pb-4 md:hidden" aria-label="قائمة الجوّال">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              onClick={() => setOpen(false)}
              className="block border-b border-border/60 py-3 text-base text-muted-foreground"
              activeProps={{ className: "block border-b border-border/60 py-3 text-base text-gold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border/70 bg-night">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8" />
            <span className="font-display text-2xl text-gold">مِرصاد</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
            مرصدٌ رقميٌّ صغير: خريطةُ سماءٍ تفاعليّة، وحاسبةُ أطوارِ قمر، ودليلُ كواكب، ومتتبّعُ محطةِ الفضاء، وسِجلُّ رجالٍ
            رفعوا البصرَ إلى الليلِ فترَكوا لنا أسماءَ النجوم.
          </p>
        </div>

        <div>
          <h2 className="text-xs tracking-[0.24em] text-gold-dim">الأقسام</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted-foreground transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs tracking-[0.24em] text-gold-dim">تنبيهٌ لطيف</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            أطوارُ القمر هنا تقديرٌ تعليميٌّ يعتمدُ الشهرَ الاقترانيَّ المتوسّط، ولا يحلُّ محلَّ
            حساباتِ الرصدِ الفلكيِّ الدقيق أو تقاويمِ الأهِلّة الرسميّة. للعبادةِ والتقويمِ راجِعْ
            الجهةَ المختصّة في بلدك.
          </p>
        </div>
      </div>

      <div className="border-t border-border/60 px-5 py-6 text-center text-sm leading-7 text-muted-foreground">
        بإشراف <span className="font-medium text-gold">المهندس محمد القاضي</span>
        <span className="mx-2 text-gold-dim" aria-hidden="true">·</span>
        صُمّم وطُوّر بمساعدة Lovable
      </div>
    </footer>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="ornament text-[0.68rem]">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl leading-[1.35] text-foreground md:text-4xl">{title}</h2>
      {lede ? <p className="mt-4 text-[0.95rem] leading-8 text-muted-foreground">{lede}</p> : null}
      <div className="hairline mt-7 h-px w-full" />
    </div>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/80 bg-card/70 p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
