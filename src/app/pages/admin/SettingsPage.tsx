import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/app/context/StoreContext";
import { fileToDataUrl } from "@/app/lib/storage";
import type { StoreSettings } from "@/app/types";

export function SettingsPage() {
  const { settings, updateSettings } = useStore();
  const [form, setForm] = useState<StoreSettings>(settings);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.storeName.trim()) nextErrors.storeName = "Informe o nome da loja.";
    if (!form.whatsapp.trim()) nextErrors.whatsapp = "Informe o WhatsApp.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      toast.error("Corrija os campos destacados.");
      return;
    }
    updateSettings({
      ...form,
      storeName: form.storeName.trim(),
      whatsapp: form.whatsapp.replace(/\D/g, ""),
      instagram: form.instagram.trim(),
      facebook: form.facebook.trim(),
      address: form.address.trim(),
      businessHours: form.businessHours.trim(),
      tagline: form.tagline.trim(),
    });
    toast.success("Configurações salvas");
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
          Loja
        </p>
        <h2 className="mt-1 font-[Roboto_Slab] text-3xl">Configurações</h2>
      </div>

      <section className="space-y-4 rounded-xl border border-border bg-white p-5 sm:p-6">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Nome da loja
          </span>
          <input
            value={form.storeName}
            onChange={(e) => setForm((f) => ({ ...f, storeName: e.target.value }))}
            className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
          />
          {errors.storeName ? (
            <p className="mt-1 text-xs text-destructive">{errors.storeName}</p>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Slogan
          </span>
          <input
            value={form.tagline}
            onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
            className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Logo
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const url = await fileToDataUrl(file);
              setForm((f) => ({ ...f, logo: url }));
            }}
            className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm"
          />
          {form.logo ? (
            <div className="mt-3 flex items-center gap-3">
              <img src={form.logo} alt="Logo" className="size-16 rounded-full object-cover" />
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, logo: null }))}
                className="text-xs font-semibold text-destructive"
              >
                Remover logo
              </button>
            </div>
          ) : null}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              WhatsApp
            </span>
            <input
              value={form.whatsapp}
              onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              placeholder="54999999999"
            />
            {errors.whatsapp ? (
              <p className="mt-1 text-xs text-destructive">{errors.whatsapp}</p>
            ) : null}
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Horário de atendimento
            </span>
            <input
              value={form.businessHours}
              onChange={(e) => setForm((f) => ({ ...f, businessHours: e.target.value }))}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Endereço
          </span>
          <input
            value={form.address}
            onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
            className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Instagram
            </span>
            <input
              value={form.instagram}
              onChange={(e) => setForm((f) => ({ ...f, instagram: e.target.value }))}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              placeholder="https://instagram.com/..."
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Facebook
            </span>
            <input
              value={form.facebook}
              onChange={(e) => setForm((f) => ({ ...f, facebook: e.target.value }))}
              className="w-full rounded-lg border border-border bg-[#fafafa] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#25D366]/20"
              placeholder="https://facebook.com/..."
            />
          </label>
        </div>
      </section>

      <button
        type="submit"
        className="rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#10381b] transition hover:bg-[#1fbc56]"
      >
        Salvar configurações
      </button>
    </form>
  );
}
