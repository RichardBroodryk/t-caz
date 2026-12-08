// =====================================================
// T-CAZ — ENGLAND IN SOUTH AFRICA 2026/27
// Dates and venues as listed by ESPNcricinfo and other tour
// listings (Dec 2026). Check against Cricket South Africa /
// ECB before relying on them; start times not yet added.
// T20Is: reported as postponed — not listed.
// =====================================================

export const englandTourSources = [
  { label: "ESPNcricinfo — England in South Africa 2026/27", url: "https://www.espncricinfo.com/series/england-in-south-africa-2026-27-1525641" },
  { label: "Liquipedia — England tour of South Africa 2026–27", url: "https://liquipedia.net/lab/Cricket/England_tour_of_South_Africa/2026-27" },
];

export type TourMatch = { label: string; from: string; to?: string; groundSlug: string; note?: string };

export const englandTour: TourMatch[] = [
  { label: "CSA Invitation XI v England (tour match)", from: "2026-12-09", to: "2026-12-11", groundSlug: "kingsmead-durban", note: "Warm-up" },
  { label: "1st Test", from: "2026-12-17", to: "2026-12-21", groundSlug: "wanderers-johannesburg" },
  { label: "2nd Test — Boxing Day", from: "2026-12-26", to: "2026-12-30", groundSlug: "supersport-park-centurion" },
  { label: "3rd Test — New Year", from: "2027-01-03", to: "2027-01-07", groundSlug: "newlands-cape-town" },
  { label: "1st ODI", from: "2027-01-10", groundSlug: "boland-park-paarl" },
  { label: "2nd ODI", from: "2027-01-13", groundSlug: "mangaung-oval-bloemfontein", note: "Day/night" },
  { label: "3rd ODI", from: "2027-01-15", groundSlug: "mangaung-oval-bloemfontein" },
];

export function tourTitle(m: TourMatch) {
  return m.label.includes(" v ") ? m.label : `South Africa v England — ${m.label}`;
}

export function tourDates(m: TourMatch) {
  const f = (iso: string, opts: Intl.DateTimeFormatOptions) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });
  if (!m.to) return f(m.from, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const sameMonth = m.from.slice(0, 7) === m.to.slice(0, 7);
  return sameMonth
    ? `${f(m.from, { day: "numeric" })}–${f(m.to, { day: "numeric", month: "short", year: "numeric" })}`
    : `${f(m.from, { day: "numeric", month: "short" })} – ${f(m.to, { day: "numeric", month: "short", year: "numeric" })}`;
}
