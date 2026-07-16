import { Link } from "react-router";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { ProductImage } from "@/app/components/shared/ProductImage";
import { EmptyState } from "@/app/components/shared/EmptyState";
import { useCart } from "@/app/context/CartContext";
import { useStore } from "@/app/context/StoreContext";
import { formatCurrency, getEffectivePrice } from "@/app/lib/format";
import { buildOrderMessage, buildWhatsAppUrl } from "@/app/lib/whatsapp";

export function CartDrawer() {
  const { settings } = useStore();
  const {
    isOpen,
    closeCart,
    resolvedItems,
    setQuantity,
    removeItem,
    subtotal,
    clearCart,
  } = useCart();

  if (!isOpen) return null;

  const message = buildOrderMessage(resolvedItems, settings);
  const waUrl = buildWhatsAppUrl(settings.whatsapp, message);

  const handleCheckout = () => {
    if (!resolvedItems.length) {
      toast.error("Adicione produtos ao carrinho antes de finalizar.");
      return;
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
    toast.success("Pedido aberto no WhatsApp");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]" onClick={closeCart}>
      <aside
        className="flex h-full w-full max-w-[430px] flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              Solicitação
            </p>
            <h2 className="mt-1 font-[Roboto_Slab] text-3xl tracking-[-0.03em]">Seu carrinho</h2>
          </div>
          <button
            onClick={closeCart}
            className="rounded-full p-2 transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/40"
            aria-label="Fechar carrinho"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {resolvedItems.length ? (
            <div className="space-y-4">
              {resolvedItems.map(({ product, quantity }) => {
                const price = getEffectivePrice(product.originalPrice, product.promoPrice);
                return (
                  <div
                    key={product.id}
                    className="flex gap-3 rounded-2xl border border-border p-3 transition hover:border-[#25D366]/35"
                  >
                    <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      <ProductImage product={product} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold leading-5">{product.name}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {product.brand} · {formatCurrency(price)}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            removeItem(product.id);
                            toast.message("Produto removido");
                          }}
                          className="rounded-md p-1 text-muted-foreground transition hover:bg-rose-50 hover:text-destructive"
                          aria-label="Remover"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-border">
                          <button
                            onClick={() => setQuantity(product.id, quantity - 1)}
                            className="grid size-8 place-items-center transition hover:bg-secondary"
                            aria-label="Diminuir"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                          <button
                            onClick={() => setQuantity(product.id, quantity + 1)}
                            className="grid size-8 place-items-center transition hover:bg-secondary"
                            aria-label="Aumentar"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <strong className="text-sm">{formatCurrency(price * quantity)}</strong>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={ShoppingCart}
              title="Nada por aqui ainda"
              description="Adicione produtos para montar seu orçamento e enviar pelo WhatsApp."
              action={
                <Link
                  to="/produtos"
                  onClick={closeCart}
                  className="inline-flex rounded-xl bg-[#151515] px-4 py-2.5 text-sm font-bold text-white"
                >
                  Ver catálogo
                </Link>
              }
              className="border-0 bg-transparent py-20"
            />
          )}
        </div>

        <div className="border-t border-border px-6 py-5">
          <div className="space-y-2 rounded-2xl bg-[#f7f6f2] p-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Itens</span>
              <span>{resolvedItems.reduce((s, i) => s + i.quantity, 0)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base">
              <strong>Total estimado</strong>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={!resolvedItems.length}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-4 text-sm font-bold text-[#10381b] transition hover:bg-[#1fbc56] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Finalizar pelo WhatsApp
          </button>
          {resolvedItems.length > 0 && (
            <button
              onClick={() => {
                clearCart();
                toast.message("Carrinho limpo");
              }}
              className="mt-2 w-full py-2 text-xs text-muted-foreground transition hover:text-foreground"
            >
              Limpar carrinho
            </button>
          )}
          <p className="mt-3 text-center text-[11px] leading-4 text-muted-foreground">
            Sem pagamento online. Nossa equipe confirma disponibilidade e valor final no WhatsApp.
          </p>
        </div>
      </aside>
    </div>
  );
}
