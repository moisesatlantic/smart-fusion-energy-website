import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Connect with Smart Fusion Energy at the University of Seville innovation centre, Seville, Spain.",
    ),
  component: ContactPage,
});
