import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/interactive/reveal";
import { blogPosts } from "@/lib/blog-content";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: "Article introuvable — DigiFind" };
  return {
    title: `${post.title} — DigiFind`,
    description: post.excerpt,
  };
}

export default async function RessourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const autres = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Header />
      <main>
        <article>
          {/* En-tête d'article */}
          <header className="border-b border-[#092F29]/40 bg-[#F8F8F5]">
            <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
              <Link href="/ressources" className="btn-tertiary">
                <span className="btn-arrow" aria-hidden="true">←</span>
                Toutes les ressources
              </Link>
              <div className="animate-digifind-rise mt-10">
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">{post.category}</p>
                </div>
                <h1 className="page-hero-title mt-6">{post.title}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[#37443C]">
                  {post.excerpt}
                </p>
                <p className="font-ui mt-6 text-sm text-[#37443C]">
                  {post.publishedAt} · {post.readingTime} min de lecture
                </p>
              </div>
            </div>
          </header>

          <figure className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
            <div className="photo-frame photo-shadow-copper aspect-[21/9] w-full">
              <img src="/photos/prop-b-analyse-1200.svg" width="1024" height="683" loading="eager" decoding="async" alt="Professionnels africains étudiant des graphiques ensemble" />
            </div>
          </figure>

          {/* Corps de l'article */}
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-2xl space-y-6 text-lg leading-9 text-[#202A26]">
              {post.content.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "text-xl leading-9 text-[#092F29]"
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Reveal>
              <div className="mx-auto mt-14 max-w-2xl rounded-2xl bg-[#092F29] p-7 sm:p-9">
                <p className="signature text-2xl leading-snug text-[#F8F8F5]">
                  « La technologie au service de votre métier. »
                </p>
                <p className="mt-4 leading-7 text-[#F8F8F5]/85">
                  DigiFind conçoit des logiciels métier et accompagne les
                  entreprises dans leurs choix technologiques, à partir de leur
                  activité réelle et de leur budget.
                </p>
                <Link href="/contact" className="btn-primary mt-6">
                  Parlons de votre besoin
                </Link>
              </div>
            </Reveal>
          </div>
        </article>

        {/* Autres ressources */}
        {autres.length > 0 ? (
          <section className="border-t border-[#092F29]/40 bg-[#F8F8F5] py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="rule-copper" aria-hidden="true" />
                  <p className="eyebrow">À lire ensuite</p>
                </div>
                <h2 className="mt-6">Autres ressources</h2>
              </Reveal>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {autres.map((autre, index) => (
                  <Reveal key={autre.slug} delay={index * 120} className="h-full">
                    <article className="card card-hover flex h-full flex-col p-7">
                      <p className="eyebrow">{autre.category}</p>
                      <h3 className="mt-4">{autre.title}</h3>
                      <p className="mt-3 leading-7 text-[#37443C]">{autre.excerpt}</p>
                      <p className="font-ui mt-5 text-sm text-[#37443C]">
                        {autre.publishedAt} · {autre.readingTime} min de lecture
                      </p>
                      <Link
                        href={`/ressources/${autre.slug}`}
                        className="btn-tertiary mt-auto pt-6"
                      >
                        Lire l'article
                        <span className="btn-arrow" aria-hidden="true">→</span>
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
