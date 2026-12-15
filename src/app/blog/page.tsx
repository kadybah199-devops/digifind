import { redirect } from "next/navigation";

// Ancienne route, remplacée par /ressources lors de la refonte du 15 décembre 2026.
export default function BlogRedirect() {
  redirect("/ressources");
}
