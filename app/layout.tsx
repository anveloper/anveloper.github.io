import FaviconSwitcher from "@/components/favicon-switcher";
import { Footer } from "@/components/footer";
import GoogleAnalytics from "@/components/google-analytics";
import { NavBar } from "@/components/nav-bar";
import { Skin } from "@/components/skin";
import { ScrollMotion } from "@/components/tiles/scroll-motion";
import { TilesFooter } from "@/components/tiles/tiles-footer";
import { TilesNav } from "@/components/tiles/tiles-nav";

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "안성진 | Full-Stack Developer",
    template: "%s | 안성진",
  },
  description: "언어로 세상을 표현하는 개발자, 안성진입니다. Full-Stack Developer & Dev Team Lead (Manager)",
  metadataBase: new URL("https://anveloper.dev"),
  // "./" 는 페이지별 경로로 풀린다 (trailingSlash 반영) — 하위 페이지가 홈을 canonical 로 물려받지 않게
  alternates: { canonical: "./" },
  openGraph: {
    title: "안성진 | Full-Stack Developer",
    description: "언어로 세상을 표현하는 개발자",
    url: "./",
    siteName: "안성진 포트폴리오",
    locale: "ko_KR",
    type: "website",
    images: "/og.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "안성진 | Full-Stack Developer",
    description: "언어로 세상을 표현하는 개발자",
    images: "/og.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "kpYkq06WB0cQDLByVOdZD_5HXLkbxzFAvQKQ-Rp9sKY",
  },
};

const themeInitScript = `
  (function() {
    try {
      var theme = localStorage.getItem('skin');
      var valid = ['light', 'dark', 'korean', 'terminal'];
      var root = document.documentElement;
      root.classList.remove('light', 'dark', 'korean', 'terminal');
      // 저장된 클래식 테마가 없으면 클래스 없이 둔다 = 기본 스킨
      if (valid.indexOf(theme) !== -1) {
        root.classList.add(theme);
      }
    } catch (e) {}
  })();
`;

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <GoogleAnalytics />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="preload"
          href="/fonts/PretendardVariable-subset.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://img.shields.io" />
        <link rel="shortcut icon" href="/favicon-light.svg" />
        <link rel="icon" href="/favicon-light.svg" />
        <link rel="apple-touch-icon" href="/favicon-light.svg" />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <a href="#main-content" className="skip-nav">
          본문으로 건너뛰기
        </a>
        <Skin tiles={<TilesNav />} classic={<NavBar />} />

        <main id="main-content" className="flex-1 flex flex-col" tabIndex={-1}>
          {children}
        </main>
        <Skin tiles={<TilesFooter />} classic={<Footer />} />
        <ScrollMotion />
        <FaviconSwitcher />
      </body>
    </html>
  );
};

export default RootLayout;
