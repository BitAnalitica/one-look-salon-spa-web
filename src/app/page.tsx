import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Parallax, Reveal } from "@/components/motion";
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { BUSINESS, MAP_EMBED, SITE_URL, WA } from "@/lib/site";

const SERVICES = [
  {
    id: "cortes",
    n: "01",
    title: "Cortes",
    text: "Cortes pensados para tu tipo de cabello y tu estilo. Cuéntanos qué look buscas y coordinamos tu cita por WhatsApp.",
    image: "/images/corte-cabello.webp",
    alt: "Estilista cortando las puntas del cabello con tijeras y peine",
    wa: WA.corte,
    cta: "Consultar por cortes",
  },
  {
    id: "color",
    n: "02",
    title: "Color",
    text: "Servicios de color para renovar tu imagen o darle un nuevo matiz a tu cabello. Escríbenos y conversemos sobre lo que te gustaría.",
    image: "/images/coloracion.webp",
    alt: "Estilista aplicando color sobre el cabello con papel aluminio",
    wa: WA.color,
    cta: "Consultar por color",
  },
  {
    id: "peinados",
    n: "03",
    title: "Peinados",
    text: "Peinados para el día a día o para una ocasión especial. Consulta disponibilidad y detalles directamente por WhatsApp.",
    image: "/images/peinado.webp",
    alt: "Estilista secando y peinando el cabello de una clienta frente al espejo",
    wa: WA.peinado,
    cta: "Consultar por peinados",
  },
  {
    id: "unas",
    n: "04",
    title: "Cuidado de uñas",
    text: "Manicure y cuidado de uñas para lucir manos prolijas y naturales. Pregúntanos por WhatsApp y te orientamos.",
    image: "/images/manicure.webp",
    alt: "Manos con manicure en tonos naturales sobre una tela clara",
    wa: WA.unas,
    cta: "Consultar por uñas",
  },
  {
    id: "relax",
    n: "05",
    title: "Spa y relajación",
    text: "Un momento de pausa para desconectar y dedicarte tiempo. Escríbenos por WhatsApp para conocer las opciones disponibles.",
    image: "/images/spa-velas.webp",
    alt: "Velas encendidas junto a toallas blancas y flores en un ambiente de spa",
    wa: WA.relax,
    cta: "Consultar por spa",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: BUSINESS.phoneE164,
  image: `${SITE_URL}/images/salon-spa-plantas.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.district,
    addressRegion: "Lima",
    postalCode: BUSINESS.postalCode,
    addressCountry: "PE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  hasMap: BUSINESS.mapsUrl,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="contenido" className="flex-1">
        {/* HERO */}
        <section id="inicio" aria-labelledby="hero-title" className="leaf-lines relative isolate overflow-hidden bg-verde text-crema">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-salvia/15 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-[-6rem] h-[28rem] w-[28rem] rounded-full bg-arena/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-28 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10 md:pb-28 md:pt-36 lg:gap-16">
            <div className="relative z-10">
              <p className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-salvia">
                <span className="h-px w-8 bg-arena" aria-hidden="true" />
                Peluquería y salón spa · San Miguel
              </p>
              <h1 id="hero-title" className="mt-5 font-display text-[3rem] font-light leading-[1] tracking-tight sm:text-7xl lg:text-[5.2rem]">
                Un momento
                <br />
                <em className="font-normal italic text-arena">para ti</em>, en calma
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-crema/85 sm:text-lg">
                En <strong className="font-semibold text-crema">One Look Salon Spa</strong> te esperamos en San Miguel
                para cortes, color, peinados, cuidado de uñas y momentos de relajación. Escríbenos por WhatsApp y
                coordinamos tu cita.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={WA.cita}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-arena px-7 text-base font-bold text-verde shadow-[0_14px_40px_-14px_rgba(216,185,160,0.8)] transition-colors hover:bg-crema"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Reservar por WhatsApp
                </a>
                <a
                  href="#servicios"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-crema/35 px-7 text-base font-semibold text-crema transition-colors hover:border-salvia hover:text-salvia"
                >
                  Ver servicios
                  <ArrowIcon />
                </a>
              </div>
              <div className="mt-10 grid gap-4 border-t border-crema/15 pt-6 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-salvia" />
                  <p className="text-crema/85">
                    <span className="sr-only">Dirección: </span>
                    {BUSINESS.address}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-salvia" />
                  <p className="text-crema/85">
                    Horario:{" "}
                    <a href={WA.horario} target="_blank" rel="noopener noreferrer" className="underline decoration-arena/70 underline-offset-4 hover:text-arena">
                      consúltanos por WhatsApp
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Layered hero imagery */}
            <div className="relative mx-auto w-full max-w-[23rem] md:max-w-none">
              <div
                aria-hidden="true"
                className="pebble pointer-events-none absolute -inset-4 -z-10 rotate-6 border border-salvia/40 md:-inset-6"
              />
              <div className="pebble relative aspect-[4/5] overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-salvia/40">
                <Image
                  src="/images/salon-spa-plantas.webp"
                  alt="Salón spa luminoso con plantas, donde se realizan tratamientos de cuidado y manicure"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 767px) 88vw, (max-width: 1200px) 42vw, 480px"
                  className="object-cover object-[55%_50%]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-verde/35 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-8 -left-3 w-[40%] -rotate-6 overflow-hidden rounded-[2rem] border-[5px] border-crema shadow-2xl sm:-left-6 md:-left-10 md:w-[44%]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/lavado-cabello.webp"
                    alt="Clienta relajada mientras le lavan el cabello en el lavacabezas"
                    fill
                    sizes="(max-width: 767px) 38vw, 210px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -right-1 top-6 rounded-full border border-salvia/50 bg-verde/80 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-arena backdrop-blur-sm sm:-right-3">
                San Miguel · Lima
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="servicios" aria-labelledby="servicios-title" className="relative bg-crema py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Reveal className="max-w-2xl">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-salvia-dark">Servicios</p>
                <h2 id="servicios-title" className="mt-3 font-display text-[2.5rem] font-light leading-[1.02] sm:text-6xl">
                  Cuidado natural para tu <em className="italic text-salvia-dark">cabello y tus manos</em>
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="max-w-sm">
                <p className="text-base leading-relaxed text-muted sm:text-lg">
                  Elige el servicio que te interesa y escríbenos. Te respondemos por WhatsApp para coordinar tu visita.
                </p>
              </Reveal>
            </div>

            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
              {SERVICES.map((s, i) => (
                <li key={s.id} className={`${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                  <Reveal delay={(i % 3) * 0.08} variant="mask" className="h-full">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_60px_-40px_rgba(31,42,39,0.5)] ring-1 ring-verde/5">
                      <div className={`relative overflow-hidden ${i < 2 ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"}`}>
                        <Image
                          src={s.image}
                          alt={s.alt}
                          fill
                          sizes={i < 2 ? "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 560px" : "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 370px"}
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-crema/90 font-display text-base text-verde backdrop-blur-sm">
                          {s.n}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <h3 className="font-display text-[1.9rem] font-normal leading-tight">{s.title}</h3>
                        <p className="mt-2 flex-1 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
                        <a
                          href={s.wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex min-h-12 items-center justify-between gap-3 rounded-full border border-salvia-dark/25 bg-crema px-5 text-sm font-bold text-verde transition-colors hover:bg-salvia"
                        >
                          <span className="inline-flex items-center gap-2">
                            <WhatsAppIcon className="h-5 w-5 text-salvia-dark" />
                            {s.cta}
                          </span>
                          <ArrowIcon />
                          <span className="sr-only"> por WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* RITUAL / LAVADO */}
        <section id="ritual" aria-labelledby="ritual-title" className="relative overflow-hidden bg-crema-2 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <Reveal variant="mask">
                <div className="leaf relative aspect-[4/5] overflow-hidden shadow-[0_30px_70px_-35px_rgba(31,42,39,0.6)]">
                  <Parallax className="absolute inset-[-8%]" distance={30}>
                    <Image
                      src="/images/lavado-cabello.webp"
                      alt="Lavado de cabello relajante en el lavacabezas del salón"
                      fill
                      sizes="(max-width: 1023px) 92vw, 520px"
                      className="object-cover"
                    />
                  </Parallax>
                </div>
              </Reveal>
              <Reveal delay={0.15} className="absolute -bottom-8 -right-2 w-[46%] sm:-right-6">
                <div className="leaf-alt relative aspect-square overflow-hidden border-[6px] border-crema-2 shadow-xl">
                  <Image
                    src="/images/spa-toallas.webp"
                    alt="Toallas dobladas en un ambiente de spa con luz cálida"
                    fill
                    sizes="(max-width: 1023px) 44vw, 240px"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <Reveal>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-salvia-dark">La experiencia</p>
              <h2 id="ritual-title" className="mt-3 font-display text-[2.5rem] font-light leading-[1.02] sm:text-6xl">
                Empieza con una <em className="italic text-salvia-dark">pausa</em>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                Un lavado de cabello, un peinado o un momento de spa: cada visita es una oportunidad para bajar el ritmo
                y salir renovada. Cuéntanos qué necesitas y te ayudamos a elegir.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Cortes y peinados", "Color", "Cuidado de uñas", "Spa y relajación"].map((t) => (
                  <li key={t} className="flex min-h-12 items-center gap-3 rounded-full bg-crema px-5 text-sm font-semibold text-verde ring-1 ring-verde/5">
                    <span className="pebble h-3 w-3 bg-salvia" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={WA.lavado}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-verde px-7 text-base font-bold text-crema transition-colors hover:bg-verde-3"
              >
                <WhatsAppIcon className="h-5 w-5 text-arena" />
                Consultar por WhatsApp
              </a>
            </Reveal>
          </div>
        </section>

        {/* UBICACION */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="relative bg-crema py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <Reveal className="flex flex-col justify-center">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-salvia-dark">Ubicación</p>
              <h2 id="ubicacion-title" className="mt-3 font-display text-[2.5rem] font-light leading-[1.02] sm:text-6xl">
                Encuéntranos en <em className="italic text-salvia-dark">San Miguel</em>
              </h2>
              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-salvia/25 text-verde">
                    <PinIcon />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-muted">Dirección</p>
                    <p className="mt-1 text-lg">{BUSINESS.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-salvia/25 text-verde">
                    <PhoneIcon />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-muted">Teléfono / WhatsApp</p>
                    <p className="mt-1 text-lg">
                      <a href={`tel:${BUSINESS.phoneE164}`} className="inline-flex min-h-11 items-center underline decoration-salvia underline-offset-4">
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-salvia/25 text-verde">
                    <ClockIcon />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-muted">Horario</p>
                    <p className="mt-1 text-lg">Consúltanos por WhatsApp</p>
                  </div>
                </div>
              </div>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-verde/25 px-6 text-sm font-bold text-verde transition-colors hover:bg-verde hover:text-crema"
              >
                Abrir en Google Maps
                <ArrowIcon />
              </a>
            </Reveal>
            <Reveal delay={0.1} variant="mask" className="min-h-[20rem]">
              <div className="relative h-full min-h-[20rem] overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-40px_rgba(31,42,39,0.5)] ring-1 ring-verde/10 lg:min-h-[30rem]">
                <iframe
                  src={MAP_EMBED}
                  title="Mapa de ubicación de One Look Salon Spa en Intisuyo 308, San Miguel, Lima"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" aria-labelledby="contacto-title" className="leaf-lines relative overflow-hidden bg-verde py-20 text-crema md:py-28">
          <div aria-hidden="true" className="pebble pointer-events-none absolute -right-24 -top-24 h-80 w-80 border border-salvia/25" />
          <div aria-hidden="true" className="pebble pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 bg-salvia/10" />
          <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
            <Reveal>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-salvia">Contacto</p>
              <h2 id="contacto-title" className="mt-3 font-display text-[2.6rem] font-light leading-[1.02] sm:text-6xl">
                ¿Lista para tu <em className="italic text-arena">próximo look</em>?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-crema/85 sm:text-lg">
                Escríbenos por WhatsApp al {BUSINESS.phoneDisplay} y coordinamos tu cita en One Look Salon Spa.
              </p>
              <a
                href={WA.cita}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-arena px-8 text-base font-bold text-verde transition-colors hover:bg-crema"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Escribir por WhatsApp
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-verde text-crema">
        <div className="mx-auto grid max-w-6xl gap-8 border-t border-crema/10 px-5 py-12 sm:px-8 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-light">One Look Salon Spa</p>
            <p className="mt-2 text-sm text-crema/75">Peluquería y salón spa en San Miguel, Lima.</p>
          </div>
          <div className="text-sm text-crema/80">
            <p className="font-bold uppercase tracking-wider text-salvia">Contacto</p>
            <p className="mt-3">{BUSINESS.address}</p>
            <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 inline-flex min-h-11 items-center underline decoration-arena/60 underline-offset-4">
              {BUSINESS.phoneDisplay}
            </a>
            <p>Horario: consúltanos por WhatsApp</p>
          </div>
          <div className="text-sm text-crema/80">
            <p className="font-bold uppercase tracking-wider text-salvia">Enlaces</p>
            <ul className="mt-2 flex flex-col">
              <li>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-arena">
                  <PinIcon className="h-4 w-4" /> Google Maps
                </a>
              </li>
              <li>
                <Link href="/creditos" className="inline-flex min-h-11 items-center hover:text-arena">
                  Créditos de fotos
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-crema/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-crema/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              Diseñado por{" "}
              <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-crema underline decoration-arena/60 underline-offset-4 hover:text-arena">
                Bitanalitica.com
              </a>
            </p>
            <p>Sitio de demostración</p>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
