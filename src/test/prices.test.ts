import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { beforeAll, describe, expect, it } from "vitest";

type Prices = { price: (kind: string) => number | null };

// Owner's price list for Egypt: the premium invitation is 150 EGP, every other invitation is 100 EGP.
describe("invitation prices in Egypt", () => {
  let prices: Prices;

  beforeAll(() => {
    window.localStorage.setItem("fg_country", "EG");
    new Function(readFileSync(resolve(process.cwd(), "public/geo.js"), "utf8"))();
    prices = (window as unknown as { FG: Prices }).FG;
  });

  it("charges 150 for the premium invitation", () => {
    expect(prices.price("premium")).toBe(150);
  });

  it("charges 100 for the other invitations", () => {
    expect(prices.price("basic")).toBe(100);
    expect(prices.price("birthday")).toBe(100);
    expect(prices.price("sebouStory")).toBe(100);
  });

  it("shows the same two prices in the designer", () => {
    const studio = readFileSync(resolve(process.cwd(), "public/studio.html"), "utf8");
    expect(studio).toContain('pricePremium:"١٥٠ جنيه"');
    expect(studio).toContain('price:"١٠٠ جنيه"');
  });
});
