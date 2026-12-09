import type { Photo } from "@/data/worldCup2027";

// Background style for a hero section when a photo is available.
export function heroStyle(photo?: Photo): React.CSSProperties | undefined {
  if (!photo) return undefined;
  return {
    backgroundImage: `linear-gradient(90deg, rgba(6,41,26,0.9) 0%, rgba(6,41,26,0.66) 50%, rgba(6,41,26,0.25) 100%), url(${photo.src})`,
    backgroundSize: "cover",
    backgroundPosition: photo.position ?? "center",
  };
}

// Credit line. For CC BY / CC BY-SA photos this shows author, source,
// licence (linked) and any changes, as the licences require.
export function PhotoCredit({ photo }: { photo?: Photo }) {
  if (!photo) return null;
  return (
    <p className="photo-credit">
      {photo.sourceUrl ? (
        <a href={photo.sourceUrl} target="_blank" rel="noopener">
          {photo.credit}
        </a>
      ) : (
        photo.credit
      )}
      {photo.license && (
        <>
          {" · "}
          <a href={photo.license.url} target="_blank" rel="noopener license">
            {photo.license.name}
          </a>
        </>
      )}
      {photo.modified && <> · {photo.modified}</>}
    </p>
  );
}
