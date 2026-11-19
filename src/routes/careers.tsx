import { createFileRoute } from "@tanstack/react-router";
import { CareersPage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/careers")({
  head: () =>
    pageHead(
      "Careers",
      "Build the future of fusion with Smart Fusion Energy. Explore our disciplines, values and upcoming opportunities in Seville.",
    ),
  component: CareersPage,
});
