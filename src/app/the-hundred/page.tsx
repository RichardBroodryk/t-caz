import type { Metadata } from "next";
import LeagueGuide from "@/components/LeagueGuide";
import { getLeague } from "@/data/leagues";

export const metadata: Metadata = {
  alternates: { canonical: "/the-hundred/" },
  title: "The Hundred 2027 travel guide — all eight grounds",
  description:
    "Travelling to The Hundred (3–29 August 2027): Lord's, The Oval, Edgbaston, Old Trafford, Headingley, Trent Bridge, the Utilita Bowl and Sophia Gardens — getting there, where to stay, visas and tips.",
};

export default function Page() {
  return <LeagueGuide league={getLeague("the-hundred")!} />;
}
