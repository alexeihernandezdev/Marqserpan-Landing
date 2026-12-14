"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "./icons";

type ModalProps = { labelledBy: string; children: ReactNode };

/**
 * Ventana accesible sobre la página (ruta interceptada). Usa <dialog> nativo: atrapa el foco,
 * cierra con Escape y devuelve al visitante a donde estaba con router.back().
 */
export function Modal({ labelledBy, children }: ModalProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Con cacheComponents, Next oculta la ruta anterior con <Activity> en vez de desmontarla.
  // Si el dialog no se cierra al ocultarse, queda con `open` puesto y al volver a la misma
  // ficha no se llama showModal(): la URL cambia pero la ventana no aparece.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        router.back();
      }}
      onClick={(event) => {
        // Clic en el fondo (fuera del contenido) cierra la ventana.
        if (event.target === dialogRef.current) router.back();
      }}
      className="m-auto max-h-[92dvh] w-[min(100%-1rem,72rem)] overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-carbon shadow-2xl outline-none backdrop:bg-carbon/70 backdrop:backdrop-blur-sm"
    >
      {/* Botón flotante: no ocupa alto y sigue a la vista al desplazarse. */}
      <div className="sticky top-0 z-20 h-0">
        <button
          type="button"
          onClick={() => router.back()}
          className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-white/90 text-carbon shadow-md ring-1 ring-black/5 backdrop-blur transition hover:bg-hueso"
          aria-label="Cerrar"
        >
          <CloseIcon className="size-6" />
        </button>
      </div>
      <div className="px-4 pb-6 pt-16 sm:px-8 sm:pb-8 lg:px-10 lg:pb-10">{children}</div>
    </dialog>
  );
}
