import { Link } from "@tanstack/react-router";
import { BlogLeadForm } from "@/components/site/forms";

export type BlogPostSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  featuredImage: string | null;
  publishedAt: string | null;
  categoryName: string | null;
  isFeatured: boolean;
  isMostRead: boolean;
  views: number;
};

export function formatBlogDate(value: string | null) {
  if (!value) return "Recently published";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function BlogSidebar({ posts }: { posts: BlogPostSummary[] }) {
  const recent = posts.slice(0, 4);
  const pinned = posts.filter((post) => post.isMostRead);
  const mostRead = [...pinned, ...posts.filter((post) => !post.isMostRead).sort((a, b) => b.views - a.views)].slice(0, 5);

  return (
    <aside className="blog-sidebar">
      <section className="blog-connect-card">
        <p className="blog-eyebrow">Connect with us</p>
        <h2>Let’s talk about your project.</h2>
        <p className="blog-connect-copy">Share a few details and our Chennai team will get back to you.</p>
        <BlogLeadForm source="blog_sidebar" variant="sidebar" />
      </section>

      <section className="blog-sidebar-section">
        <h2 className="blog-sidebar-title blog-recent-title">Most Recent Blogs</h2>
        <div className="blog-recent-list">
          {recent.map((post) => (
            <Link key={post.slug} to="/blog/$slug" params={{ slug: post.slug }} className="blog-recent-card">
              <img src={post.featuredImage || "/media/hero-work.jpg"} alt="" loading="lazy" />
              <span>{post.title}</span>
            </Link>
          ))}
          {!recent.length ? <p className="blog-muted">New articles are on the way.</p> : null}
        </div>
      </section>

      <section className="blog-sidebar-section">
        <h2 className="blog-sidebar-title">Most Read Blogs</h2>
        <ol className="blog-most-read">
          {mostRead.map((post, index) => (
            <li key={post.slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link>
            </li>
          ))}
          {!mostRead.length ? <li className="blog-muted">Popular articles will appear here.</li> : null}
        </ol>
      </section>
    </aside>
  );
}

export function BlogEnquiryStrip() {
  return (
    <section className="blog-enquiry-strip" id="blog-enquiry">
      <div className="blog-enquiry-inner">
        <div>
          <p className="blog-eyebrow">Let’s build something lasting</p>
          <h2>Enquire now</h2>
        </div>
        <BlogLeadForm source="blog_footer_strip" variant="footer" />
      </div>
    </section>
  );
}

