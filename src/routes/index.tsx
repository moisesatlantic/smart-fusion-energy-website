import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Making fusion energy a commercial reality",
      "Smart Fusion Energy combines negative triangularity, compact spherical tokamaks and HTS magnets on a roadmap from SMART to BRIGHT and eBRIGHT.",
    ),
  component: HomePage,
});
