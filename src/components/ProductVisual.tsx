"use client";

import { useState } from "react";
import type { Product } from "@/data/catalog";
import ProductIllustration from "./ProductIllustration";

// Product ke "image" field wali file pehle, galat extension ho to doosri extension, phir SVG illustration
const SWAP: Record<string, string> = { webp: "png", png: "webp" };

const VARIANTS = {
  card: { img: "aspect-[4/3] w-full object-cover sm:aspect-square", fb: "aspect-[4/3] w-full p-4 sm:aspect-square sm:p-8" },
  mini: { img: "aspect-square w-full object-cover", fb: "aspect-square w-full p-4" },
  detail: { img: "aspect-square w-full max-w-xl object-contain", fb: "w-full max-w-md" },
  modal: { img: "mx-auto aspect-square max-h-72 object-contain", fb: "mx-auto w-full max-w-[220px] py-6" },
};

export default function ProductVisual({
  product,
  variant,
}: {
  product: Product;
  variant: keyof typeof VARIANTS;
}) {
  const [attempt, setAttempt] = useState(0);
  const v = VARIANTS[variant];
  const [base, ext = ""] = product.image.split(/\.(?=[^.]+$)/);
  const files = [product.image, SWAP[ext] ? `${base}.${SWAP[ext]}` : null].filter(Boolean) as string[];

  if (attempt >= files.length) {
    return (
      <div className={`flex items-center justify-center ${v.fb}`}>
        <ProductIllustration kind={product.kind} color={product.tint} className="w-full" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/products/${files[attempt]}`}
      alt={`${product.name}, ART #${product.code}`}
      loading="lazy"
      onError={() => setAttempt((a) => a + 1)}
      ref={(el) => {
        // error pehle aa gaya ho (hydration se pehle) to bhi next format try ho
        if (el && el.complete && el.naturalWidth === 0) setAttempt((a) => a + 1);
      }}
      className={v.img}
    />
  );
}
