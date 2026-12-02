import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { blogPosts } from "@/lib/blog-content";

export default function BlogPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero eyebrow="Le journal Digifind" title="Des idées pour transformer" accent="avec justesse." text="Analyses, retours de terrain et repères pratiques pour faire évoluer les organisations avec clarté." />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post, index) => (
            <article key={post.slug} className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#07182E]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className={"flex h-48 items-end p-6 " + (index === 0 ? "bg-[#07182E]" : index === 1 ? "bg-[#EAF7FF]" : "bg-[#00A6FB]")}>
                <span className={"rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider " + (index === 1 ? "bg-white text-[#07182E]" : "bg-white/15 text-white")}>{post.category}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{post.publishedAt} · {post.readingTime} min de lecture</p>
                <h2 className="mt-4 text-2xl font-bold leading-tight text-[#07182E]">{post.title}</h2>
                <p className="mt-3 flex-1 leading-7 text-slate-600">{post.excerpt}</p>
                <Link href={"/blog/" + post.slug} className="mt-6 inline-flex font-semibold text-[#07182E] group-hover:text-[#0077B6]">
                  Lire l’article <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
