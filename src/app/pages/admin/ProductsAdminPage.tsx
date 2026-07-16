import { Link } from "react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ProductImage } from "@/app/components/shared/ProductImage";
import { useStore } from "@/app/context/StoreContext";
import { STATUS_LABELS } from "@/app/lib/constants";
import { formatCurrency, getEffectivePrice } from "@/app/lib/format";
import type { ProductStatus } from "@/app/types";

const statusOptions: ProductStatus[] = ["available", "on_order", "unavailable"];

const statusSelectClass: Record<ProductStatus, string> = {
  available: "border-emerald-200 bg-emerald-50 text-emerald-800",
  on_order: "border-amber-200 bg-amber-50 text-amber-900",
  unavailable: "border-rose-200 bg-rose-50 text-rose-800",
};

export function ProductsAdminPage() {
  const { products, categories, deleteProduct, updateProductStatus } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
            Catálogo
          </p>
          <h2 className="mt-1 font-[Roboto_Slab] text-3xl">Produtos</h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Altere o status diretamente na lista. O cliente vê na loja na hora:
            Disponível, Sob Encomenda ou Indisponível.
          </p>
        </div>
        <Link
          to="/admin/produtos/novo"
          className="inline-flex items-center gap-2 rounded-lg bg-[#151515] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#25D366] hover:text-[#10381b]"
        >
          <Plus size={14} /> Novo produto
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-border bg-[#fafafa] font-[DM_Mono] text-[9px] uppercase tracking-[0.08em] text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-normal">Produto</th>
                <th className="px-4 py-3 font-normal">Categoria</th>
                <th className="px-4 py-3 font-normal">SKU</th>
                <th className="px-4 py-3 font-normal">Preço</th>
                <th className="px-4 py-3 font-normal">Status (visível na loja)</th>
                <th className="px-4 py-3 font-normal">Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const category = categories.find((c) => c.id === product.categoryId);
                return (
                  <tr key={product.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="size-12 overflow-hidden rounded-lg bg-secondary">
                          <ProductImage product={product} />
                        </div>
                        <div>
                          <p className="font-semibold">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{category?.name ?? "—"}</td>
                    <td className="px-4 py-3 font-[DM_Mono] text-xs">{product.sku}</td>
                    <td className="px-4 py-3">
                      {formatCurrency(
                        getEffectivePrice(product.originalPrice, product.promoPrice),
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={product.status}
                        onChange={(event) => {
                          const status = event.target.value as ProductStatus;
                          updateProductStatus(product.id, status);
                          toast.success(
                            `Status atualizado: ${STATUS_LABELS[status]} — visível na loja`,
                          );
                        }}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold outline-none transition focus:ring-2 focus:ring-[#25D366]/25 ${statusSelectClass[product.status]}`}
                        aria-label={`Status de ${product.name}`}
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/produtos/${product.id}`}
                          className="rounded-lg border border-border p-2 transition hover:bg-secondary"
                          aria-label="Editar"
                        >
                          <Pencil size={14} />
                        </Link>
                        <button
                          onClick={() => {
                            if (confirm(`Excluir "${product.name}"?`)) {
                              deleteProduct(product.id);
                              toast.success("Produto excluído");
                            }
                          }}
                          className="rounded-lg border border-border p-2 text-muted-foreground transition hover:bg-rose-50 hover:text-destructive"
                          aria-label="Excluir"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
