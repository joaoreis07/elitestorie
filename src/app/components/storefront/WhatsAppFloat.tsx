import { MessageCircle } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";
import { buildWhatsAppUrl } from "@/app/lib/whatsapp";

export function WhatsAppFloat() {
  const { settings } = useStore();
  const href = buildWhatsAppUrl(
    settings.whatsapp,
    `Olá! Vim pelo site da ${settings.storeName} e gostaria de atendimento.`,
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#10381b] shadow-[0_14px_30px_rgba(37,211,102,0.35)] transition hover:-translate-y-0.5 hover:bg-[#1fbc56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50 sm:bottom-6 sm:left-6"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
