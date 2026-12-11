import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteFooter, SiteNav } from "@/components/site-chrome";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="ornament text-[0.68rem]">سماءٌ مجهولة</p>
        <h1 className="mt-5 font-display text-7xl text-gold text-glow">٤٠٤</h1>
        <p className="mt-5 text-sm leading-8 text-muted-foreground">
          هذه النجمةُ ليست في خريطتنا. ربّما أُغلِقَ هذا القسمُ أو نُقِلَ إلى مكانٍ آخر.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full border border-gold/50 px-6 py-2.5 text-sm text-gold transition-colors hover:bg-gold/10"
        >
          عُدْ إلى المرصد
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="ornament text-[0.68rem]">غيومٌ في الطريق</p>
        <h1 className="mt-5 font-display text-3xl text-foreground">تعذّرت قراءةُ هذه الصفحة</h1>
        <p className="mt-4 text-sm leading-8 text-muted-foreground">
          حدثَ خللٌ في أثناء التحميل. جرّب من جديد، أو عُدْ إلى الصفحة الرئيسية.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-6 py-2.5 text-sm text-primary-foreground transition-opacity hover:opacity-90"
          >
            إعادة المحاولة
          </button>
          <Link
            to="/"
            className="rounded-full border border-border px-6 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
          >
            الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "مِرصاد — مرصدٌ عربيٌّ في سماء الليل" },
      {
        name: "description",
        content:
          "مِرصاد: خريطة سماء تفاعليّة، وحاسبة أطوار القمر، وسِجلّ علماء الفلك العرب وأسماء النجوم التي ما زالت تُنطَق بالعربيّة.",
      },
      { name: "author", content: "مِرصاد" },
      { property: "og:site_name", content: "مِرصاد" },
      { property: "og:locale", content: "ar" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteNav />
      <main>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
