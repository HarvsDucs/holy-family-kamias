export default function GalleryTile({ photo, className = "" }) {
  return (
    <figure className={`mr-5 w-[80vw] max-w-96 shrink-0 ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-md ring-1 ring-navy/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.image}
          alt={photo.caption}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <figcaption className="mt-3 px-1 text-sm font-medium text-navy/90">
        {photo.caption}
      </figcaption>
    </figure>
  );
}
