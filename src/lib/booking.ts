// =====================================================
// BOOKING / AFFILIATE LINKS
//
// Every outbound booking link is built here, so that once
// T-CAZ joins each partner programme, adding the partner ID
// below turns every link on the site into a paying link.
//
// Until an ID is filled in, links still work: they simply
// open the partner's normal search page for that city.
// =====================================================

export const affiliateIds = {
  bookingAid: "", // Booking.com Affiliate Partner Programme "aid"
  getYourGuidePartnerId: "4TZE0AU", // GetYourGuide partner_id (shared by T-CAZ and T-RAZ)
  skyscannerAssociateId: "", // Skyscanner (via Impact) — add when approved
};

function withParam(url: string, key: string, value: string) {
  if (!value) return url;
  const u = new URL(url);
  u.searchParams.set(key, value);
  return u.toString();
}

export function hotelsLink(place: string) {
  const url = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(place)}`;
  return withParam(url, "aid", affiliateIds.bookingAid);
}

export function toursLink(place: string) {
  const url = `https://www.getyourguide.com/s/?q=${encodeURIComponent(place)}`;
  return withParam(url, "partner_id", affiliateIds.getYourGuidePartnerId);
}

// Approved Travelpayouts partner links (generated in the Travelpayouts dashboard,
// marker 611836 — shared with T-RAZ). Each short link carries the affiliate tracking.
export const partnerLinks = {
  esimAiralo: "https://airalo.tpx.lu/dYmAmVqK",
  esimYesim: "https://yesim.tpx.lu/nasOmG5c",
  esimSaily: "https://saily.tpx.lu/87sNoMgE",
  toursKlook: "https://klook.tpx.lu/UconrX41",
  flightsKiwi: "https://kiwi.tpx.lu/xX2gVTpj",
  carHireQeeq: "https://qeeq.tpx.lu/4OHzNA0X",
  transfersWelcomePickups: "https://tpx.lu/9DhrSiyn",
  transfersKiwitaxi: "https://kiwitaxi.tpx.lu/foEv2sw8",
  cityPassGoCity: "https://gocity.tpx.lu/RMB4VC7F",
  toursKKday: "https://kkday.tpx.lu/qxMJkOBC",
  transfersKlook: "https://klook.tpx.lu/ogi3KvD7",
};

// Klook activity links for specific places (T-CAZ Travelpayouts short links).
const klookVictoriaFalls = "https://klook.tpx.lu/a62IrHbF";
const klookWineTram = "https://klook.tpx.lu/J2p1lCcM";
export const placeLinks: Record<string, { href: string; label: string }> = {
  "newlands-cape-town|Table Mountain": { href: "https://klook.tpx.lu/ylGvQAIn", label: "Table Mountain & Bo-Kaap day tour (Klook)" },
  "newlands-cape-town|Stellenbosch & Franschhoek": { href: klookWineTram, label: "Wine tram day tour from Cape Town (Klook)" },
  "newlands-cape-town|Constantia wine route": { href: "https://klook.tpx.lu/kfNoOJl1", label: "Groot Constantia wine tasting (Klook)" },
  "newlands-cape-town|Sunset catamaran cruise": { href: "https://klook.tpx.lu/hQD1mRPW", label: "Book a sunset catamaran cruise (Klook)" },
  "boland-park-paarl|Franschhoek Wine Tram": { href: klookWineTram, label: "Wine tram day tour (Klook)" },
  "victoria-falls|Victoria Falls rainforest walk": { href: klookVictoriaFalls, label: "Victoria Falls tours & activities (Klook)" },
  "victoria-falls|Zambezi sunset cruise": { href: klookVictoriaFalls, label: "Compare Victoria Falls activities (Klook)" },
};
export const placeLink = (groundSlug: string, name: string) => placeLinks[`${groundSlug}|${name}`];

// City-wide tours button for grounds with a specific Klook link.
export const groundToursHref: Record<string, string> = { "victoria-falls": klookVictoriaFalls };

export function flightsLink() {
  return partnerLinks.flightsKiwi;
}

// Kiwi.com deep link: a flight search from Johannesburg to the airport named
// in an "airport" text such as "Sydney Airport (SYD), ...". Falls back to the
// plain Kiwi.com link when no IATA code is found.
const kiwiAffil = "affilid=travelpayoutsdeeplink_www.t-raz.co.za_ff3a9cfe222d4ce28e5efaa91-817130&sub1=ff3a9cfe222d4ce28e5efaa91-817130";
export function flightsTo(airport?: string) {
  const code = airport?.match(/\(([A-Z]{3})\)/)?.[1];
  if (!code) return partnerLinks.flightsKiwi;
  const from = code === "JNB" ? "CPT" : "JNB";
  return `https://www.kiwi.com/deep?${kiwiAffil}&lang=en&from=${from}&to=${code}`;
}

export function mapsLink(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}
