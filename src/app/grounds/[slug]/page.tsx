import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countryFlag, groundSummary, fixturesAt } from "@/data/worldCup2027";
import { allGrounds, getAnyGround } from "@/data/grounds";
import { iplTeamAt, ipl } from "@/data/ipl";
import WcFixtures from "@/components/WcFixtures";
import { groundToursHref, mapsLink, partnerLinks, placeLink } from "@/lib/booking";
import BookBox from "@/components/BookBox";
import SisterBanner from "@/components/SisterBanner";
import DraftNotice from "@/components/DraftNotice";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";
import { franchiseAt, sa20 } from "@/data/sa20";
import Sa20Fixtures from "@/components/Sa20Fixtures";
import { englandTour, tourDates, tourTitle } from "@/data/englandTour";
import { intlMatchesAt, matchDates } from "@/data/internationals";
import { ClubName } from "@/components/ClubBadge";
import PlaceItem, { PlaceCredits } from "@/components/PlaceItem";
import { placePhoto } from "@/data/placePhotos";

type Params = { slug: string };

const countryCode = { "South Africa": "ZA", Zimbabwe: "ZW", Namibia: "NA", India: "IN" } as const;

export function generateStaticParams(): Params[] {
  return allGrounds.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getAnyGround(slug);
  if (!g) return {};
  const what = fixturesAt(g.slug).length ? "the 2027 Cricket World Cup" : g.country === "India" ? "the IPL" : "cricket";
  return {
    alternates: { canonical: `/grounds/${g.slug}/` },
    title: `${g.name}, ${g.city} — cricket fan travel guide`,
    description: `How to get to ${g.name} in ${g.city} for ${what}, plus where to stay, eat, drink and what to see between matches.`,
  };
}

export default async function GroundPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const g = getAnyGround(slug);
  if (!g) notFound();
  const wc = fixturesAt(g.slug).length > 0;
  const iplTeam = iplTeamAt(g.slug);
  const place = `${g.city}, ${g.country}`;
  const franchise = franchiseAt(g.slug);
  const engHere = englandTour.filter((m) => m.groundSlug === g.slug);
  const intlHere = intlMatchesAt(g.slug);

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
      <section className="hero compact" style={heroStyle(g.photo)}>
        <div className="container">
          <div className="breadcrumb">
            {iplTeam ? <Link href="/ipl/">IPL</Link> : <Link href="/world-cup-2027/">World Cup 2027</Link>} › <Link href="/grounds/">Grounds</Link> › {g.city}
          </div>
          <h1>{g.name}</h1>
          {g.nickname && <p className="tagline">&ldquo;{g.nickname}&rdquo;</p>}
          <p className="lead">{g.intro}</p>
          <div className="info-row">
            <span className="pill">{countryFlag[g.country]} {g.country}</span>
            <span className="pill">{g.city}{g.cityNote ? ` (${g.cityNote})` : ""}</span>
            <span className="pill">{g.region}</span>
            <span className="pill">{g.timeNote ?? "UTC+2 · same time as South Africa"}</span>
          </div>
          <PhotoCredit photo={g.photo} />
        </div>
      </section>

      <section>
        <div className="container two-col">
          {wc ? (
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
                    <strong>Home of <ClubName name={franchise.name} /></strong>
                    <span>{sa20.season}: {sa20.datesLabel}</span>
                  </li>
                </ul>
                <p style={{ marginTop: 12 }}>
                  <Link href="/sa20/">SA20 2027 travel guide →</Link>
                </p>
              </>
            )}
          </div>
          ) : (
            <div>
              <h2 className="section-title">{iplTeam ? "IPL" : "Cricket here"}</h2>
              <ul className="list">
                {iplTeam && (
                  <li>
                    <strong>Home of <ClubName name={iplTeam.name} /></strong>
                    <span>{ipl.seasonLabel}: usually {ipl.usualWindow}. Fixtures are published a few weeks before the season.</span>
                  </li>
                )}
                {g.highlights.map((h) => (
                  <li key={h}><span>{h}</span></li>
                ))}
              </ul>
              {iplTeam && <p style={{ marginTop: 12 }}><Link href="/ipl/">IPL travel guide →</Link></p>}
            </div>
          )}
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
                <PlaceItem key={a.area} photo={placePhoto(g.slug, a.area)} alt={`${a.area}, ${g.city}`}>
                  <strong>
                    <a href={mapsLink(`${a.area}, ${place}`)} target="_blank" rel="noopener">{a.area}</a>
                  </strong>
                  <span>{a.why}</span>
                </PlaceItem>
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
                <PlaceItem key={s.name} photo={placePhoto(g.slug, s.name)} link={placeLink(g.slug, s.name)} alt={s.name}><strong>{s.name}</strong><span>{s.why}</span></PlaceItem>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Day trips</h2>
            <ul className="list">
              {g.dayTrips.map((d) => (
                <PlaceItem key={d.name} photo={placePhoto(g.slug, d.name)} link={placeLink(g.slug, d.name)} alt={d.name}><strong>{d.name}</strong><span>{d.why}</span></PlaceItem>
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

      {wc && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">World Cup 2027 matches at {g.name}</h2>
            <WcFixtures groundSlug={g.slug} />
          </div>
        </section>
      )}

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

      {intlHere.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">Other internationals at {g.name}</h2>
            <ul className="list">
              {intlHere.map(({ series: s, match: m }) => (
                <li key={`${s.slug}-${m.label}`}>
                  <strong>{s.flag} {s.title} · {m.label}</strong>
                  <span>
                    {matchDates(m)} ·{" "}
                    <Link href={`/internationals/${s.gender}/#${s.slug}`}>
                      {s.gender === "women" ? "Women's" : "Men's"} series guide →
                    </Link>
                  </span>
                </li>
              ))}
            </ul>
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
          <BookBox place={place} label={g.city} airport={g.airport} toursHref={groundToursHref[g.slug]} asia={g.country === "India"} note={g.country === "India" ? "Compare prices early: big IPL matches fill hotels fast." : undefined} />
          {!g.verified && <DraftNotice />}
          <PlaceCredits
            items={[...g.sights.map((x) => x.name), ...g.dayTrips.map((x) => x.name), ...g.eatDrinkAreas.map((x) => x.area)].map((name) => ({ name, photo: placePhoto(g.slug, name) }))}
          />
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
