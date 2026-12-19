import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Youtube } from "lucide-react";
import { ImageGallery } from "@/components/site/image-gallery";
import { COMPLETED_SITE_IMAGES } from "@/lib/completed-site-images";
import { getChrome } from "@/lib/public.functions";
import { PROJECT_PHOTOS } from "@/lib/project-showcase";
import "@/styles/gallery.css";

const GALLERY_IMAGES = [
  ...PROJECT_PHOTOS.map(({ url, alt }) => ({ src: url, alt })),
  ...COMPLETED_SITE_IMAGES,
];
const GALLERY_VIDEOS = [
  { src: "/media/gallery-living-room.webm", poster: "/media/gallery-living-room.jpg", title: "Living room and staircase" },
  { src: "/media/gallery-bedroom.webm", poster: "/media/gallery-bedroom.jpg", title: "Bedroom interiors" },
  { src: "/media/gallery-kitchen.webm", poster: "/media/gallery-kitchen.jpg", title: "Kitchen interiors" },
  { src: "/media/gallery-feature-wall.webm", poster: "/media/gallery-feature-wall.jpg", title: "Marble feature wall and hallway" },
  { src: "/media/gallery-upstairs-hall.webm", poster: "/media/gallery-upstairs-hall.jpg", title: "Upstairs hall and ceiling design" },
  { src: "/media/gallery-staircase.webm", poster: "/media/gallery-staircase.jpg", title: "Illuminated staircase and chandelier" },
  { src: "/media/gallery-dining.webm", poster: "/media/gallery-dining.jpg", title: "Dining room and media wall" },
];
const YOUTUBE_SEARCH_URL =
  "https://www.youtube.com/results?search_query=Grandeur+Constructions+Chennai";
const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/grandeurconstructions/";

export const Route = createFileRoute("/_site/gallery/")({
  loader: () => getChrome(),
  head: () => ({
    meta: [
      { title: "Gallery · Grandeur Constructions" },
      {
        name: "description",
        content: "Browse Grandeur Constructions project photos and videos.",
      },
    ],
  }),
  component: GalleryPage,
});

function getYouTubeVideoId(url: string | null) {
  if (!url) return null;
  return /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/i.exec(url)?.[1] ?? null;
}

function GalleryPage() {
  const { settings } = Route.useLoaderData();
  const youtubeUrl = settings.youtube || YOUTUBE_SEARCH_URL;
  const instagramUrl = settings.instagram || INSTAGRAM_PROFILE_URL;
  const youtubeVideoId = getYouTubeVideoId(settings.youtube);

  return (
    <div className="gallery-page">
      <header className="gallery-hero">
        <p>Grandeur Constructions</p>
        <h1>Gallery</h1>
        <span>Spaces, details, and projects brought to life.</span>
      </header>
      <main className="gallery-content">
        <section className="gallery-section" aria-labelledby="gallery-photos-title">
          <div className="gallery-section-heading">
            <p>Project moments</p>
            <h2 id="gallery-photos-title">Photos</h2>
          </div>
          <ImageGallery
            images={GALLERY_IMAGES}
            className="gallery-photo-grid"
            label="Project and completed-home photos"
          />
        </section>

        <section className="gallery-section" aria-labelledby="gallery-videos-title">
          <div className="gallery-section-heading">
            <p>Watch our work</p>
            <h2 id="gallery-videos-title">Videos</h2>
          </div>
          <div className="gallery-video-grid">
            {GALLERY_VIDEOS.map((video) => (
              <figure className="gallery-video-card" key={video.src}>
                <video controls playsInline preload="none" poster={video.poster} aria-label={video.title}>
                  <source src={video.src} type="video/webm" />
                </video>
                <figcaption>{video.title}</figcaption>
              </figure>
            ))}
          </div>
          {youtubeVideoId ? (
            <div className="gallery-video-embed">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}`}
                title="Grandeur Constructions video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ) : (
            <a className="gallery-video-link" href={youtubeUrl} target="_blank" rel="noreferrer">
              <img src={PROJECT_PHOTOS[0].url} alt="" loading="lazy" />
              <span className="gallery-video-play" aria-hidden="true">
                <Youtube />
              </span>
              <span className="gallery-video-caption">
                {settings.youtube ? "Watch videos on YouTube" : "Find our videos on YouTube"}
              </span>
            </a>
          )}
        </section>

        <section className="gallery-section" aria-labelledby="gallery-social-title">
          <div className="gallery-section-heading">
            <p>Follow along</p>
            <h2 id="gallery-social-title">YouTube &amp; Instagram</h2>
          </div>
          <div className="gallery-social-grid">
            <a href={youtubeUrl} target="_blank" rel="noreferrer" className="gallery-social-card">
              <Youtube aria-hidden="true" />
              <span>
                <strong>YouTube</strong>
                <span>{settings.youtube ? "Watch our videos" : "Find Grandeur Constructions videos"}</span>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="gallery-social-card">
              <Instagram aria-hidden="true" />
              <span>
                <strong>Instagram</strong>
                <span>See more photos and reels</span>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
