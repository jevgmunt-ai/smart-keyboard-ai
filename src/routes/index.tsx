import { createFileRoute } from "@tanstack/react-router";
import ProtectedRoute from "@/components/ProtectedRoute";
import { SITE_URL, pageHead } from "@/lib/seo";
import Index from "@/pages/Index";

const head = pageHead({
  title: "AI Klávesnice – Gramatika, překlad a tón",
  description:
    "Chytrá AI klávesnice pro iOS a Android s kontrolou gramatiky, překladem a úpravou tónu textu v reálném čase.",
  path: "/",
});

export const Route = createFileRoute("/")({
  head: () => ({
    ...head,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "AI Klávesnice",
          alternateName: "SmartType AI Keyboard",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web, iOS, Android",
          description:
            "Chytrá AI klávesnice s kontrolou gramatiky, kontextovým překladem do 50+ jazyků a úpravou tónu textu.",
          url: `${SITE_URL}/`,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
  component: () => (
    <ProtectedRoute>
      <Index />
    </ProtectedRoute>
  ),
});
