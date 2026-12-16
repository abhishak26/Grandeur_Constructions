import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "@/styles/image-gallery.css";

export type GalleryImage = {
  src: string;
  alt: string;
};

export function ImageGallery({
  images,
  className,
  label,
}: {
  images: readonly GalleryImage[];
  className: string;
  label: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null;
  const activeImage = activeIndex === null ? null : images[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }

    if (isOpen) {
      document.documentElement.classList.add("completed-gallery-lightbox-open");
      document.body.classList.add("completed-gallery-lightbox-open");
      return () => {
        document.documentElement.classList.remove("completed-gallery-lightbox-open");
        document.body.classList.remove("completed-gallery-lightbox-open");
      };
    }
  }, [isOpen]);

  function closeViewer() {
    setActiveIndex(null);
    if (dialogRef.current?.open) dialogRef.current.close();
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  function changeImage(direction: number) {
    setActiveIndex((index) =>
      index === null ? null : (index + direction + images.length) % images.length,
    );
  }

  return (
    <>
      <div className={`image-gallery ${className}`} role="group" aria-label={label}>
        {images.map((image, index) => (
          <button
            type="button"
            className="image-gallery-trigger"
            key={image.src}
            aria-label={`View photo ${index + 1}: ${image.alt}`}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {activeImage && activeIndex !== null ? (
        <dialog
          ref={dialogRef}
          className="completed-gallery-lightbox"
          aria-label={`${label} viewer`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
          onCancel={(event) => {
            event.preventDefault();
            closeViewer();
          }}
          onClose={() => setActiveIndex(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") changeImage(1);
            if (event.key === "ArrowLeft") changeImage(-1);
          }}
        >
          <section className="completed-gallery-lightbox-content">
            <header className="completed-gallery-lightbox-header">
              <p>{activeImage.alt}</p>
              <button
                type="button"
                ref={closeButtonRef}
                className="completed-gallery-lightbox-control"
                aria-label="Close photo viewer"
                onClick={closeViewer}
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <div className="completed-gallery-lightbox-stage">
              <button
                type="button"
                className="completed-gallery-lightbox-control"
                aria-label="Previous photo"
                onClick={() => changeImage(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <div className="completed-gallery-lightbox-media">
                <img src={activeImage.src} alt={activeImage.alt} />
              </div>
              <button
                type="button"
                className="completed-gallery-lightbox-control"
                aria-label="Next photo"
                onClick={() => changeImage(1)}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
            <p className="completed-gallery-lightbox-counter" aria-live="polite">
              {activeIndex + 1} / {images.length}
            </p>
          </section>
        </dialog>
      ) : null}
    </>
  );
}
