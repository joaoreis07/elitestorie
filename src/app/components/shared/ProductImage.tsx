import { ImageIcon } from "lucide-react";
import { cn } from "@/app/components/ui/utils";
import type { Product, ProductImage as ProductImageType } from "@/app/types";

export function getPrimaryImage(product: Product): ProductImageType | null {
  if (!product.images.length) return null;
  return product.images.find((img) => img.isPrimary) ?? product.images[0];
}

export function ProductImage({
  product,
  className,
  alt,
  large = false,
}: {
  product: Product;
  className?: string;
  alt?: string;
  large?: boolean;
}) {
  const image = getPrimaryImage(product);

  if (image?.url) {
    return (
      <img
        src={image.url}
        alt={alt ?? product.name}
        className={cn("h-full w-full object-cover", className)}
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#eceae4_0%,#f7f6f2_45%,#e4ebe6_100%)]",
        className,
      )}
    >
      <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_1px_1px,#151412_1px,transparent_0)] [background-size:18px_18px]" />
      <div className="relative z-[1] grid place-items-center gap-2 text-center">
        <div
          className={cn(
            "grid place-items-center rounded-full border border-black/8 bg-white/70 text-zinc-500 shadow-sm",
            large ? "size-20" : "size-14",
          )}
        >
          <ImageIcon size={large ? 28 : 20} strokeWidth={1.5} />
        </div>
        <p className="font-[DM_Mono] text-[9px] uppercase tracking-[0.12em] text-zinc-500">
          Imagem em breve
        </p>
      </div>
    </div>
  );
}
