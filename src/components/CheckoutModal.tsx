import { useState } from "react";
import { Car, MapPin, Phone, User, X } from "lucide-react";
import { CartItem } from "@/hooks/useCart";
import { createWhatsAppOrderMessage, createWhatsAppOrderUrl } from "@/lib/whatsapp";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
}

export function CheckoutModal({ isOpen, onClose, items, total }: CheckoutModalProps) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
  });
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setWhatsAppUrl("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = createWhatsAppOrderMessage(form, items, total);
    const url = createWhatsAppOrderUrl(message);
    setWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!isOpen) return null;

  const inputClass = "w-full px-4 py-3 bg-muted/40 border border-border rounded text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-border bg-card shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-5 border-b border-border bg-card">
          <div>
            <h2 className="text-2xl font-bold tracking-wide">Votre commande</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-accent transition-colors" aria-label="Fermer">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="p-8">
          <div className="mb-6 p-4 rounded-lg bg-muted/20 border border-border space-y-3">
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3 flex items-center gap-2">
              <Car size={14} /> Récapitulatif
            </p>
            {items.map((item) => (
              <div key={item.car.id} className="flex items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-3">
                  <img src={item.car.image} alt={item.car.name} className="w-10 h-8 object-cover rounded" />
                  <span>{item.car.model} × {item.quantity}</span>
                </div>
                <span className="price-text">{formatPrice(item.car.price * item.quantity)}</span>
              </div>
            ))}
            <div className="border-t border-border pt-3 flex justify-between font-bold">
              <span>Total</span>
              <span className="price-text text-lg">{formatPrice(total)}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3 flex items-center gap-2">
              <User size={14} /> Informations de commande
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="text-xs text-muted-foreground mb-1 block">Prénom *</label>
                <input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} required autoComplete="given-name" placeholder="Jean" className={inputClass} />
              </div>
              <div>
                <label htmlFor="lastName" className="text-xs text-muted-foreground mb-1 block">Nom *</label>
                <input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} required autoComplete="family-name" placeholder="Dupont" className={inputClass} />
              </div>
            </div>
            <div>
              <label htmlFor="phone" className="text-xs text-muted-foreground mb-1 block flex items-center gap-1"><Phone size={11} /> Téléphone *</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required autoComplete="tel" placeholder="+33 6 00 00 00 00" className={inputClass} />
            </div>
            <div>
              <label htmlFor="address" className="text-xs text-muted-foreground mb-1 block flex items-center gap-1"><MapPin size={11} /> Adresse *</label>
              <input id="address" name="address" value={form.address} onChange={handleChange} required autoComplete="street-address" placeholder="123 Avenue des Champs-Élysées" className={inputClass} />
            </div>
            <div>
              <label htmlFor="city" className="text-xs text-muted-foreground mb-1 block">Ville *</label>
              <input id="city" name="city" value={form.city} onChange={handleChange} required autoComplete="address-level2" placeholder="Paris" className={inputClass} />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 mt-2 rounded font-bold uppercase tracking-wider text-sm text-white transition-all duration-200 hover:opacity-90"
              style={{ background: "var(--gradient-orange)" }}
            >
              Ouvrir WhatsApp pour envoyer →
            </button>
          </form>

          <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
            Vérifiez puis envoyez le message dans WhatsApp. L’ouverture de WhatsApp ne confirme pas la commande.
          </p>
          {whatsAppUrl && (
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-sm text-primary underline"
            >
              Si WhatsApp ne s’est pas ouvert, cliquez ici
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
