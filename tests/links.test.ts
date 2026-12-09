import { describe, expect, it } from "vitest";
import { sourceLink } from "../lib/inspo/links";

describe("enlace al original", () => {
  it("usa el enlace guardado", () => {
    expect(sourceLink({ sourceUrl: " https://www.instagram.com/suigen.studio/reel/Dd9IRj5M0gn/ ", externalId: "ig-Dd9IRj5M0gn" })).toBe(
      "https://www.instagram.com/suigen.studio/reel/Dd9IRj5M0gn/",
    );
  });

  it("lo reconstruye desde ig-<shortcode> cuando falta", () => {
    expect(sourceLink({ sourceUrl: "", externalId: "ig-Dfz4taOEe4B" })).toBe("https://www.instagram.com/p/Dfz4taOEe4B/");
    expect(sourceLink({ sourceUrl: "no es un enlace", externalId: "ig-De6wAtlRG-q" })).toBe("https://www.instagram.com/p/De6wAtlRG-q/");
  });

  it("no inventa nada sin shortcode", () => {
    expect(sourceLink({ sourceUrl: "", externalId: "seed-pin-06" })).toBe("");
    expect(sourceLink({ sourceUrl: "", externalId: "0803801e-429c-475a-89c8-1c4bcfda536d" })).toBe("");
  });
});
