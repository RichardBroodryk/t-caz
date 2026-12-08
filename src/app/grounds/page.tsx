import type { Metadata } from "next";
import Link from "next/link";
import { grounds, countryFlag } from "@/data/worldCup2027";

export const metadata: Metadata = {
  alternates: { canonical: "/grounds/" },
  title: "Cricket ground guides — getting there, where to stay",
  description:
    "Fan guides to cricket grounds: how to get there, where to stay, eat and drink — starting with all 12 grounds of the 2027 Cricket World Cup.",
};

export default function GroundsPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <span className="eyebrow">Ground guides</span>
          <h1>Cricket grounds</h1>
          <p className="lead">
            Starting with the 12 grounds of the 2027 World Cup. Test, SA20, IPL
            and other league grounds will be added here.
          </p>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="grid">
            {grounds.map((g) => (
              <Link key={g.slug} href={`/grounds/${g.slug}/`} className="card">
                <div className="meta">{countryFlag[g.country]} {g.city}</div>
                <h3>{g.name}</h3>
                {g.nickname && <p>&ldquo;{g.nickname}&rdquo;</p>}
                <div className="more">Ground guide →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
