import { useMemo, useState } from "react";
import { ImageIcon, ZoomIn } from "lucide-react";
import { cn } from "@/app/components/ui/utils";
import type { Product } from "@/app/types";
import { getPrimaryImage } from "@/app/components/shared/ProductImage";

export function ProductGallery({ product }: { product: Product }) {
  const images = product.images;
  const primary = getPrimaryImage(product);
  const [activeId, setActiveId] = useState(primary?.id ?? images[0]?.id ?? "");
  const [zoomed, setZoomed] = useState(false);

  const active = useMemo(
    () => images.find((img) => img.id === activeId) ?? images[0] ?? null,
    [images, activeId],
  );

  if (!active) {
    return (
      <div className="overflow-hidden rounded-[28px] border border-border bg-white">
        <div className="relative flex aspect-square items-center justify-center bg-[linear-gradient(145deg,#eceae4_0%,#f7f6f2_45%,#e4ebe6_100%)]">
          <div className="grid place-items-center gap-3 text-center">
            <div className="grid size-20 place-items-center rounded-full border border-black/8 bg-white/70 text-zinc-500">
              <ImageIcon size={28} />
            </div>
            <p className="font-[DM_Mono] text-[10px] uppercase tracking-[0.12em] text-zinc-500">
              Galeria em breve
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="group relative w-full overflow-hidden rounded-[28px] border border-border bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/40"
        >
          <div className="aspect-square overflow-hidden">
            <img
              src={active.url}
              alt={product.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          </div>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#151515] shadow-sm backdrop-blur">
            <ZoomIn size={14} /> Ampliar
          </span>
        </button>

        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {images.map((image) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveId(image.id)}
                className={cn(
                  "aspect-square overflow-hidden rounded-xl border transition",
                  active.id === image.id
                    ? "border-[#25D366] ring-2 ring-[#25D366]/25"
                    : "border-border hover:border-[#151515]/30",
                )}
              >
                <img src={image.url} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setZoomed(false)}
        >
          <img
            src={active.url}
            alt={product.name}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
