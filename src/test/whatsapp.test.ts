import { describe, expect, it } from "vitest";
import { CartItem } from "@/hooks/useCart";
import { createWhatsAppOrderMessage, createWhatsAppOrderUrl, WHATSAPP_PHONE } from "@/lib/whatsapp";

const items: CartItem[] = [
  {
    car: {
      id: 1,
      name: "Ferrari 488 GTB",
      brand: "Ferrari",
      model: "488 GTB",
      year: 2024,
      price: 289000,
      image: "",
      specs: {
        power: "670 ch",
        acceleration: "3.0s 0-100",
        topSpeed: "330 km/h",
        transmission: "Dual-clutch 7 vitesses",
      },
      description: "",
      category: "Sport",
      available: true,
    },
    quantity: 2,
  },
];

describe("WhatsApp order message", () => {
  it("includes customer details, item quantities and prices, and a click-to-chat URL", () => {
    const message = createWhatsAppOrderMessage(
      {
        firstName: "Jean",
        lastName: "Dupont",
        phone: "+33 6 00 00 00 00",
        address: "123 Rue des Tests",
        city: "Paris",
      },
      items,
      578000,
    );
    const url = new URL(createWhatsAppOrderUrl(message));

    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP_PHONE}`);
    expect(url.searchParams.get("text")).toContain("Jean Dupont");
    expect(url.searchParams.get("text")).toContain("Ferrari 488 GTB | Quantité : 2");
    expect(url.searchParams.get("text")).toContain("Prix unitaire : 289 000 €");
    expect(url.searchParams.get("text")).toContain("Sous-total : 578 000 €");
    expect(url.searchParams.get("text")).toContain("Total : 578 000 €");
    expect(url.searchParams.get("text")).toContain("123 Rue des Tests, Paris");
  });
});
