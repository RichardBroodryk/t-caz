import type { Metadata } from "next";
import InternationalsPage from "@/components/InternationalsPage";

export const metadata: Metadata = {
  alternates: { canonical: "/internationals/men/" },
  title: "Men's cricket internationals 2026/27 — fan travel guide",
  description:
    "Men's Tests, ODIs and T20Is this season: England in South Africa, New Zealand in Australia, Australia in India, Sri Lanka in India and New Zealand — dates, grounds and travel.",
};

export default function Page() {
  return <InternationalsPage gender="men" />;
}
