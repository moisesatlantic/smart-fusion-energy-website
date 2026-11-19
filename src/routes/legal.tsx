import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/legal")({
  head: () =>
    pageHead(
      "Legal & Privacy",
      "Legal notice, privacy and cookie information for Smart Fusion Energy. Final policy content pending.",
    ),
  component: LegalPage,
});
