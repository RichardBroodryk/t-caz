import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { grounds, getGround, countryFlag, groundSummary } from "@/data/worldCup2027";
import WcFixtures from "@/components/WcFixtures";
import { mapsLink, partnerLinks } from "@/lib/booking";
import BookBox from "@/components/BookBox";
import SisterBanner from "@/components/SisterBanner";
import DraftNotice from "@/components/DraftNotice";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { franchiseAt, sa20 } from "@/data/sa20";
import Sa20Fixtures from "@/components/Sa20Fixtures";
import { englandTour, tourDates, tourTitle } from "@/data/englandTour";

type Params = { slug: string };

const countryCode = { "South Africa": "ZA", Zimbabwe: "ZW", Namibia: "NA" } as const;

export function generateStaticParams(): Params[] {
  return grounds.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGround(slug);
  if (!g) return {};
  return {
    alternates: { canonical: `/grounds/${g.slug}/` },
    title: `${g.name}, ${g.city} — cricket fan travel guide`,
    description: `How to get to ${g.name} in ${g.city} for the 2027 Cricket World Cup, plus where to stay, eat, drink and what to see between matches.`,
  };
}

export default async function GroundPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const g = getGround(slug);
  if (!g) notFound();
  const place = `${g.city}, ${g.country}`;
  const franchise = franchiseAt(g.slug);
  const engHere = englandTour.filter((m) => m.groundSlug === g.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "StadiumOrArena",
          name: g.name,
          ...(g.nickname ? { alternateName: g.nickname } : {}),
          url: `${site.url}/grounds/${g.slug}/`,
          address: { "@type": "PostalAddress", addressLocality: g.city, addressRegion: g.region, addressCountry: countryCode[g.country] },
        }}
      />
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › <Link href="/grounds/">Grounds</Link> › {g.city}
          </div>
          <h1>{g.name}</h1>
          {g.nickname && <p className="tagline">&ldquo;{g.nickname}&rdquo;</p>}
          <p className="lead">{g.intro}</p>
          <div className="info-row">
            <span className="pill">{countryFlag[g.country]} {g.country}</span>
            <span className="pill">{g.city}{g.cityNote ? ` (${g.cityNote})` : ""}</span>
            <span className="pill">{g.region}</span>
            <span className="pill">UTC+2 · same time as South Africa</span>
          </div>
        </div>
      </section>

      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">At World Cup 2027</h2>
            <ul className="list">
              <li><strong>{groundSummary(g.slug)}</strong></li>
              {g.atWorldCup.map((m) => (
                <li key={m}><strong>{m}</strong></li>
              ))}
              {g.highlights.map((h) => (
                <li key={h}><span>{h}</span></li>
              ))}
            </ul>
            <p style={{ marginTop: 12 }}>
              <Link href="/world-cup-2027/fixtures/">All 57 fixtures &amp; home times →</Link>
            </p>
            {franchise && (
              <>
                <h2 className="section-title" style={{ marginTop: 28 }}>SA20</h2>
                <ul className="list">
                  <li>
                    <strong>Home of {franchise.name}</strong>
                    <span>{sa20.season}: {sa20.datesLabel}</span>
                  </li>
                </ul>
                <p style={{ marginTop: 12 }}>
                  <Link href="/sa20/">SA20 2027 travel guide →</Link>
                </p>
              </>
            )}
          </div>
          <div>
            <h2 className="section-title">Getting there</h2>
            <ul className="list">
              {g.gettingThere.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
              <li>
                <a href={mapsLink(`${g.name}, ${g.city}, ${g.country}`)} target="_blank" rel="noopener">
                  Open in Google Maps →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Where to stay</h2>
            <ul className="list">
              {g.stayAreas.map((a) => (
                <li key={a.area}><strong>{a.area}</strong><span>{a.why}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Eat &amp; drink</h2>
            <ul className="list">
              {g.eatDrinkAreas.map((a) => (
                <li key={a.area}>
                  <strong>
                    <a href={mapsLink(`${a.area}, ${place}`)} target="_blank" rel="noopener">{a.area}</a>
                  </strong>
                  <span>{a.why}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">See &amp; do</h2>
            <ul className="list">
              {g.sights.map((s) => (
                <li key={s.name}><strong>{s.name}</strong><span>{s.why}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Day trips</h2>
            <ul className="list">
              {g.dayTrips.map((d) => (
                <li key={d.name}><strong>{d.name}</strong><span>{d.why}</span></li>
              ))}
              <li>
                <strong>Arriving</strong>
                <span>{g.airport}</span>
                <span className="inline-links">
                  <a href={partnerLinks.transfersWelcomePickups} target="_blank" rel="sponsored noopener">Book an airport transfer →</a>
                  <a href={partnerLinks.carHireQeeq} target="_blank" rel="sponsored noopener">Car hire for day trips →</a>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">World Cup 2027 matches at {g.name}</h2>
          <WcFixtures groundSlug={g.slug} />
        </div>
      </section>

      {engHere.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">England in South Africa 2026/27 at {g.name}</h2>
            <ul className="list">
              {engHere.map((m) => (
                <li key={m.label}><strong>{tourTitle(m)}</strong><span>{tourDates(m)}{m.note ? ` · ${m.note}` : ""}</span></li>
              ))}
            </ul>
            <p style={{ marginTop: 12 }}><Link href="/england-tour-2026-27/">England tour guide →</Link></p>
          </div>
        </section>
      )}

      {franchise && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">SA20 2027 matches at {g.name}</h2>
            <p className="section-intro">{franchise.name} home matches{["boland-park-paarl", "wanderers-johannesburg", "newlands-cape-town"].includes(g.slug) ? " and playoffs" : ""}, {sa20.datesLabel}.</p>
            <Sa20Fixtures groundSlug={g.slug} />
            <p style={{ marginTop: 12 }}><Link href="/sa20/">Full SA20 guide →</Link></p>
          </div>
        </section>
      )}

      {g.goodToKnow && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">Good to know</h2>
            <ul className="list">
              {g.goodToKnow.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place={place} label={g.city} />
          {!g.verified && <DraftNotice />}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <SisterBanner />
        </div>
      </section>
    </>
  );
}
