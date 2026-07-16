import { Link } from "react-router";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";
import { buildWhatsAppUrl } from "@/app/lib/whatsapp";

export function Footer() {
  const { settings } = useStore();
  const wa = buildWhatsAppUrl(
    settings.whatsapp,
    `Olá! Vim pelo site da ${settings.storeName} e gostaria de atendimento.`,
  );

  return (
    <footer className="bg-[#151515] px-5 pb-28 pt-12 text-white lg:px-9">
      <div className="mx-auto grid max-w-[1480px] gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            {settings.logo ? (
              <img
                src={settings.logo}
                alt={settings.storeName}
                className="size-11 rounded-full object-cover"
              />
            ) : (
              <div className="grid size-11 place-items-center rounded-full bg-white/10 font-[Roboto_Slab] text-sm tracking-[0.12em]">
                ES
              </div>
            )}
            <div>
              <strong className="font-[Roboto_Slab] tracking-[0.1em]">
                {settings.storeName.toUpperCase()}
              </strong>
              <p className="mt-1 font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-white/45">
                importados sob encomenda
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/55">{settings.tagline}</p>
        </div>

        <div>
          <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-white/40">
            Navegação
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
            <Link to="/produtos" className="hover:text-white">
              Catálogo
            </Link>
            <a href="/#categorias" className="hover:text-white">
              Categorias
            </a>
            <a href="/#destaques" className="hover:text-white">
              Destaques
            </a>
            <Link to="/admin/login" className="hover:text-white">
              Área admin
            </Link>
          </div>
        </div>

        <div>
          <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-white/40">
            Contato
          </p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>{settings.address}</p>
            <p>{settings.businessHours}</p>
            <div className="flex gap-3 pt-2">
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="grid size-10 place-items-center rounded-full bg-[#25D366] text-[#10381b] transition hover:scale-105"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/15"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              )}
              {settings.facebook && (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/15"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1480px] border-t border-white/10 pt-6">
        <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.1em] text-white/35">
          © {new Date().getFullYear()} {settings.storeName}
        </p>
      </div>
    </footer>
  );
}
