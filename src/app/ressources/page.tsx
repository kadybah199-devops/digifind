import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/interactive/reveal";
import { blogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Ressources : transformation numérique, IA, automatisation",
  description:
    "Guides et articles concrets sur la digitalisation des entreprises en Guinée : logiciels métier, organisation, productivité et choix technologiques.",
};

export default function RessourcesPage() {
  const [premier, ...autres] = blogPosts;

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Ressources"
          title="Comprendre avant"
          accent="de choisir un outil."
          text="Articles courts, situations réelles. Aucun chiffre inventé."
          image="/photos/prop-b-analyse-1200.svg"
          imageAlt="Professionnels africains étudiant des graphiques ensemble"
          caption="Des repères pour décider juste."
        />

        <section className="border-b border-[#092F29]/40 bg-white" aria-label="Catégories">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-2.5 px-4 py-6 sm:px-6 lg:px-8">
            {["Transformation numérique", "Intelligence artificielle", "Automatisation", "Productivité", "Solutions open source", "Cybersécurité", "Gestion des entreprises", "Guides pratiques et comparatifs"].map((categorie) => (
              <span key={categorie} className="font-ui rounded-full border border-[#092F29]/40 bg-[#F8F8F5] px-4 py-2 text-sm font-medium text-[#092F29]">
                {categorie}
              </span>
            ))}
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {premier ? (
              <Reveal>
                <article className="card card-hover overflow-hidden">
                  <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="flex min-h-56 flex-col justify-between bg-[#092F29] p-7 sm:p-10">
                      <p className="eyebrow eyebrow-on-dark">{premier.category}</p>
                      <p className="signature mt-10 text-2xl leading-snug text-[#F8F8F5] sm:text-3xl">
                        « Le numérique devient utile quand il répond à un
                        besoin réel. »
                      </p>
                    </div>
                    <div className="flex flex-col p-7 sm:p-10">
                      <p className="font-ui text-sm text-[#37443C]">
                        {premier.publishedAt} · {premier.readingTime} min de
                        lecture
                      </p>
                      <h2 className="mt-4">{premier.title}</h2>
                      <p className="mt-4 text-lg leading-8 text-[#37443C]">
                        {premier.excerpt}
                      </p>
                      <Link
                        href={`/ressources/${premier.slug}`}
                        className="btn-tertiary mt-auto pt-8"
                      >
                        Lire l'article
                        <span className="btn-arrow" aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ) : null}

            {autres.length > 0 ? (
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {autres.map((post, index) => (
                  <Reveal key={post.slug} delay={(index % 3) * 120} className="h-full">
                    <article className="card card-hover flex h-full flex-col p-7 sm:p-8">
                      <div className="flex items-center justify-between gap-4">
                        <p className="eyebrow">{post.category}</p>
                        <span className="num-copper text-2xl" aria-hidden="true">
                          0{index + 2}
                        </span>
                      </div>
                      <h3 className="mt-5">{post.title}</h3>
                      <p className="mt-3 leading-7 text-[#37443C]">{post.excerpt}</p>
                      <p className="font-ui mt-5 text-sm text-[#37443C]">
                        {post.publishedAt} · {post.readingTime} min de lecture
                      </p>
                      <Link
                        href={`/ressources/${post.slug}`}
                        className="btn-tertiary mt-auto pt-6"
                      >
                        Lire l'article
                        <span className="btn-arrow" aria-hidden="true">→</span>
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : null}

            <Reveal>
              <div className="mt-16 flex flex-col gap-6 border-t border-[#092F29]/40 pt-12 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2>Un sujet que vous aimeriez voir traité ?</h2>
                  <p className="mt-3 text-lg leading-8 text-[#37443C]">
                    Ces ressources grandissent avec les questions réelles des
                    entreprises que nous rencontrons. Dites-nous la vôtre.
                  </p>
                </div>
                <Link href="/contact" className="btn-secondary shrink-0">
                  Nous écrire
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#E9EFEA]" aria-label="Illustration">
          <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
            <figure>
              <div className="photo-frame photo-shadow-forest aspect-[21/9] w-full">
                <img src="/photos/prop-b-formation-1200.svg" width="1024" height="683" loading="lazy" decoding="async" alt="Professionnels africains en session de formation numérique" />
              </div>
              <figcaption className="photo-caption mt-4">Apprendre avant d'investir.</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
