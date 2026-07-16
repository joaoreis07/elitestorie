import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ChevronRight, Minus, Plus, Package } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { StatusBadge } from "@/app/components/shared/StatusBadge";
import { StarRating } from "@/app/components/shared/StarRating";
import { ProductCard } from "@/app/components/storefront/ProductCard";
import { ProductGallery } from "@/app/components/storefront/ProductGallery";
import { useCart } from "@/app/context/CartContext";
import { useStore } from "@/app/context/StoreContext";
import { formatCurrency, getEffectivePrice, getSavings } from "@/app/lib/format";
import { buildProductMessage, buildWhatsAppUrl } from "@/app/lib/whatsapp";

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct, getCategory, products, settings } = useStore();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = id ? getProduct(id) : undefined;
  const category = product ? getCategory(product.categoryId) : undefined;

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          p.categoryId === product.categoryId &&
          p.status !== "unavailable",
      )
      .slice(0, 4);
  }, [product, products]);

  if (!product) {
    return (
      <main className="mx-auto max-w-[1220px] px-5 py-16 lg:px-9">
        <EmptyState
          icon={Package}
          title="Produto não encontrado"
          description="Este item pode ter sido removido ou o link está incorreto."
          action={
            <button
              onClick={() => navigate("/produtos")}
              className="rounded-xl bg-[#151515] px-4 py-2.5 text-sm font-bold text-white"
            >
              Voltar ao catálogo
            </button>
          }
        />
      </main>
    );
  }

  const price = getEffectivePrice(product.originalPrice, product.promoPrice);
  const savings = getSavings(product.originalPrice, product.promoPrice);
  const disabled = product.status === "unavailable";
  const wa = buildWhatsAppUrl(
    settings.whatsapp,
    buildProductMessage(product, quantity, settings),
  );

  return (
    <main className="mx-auto max-w-[1220px] px-5 py-10 lg:px-9">
      <button
        onClick={() => navigate(-1)}
        className="mb-7 text-sm text-muted-foreground transition hover:text-foreground"
      >
        ← Voltar ao catálogo
      </button>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery product={product} />

        <div>
          <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {product.brand}
            {category ? ` · ${category.name}` : ""}
          </p>
          <h1 className="mt-3 font-[Roboto_Slab] text-4xl tracking-[-0.04em] sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <StatusBadge status={product.status} />
            <span className="rounded-full bg-secondary px-2.5 py-1 font-[DM_Mono] text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              SKU {product.sku}
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {product.status === "available" &&
              "Produto disponível para orçamento e compra por encomenda."}
            {product.status === "on_order" &&
              "Produto sob encomenda — confirmamos prazo e disponibilidade no WhatsApp."}
            {product.status === "unavailable" &&
              "Produto temporariamente indisponível. Fale conosco para alternativas."}
          </p>

          <StarRating rating={product.rating} reviewCount={product.reviewCount} className="mt-4" />

          <div className="mt-5">
            {product.promoPrice != null && product.promoPrice < product.originalPrice ? (
              <span className="text-lg text-muted-foreground line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            ) : null}
            <strong className="ml-0 block text-3xl sm:ml-3 sm:inline">{formatCurrency(price)}</strong>
          </div>
          {savings > 0 ? (
            <p className="mt-2 text-sm text-[#1e8d43]">Economize {formatCurrency(savings)}</p>
          ) : null}
          {product.installment ? (
            <p className="mt-1 text-sm text-muted-foreground">{product.installment}</p>
          ) : null}

          <div className="mt-7 flex items-center gap-4">
            <span className="text-sm font-semibold">Quantidade</span>
            <div className="flex items-center rounded-lg border border-border">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="grid size-10 place-items-center transition hover:bg-secondary"
                aria-label="Diminuir"
              >
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="grid size-10 place-items-center transition hover:bg-secondary"
                aria-label="Aumentar"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              disabled={disabled}
              onClick={() => {
                addItem(product.id, quantity);
                toast.success("Adicionado ao carrinho");
              }}
              className="rounded-xl bg-[#151515] py-4 text-sm font-bold text-white transition hover:bg-[#25D366] hover:text-[#10381b] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Adicionar ao carrinho
            </button>
            <a
              href={disabled ? undefined : wa}
              target="_blank"
              rel="noreferrer"
              aria-disabled={disabled}
              className={`flex items-center justify-center gap-2 rounded-xl py-4 text-sm font-bold transition ${
                disabled
                  ? "cursor-not-allowed bg-zinc-200 text-zinc-500"
                  : "bg-[#25D366] text-[#10381b] hover:bg-[#1fbc56]"
              }`}
              onClick={(e) => {
                if (disabled) e.preventDefault();
              }}
            >
              Solicitar pelo WhatsApp <ChevronRight size={18} />
            </a>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <h2 className="font-[Roboto_Slab] text-2xl">Sobre este produto</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground whitespace-pre-line">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#1e8d43]">
                Continue explorando
              </p>
              <h2 className="mt-2 font-[Roboto_Slab] text-3xl tracking-[-0.03em]">
                Produtos relacionados
              </h2>
            </div>
            <Link to="/produtos" className="text-sm font-semibold text-[#1e8d43]">
              Ver todos →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
