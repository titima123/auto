import { CartItem } from "@/hooks/useCart";

export const WHATSAPP_PHONE = "212621362072";

interface OrderDetails {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);

export function createWhatsAppOrderMessage(
  details: OrderDetails,
  items: CartItem[],
  total: number,
): string {
  const products = items.map((item) =>
    `- ${item.car.name} | Quantité : ${item.quantity} | Prix unitaire : ${formatPrice(item.car.price)} | Sous-total : ${formatPrice(item.car.price * item.quantity)}`
  );

  return [
    "Bonjour, je souhaite passer commande.",
    "",
    `Nom : ${details.firstName} ${details.lastName}`,
    `Téléphone : ${details.phone}`,
    `Adresse : ${details.address}, ${details.city}`,
    "",
    "Produits :",
    ...products,
    "",
    `Total : ${formatPrice(total)}`,
  ].join("\n");
}

export function createWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
