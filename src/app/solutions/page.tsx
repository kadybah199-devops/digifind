import { redirect } from "next/navigation";

// Ancienne route, remplacée par /logiciels lors de la refonte du 15 décembre 2026.
export default function SolutionsRedirect() {
  redirect("/logiciels");
}
