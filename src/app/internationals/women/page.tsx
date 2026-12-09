import type { Metadata } from "next";
import InternationalsPage from "@/components/InternationalsPage";

export const metadata: Metadata = {
  alternates: { canonical: "/internationals/women/" },
  title: "Women's cricket internationals 2026/27 — fan travel guide",
  description:
    "Every women's international series this season: India women in South Africa (Test, ODIs, T20Is), Australia women in South Africa, and tours in Sri Lanka, New Zealand and the West Indies — dates, grounds and travel.",
};

export default function Page() {
  return <InternationalsPage gender="women" />;
}
