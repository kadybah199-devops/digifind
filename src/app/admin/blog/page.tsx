import { blogPosts } from "@/lib/admin-data";

export default function AdminBlogPage() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#092F29]">Gestion du blog</h2>
        <button className="rounded-lg bg-[#092F29] px-4 py-2 text-sm font-medium text-white">+ Nouvel article</button>
      </div>

      <div className="space-y-4">
        {blogPosts.map((post) => (
          <div key={post.title} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <div className="font-semibold text-[#092F29]">{post.title}</div>
              <div className="text-sm text-slate-500">{post.category}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#F8F8F5] px-2.5 py-1 text-xs font-medium text-[#116B53]">
                {post.status}
              </span>
              <button className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#092F29]">
                Éditer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
