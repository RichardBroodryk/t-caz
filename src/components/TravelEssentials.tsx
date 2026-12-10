import { partnerLinks, toursLink } from "@/lib/booking";

// Travel essentials for fans travelling to the World Cup (affiliate partners).
export default function TravelEssentials() {
  const items = [
    {
      title: "Mobile data on arrival",
      text: "An eSIM gives you data in South Africa, Zimbabwe and Namibia the moment you land — handy for Uber, Bolt and maps.",
      links: [
        { label: "Airalo eSIM", href: partnerLinks.esimAiralo },
        { label: "Saily eSIM", href: partnerLinks.esimSaily },
        { label: "Yesim eSIM", href: partnerLinks.esimYesim },
      ],
    },
    {
      title: "Flights between grounds",
      text: "Johannesburg–Cape Town is about two hours; Joburg to Victoria Falls, Harare or Windhoek under two. Book as soon as your matches are set.",
      links: [{ label: "Search flights (Kiwi.com)", href: partnerLinks.flightsKiwi }],
    },
    {
      title: "Airport transfers",
      text: "Have a driver waiting at arrivals — the easiest, safest start after a long-haul flight.",
      links: [
        { label: "Welcome Pickups", href: partnerLinks.transfersWelcomePickups },
        { label: "Kiwitaxi", href: partnerLinks.transfersKiwitaxi },
        { label: "Klook", href: partnerLinks.transfersKlook },
      ],
    },
    {
      title: "Car hire for road trips",
      text: "The Garden Route between Gqeberha and Cape Town, the Winelands for Paarl, or Namibia's desert roads.",
      links: [{ label: "Compare car hire (QEEQ)", href: partnerLinks.carHireQeeq }],
    },
    {
      title: "Safaris, tours & day trips",
      text: "Game drives, Table Mountain, Robben Island, Victoria Falls activities and more.",
      links: [
        { label: "Things to do in South Africa (GetYourGuide)", href: toursLink("South Africa") },
        { label: "Tours & deals (Klook)", href: partnerLinks.toursKlook },
      ],
    },
  ];
  return (
    <div>
      <h2 className="section-title">Travel essentials</h2>
      <div className="grid">
        {items.map((i) => (
          <div key={i.title} className="card">
            <h3>{i.title}</h3>
            <p>{i.text}</p>
            <div className="essential-links">
              {i.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="sponsored noopener">{l.label} →</a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="fine">Partner links may earn T-CAZ a small commission at no extra cost to you.</p>
    </div>
  );
}
