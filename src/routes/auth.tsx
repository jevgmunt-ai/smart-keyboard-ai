import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Auth from "@/pages/Auth";

export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead({
      title: "Přihlášení – SmartType AI Keyboard",
      description:
        "Přihlaste se nebo si vytvořte účet SmartType AI Keyboard e-mailem či účtem Google a pokračujte k AI opravám gramatiky, překladu a úpravě tónu.",
      path: "/auth",
    }),
  component: Auth,
});
