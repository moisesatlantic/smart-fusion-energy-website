import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About",
      "Meet the scientific founders, engineering team and research partners of Smart Fusion Energy, born at the University of Seville.",
    ),
  component: AboutPage,
});
