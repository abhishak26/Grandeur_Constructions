import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Notice } from "@/components/admin/shell";
import { RichText } from "@/components/site/bits";
import { getAdminPost, saveAdminPost, deleteAdminPost } from "@/lib/admin.functions";
import { slugify } from "@/lib/format";

export const Route = createFileRoute("/admin/blog/$id")({
  loader: ({ params }) => getAdminPost({ data: params.id }),
  component: PostEditor,
});

function PostEditor() {
  const loaded = Route.useLoaderData();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [coverImage, setCoverImage] = useState(loaded.ok ? loaded.post.featuredImage : "");
  const [content, setContent] = useState(loaded.ok ? loaded.post.content : "");
  const [slugEdited, setSlugEdited] = useState(false);
  if (!loaded.ok) return <p>{loaded.message}</p>;
  const post = loaded.post;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-widest text-ink-soft uppercase">Blog management</p>
          <h1 className="mt-1 font-display text-3xl text-secondary">{post.id ? "Edit article" : "New article"}</h1>
        </div>
        <Link to="/admin/blog" className="text-sm font-semibold text-secondary underline">Back to blog list</Link>
      </div>
      {message ? <Notice>{message}</Notice> : null}
      <form
        className="space-y-5 rounded-3xl bg-background p-5 md:p-7"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const result = await saveAdminPost({
            data: {
              id: post.id,
              title: String(form.get("title") || ""),
              slug: String(form.get("slug") || ""),
              excerpt: String(form.get("excerpt") || ""),
              content: String(form.get("content") || ""),
              categoryId: String(form.get("categoryId") || ""),
              featuredImage: String(form.get("featuredImage") || ""),
              publishedAt: String(form.get("publishedAt") || ""),
              status: form.get("status") === "published" ? "published" : "draft",
              isFeatured: form.get("isFeatured") === "on",
              isMostRead: form.get("isMostRead") === "on",
              seoTitle: String(form.get("seoTitle") || ""),
              seoDescription: String(form.get("seoDescription") || ""),
            },
          });
          if (!result.ok) {
            setMessage(result.message);
            toast.error(result.message);
            return;
          }
          setMessage("Article saved successfully.");
          toast.success("Article saved.");
          await router.navigate({ to: "/admin/blog/$id", params: { id: result.id } });
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block space-y-2 text-sm font-medium md:col-span-2">
            Title
            <input
              name="title"
              defaultValue={post.title}
              required
              maxLength={160}
              className="input"
              placeholder="Article title"
              onChange={(event) => {
                if (slugEdited) return;
                const slug = event.currentTarget.form?.elements.namedItem("slug");
                if (slug instanceof HTMLInputElement) slug.value = slugify(event.currentTarget.value);
              }}
            />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            Slug
            <input
              name="slug"
              defaultValue={post.slug}
              required
              maxLength={80}
              className="input"
              placeholder="article-url"
              onChange={() => setSlugEdited(true)}
            />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            Category
            <select name="categoryId" defaultValue={post.categoryId} required className="input">
              <option value="" disabled>Select a category</option>
              {loaded.categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </label>
          <label className="block space-y-2 text-sm font-medium">
            Published date
            <input name="publishedAt" type="date" defaultValue={post.publishedAt} required className="input" />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            Cover image URL
            <input
              name="featuredImage"
              defaultValue={post.featuredImage}
              className="input"
              placeholder="/media/article-image.jpg"
              onChange={(event) => setCoverImage(event.currentTarget.value)}
            />
          </label>
          {coverImage ? (
            <div className="md:col-span-2">
              <p className="mb-2 text-sm font-medium">Cover preview</p>
              <img src={coverImage} alt="Cover preview" className="aspect-video max-h-64 w-full rounded-xl object-cover md:max-w-xl" />
            </div>
          ) : null}
          <label className="block space-y-2 text-sm font-medium md:col-span-2">
            Excerpt
            <textarea name="excerpt" defaultValue={post.excerpt} maxLength={300} className="input min-h-20" placeholder="A short summary for article cards" />
          </label>
          <label className="block space-y-2 text-sm font-medium md:col-span-2">
            Article content
            <span className="block text-xs font-normal text-ink-soft">
              Markdown supported: use ## for headings, - for bullet points, and **text** for bold.
            </span>
            <textarea
              name="content"
              defaultValue={post.content}
              required
              maxLength={20000}
              className="input min-h-64"
              placeholder={"## A clear heading\nWrite your article in paragraphs.\n\n- Add a bullet\n- Add another bullet"}
              onChange={(event) => setContent(event.currentTarget.value)}
            />
          </label>
          <div className="rounded-2xl border border-line bg-surface p-4 md:col-span-2">
            <p className="mb-3 text-sm font-semibold text-secondary">Content preview</p>
            <RichText text={content || "Your formatted article preview will appear here as you write."} />
          </div>
          <label className="flex items-center gap-3 rounded-xl border border-line p-3 text-sm font-medium">
            <input type="checkbox" name="status" value="published" defaultChecked={post.status === "published"} />
            Publish immediately
          </label>
          <label className="flex items-center gap-3 rounded-xl border border-line p-3 text-sm font-medium">
            <input type="checkbox" name="isFeatured" defaultChecked={post.isFeatured} />
            Mark as featured
          </label>
          <label className="flex items-center gap-3 rounded-xl border border-line p-3 text-sm font-medium">
            <input type="checkbox" name="isMostRead" defaultChecked={post.isMostRead} />
            Pin to most read
          </label>
          <label className="block space-y-2 text-sm font-medium">
            SEO title
            <input name="seoTitle" defaultValue={post.seoTitle} maxLength={160} className="input" placeholder="Optional search title" />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            SEO description
            <textarea name="seoDescription" defaultValue={post.seoDescription} maxLength={300} className="input min-h-20" placeholder="Optional search description" />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="min-h-11 rounded-full bg-primary px-6 text-sm font-semibold">Save article</button>
          {post.id ? (
            <button
              type="button"
              className="min-h-11 px-3 text-sm font-semibold text-danger"
              onClick={async () => {
                if (!confirm("Delete this article?")) return;
                const result = await deleteAdminPost({ data: post.id });
                if (!result.ok) {
                  setMessage(result.message);
                  toast.error(result.message);
                  return;
                }
                toast.success("Article deleted.");
                await router.navigate({ to: "/admin/blog" });
              }}
            >
              Delete article
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
