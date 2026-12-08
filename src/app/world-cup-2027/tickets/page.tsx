import type { Metadata } from "next";
import Link from "next/link";
import { officialTicketsUrl, sources } from "@/data/worldCup2027";
import TravelEssentials from "@/components/TravelEssentials";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/tickets/" },
  title: "Cricket World Cup 2027 tickets, visas & money",
  description:
    "How to buy Cricket World Cup 2027 tickets safely, plus visas, currency and safety tips for South Africa, Zimbabwe and Namibia.",
};

export default function TicketsPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › Tickets, visas &amp; money
          </div>
          <h1>Tickets, visas &amp; money</h1>
          <p className="lead">Buy tickets only from the official ICC ticket site, and sort your visas early — rules differ in each host country.</p>
        </div>
      </section>

      <section>
        <div className="container two-col">
          <div className="card">
            <h3>Official tickets</h3>
            <p>
              Tickets are sold through the official ICC ticketing site. The first
              phase was a ballot (registration opened 1 October 2026 and closed
              on 21 November 2026): where demand is higher than supply, buyers
              are picked at random, not first-come first-served.
            </p>
            <p style={{ marginTop: 12 }}>
              Watch the official site for the next sales phases and any
              official resale platform.
            </p>
            <p style={{ marginTop: 12 }}>
              <a className="btn btn-navy" href={officialTicketsUrl} target="_blank" rel="noopener">Official ticket site →</a>
            </p>
          </div>
          <div className="warning-box">
            <h3>Avoid ticket scams</h3>
            <p>
              Tickets bought from touts, social media sellers or unofficial
              resale sites may be fake or cancelled at the gate — especially
              for India v Pakistan, the semi-finals and the Final. If it isn&apos;t
              on the official site, don&apos;t pay for it.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Visas</h2>
          <p className="section-intro">
            Each host country has its own rules. Always check the official
            government site for your passport before you book.
          </p>
          <div className="grid">
            <div className="card">
              <div className="meta">🇿🇦 South Africa</div>
              <h3>Many visitors visa-free</h3>
              <p>
                Many passports (including UK, EU, Australia, New Zealand and the
                USA) get a free visit on arrival. Others — including India and
                Pakistan — need a visa in advance; South Africa offers an
                e-visa for some nationalities.
              </p>
              <a href="https://www.dha.gov.za" target="_blank" rel="noopener">Department of Home Affairs →</a>
            </div>
            <div className="card">
              <div className="meta">🇿🇼 Zimbabwe</div>
              <h3>Visa on arrival or e-visa</h3>
              <p>
                Many nationalities can buy a visa on arrival or apply for an
                e-visa. The KAZA UniVisa covers Zimbabwe and Zambia (and day
                trips to Botswana&apos;s Chobe) — useful at Victoria Falls.
              </p>
              <a href="https://www.evisa.gov.zw" target="_blank" rel="noopener">Zimbabwe e-visa →</a>
            </div>
            <div className="card">
              <div className="meta">🇳🇦 Namibia</div>
              <h3>Check before you go</h3>
              <p>
                Namibia introduced visas for many nationalities that used to
                visit visa-free (from April 2025), available on arrival or
                online. Check the latest rules for your passport.
              </p>
              <a href="https://eservices.mhaiss.gov.na" target="_blank" rel="noopener">Namibia e-services →</a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Money</h2>
            <ul className="list">
              <li><strong>South Africa</strong><span>Rand (ZAR). Cards and tap-to-pay work almost everywhere; tip around 10–15% in restaurants.</span></li>
              <li><strong>Zimbabwe</strong><span>US dollars are widely used. Carry small notes — change can be short.</span></li>
              <li><strong>Namibia</strong><span>Namibian dollar, tied 1:1 to the rand. Rand notes are accepted.</span></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Staying safe</h2>
            <ul className="list">
              <li><span>Use Uber, Bolt or a pre-booked transfer, especially at night.</span></li>
              <li><span>Keep phones and wallets out of sight in busy areas and in traffic.</span></li>
              <li><span>Use ATMs inside shopping centres or banks.</span></li>
              <li><span>Ask your hotel which areas are fine to walk in.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <TravelEssentials />
          <p className="section-intro" style={{ marginTop: 24, fontSize: "0.85rem" }}>
            Source: <a href={sources[1].url} target="_blank" rel="noopener">{sources[1].label}</a>.
            Visa rules change — confirm on official government sites.
          </p>
        </div>
      </section>
    </>
  );
}
