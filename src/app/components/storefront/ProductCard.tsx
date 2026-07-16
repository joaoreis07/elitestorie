import { Link } from "react-router";
import { toast } from "sonner";
import { ProductImage } from "@/app/components/shared/ProductImage";
import { StatusBadge } from "@/app/components/shared/StatusBadge";
import { StarRating } from "@/app/components/shared/StarRating";
import { useCart } from "@/app/context/CartContext";
import { formatCurrency, getEffectivePrice, getSavings } from "@/app/lib/format";
import type { Product } from "@/app/types";

export function ProductCard({
  product,
  badge,
}: {
  product: Product;
  badge?: string;
}) {
  const { addItem } = useCart();
  const price = getEffectivePrice(product.originalPrice, product.promoPrice);
  const savings = getSavings(product.originalPrice, product.promoPrice);
  const disabled = product.status === "unavailable";

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-white p-3 shadow-[0_8px_30px_rgba(24,25,23,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(24,25,23,0.10)]">
      <Link to={`/produto/${product.slug}`} className="relative block overflow-hidden rounded-xl">
        <div className="aspect-[1/0.82] overflow-hidden">
          <div className="h-full w-full transition duration-500 group-hover:scale-[1.03]">
            <ProductImage product={product} />
          </div>
        </div>
        {badge || product.onSale ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#151515] px-2.5 py-1 font-[DM_Mono] text-[9px] tracking-[0.08em] text-white">
            {badge ?? "OFERTA"}
          </span>
        ) : null}
        <span className="absolute bottom-3 left-3">
          <StatusBadge status={product.status} className="shadow-sm backdrop-blur-sm" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-2 pt-4">
        <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
          {product.brand}
        </p>
        <Link to={`/produto/${product.slug}`}>
          <h3 className="mt-1 text-sm font-bold leading-5 transition group-hover:text-[#1e8d43]">
            {product.name}
          </h3>
        </Link>
        <StarRating rating={product.rating} className="mt-2" />
        <div className="mt-3">
          {product.promoPrice != null && product.promoPrice < product.originalPrice ? (
            <span className="mr-2 text-xs text-muted-foreground line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          ) : null}
          <strong className="text-lg">{formatCurrency(price)}</strong>
        </div>
        {savings > 0 ? (
          <p className="mt-1 text-xs text-[#1e8d43]">Economize {formatCurrency(savings)}</p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">{product.installment}</p>
        )}
        <div className="mt-auto flex items-center justify-end gap-2 pt-4">
          <button
            disabled={disabled}
            onClick={() => {
              addItem(product.id);
              toast.success("Adicionado ao carrinho");
            }}
            className="rounded-lg bg-[#151515] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#25D366] hover:text-[#10381b] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {disabled ? "Indisponível" : "Adicionar"}
          </button>
        </div>
      </div>
    </article>
  );
}
