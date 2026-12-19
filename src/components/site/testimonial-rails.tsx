import { Star, UserRound } from "lucide-react";

type TestimonialItem = {
  authorName: string;
  authorRole?: string | null;
  location?: string | null;
  quote: string;
};

export function TestimonialRails({
  items,
  marquee = false,
}: {
  items: readonly TestimonialItem[];
  marquee?: boolean;
}) {
  if (!items.length) return null;

  const reviews = Array.from({ length: 6 }, (_, index) => items[index % items.length]);
  const reviewRows = [reviews.slice(0, 3), reviews.slice(3, 6)];

  return (
    <div className="testimonial-rows">
      {reviewRows.map((row, rowIndex) => {
        const rowItems = [row[row.length - 1], ...row, row[0]];
        const renderCard = (item: TestimonialItem, itemIndex: number, groupIndex: number) => {
          const isEdgeClone = itemIndex === 0 || itemIndex === rowItems.length - 1;
          return (
            <li
              key={`${rowIndex}-${groupIndex}-${itemIndex}`}
              className="testimonial-card"
              aria-hidden={isEdgeClone}
            >
              <span className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <Star key={starIndex} aria-hidden="true" />
                ))}
              </span>
              <blockquote>“{item.quote}”</blockquote>
              <div className="testimonial-author">
                <span className="testimonial-avatar" aria-hidden="true"><UserRound /></span>
                <div className="testimonial-author-info">
                  <span className="testimonial-author-name">{item.authorName}</span>
                </div>
              </div>
            </li>
          );
        };

        return (
          <div
            className={[
              "testimonial-rail",
              marquee && "testimonial-rail--marquee",
              marquee && rowIndex === 1 && "testimonial-rail--reverse",
            ].filter(Boolean).join(" ")}
            key={rowIndex}
          >
            {marquee ? (
              <div className="testimonial-marquee-track">
                {[0, 1].map((groupIndex) => (
                  <ul
                    className="testimonial-marquee-group"
                    key={groupIndex}
                    aria-label={groupIndex === 0 ? `Testimonials row ${rowIndex + 1}` : undefined}
                    aria-hidden={groupIndex > 0}
                  >
                    {rowItems.map((item, itemIndex) => renderCard(item, itemIndex, groupIndex))}
                  </ul>
                ))}
              </div>
            ) : (
              <ul className="testimonial-track" aria-label={`Testimonials row ${rowIndex + 1}`}>
                {rowItems.map((item, itemIndex) => renderCard(item, itemIndex, 0))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
