import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import { Package, Search } from "lucide-react";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { ProductGridSkeleton } from "@/app/components/shared/ProductSkeleton";
import { ProductCard } from "@/app/components/storefront/ProductCard";
import { useStore } from "@/app/context/StoreContext";

export function ProductsPage() {
  const { ready, products, categories } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const categoria = params.get("categoria") ?? "";
  const promo = params.get("promo") === "1";
  const status = params.get("status") ?? "";

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const category = categories.find((c) => c.id === product.categoryId);
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q.toLowerCase()) ||
        product.brand.toLowerCase().includes(q.toLowerCase()) ||
        product.sku.toLowerCase().includes(q.toLowerCase());
      const matchesCategory = !categoria || category?.slug === categoria;
      const matchesPromo = !promo || product.onSale;
      const matchesStatus = !status || product.status === status;
      return matchesQuery && matchesCategory && matchesPromo && matchesStatus;
    });
  }, [products, categories, q, categoria, promo, status]);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <main className="mx-auto max-w-[1480px] px-5 py-10 lg:px-9">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.14em] text-[#1e8d43]">
            Catálogo completo
          </p>
          <h1 className="mt-2 font-[Roboto_Slab] text-4xl tracking-[-0.03em] sm:text-5xl">
            Produtos
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            Filtre por categoria, promoção ou disponibilidade e monte seu pedido.
          </p>
        </div>
        <div className="flex w-full max-w-md items-center rounded-xl border border-border bg-white px-4 py-2.5">
          <Search size={16} className="text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => update("q", e.target.value)}
            className="ml-3 w-full bg-transparent text-sm outline-none"
            placeholder="Buscar produtos..."
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => update("categoria", "")}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            !categoria ? "bg-[#151515] text-white" : "bg-white border border-border"
          }`}
        >
          Todas
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => update("categoria", category.slug)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              categoria === category.slug
                ? "bg-[#151515] text-white"
                : "bg-white border border-border hover:bg-secondary"
            }`}
          >
            {category.name}
          </button>
        ))}
        <button
          onClick={() => update("promo", promo ? "" : "1")}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            promo ? "bg-[#d4733d] text-white" : "bg-white border border-border"
          }`}
        >
          Promoções
        </button>
      </div>

      {!ready ? (
        <ProductGridSkeleton count={8} />
      ) : filtered.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Package}
          title="Nenhum produto encontrado"
          description="Ajuste os filtros ou busque por outro termo para continuar navegando."
          action={
            <Link to="/produtos" className="rounded-xl bg-[#151515] px-4 py-2.5 text-sm font-bold text-white">
              Limpar filtros
            </Link>
          }
        />
      )}
    </main>
  );
}
