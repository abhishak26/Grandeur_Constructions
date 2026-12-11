import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { RichText } from "@/components/site/bits";
import { BlogActionDock, BlogEnquiryStrip, BlogSidebar, formatBlogDate } from "@/components/site/blog";
import type { BlogPostSummary } from "@/components/site/blog";
import { getPost, getPosts } from "@/lib/public.functions";
import "@/styles/blog.css";

export const Route = createFileRoute("/_site/blog/$slug")({
  loader: async ({ params }) => {
    const [data, blogData] = await Promise.all([getPost({ data: params.slug }), getPosts()]);
    if (!data) throw notFound();
    return { ...data, blogPosts: blogData.posts };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.post.seoTitle || `${loaderData?.post.title ?? "Article"} · Grandeur Constructions` },
      {
        name: "description",
        content: loaderData?.post.seoDescription || loaderData?.post.excerpt || "A guide from Grandeur Constructions.",
      },
    ],
  }),
  component: PostPage,
});

function PostPage() {
  const { post, blogPosts } = Route.useLoaderData();
  return (
    <>
      <div className="blog-page">
        <main className="blog-container blog-detail-container">
          <div className="blog-detail-layout">
            <article className="blog-article">
              <Link to="/blog" className="blog-back-link">
                <span aria-hidden="true">←</span> Back to Blogs
              </Link>
              <div className="blog-card-meta">
                {post.categoryName ? <span>{post.categoryName}</span> : null}
                <span>{formatBlogDate(post.publishedAt)}</span>
              </div>
              <h1>{post.title}</h1>
              {post.excerpt ? <p className="blog-article-excerpt">{post.excerpt}</p> : null}
              {post.featuredImage ? (
                <img className="blog-article-cover" src={post.featuredImage} alt="" />
              ) : null}
              <RichText text={post.content} className="blog-article-content" />
              <div className="blog-article-end">
                <span>Grandeur Journal</span>
                <Link to="/blog">Explore more articles <span aria-hidden="true">→</span></Link>
              </div>
            </article>
            <BlogSidebar posts={blogPosts as BlogPostSummary[]} />
          </div>
        </main>
        <BlogEnquiryStrip />
      </div>
      <BlogActionDock />
    </>
  );
}
