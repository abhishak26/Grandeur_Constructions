import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { BlogEnquiryStrip, BlogSidebar, formatBlogDate } from "@/components/site/blog";
import type { BlogPostSummary } from "@/components/site/blog";
import { getPosts } from "@/lib/public.functions";
import "@/styles/blog.css";

const PAGE_SIZE = 6;
const CATEGORY_ORDER = [
  "Home Buying Process",
  "Construction & Vastu",
  "Home Decor",
  "Industry Trends",
  "Chennai Spotlight",
  "NRI Corner",
];

export const Route = createFileRoute("/_site/blog/")({
  loader: () => getPosts(),
  head: () => ({
    meta: [
      { title: "Grandeur Journal · Grandeur Constructions" },
      {
        name: "description",
        content: "Ideas and practical guides for building, buying and shaping a home in Chennai.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { posts, categories } = Route.useLoaderData();
  const [activeCategory, setActiveCategory] = useState("All Blogs");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const featured = useMemo(() => {
    return posts.filter((post) => post.isFeatured).slice(0, 4);
  }, [posts]);
  const featuredSlugs = useMemo(() => new Set(featured.map((post) => post.slug)), [featured]);
  const hasFilters = activeCategory !== "All Blogs" || Boolean(search.trim());
  const filteredPosts = useMemo(
    () =>
      posts.filter((post) => {
        if (activeCategory !== "All Blogs" && post.categoryName !== activeCategory) return false;
        const query = search.trim().toLowerCase();
        return !query || `${post.title} ${post.excerpt ?? ""}`.toLowerCase().includes(query);
      }),
    [activeCategory, posts, search],
  );
  const gridPosts = hasFilters
    ? filteredPosts
    : filteredPosts.filter((post) => !featuredSlugs.has(post.slug));
  const pageCount = gridPosts.length ? Math.ceil(gridPosts.length / PAGE_SIZE) : 1;
  const visiblePosts = gridPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const visiblePageCount = Math.min(pageCount, 5);
  const firstVisiblePage = Math.min(Math.max(1, page - 2), pageCount - visiblePageCount + 1);
  const pageNumbers = Array.from({ length: visiblePageCount }, (_, index) => firstVisiblePage + index);
  const availableCategories = new Set(categories.map((category) => category.name));
  const categoriesForFilter = [
    "All Blogs",
    ...CATEGORY_ORDER.filter((category) => availableCategories.has(category)),
    ...categories
      .map((category) => category.name)
      .filter((category) => !CATEGORY_ORDER.includes(category)),
  ];

  useEffect(() => {
    if (page > pageCount) setPage(1);
  }, [page, pageCount]);

  function chooseCategory(category: string) {
    setActiveCategory(category);
    setPage(1);
    if (category !== "All Blogs") {
      window.requestAnimationFrame(() => {
        document.getElementById("blog-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function chooseSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <>
      <div className="blog-page">
        <section className="blog-hero">
          <div className="blog-hero-shade" />
          <div className="blog-hero-content">
            <h1>BLOGS</h1>
          </div>
        </section>

        <nav className="blog-category-strip" aria-label="Filter articles by category">
          <div className="blog-category-scroll">
            {categoriesForFilter.map((category, index) => (
              <span className="blog-category-item" key={category}>
                {index > 0 ? <span className="blog-category-divider" aria-hidden="true">|</span> : null}
                <button
                  type="button"
                  className={activeCategory === category ? "is-active" : ""}
                  aria-pressed={activeCategory === category}
                  onClick={() => chooseCategory(category)}
                >
                  {category}
                </button>
              </span>
            ))}
          </div>
        </nav>

        <main className="blog-container">
          {!hasFilters ? (
            <div className="blog-editorial-layout">
              <section className="blog-featured-column" aria-labelledby="latest-articles">
                <div className="blog-section-heading">
                  <p className="blog-eyebrow">From the journal</p>
                  <h2 id="latest-articles">Latest articles</h2>
                </div>
                {featured.length ? (
                  <div className="blog-featured-list">
                    {featured.map((post) => (
                      <article className="blog-featured-card" key={post.slug}>
                        <Link
                          to="/blog/$slug"
                          params={{ slug: post.slug }}
                          className="blog-image-link"
                          aria-label={`Read ${post.title}`}
                        >
                          <img src={post.featuredImage || "/media/hero-work.jpg"} alt="" />
                        </Link>
                        <div className="blog-card-meta">
                          <span>{formatBlogDate(post.publishedAt)}</span>
                        </div>
                        <h3>
                          <Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link>
                        </h3>
                        <Link to="/blog/$slug" params={{ slug: post.slug }} className="blog-read-more">
                          Read more <span aria-hidden="true">→</span>
                        </Link>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="blog-empty">Published stories will appear here soon.</p>
                )}
              </section>
              <BlogSidebar posts={posts as BlogPostSummary[]} />
            </div>
          ) : null}

          <section
            id="blog-results"
            className={hasFilters ? "blog-other-section blog-other-section-filtered" : "blog-other-section"}
            aria-labelledby="other-blogs"
          >
            <div className="blog-other-heading">
              <div>
                <p className="blog-eyebrow">Explore more</p>
                <h2 id="other-blogs">
                  {activeCategory !== "All Blogs" ? activeCategory : search.trim() ? "SEARCH RESULTS" : "OTHER BLOGS"}
                </h2>
              </div>
              <label className="blog-search">
                <span className="sr-only">Search articles</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => chooseSearch(event.target.value)}
                  placeholder="Search articles"
                />
                <span aria-hidden="true">⌕</span>
              </label>
            </div>
            <div className="blog-grid-state">
              <p>
                {activeCategory === "All Blogs" ? (search.trim() ? "Search results" : "All categories") : activeCategory}
                <span> · {gridPosts.length} {gridPosts.length === 1 ? "article" : "articles"}</span>
              </p>
              {activeCategory !== "All Blogs" || search ? (
                <button
                  type="button"
                  onClick={() => {
                    chooseCategory("All Blogs");
                    chooseSearch("");
                  }}
                >
                  Clear filters
                </button>
              ) : null}
            </div>
            {visiblePosts.length ? (
              <div className="blog-other-grid">
                {visiblePosts.map((post, index) => (
                  <article className="blog-grid-card" key={`${post.slug}-${page}-${index}`}>
                    <Link to="/blog/$slug" params={{ slug: post.slug }} className="blog-image-link" aria-label={`Read ${post.title}`}>
                      <img src={post.featuredImage || "/media/hero-work.jpg"} alt="" loading="lazy" />
                    </Link>
                    <div className="blog-grid-card-body">
                      <p className="blog-grid-date">{formatBlogDate(post.publishedAt)}</p>
                      <h3>
                        <Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link>
                      </h3>
                      <Link to="/blog/$slug" params={{ slug: post.slug }} className="blog-read-more">
                        Read more <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="blog-empty">No articles match these filters. Try another category or search.</p>
            )}
            {pageCount > 1 ? (
              <nav className="blog-pagination" aria-label="Blog pages">
                <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} aria-label="Previous page">‹</button>
                {pageNumbers.map((number) => (
                  <button
                    type="button"
                    key={number}
                    className={page === number ? "is-active" : ""}
                    aria-current={page === number ? "page" : undefined}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                ))}
                <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} aria-label="Next page">›</button>
              </nav>
            ) : null}
          </section>
        </main>
        <BlogEnquiryStrip />
      </div>
    </>
  );
}
