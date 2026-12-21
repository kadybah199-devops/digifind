/* Transition entre pages : fondu doux à chaque navigation.
   Désactivée sous prefers-reduced-motion (globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
