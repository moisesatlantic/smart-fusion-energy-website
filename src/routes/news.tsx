import { createFileRoute } from "@tanstack/react-router";
import { NewsPage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/news")({
  head: () =>
    pageHead(
      "News",
      "Updates on Smart Fusion Energy technology, research, partnerships and the team advancing fusion toward commercial power.",
    ),
  component: NewsPage,
});
