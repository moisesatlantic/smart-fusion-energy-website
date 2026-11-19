import { describe, expect, it } from "vitest";
import { machines } from "@/lib/sfe-content";

describe("Supplied fusion roadmap", () => {
  it("keeps SMART, BRIGHT and eBRIGHT in the supplied roadmap order", () => {
    expect(machines.map((machine) => machine.name)).toEqual(["SMART", "BRIGHT", "eBRIGHT"]);
  });
  it("identifies SMART as operating today without claiming the future machines operate", () => {
    expect(
      machines
        .filter((machine) => machine.status === "Operating today")
        .map((machine) => machine.name),
    ).toEqual(["SMART"]);
  });
});
