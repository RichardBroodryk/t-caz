import { site } from "@/lib/site";

type Props = { title?: string; text?: string; href?: string; cta?: string };

// Cross-promotion for the rugby sister site.
export default function SisterBanner({
  title = "Rugby fan too?",
  text = "The 2027 Rugby World Cup in Australia overlaps the cricket. T-RAZ has every rugby host city and stadium covered.",
  href = site.trazUrl,
  cta = "Open T-RAZ",
}: Props) {
  return (
    <div className="raz-banner">
      <div>
        <span className="eyebrow">Sister site</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <a className="btn btn-gold" href={href}>
        {cta}
      </a>
    </div>
  );
}
