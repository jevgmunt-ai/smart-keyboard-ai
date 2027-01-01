import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "@/components/ProtectedRoute";
import { pageHead } from "@/lib/seo";
import ParagraphRewriter from "@/pages/ParagraphRewriter";

export const Route = createFileRoute("/paragraph-rewriter")({
  head: () =>
    pageHead({
      title: "Paragraph Rewriter – AI přepisovač odstavců | SmartType",
      description:
        "Přepište odstavec pomocí AI: lepší srozumitelnost, styl a plynulost při zachování původního významu. Nástroj SmartType pro studenty i profesionály.",
      path: "/paragraph-rewriter",
    }),
  component: () => (
    <ProtectedRoute>
      <ParagraphRewriter />
    </ProtectedRoute>
  ),
});
