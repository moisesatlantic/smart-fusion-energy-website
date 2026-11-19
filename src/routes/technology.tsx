import { createFileRoute } from "@tanstack/react-router";
import { TechnologyPage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/technology")({
  head: () =>
    pageHead(
      "Technology",
      "Negative triangularity, compact spherical design and HTS magnets: the scientific foundations of SMART Fusion Energy.",
    ),
  component: TechnologyPage,
});
