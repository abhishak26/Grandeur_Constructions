import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Notice } from "@/components/admin/shell";
import { formatDay } from "@/lib/format";
import { deleteAdminPost, getAdminPosts, updateAdminPostFlags } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/blog/")({
  loader: () => getAdminPosts(),
  component: BlogAdmin,
});

function BlogAdmin() {
  const data = Route.useLoaderData();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [busyPost, setBusyPost] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const rows = useMemo(() => {
    if (!data.ok) return [];
    return data.posts.filter((post) => {
      const matchesQuery = `${post.title} ${post.slug}`.toLowerCase().includes(query.trim().toLowerCase());
      const matchesCategory = !category || post.categoryName === category;
      return matchesQuery && matchesCategory;
    });
  }, [category, data, query]);

  if (!data.ok) return <p>{data.message}</p>;
  const posts = data.posts;

  async function toggleFlag(post: (typeof posts)[number], flag: "isFeatured" | "isMostRead", value: boolean) {
    setBusyPost(post.id);
    setMessage(null);
    const result = await updateAdminPostFlags({
      data: {
        id: post.id,
        isFeatured: flag === "isFeatured" ? value : post.isFeatured,
        isMostRead: flag === "isMostRead" ? value : post.isMostRead,
      },
    });
    setBusyPost(null);
    if (!result.ok) {
      setMessage(result.message);
      toast.error(result.message);
      return;
    }
    toast.success("Article settings updated.");
    await router.invalidate();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-ink-soft uppercase">Editorial desk</p>
          <h1 className="mt-1 font-display text-4xl text-secondary">Blog</h1>
        </div>
        <Link to="/admin/blog/$id" params={{ id: "new" }} className="min-h-11 rounded-full bg-primary px-5 py-3 text-sm font-semibold">
          New article
        </Link>
      </div>
      {message ? <Notice>{message}</Notice> : null}
      <div className="flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search title or slug"
          className="input max-w-sm"
          aria-label="Search blog articles"
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="input max-w-xs" aria-label="Filter by category">
          <option value="">All categories</option>
          {data.categories.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
        </select>
      </div>
      {rows.length ? (
        <div className="overflow-x-auto rounded-2xl border border-line bg-background">
          <table className="w-full min-w-[980px] border-collapse text-left text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wide text-ink-soft">
              <tr>
                <th className="px-4 py-3">Article</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Featured</th>
                <th className="px-4 py-3">Most read</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((post) => (
                <tr key={post.id} className="border-t border-line align-middle">
                  <td className="max-w-[360px] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.featuredImage || "/media/hero-work.jpg"}
                        alt=""
                        className="h-14 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <Link to="/admin/blog/$id" params={{ id: post.id }} className="line-clamp-2 font-semibold text-secondary hover:underline">
                          {post.title}
                        </Link>
                        <p className="mt-1 truncate text-xs text-ink-soft">/{post.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium">
                      {post.categoryName || "Uncategorized"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">{formatDay(post.publishedAt) || "Not published"}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold">
                      {post.status === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <label className="inline-flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={post.isFeatured}
                        disabled={busyPost === post.id}
                        onChange={(event) => void toggleFlag(post, "isFeatured", event.target.checked)}
                      />
                      <span className="sr-only">Feature {post.title}</span>
                    </label>
                  </td>
                  <td className="px-4 py-3">
                    <label className="inline-flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={post.isMostRead}
                        disabled={busyPost === post.id}
                        onChange={(event) => void toggleFlag(post, "isMostRead", event.target.checked)}
                      />
                      <span className="sr-only">Pin {post.title} to most read</span>
                    </label>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <Link to="/admin/blog/$id" params={{ id: post.id }} className="font-semibold text-secondary underline">Edit</Link>
                    <button
                      type="button"
                      className="ml-3 font-semibold text-danger underline"
                      onClick={async () => {
                        if (!confirm("Delete this article?")) return;
                        const result = await deleteAdminPost({ data: post.id });
                        if (!result.ok) {
                          setMessage(result.message);
                          toast.error(result.message);
                          return;
                        }
                        toast.success("Article deleted.");
                        await router.invalidate();
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="rounded-2xl bg-background p-5 text-sm text-ink-soft">No articles match these filters.</p>
      )}
    </div>
  );
}
