import type { Metadata } from "next";
import Link from "next/link";
import { CREDITS } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Créditos y fuentes de las fotografías de stock usadas en el sitio de demostración de One Look Salon Spa.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function CreditosPage() {
  return (
    <>
      <header className="border-b border-arena/25 bg-verde text-crema">
        <div className="mx-auto flex h-[4.5rem] max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex min-h-11 items-center gap-3">
            <span className="pebble grid h-10 w-10 place-items-center bg-salvia/20 font-display text-xl text-arena ring-1 ring-salvia/60" aria-hidden="true">
              O
            </span>
            <span className="font-display text-[1.4rem] font-medium tracking-tight">One Look Salon Spa</span>
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full border border-crema/30 px-4 text-sm font-semibold hover:border-salvia hover:text-salvia">
            Volver al inicio
          </Link>
        </div>
      </header>
      <main id="contenido" className="flex-1 bg-crema">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-salvia-dark">Créditos</p>
          <h1 className="mt-3 font-display text-5xl font-light leading-none sm:text-6xl">Créditos de fotos</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Las fotografías de este sitio de demostración son imágenes de stock de Pexels, usadas bajo la{" "}
            <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer" className="font-semibold text-salvia-dark underline underline-offset-4">
              Licencia de Pexels
            </a>
            . Son referenciales y no muestran necesariamente el local ni al equipo de One Look Salon Spa.
          </p>
          <ul className="mt-10 divide-y divide-verde/10 rounded-3xl bg-white ring-1 ring-verde/5">
            {CREDITS.map((c) => (
              <li key={c.url} className="flex flex-col gap-1 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <p className="font-display text-2xl font-normal">{c.title}</p>
                  <p className="text-sm text-muted">
                    Foto de <span className="font-semibold text-verde">{c.photographer}</span> en Pexels · {c.usage}
                  </p>
                </div>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-salvia-dark underline underline-offset-4"
                >
                  Ver en Pexels<span className="sr-only">: {c.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <footer className="bg-verde text-crema">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-5 py-6 text-sm text-crema/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            Diseñado por{" "}
            <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-crema underline decoration-arena/60 underline-offset-4">
              Bitanalitica.com
            </a>
          </p>
          <p>Sitio de demostración</p>
        </div>
      </footer>
    </>
  );
}
