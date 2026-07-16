import { Link } from "react-router";
import {
  BadgeCheck,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { ProductCard } from "@/app/components/storefront/ProductCard";
import { ProductGridSkeleton } from "@/app/components/shared/ProductSkeleton";
import { useCart } from "@/app/context/CartContext";
import { useStore } from "@/app/context/StoreContext";
import { getCategoryIcon } from "@/app/lib/categoryIcons";
import { buildWhatsAppUrl } from "@/app/lib/whatsapp";

const benefits = [
  { icon: BadgeCheck, title: "Produtos originais", text: "Curadoria criteriosa com marcas reconhecidas." },
  { icon: Truck, title: "Compra por encomenda", text: "Você escolhe, nós buscamos no Paraguai." },
  { icon: Sparkles, title: "Melhor preço", text: "Condições competitivas sem intermediários desnecessários." },
  { icon: MessageCircle, title: "Atendimento via WhatsApp", text: "Orçamento e acompanhamento humano do início ao fim." },
];

export function HomePage() {
  const { ready, products, categories, settings } = useStore();
  const { openCart } = useCart();

  const featured = products.filter((p) => p.featured && p.status !== "unavailable").slice(0, 4);
  const onSale = products.filter((p) => p.onSale && p.status !== "unavailable").slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller && p.status !== "unavailable").slice(0, 4);
  const wa = buildWhatsAppUrl(
    settings.whatsapp,
    `Olá! Quero conhecer as ofertas da ${settings.storeName}.`,
  );

  return (
    <main>
      <section className="mx-auto grid max-w-[1480px] grid-cols-1 px-5 py-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-9 lg:py-9">
        <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-t-[28px] bg-[#161616] p-8 text-white sm:p-12 lg:min-h-[570px] lg:rounded-l-[28px] lg:rounded-tr-none">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,211,102,0.18),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.06),transparent_35%)]" />
          <div className="relative z-[1] flex items-center justify-between font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-white/60">
            <span>Especialistas em importação</span>
            <span>PY → BR</span>
          </div>
          <div className="relative z-[1]">
            <p className="mb-4 font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#25D366]">
              Tecnologia, sem complicação
            </p>
            <h1 className="max-w-2xl font-[Roboto_Slab] text-[clamp(2.9rem,5vw,5.3rem)] leading-[0.98] tracking-[-0.04em]">
              {settings.storeName}
              <br />
              <span className="text-white/90">O Paraguai chega até você.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-6 text-white/65">
              Produtos originais, curadoria criteriosa e atendimento direto. Você pede, a gente busca.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#destaques"
                className="inline-flex items-center gap-3 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#10381b] transition hover:translate-x-1 hover:bg-[#1fbc56]"
              >
                Ver produtos em destaque <ChevronRight size={17} />
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
          <div className="relative z-[1] flex flex-wrap gap-6 border-t border-white/15 pt-5 font-[DM_Mono] text-[10px] uppercase tracking-[0.08em] text-white/65">
            <span>✓ Originais</span>
            <span>✓ Sob encomenda</span>
            <span>✓ Melhor preço</span>
          </div>
        </div>

        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-b-[28px] bg-[#dbe8df] p-8 lg:min-h-[570px] lg:rounded-r-[28px] lg:rounded-bl-none">
          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.35),transparent_45%)]" />
          <div className="relative grid size-[230px] place-items-center rounded-[36px] border-[10px] border-[#323a34] bg-gradient-to-br from-[#48514b] to-[#161b18] shadow-2xl sm:size-[310px]">
            <ShieldCheck className="text-white/80" size={42} strokeWidth={1.25} />
            <span className="absolute bottom-8 font-[DM_Mono] text-[9px] uppercase tracking-[0.13em] text-white/65">
              Catálogo premium
            </span>
          </div>
          <div className="absolute bottom-7 right-7 max-w-[200px] rounded-xl border border-black/10 bg-white/80 p-4 backdrop-blur">
            <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
              Como funciona
            </p>
            <p className="mt-1 text-sm font-bold leading-5">
              Você escolhe. Nós orçamos. Você aprova no WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-5 pb-4 lg:px-9">
        <div className="grid gap-3 rounded-[24px] border border-border bg-white p-4 sm:grid-cols-2 lg:grid-cols-4 lg:p-5">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3 rounded-2xl p-3 transition hover:bg-[#f7fbf8]">
              <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#e5f8eb] text-[#176c37]">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="categorias" className="mx-auto max-w-[1480px] px-5 py-16 lg:px-9">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#1e8d43]">
              Navegue por categoria
            </p>
            <h2 className="mt-2 font-[Roboto_Slab] text-4xl tracking-[-0.03em]">
              Encontre o que procura.
            </h2>
          </div>
          <span className="hidden font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-muted-foreground md:block">
            {categories.length} categorias
          </span>
        </div>
        <div className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.icon);
            return (
              <Link
                key={category.id}
                to={`/produtos?categoria=${category.slug}`}
                className="group flex min-h-32 flex-col justify-between border-b border-r border-border bg-white p-4 text-left transition hover:bg-[#e5f8eb]"
              >
                <Icon size={21} strokeWidth={1.5} className="transition group-hover:scale-110" />
                <span className="text-sm font-semibold">{category.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="destaques" className="border-y border-border bg-white py-16">
        <div className="mx-auto max-w-[1480px] px-5 lg:px-9">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#1e8d43]">
                Curadoria da semana
              </p>
              <h2 className="mt-2 font-[Roboto_Slab] text-4xl tracking-[-0.03em]">
                Produtos em destaque
              </h2>
            </div>
            <Link
              to="/produtos"
              className="rounded-lg border border-border px-4 py-2 text-sm font-semibold transition hover:bg-secondary"
            >
              Ver todos
            </Link>
          </div>
          {!ready ? (
            <ProductGridSkeleton />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} badge="DESTAQUE" />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-5 py-16 lg:px-9">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#d4733d]">
              Promoções
            </p>
            <h2 className="mt-2 font-[Roboto_Slab] text-4xl tracking-[-0.03em]">
              Ofertas selecionadas
            </h2>
          </div>
          <Link to="/produtos?promo=1" className="text-sm font-semibold text-[#1e8d43]">
            Ver promoções →
          </Link>
        </div>
        {!ready ? (
          <ProductGridSkeleton />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {onSale.map((product) => (
              <ProductCard key={product.id} product={product} badge="PROMO" />
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-border bg-[#151515] py-16 text-white">
        <div className="mx-auto flex max-w-[1480px] flex-col items-start justify-between gap-6 px-5 lg:flex-row lg:items-center lg:px-9">
          <div>
            <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#25D366]">
              Banner principal
            </p>
            <h2 className="mt-3 max-w-xl font-[Roboto_Slab] text-4xl tracking-[-0.03em] sm:text-5xl">
              Peça seu orçamento em minutos pelo WhatsApp.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/60">
              Monte o carrinho, envie a lista e receba confirmação de disponibilidade e valor final com atendimento humano.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={openCart}
              className="rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#10381b] transition hover:bg-[#1fbc56]"
            >
              Abrir carrinho
            </button>
            <Link
              to="/produtos"
              className="rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold transition hover:bg-white/10"
            >
              Explorar catálogo
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-5 py-16 lg:px-9">
        <div className="mb-9">
          <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#1e8d43]">
            Mais vendidos
          </p>
          <h2 className="mt-2 font-[Roboto_Slab] text-4xl tracking-[-0.03em]">
            Os mais pedidos da semana
          </h2>
        </div>
        {!ready ? (
          <ProductGridSkeleton />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} badge="MAIS PEDIDO" />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-[1480px] px-5 pb-16 lg:px-9">
        <div className="grid overflow-hidden rounded-[28px] bg-[#eef2ef] lg:grid-cols-[0.75fr_1.25fr]">
          <div className="p-8 sm:p-12">
            <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#1e8d43]">
              Transparência do início ao fim
            </p>
            <h2 className="mt-4 font-[Roboto_Slab] text-4xl leading-[1.05] tracking-[-0.03em]">
              Seu pedido é tratado como único.
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Antes de qualquer compra, nossa equipe confirma preço, disponibilidade e prazo diretamente com você.
            </p>
          </div>
          <div className="grid grid-cols-1 divide-y divide-border border-t border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:border-l">
            {[
              ["01", "Escolha", "Navegue e adicione os produtos desejados."],
              ["02", "Solicite", "Envie a lista pronta para nosso WhatsApp."],
              ["03", "Aprove", "Receba a confirmação e acompanhe tudo de perto."],
            ].map(([step, title, text]) => (
              <div key={step} className="p-7">
                <span className="font-[DM_Mono] text-xs text-[#1e8d43]">{step}</span>
                <h3 className="mt-8 font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <button
        onClick={openCart}
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#151515] px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-[#10381b] sm:bottom-6 sm:right-6"
      >
        Pedir orçamento <ChevronRight size={16} />
      </button>
    </main>
  );
}
