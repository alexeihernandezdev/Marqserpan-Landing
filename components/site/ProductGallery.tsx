"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExpandIcon } from "@/components/ui/icons";
import type { CatalogImage } from "@/lib/content/products";

type Props = { images: CatalogImage[]; priority?: boolean };

const SWIPE_PX = 40;

/**
 * Galería de la ficha: foto principal con flechas, contador y deslizamiento táctil; miniaturas
 * que siguen a la foto activa; y visor a pantalla completa al tocar la foto. Con teclado, las
 * flechas ← → cambian de foto cuando el foco está dentro de la galería.
 */
export function ProductGallery({ images, priority = false }: Props) {
  const [active, setActive] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const count = images.length;
  const current = images[active] ?? images[0];

  // Con cacheComponents la ruta se oculta sin desmontarse: al volver, el visor debe estar cerrado.
  useLayoutEffect(() => () => setViewerOpen(false), []);

  if (!current) return null;
  const many = count > 1;
  const go = (step: number) => setActive((i) => (i + step + count) % count);

  return (
    <div className="flex flex-col gap-3" onKeyDown={(e) => many && arrowKeys(e, go)}>
      <div className="group/stage photo-surface relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Swipe onSwipe={many ? go : undefined} onTap={() => setViewerOpen(true)}>
          <Photo image={current} priority={priority} sizes="(min-width: 1024px) 50vw, 100vw" />
        </Swipe>

        {many && (
          <>
            <NavButton side="left" onClick={() => go(-1)} />
            <NavButton side="right" onClick={() => go(1)} />
          </>
        )}

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          {many ? (
            <span className="rounded-full bg-carbon/75 px-3 py-1 text-xs font-bold tabular-nums text-white backdrop-blur">
              {active + 1} / {count}
            </span>
          ) : (
            <span />
          )}
          <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-carbon shadow-sm ring-1 ring-black/5 backdrop-blur">
            <ExpandIcon className="size-3.5" />
            Ampliar
          </span>
        </div>
      </div>

      {many && <Thumbnails images={images} active={active} onSelect={setActive} />}

      <Viewer
        open={viewerOpen}
        images={images}
        active={active}
        onSelect={setActive}
        go={go}
        onClose={() => setViewerOpen(false)}
      />
    </div>
  );
}

function arrowKeys(event: KeyboardEvent, go: (step: number) => void) {
  if (event.key === "ArrowLeft") go(-1);
  else if (event.key === "ArrowRight") go(1);
  else return;
  event.preventDefault();
}

/**
 * Foto sobre una copia difuminada de sí misma: las fotos verticales o de otra proporción llenan
 * el marco sin franjas grises y se ven completas.
 */
function Photo({ image, priority = false, sizes }: { image: CatalogImage; priority?: boolean; sizes: string }) {
  return (
    <div key={image.publicId} className="gallery-fade absolute inset-0">
      <Image
        src={image.publicId}
        alt=""
        aria-hidden="true"
        fill
        sizes="200px"
        className="scale-125 object-cover opacity-50 blur-2xl mix-blend-normal!"
      />
      <Image
        src={image.publicId}
        alt={image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain mix-blend-normal! drop-shadow-[0_12px_32px_rgb(0_0_0/0.25)]"
      />
    </div>
  );
}

/** Zona táctil: deslizar cambia de foto; tocar (sin deslizar) abre el visor. */
function Swipe({
  onSwipe,
  onTap,
  children,
  label = "Ampliar foto",
}: {
  onSwipe?: (step: number) => void;
  onTap?: () => void;
  children: ReactNode;
  label?: string;
}) {
  const start = useRef<number | null>(null);
  const swiped = useRef(false);

  const down = (e: PointerEvent) => {
    start.current = e.clientX;
    swiped.current = false;
  };
  const up = (e: PointerEvent) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (onSwipe && Math.abs(dx) > SWIPE_PX) {
      swiped.current = true;
      onSwipe(dx < 0 ? 1 : -1);
    }
  };

  const className = "absolute inset-0 block size-full touch-pan-y select-none";
  if (!onTap) {
    return (
      <div className={className} onPointerDown={down} onPointerUp={up} onPointerCancel={() => (start.current = null)}>
        {children}
      </div>
    );
  }
  return (
    <button
      type="button"
      aria-label={label}
      className={`${className} cursor-zoom-in`}
      onPointerDown={down}
      onPointerUp={up}
      onPointerCancel={() => (start.current = null)}
      onClick={() => {
        if (swiped.current) swiped.current = false;
        else onTap();
      }}
    >
      {children}
    </button>
  );
}

function NavButton({ side, onClick, dark = false }: { side: "left" | "right"; onClick: () => void; dark?: boolean }) {
  const Icon = side === "left" ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Foto anterior" : "Foto siguiente"}
      className={`absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition focus-visible:opacity-100 ${
        side === "left" ? "left-3" : "right-3"
      } ${
        dark
          ? "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"
          : "bg-white/90 text-carbon ring-1 ring-black/5 hover:bg-white sm:opacity-0 sm:group-hover/stage:opacity-100"
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}

/** Miniaturas: la activa se mantiene a la vista desplazando solo la tira (no la página). */
function Thumbnails({
  images,
  active,
  onSelect,
  dark = false,
}: {
  images: CatalogImage[];
  active: number;
  onSelect: (index: number) => void;
  dark?: boolean;
}) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!list || !item) return;
    const target = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
    list.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);

  return (
    <ul
      ref={listRef}
      aria-label="Fotos del producto"
      className={`no-scrollbar relative flex gap-2 overflow-x-auto p-1 ${dark ? "justify-center-safe" : ""}`}
    >
      {images.map((image, index) => {
        const selected = index === active;
        return (
          <li key={image.publicId} className="shrink-0">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Ver foto ${index + 1} de ${images.length}`}
              aria-current={selected ? "true" : undefined}
              className={`photo-surface relative block size-16 overflow-hidden rounded-xl transition sm:size-[4.5rem] ${
                selected
                  ? `ring-2 ring-verde-700 ring-offset-2 ${dark ? "ring-offset-carbon" : "ring-offset-white"}`
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={image.publicId} alt="" fill sizes="80px" className="object-cover mix-blend-normal!" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Visor a pantalla completa (dialog anidado). Escape lo cierra sin cerrar la ficha. */
function Viewer({
  open,
  images,
  active,
  onSelect,
  go,
  onClose,
}: {
  open: boolean;
  images: CatalogImage[];
  active: number;
  onSelect: (index: number) => void;
  go: (step: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const current = images[active];
  const many = images.length > 1;

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label="Fotos del producto a pantalla completa"
      // Los eventos de React suben por el árbol: sin esto, Escape o el cierre llegarían al
      // Modal de la ficha y harían router.back().
      onCancel={(e) => e.stopPropagation()}
      onClose={(e) => {
        e.stopPropagation();
        onClose();
      }}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (many) arrowKeys(e, go);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-carbon p-0 text-white outline-none backdrop:bg-carbon"
    >
      {open && current && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p className="text-sm font-bold tabular-nums text-white/80">
              {many ? `${active + 1} / ${images.length}` : ""}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar visor"
              className="flex size-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-white/20"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <Swipe onSwipe={many ? go : undefined}>
              <div key={current.publicId} className="gallery-fade absolute inset-0 m-2 sm:mx-20">
                <Image src={current.publicId} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </div>
            </Swipe>
            {many && (
              <>
                <NavButton side="left" onClick={() => go(-1)} dark />
                <NavButton side="right" onClick={() => go(1)} dark />
              </>
            )}
          </div>

          {many && (
            <div className="px-4 pb-4 pt-3">
              <Thumbnails images={images} active={active} onSelect={onSelect} dark />
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
