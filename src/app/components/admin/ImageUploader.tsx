import { useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { fileToDataUrl } from "@/app/lib/storage";
import { uid } from "@/app/lib/format";
import type { ProductImage } from "@/app/types";
import { cn } from "@/app/components/ui/utils";

interface ImageUploaderProps {
  images: ProductImage[];
  onChange: (images: ProductImage[]) => void;
}

export function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    const accepted = Array.from(files).filter((file) => file.type.startsWith("image/"));
    if (!accepted.length) {
      toast.error("Selecione apenas arquivos de imagem.");
      return;
    }

    try {
      const uploaded: ProductImage[] = [];
      for (const file of accepted) {
        if (file.size > 4 * 1024 * 1024) {
          toast.error(`${file.name} excede 4MB.`);
          continue;
        }
        const url = await fileToDataUrl(file);
        uploaded.push({
          id: uid("img"),
          url,
          isPrimary: images.length === 0 && uploaded.length === 0,
        });
      }

      if (!uploaded.length) return;

      const next = [...images, ...uploaded];
      if (!next.some((img) => img.isPrimary) && next[0]) {
        next[0] = { ...next[0], isPrimary: true };
      }
      onChange(next);
      toast.success(
        uploaded.length === 1 ? "Imagem adicionada" : `${uploaded.length} imagens adicionadas`,
      );
    } catch {
      toast.error("Não foi possível processar a imagem.");
    }
  };

  const setPrimary = (id: string) => {
    onChange(images.map((img) => ({ ...img, isPrimary: img.id === id })));
    toast.success("Imagem principal definida");
  };

  const remove = (id: string) => {
    const next = images.filter((img) => img.id !== id);
    if (next.length && !next.some((img) => img.isPrimary)) {
      next[0] = { ...next[0], isPrimary: true };
    }
    onChange(next);
    toast.message("Imagem removida");
  };

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange(next);
  };

  const replace = async (id: string, file: File | null) => {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const url = await fileToDataUrl(file);
      onChange(images.map((img) => (img.id === id ? { ...img, url } : img)));
      toast.success("Imagem substituída");
    } catch {
      toast.error("Falha ao substituir imagem.");
    }
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void handleFiles(e.dataTransfer.files);
        }}
        className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#9eb7a4] bg-[#f4fbf5] px-4 py-8 text-center transition hover:bg-[#eaf7ee]"
        onClick={() => inputRef.current?.click()}
      >
        <Upload className="text-[#1e8d43]" size={22} />
        <p className="mt-2 text-sm font-semibold text-[#1e4d2b]">
          Upload de imagem principal e galeria
        </p>
        <p className="mt-1 max-w-sm text-xs text-[#39714a]">
          Arraste arquivos ou clique para selecionar. PNG/JPG até 4MB. Preview antes de salvar.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            void handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {images.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={image.id}
              className={cn(
                "overflow-hidden rounded-xl border bg-white",
                image.isPrimary ? "border-[#25D366] ring-2 ring-[#25D366]/20" : "border-border",
              )}
            >
              <div className="aspect-square overflow-hidden bg-secondary">
                <img src={image.url} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-wrap items-center gap-1 p-2">
                <button
                  type="button"
                  onClick={() => setPrimary(image.id)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold",
                    image.isPrimary
                      ? "bg-[#e5f8eb] text-[#176c37]"
                      : "bg-secondary text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Star size={12} />
                  {image.isPrimary ? "Principal" : "Definir"}
                </button>
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary"
                  aria-label="Mover para esquerda"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary"
                  aria-label="Mover para direita"
                >
                  <ArrowRight size={14} />
                </button>
                <label className="cursor-pointer rounded-md p-1.5 text-muted-foreground hover:bg-secondary">
                  <ImagePlus size={14} />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      void replace(image.id, e.target.files?.[0] ?? null);
                      e.target.value = "";
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => remove(image.id)}
                  className="ml-auto rounded-md p-1.5 text-muted-foreground hover:bg-rose-50 hover:text-destructive"
                  aria-label="Excluir imagem"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-xs text-muted-foreground">
          Nenhuma imagem cadastrada. Um placeholder profissional será exibido na loja.
        </p>
      )}
    </div>
  );
}
