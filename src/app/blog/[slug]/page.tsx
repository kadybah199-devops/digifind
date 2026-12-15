import { redirect } from "next/navigation";

// Ancienne route, remplacée par /ressources/[slug] lors de la refonte du 15 décembre 2026.
export const instant = false;

export default async function BlogPostRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/ressources/${slug}`);
}
