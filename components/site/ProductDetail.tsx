import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import type { CatalogProduct } from "@/lib/content/products";
import { isSparePartCategory } from "@/lib/content/spare-parts";
import { ProductGallery } from "./ProductGallery";

type Props = {
  product: CatalogProduct;
  /** h1 en la página propia; h2 dentro de la ventana sobre la landing. */
  headingLevel?: 1 | 2;
  headingId?: string;
  priority?: boolean;
};

/** Ficha de producto compartida por la página y la ventana. Sin precio (FR-007). */
export function ProductDetail({ product, headingLevel = 1, headingId, priority = false }: Props) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  // En la ventana el desplazamiento es del propio dialog; en la página hay que librar el header.
  const stickyTop = headingLevel === 1 ? "lg:top-24" : "lg:top-8";
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
      {/* En pantallas anchas la galería acompaña la lectura de una descripción larga. */}
      <div className={`lg:sticky lg:self-start ${stickyTop}`}>
        <ProductGallery images={product.images} priority={priority} />
      </div>
      <div className="flex flex-col gap-4 lg:py-2">
        <div className="flex flex-wrap items-center gap-3">
          <p className="eyebrow text-verde-700">{product.category.name}</p>
          {product.brand && (
            <span className="rounded-full bg-hueso px-3 py-1 text-xs font-bold text-carbon ring-1 ring-black/10">
              Marca: {product.brand.name}
            </span>
          )}
        </div>
        <Heading id={headingId} className="text-3xl sm:text-4xl">
          {product.name}
        </Heading>
        <p className="text-lg text-carbon">{product.shortDescription}</p>
        {product.description && <p className="whitespace-pre-line text-gris">{product.description}</p>}
        <div className="mt-2 flex flex-col gap-4 border-t border-black/10 pt-5">
          <p className="flex items-start gap-2 text-sm text-gris">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-verde-700" />
            Cotizamos cada pedido con su precio y su plazo. Si no lo tenemos, lo importamos.
          </p>
          <ButtonLink href={`/?producto=${encodeURIComponent(product.slug)}#cotizar`} size="lg" className="sm:self-start">
            Solicitar cotización de este {isSparePartCategory(product.category.slug) ? "repuesto" : "equipo"}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

/** Marcador mientras carga la ficha (estructura común de la página). */
export function ProductDetailSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10" aria-hidden="true">
      <div className="aspect-[4/3] rounded-2xl bg-hueso" />
      <div className="flex flex-col gap-4">
        <div className="h-4 w-32 rounded bg-hueso" />
        <div className="h-10 w-3/4 rounded bg-hueso" />
        <div className="h-20 rounded bg-hueso" />
      </div>
    </div>
  );
}
