import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import MainNav from "@/components/MainNav";
import "./globals.css";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} — ${site.longName}` }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#06291a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Impact (Skyscanner affiliate) site verification */}
        <meta name="impact-site-verification" {...{ value: "4ce7e1ea-bc19-4e3f-9213-04d54bfb7a80" }} />
      </head>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: `${site.name} — ${site.longName}`,
            alternateName: site.name,
            url: `${site.url}/`,
            sameAs: [site.tiktokUrl],
            description: site.description,
            inLanguage: "en",
          }}
        />
        <header className="site-header">
          <div className="container">
            <Link href="/" className="brand" aria-label="T-CAZ home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/tcaz-mark.webp" alt="" width={76} height={38} className="brand-logo" />
              <span className="brand-mark">T-CAZ</span>
              <span className="brand-sub">{site.longName}</span>
            </Link>
            <MainNav />
          </div>
        </header>

        <main>{children}</main>

        {/* Travelpayouts Drive (T-CAZ project, marker 613822): turns partner
            links into T-CAZ affiliate links. Same file as the dashboard snippet. */}
        <Script
          id="travelpayouts-drive"
          src="https://emrldtp.com/NjEzODIy.js?t=613822"
          strategy="afterInteractive"
          data-cmp-ab="2"
        />
        {/* Stay22 "Let Me Allez": turns hotel links (Booking.com, Expedia etc.)
            into Stay22 affiliate links. */}
        <Script id="stay22-lma" strategy="afterInteractive">
          {`window.Stay22 = window.Stay22 || {}; window.Stay22.params = { lmaID: "6b1a6bb610219dc3b9ab3be7" };`}
        </Script>
        <Script id="stay22-lma-src" src="https://lma.stay22.com/letmeallez.js" strategy="afterInteractive" />

        <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <h4>T-CAZ</h4>
              <p>{site.tagline}</p>
              <p>
                Sister site of <a href={site.trazUrl}>T-RAZ</a> and{" "}
                <a href={site.razUrl}>Rugby Anthem Zone</a>.
              </p>
            </div>
            <div>
              <h4>Independent guide</h4>
              <p>
                T-CAZ is an independent fan travel guide. It is not affiliated
                with, or endorsed by, the ICC, Cricket South Africa, Zimbabwe
                Cricket, Cricket Namibia, the BCCI, the IPL or any team, league or
                ground.
              </p>
            </div>
            <div>
              <h4>Good to know</h4>
              <p>
                <Link href="/about/">About, privacy &amp; affiliate links</Link>
              </p>
              <p>
                Follow us on{" "}
                <a href={site.tiktokUrl} target="_blank" rel="noopener me">TikTok</a>
              </p>
              <p>© {new Date().getFullYear()} Rugby Anthem Zone</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
