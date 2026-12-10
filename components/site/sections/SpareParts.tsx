import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { Catalog } from "@/lib/content/products";
import { isSparePartCategory } from "@/lib/content/spare-parts";
import { SectionHeading } from "./SectionHeading";

type Props = { catalog: Catalog };

/**
 * Las categorías de repuestos en la landing: una tarjeta por categoría con un mosaico de sus
 * piezas, que lleva a su sección del catálogo. Se oculta si no hay repuestos visibles.
 */
export function SpareParts({ catalog }: Props) {
  const groups = catalog.groups.filter((group) => isSparePartCategory(group.slug));
  if (groups.length === 0) return null;
  const total = groups.reduce((sum, group) => sum + group.products.length, 0);

  return (
    <section id="repuestos" aria-labelledby="repuestos-title" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="repuestos-title"
          eyebrow="Catálogo de repuestos"
          title="El repuesto que tu equipo necesita"
          intro={`Más de ${Math.floor(total / 5) * 5} piezas para hornos, panadería y máquinas de café. Si no lo ves en el catálogo, lo conseguimos o lo fabricamos.`}
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {groups.map((group) => {
            // Mosaico con piezas repartidas por la categoría, no solo las primeras.
            const n = group.products.length;
            const tiles = n <= 4 ? group.products : [0, 1, 2, 3].map((i) => group.products[Math.floor((i * n) / 4)]);
            const names = group.products.slice(0, 3).map((p) => p.name);
            const rest = group.products.length - names.length;
            return (
              <li key={group.slug} className="min-w-0">
                <Link
                  href={`/catalogo#cat-${group.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-black/10 transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.25)]"
                >
                  <div className="m-2 grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-[1.25rem]">
                    {tiles.map((product) => {
                      const cover = product.images[0];
                      return (
                        <div key={product.id} className="relative overflow-hidden bg-hueso">
                          <Image
                            src={cover.publicId}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 16vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-3">
                    <p className="self-start rounded-full bg-verde-700/10 px-2.5 py-0.5 text-xs font-bold text-verde-700 ring-1 ring-inset ring-verde-700/20">
                      {group.products.length === 1 ? "1 repuesto" : `${group.products.length} repuestos`}
                    </p>
                    <h3 className="text-xl text-carbon sm:text-2xl">{group.name}</h3>
                    <ul className="flex flex-col gap-1 text-sm text-gris">
                      {names.map((name) => (
                        <li key={name} className="truncate">
                          {name}
                        </li>
                      ))}
                      {rest > 0 && <li className="font-bold text-carbon">y {rest} más</li>}
                    </ul>
                    <span className="mt-auto flex items-center justify-between border-t border-black/10 pt-4 font-bold text-azul-700">
                      Ver repuestos
                      <span className="flex size-9 items-center justify-center rounded-full bg-hueso text-carbon transition-colors group-hover:bg-verde-700 group-hover:text-white">
                        <ArrowRightIcon className="size-4" />
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
