import type { ReactNode } from "react";
import type { PlacePhoto } from "@/data/placePhotos";

// A list card with an optional small photo on the left.
export default function PlaceItem({ photo, alt, link, children }: { photo?: PlacePhoto; alt: string; link?: { href: string; label: string }; children: ReactNode }) {
  const extra = link && (
    <span className="inline-links">
      <a href={link.href} target="_blank" rel="sponsored noopener">{link.label} →</a>
    </span>
  );
  if (!photo) return <li>{children}{extra}</li>;
  return (
    <li className="place-item">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="place-thumb" src={photo.src} alt={alt} width={120} height={80} loading="lazy" title={`Photo: ${photo.credit}`} />
      <div>{children}{extra}</div>
    </li>
  );
}

// Credits for every small photo used on a page (needed by the CC licences).
export function PlaceCredits({ items }: { items: { name: string; photo?: PlacePhoto }[] }) {
  const used = items.filter((i): i is { name: string; photo: PlacePhoto } => !!i.photo);
  if (!used.length) return null;
  return (
    <details className="place-credits">
      <summary>Photo credits</summary>
      <ul>
        {used.map(({ name, photo: p }) => (
          <li key={name}>
            {p.sourceUrl && p.license ? (
              <>
                {name}: <a href={p.sourceUrl} target="_blank" rel="noopener">{p.credit}</a>, Wikimedia Commons,{" "}
                <a href={p.license.url} target="_blank" rel="noopener license">{p.license.name}</a>
                {p.license.name.startsWith("Public") || p.license.name === "CC0" ? "" : " (cropped and resized)"}
              </>
            ) : (
              <>{name}: {p.credit}</>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
