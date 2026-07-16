import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { getCategoryIcon } from "@/app/lib/categoryIcons";
import { CATEGORY_ICONS } from "@/app/lib/constants";
import { fileToDataUrl } from "@/app/lib/storage";
import { useStore } from "@/app/context/StoreContext";
import type { Category } from "@/app/types";

const empty = {
  name: "",
  icon: "Package",
  description: "",
  image: null as string | null,
};

export function CategoriesAdminPage() {
  const { categories, saveCategory, deleteCategory } = useStore();
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const reset = () => {
    setForm(empty);
    setEditingId(null);
    setErrors({});
  };

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setForm({
      name: category.name,
      icon: category.icon,
      description: category.description,
      image: category.image,
    });
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = "Informe o nome.";
    if (!form.description.trim()) nextErrors.description = "Informe a descrição.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      toast.error("Corrija os campos destacados.");
      return;
    }

    saveCategory({
      id: editingId ?? undefined,
      name: form.name.trim(),
      icon: form.icon,
      description: form.description.trim(),
      image: form.image,
    });
    toast.success(editingId ? "Categoria atualizada" : "Categoria criada");
    reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
          Organização
        </p>
        <h2 className="mt-1 font-[Roboto_Slab] text-3xl">Categorias</h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-border bg-white p-5 sm:p-6">
          <h3 className="font-[Roboto_Slab] text-2xl">
            {editingId ? "Editar categoria" : "Nova categoria"}
          </h3>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Nome
            </span>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
            />
            {errors.name ? <p className="mt-1 text-xs text-destructive">{errors.name}</p> : null}
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Ícone
            </span>
            <select
              value={form.icon}
              onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
            >
              {CATEGORY_ICONS.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Descrição
            </span>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
            />
            {errors.description ? (
              <p className="mt-1 text-xs text-destructive">{errors.description}</p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Imagem
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const url = await fileToDataUrl(file);
                setForm((f) => ({ ...f, image: url }));
              }}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm"
            />
            {form.image ? (
              <img
                src={form.image}
                alt=""
                className="mt-3 h-28 w-full rounded-lg object-cover"
              />
            ) : null}
          </label>

          <div className="flex gap-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#10381b]"
            >
              <Plus size={14} />
              {editingId ? "Salvar alterações" : "Criar categoria"}
            </button>
            {editingId ? (
              <button
                type="button"
                onClick={reset}
                className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold"
              >
                Cancelar
              </button>
            ) : null}
          </div>
        </form>

        <div className="space-y-3">
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.icon);
            return (
              <div
                key={category.id}
                className="flex items-center gap-4 rounded-xl border border-border bg-white p-4"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-[#e5f8eb] text-[#176c37]">
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{category.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{category.description}</p>
                </div>
                <button
                  onClick={() => startEdit(category)}
                  className="rounded-lg border border-border p-2 hover:bg-secondary"
                  aria-label="Editar"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Excluir categoria "${category.name}"?`)) {
                      deleteCategory(category.id);
                      toast.success("Categoria excluída");
                      if (editingId === category.id) reset();
                    }
                  }}
                  className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-rose-50 hover:text-destructive"
                  aria-label="Excluir"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
