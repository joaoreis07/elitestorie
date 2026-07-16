import { Link } from "react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BadgePercent,
  FolderTree,
  Package,
  PackageCheck,
  PackageX,
} from "lucide-react";
import { StatusBadge } from "@/app/components/shared/StatusBadge";
import { useStore } from "@/app/context/StoreContext";
import { formatCurrency, getEffectivePrice } from "@/app/lib/format";

export function DashboardPage() {
  const { products, categories, stats } = useStore();

  const cards = [
    { label: "Total produtos", value: stats.totalProducts, icon: Package },
    { label: "Categorias", value: stats.totalCategories, icon: FolderTree },
    { label: "Produtos ativos", value: stats.activeProducts, icon: PackageCheck },
    { label: "Indisponíveis", value: stats.unavailableProducts, icon: PackageX },
    { label: "Em promoção", value: stats.onSaleProducts, icon: BadgePercent },
  ];

  const byCategory = categories.map((category) => ({
    name: category.name.split(" ")[0],
    total: products.filter((p) => p.categoryId === category.id).length,
  })).filter((item) => item.total > 0);

  const statusData = [
    { name: "Disponível", total: products.filter((p) => p.status === "available").length },
    { name: "Encomenda", total: products.filter((p) => p.status === "on_order").length },
    { name: "Indisp.", total: products.filter((p) => p.status === "unavailable").length },
  ];

  const latest = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 6);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
            Dashboard
          </p>
          <h2 className="mt-1 font-[Roboto_Slab] text-3xl tracking-[-0.03em]">Visão geral</h2>
        </div>
        <Link
          to="/admin/produtos/novo"
          className="rounded-lg bg-[#151515] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#25D366] hover:text-[#10381b]"
        >
          + Novo produto
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-xl border border-border bg-white p-5 shadow-sm">
            <Icon size={19} className="text-[#1e8d43]" />
            <p className="mt-7 text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 font-[Roboto_Slab] text-3xl">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
          <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
            Estatísticas
          </p>
          <h3 className="mt-1 font-[Roboto_Slab] text-2xl">Produtos por categoria</h3>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ebe7de" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="total" fill="#25a957" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
          <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
            Status
          </p>
          <h3 className="mt-1 font-[Roboto_Slab] text-2xl">Disponibilidade</h3>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ebe7de" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="total" fill="#151515" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
              Catálogo
            </p>
            <h3 className="mt-1 font-[Roboto_Slab] text-2xl">Últimos produtos cadastrados</h3>
          </div>
          <Link to="/admin/produtos" className="text-sm font-semibold text-[#1e8d43]">
            Ver todos →
          </Link>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-y border-border font-[DM_Mono] text-[9px] uppercase tracking-[0.08em] text-muted-foreground">
              <tr>
                <th className="py-3 font-normal">Produto</th>
                <th className="font-normal">Marca</th>
                <th className="font-normal">SKU</th>
                <th className="font-normal">Preço</th>
                <th className="font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {latest.map((product) => (
                <tr key={product.id} className="border-b border-border">
                  <td className="py-4">
                    <Link to={`/admin/produtos/${product.id}`} className="font-semibold hover:text-[#1e8d43]">
                      {product.name}
                    </Link>
                  </td>
                  <td>{product.brand}</td>
                  <td className="font-[DM_Mono] text-xs">{product.sku}</td>
                  <td>
                    {formatCurrency(
                      getEffectivePrice(product.originalPrice, product.promoPrice),
                    )}
                  </td>
                  <td>
                    <StatusBadge status={product.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
