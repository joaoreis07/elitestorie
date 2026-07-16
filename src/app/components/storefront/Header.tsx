import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { useStore } from "@/app/context/StoreContext";
import { cn } from "@/app/components/ui/utils";

export function Header() {
  const { settings, products } = useStore();
  const { itemCount, openCart } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [products, query]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/produtos?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <div className="bg-[#151515] py-2 text-center font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-white/90">
        Compras no Paraguai por encomenda · Atendimento humano no WhatsApp
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1480px] items-center gap-4 px-5 lg:gap-5 lg:px-9">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            {settings.logo ? (
              <img
                src={settings.logo}
                alt={settings.storeName}
                className="size-11 rounded-full object-cover ring-1 ring-black/5"
              />
            ) : (
              <div className="grid size-11 place-items-center rounded-full bg-[#151515] font-[Roboto_Slab] text-sm tracking-[0.12em] text-white">
                ES
              </div>
            )}
            <span className="hidden font-[Roboto_Slab] text-lg tracking-[0.14em] sm:block">
              {settings.storeName.replace(" Store", "").toUpperCase()}
            </span>
          </Link>

          <form
            onSubmit={submitSearch}
            className="relative hidden flex-1 md:block"
          >
            <div className="flex items-center rounded-xl border border-border bg-[#fafafa] px-4 py-2.5 transition focus-within:border-[#25D366]/50 focus-within:ring-2 focus-within:ring-[#25D366]/20">
              <Search size={18} className="text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
                className="ml-3 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                placeholder="Buscar por produto, marca ou SKU..."
              />
            </div>
            {searchOpen && results.length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-xl border border-border bg-white shadow-[0_20px_50px_rgba(21,21,21,0.12)]">
                {results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onMouseDown={() => {
                      navigate(`/produto/${product.slug}`);
                      setQuery("");
                      setSearchOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm transition hover:bg-secondary"
                  >
                    <span>
                      <strong>{product.name}</strong>
                      <span className="ml-2 text-muted-foreground">{product.brand}</span>
                    </span>
                    <span className="font-[DM_Mono] text-[10px] uppercase text-muted-foreground">
                      {product.sku}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </form>

          <nav className="ml-auto hidden items-center gap-6 font-[DM_Mono] text-[10px] uppercase tracking-[0.09em] lg:flex">
            <Link to="/produtos" className="transition hover:text-[#1e8d43]">
              Catálogo
            </Link>
            <a href="/#categorias" className="transition hover:text-[#1e8d43]">
              Categorias
            </a>
            <a href="/#destaques" className="transition hover:text-[#1e8d43]">
              Destaques
            </a>
          </nav>

          <button
            onClick={openCart}
            className="relative grid size-10 place-items-center rounded-full border border-border transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/40"
            aria-label="Abrir carrinho"
          >
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-[#25D366] text-[9px] font-bold text-[#10381b]">
                {itemCount}
              </span>
            )}
          </button>

          <button
            className="grid size-10 place-items-center rounded-full border border-border lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div
          className={cn(
            "border-t border-border bg-white px-5 py-4 lg:hidden",
            mobileOpen ? "block" : "hidden",
          )}
        >
          <form onSubmit={submitSearch} className="mb-4 flex items-center rounded-xl border border-border bg-[#fafafa] px-3 py-2.5">
            <Search size={16} className="text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="ml-2 w-full bg-transparent text-sm outline-none"
              placeholder="Buscar produtos..."
            />
          </form>
          <div className="flex flex-col gap-3 font-[DM_Mono] text-[11px] uppercase tracking-[0.09em]">
            <Link to="/produtos" onClick={() => setMobileOpen(false)}>
              Catálogo
            </Link>
            <a href="/#categorias" onClick={() => setMobileOpen(false)}>
              Categorias
            </a>
            <a href="/#destaques" onClick={() => setMobileOpen(false)}>
              Destaques
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
