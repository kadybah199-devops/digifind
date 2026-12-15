import { redirect } from "next/navigation";

// Ancienne route, remplacée par /conseil lors de la refonte du 15 décembre 2026.
export default function ExpertisesRedirect() {
  redirect("/conseil");
}
