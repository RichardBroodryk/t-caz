import type { Metadata } from "next";
import { TeamName } from "@/components/TeamBadge";
import Link from "next/link";
import { fanTimeZones, timeIn, groups, officialScheduleUrl } from "@/data/worldCup2027";
import WcFixtures from "@/components/WcFixtures";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/fixtures/" },
  title: "Cricket World Cup 2027 fixtures — all 57 matches, grounds & home times",
  description:
    "All 57 matches of the 2027 Cricket World Cup in South Africa, Zimbabwe and Namibia: Super Series, groups, Super 7, semi-finals and Final, with grounds and time differences for travelling fans.",
};

export default function FixturesPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › Fixtures
          </div>
          <h1>All 57 fixtures &amp; home times</h1>
          <p className="lead">
            Super Series, group stage, Super 7, semi-finals and the Final —
            with the ground for every match. Start times can change (and rain
            can delay play), so check them on the{" "}
            <a href={officialScheduleUrl} target="_blank" rel="noopener">official ICC schedule</a> before you travel.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid" style={{ marginBottom: 32 }}>
            {groups.map((g) => (
              <div key={g.name} className="card">
                <h3>{g.name}</h3>
                <div className="team-chips">{g.teams.map((t) => <TeamName key={t} name={t} nickname={false} />)}</div>
              </div>
            ))}
            <div className="card">
              <h3>How teams move on</h3>
              <p>Top three in each group plus the best fourth-placed team go to the Super 7. Super 7 teams in brackets are the current seeds.</p>
            </div>
          </div>
          <WcFixtures />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">What time is that at home?</h2>
          <p className="section-intro">
            Every ground is on South African time (UTC+2). This table shows an
            example 10:30 start (local) in early October and in mid-November —
            clocks change in the UK, Europe, Australia, New Zealand and the USA
            during the tournament. Check the official schedule for real start
            times.
          </p>
          <div className="table-wrap">
            <table className="time-table">
              <thead>
                <tr>
                  <th>Where you are</th>
                  <th>10:30 at the ground, 10 Oct</th>
                  <th>10:30 at the ground, 21 Nov</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>South Africa, Zimbabwe, Namibia</td>
                  <td>10:30</td>
                  <td>10:30</td>
                </tr>
                {fanTimeZones.map((z) => (
                  <tr key={z.tz}>
                    <td>{z.label}</td>
                    <td>{timeIn("2027-10-10", "10:30", z.tz)}</td>
                    <td>{timeIn("2027-11-21", "10:30", z.tz)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
