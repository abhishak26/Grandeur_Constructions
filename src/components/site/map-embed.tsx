import { getGoogleMapsEmbedUrl } from "@/lib/maps";

export function MapEmbed({
  address,
  className,
  title,
}: {
  address: string;
  className: string;
  title: string;
}) {
  return (
    <div className={`site-map-embed ${className}`}>
      <iframe
        title={title}
        src={getGoogleMapsEmbedUrl(address)}
        className="site-map-frame"
        loading="eager"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
