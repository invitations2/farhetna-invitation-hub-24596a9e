import { describe, expect, it } from "vitest";

import { whatsappNumber } from "@/lib/orders";

describe("whatsappNumber", () => {
  it("turns an Egyptian mobile into the international form WhatsApp links need", () => {
    expect(whatsappNumber("01060692738")).toBe("201060692738");
    expect(whatsappNumber("010 6069 2738")).toBe("201060692738");
  });
  it("keeps numbers already written with a country code", () => {
    expect(whatsappNumber("+201060692738")).toBe("201060692738");
    expect(whatsappNumber("00966501234567")).toBe("966501234567");
  });
});
