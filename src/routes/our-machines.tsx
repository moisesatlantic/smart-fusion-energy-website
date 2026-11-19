import { createFileRoute } from "@tanstack/react-router";
import { MachinesPage } from "@/components/sfe-site";
import { pageHead } from "@/lib/sfe-content";
export const Route = createFileRoute("/our-machines")({
  head: () =>
    pageHead(
      "Our Machines",
      "Explore SMART, BRIGHT and eBRIGHT: our three-step roadmap from experimental physics to commercial fusion power.",
    ),
  component: MachinesPage,
});
