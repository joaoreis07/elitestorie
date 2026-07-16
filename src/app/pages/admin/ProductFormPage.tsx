import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { ImageUploader } from "@/app/components/admin/ImageUploader";
import { useStore } from "@/app/context/StoreContext";
import type { ProductImage, ProductStatus } from "@/app/types";

interface FormState {
  name: string;
  categoryId: string;
  brand: string;
  sku: string;
  description: string;
  originalPrice: string;
  promoPrice: string;
  installment: string;
  status: ProductStatus;
  featured: boolean;
  bestSeller: boolean;
  images: ProductImage[];
  rating: string;
  reviewCount: string;
}

const emptyForm: FormState = {
  name: "",
  categoryId: "",
  brand: "",
  sku: "",
  description: "",
  originalPrice: "",
  promoPrice: "",
  installment: "até 12x no cartão",
  status: "available",
  featured: false,
  bestSeller: false,
  images: [],
  rating: "4.8",
  reviewCount: "0",
};

export function ProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id) && id !== "novo";
  const navigate = useNavigate();
  const { categories, getProduct, saveProduct } = useStore();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isEdit || !id) {
      setForm({
        ...emptyForm,
        categoryId: categories[0]?.id ?? "",
      });
      return;
    }
    const product = getProduct(id);
    if (!product) {
      toast.error("Produto não encontrado");
      navigate("/admin/produtos");
      return;
    }
    setForm({
      name: product.name,
      categoryId: product.categoryId,
      brand: product.brand,
      sku: product.sku,
      description: product.description,
      originalPrice: String(product.originalPrice),
      promoPrice: product.promoPrice != null ? String(product.promoPrice) : "",
      installment: product.installment,
      status: product.status,
      featured: product.featured,
      bestSeller: product.bestSeller,
      images: product.images,
      rating: String(product.rating),
      reviewCount: String(product.reviewCount),
    });
  }, [id, isEdit, getProduct, navigate, categories]);

  const title = useMemo(
    () => (isEdit ? "Editar produto" : "Novo produto"),
    [isEdit],
  );

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Informe o nome.";
    if (!form.categoryId) next.categoryId = "Selecione a categoria.";
    if (!form.brand.trim()) next.brand = "Informe a marca.";
    if (!form.sku.trim()) next.sku = "Informe o SKU.";
    if (!form.description.trim()) next.description = "Informe a descrição.";
    const original = Number(form.originalPrice);
    if (!form.originalPrice || Number.isNaN(original) || original <= 0) {
      next.originalPrice = "Preço original inválido.";
    }
    if (form.promoPrice) {
      const promo = Number(form.promoPrice);
      if (Number.isNaN(promo) || promo < 0) next.promoPrice = "Preço promocional inválido.";
      else if (promo >= original) next.promoPrice = "Promoção deve ser menor que o preço original.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      toast.error("Corrija os campos destacados.");
      return;
    }

    const saved = saveProduct({
      id: isEdit ? id : undefined,
      name: form.name.trim(),
      categoryId: form.categoryId,
      brand: form.brand.trim(),
      sku: form.sku.trim().toUpperCase(),
      description: form.description.trim(),
      originalPrice: Number(form.originalPrice),
      promoPrice: form.promoPrice ? Number(form.promoPrice) : null,
      installment: form.installment.trim(),
      status: form.status,
      images: form.images,
      featured: form.featured,
      bestSeller: form.bestSeller,
      onSale: false,
      rating: Number(form.rating) || 4.5,
      reviewCount: Number(form.reviewCount) || 0,
    });

    toast.success(isEdit ? "Produto atualizado" : "Produto cadastrado");
    navigate(`/admin/produtos/${saved.id}`);
  };

  const field = (
    key: keyof FormState,
    label: string,
    input: React.ReactNode,
    className = "",
  ) => (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
        {label}
      </span>
      {input}
      {errors[key] ? <p className="mt-1 text-xs text-destructive">{errors[key]}</p> : null}
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
            Cadastro
          </p>
          <h2 className="mt-1 font-[Roboto_Slab] text-3xl">{title}</h2>
        </div>
        <Link to="/admin/produtos" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
          ← Voltar
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-4 rounded-xl border border-border bg-white p-5 sm:p-6">
          {field(
            "name",
            "Nome",
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              placeholder="Nome do produto"
            />,
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            {field(
              "categoryId",
              "Categoria",
              <select
                value={form.categoryId}
                onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              >
                <option value="">Selecione</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>,
            )}
            {field(
              "brand",
              "Marca",
              <input
                value={form.brand}
                onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
                placeholder="Apple"
              />,
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {field(
              "sku",
              "SKU",
              <input
                value={form.sku}
                onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
                className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
                placeholder="APL-IP16PM-256"
              />,
            )}
            {field(
              "status",
              "Status",
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({ ...f, status: e.target.value as ProductStatus }))
                }
                className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              >
                <option value="available">Disponível</option>
                <option value="on_order">Sob Encomenda</option>
                <option value="unavailable">Indisponível</option>
              </select>,
            )}
          </div>

          {field(
            "description",
            "Descrição",
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={5}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              placeholder="Detalhes do produto..."
            />,
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            {field(
              "originalPrice",
              "Preço original",
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.originalPrice}
                onChange={(e) => setForm((f) => ({ ...f, originalPrice: e.target.value }))}
                className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              />,
            )}
            {field(
              "promoPrice",
              "Preço promocional",
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.promoPrice}
                onChange={(e) => setForm((f) => ({ ...f, promoPrice: e.target.value }))}
                className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
                placeholder="Opcional"
              />,
            )}
            {field(
              "installment",
              "Parcelamento",
              <input
                value={form.installment}
                onChange={(e) => setForm((f) => ({ ...f, installment: e.target.value }))}
                className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              />,
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex items-center gap-2 rounded-lg border border-border px-3 py-3 text-sm">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              />
              Produto em destaque
            </label>
            <label className="flex items-center gap-2 rounded-lg border border-border px-3 py-3 text-sm">
              <input
                type="checkbox"
                checked={form.bestSeller}
                onChange={(e) => setForm((f) => ({ ...f, bestSeller: e.target.checked }))}
              />
              Mais vendido
            </label>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-border bg-white p-5 sm:p-6">
          <div>
            <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
              Imagens
            </p>
            <h3 className="mt-1 font-[Roboto_Slab] text-2xl">Galeria do produto</h3>
          </div>
          <ImageUploader
            images={form.images}
            onChange={(images) => setForm((f) => ({ ...f, images }))}
          />
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#10381b] transition hover:bg-[#1fbc56]"
        >
          Salvar produto
        </button>
        <Link
          to="/admin/produtos"
          className="rounded-xl border border-border px-5 py-3 text-sm font-semibold transition hover:bg-secondary"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
