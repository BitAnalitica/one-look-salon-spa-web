export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://one-look-salon-spa-web.vercel.app").replace(/\/$/, "");

export const BUSINESS = {
  name: "One Look Salon Spa",
  address: "Intisuyo 308, San Miguel 15088, Lima, Perú",
  street: "Intisuyo 308",
  district: "San Miguel",
  postalCode: "15088",
  phoneDisplay: "+51 931 412 137",
  phoneE164: "+51931412137",
  lat: -12.0738461,
  lng: -77.0929366,
  mapsUrl:
    "https://www.google.com/maps/place/One+Look+Salon+Spa/data=!4m7!3m6!1s0x9105c95e7280070f:0xd5e6e544b823d0df!8m2!3d-12.0738461!4d-77.0929366!16s%2Fg%2F11b6gnwwst!19sChIJDweAcl7JBZER39AjuETl5tU?hl=es-419",
} as const;

export function waLink(message: string) {
  return `https://wa.me/51931412137?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: waLink("Hola, One Look Salon Spa. Quisiera más información sobre sus servicios."),
  cita: waLink("Hola, One Look Salon Spa. Quisiera reservar una cita."),
  horario: waLink("Hola, One Look Salon Spa. Quisiera consultar su horario de atención."),
  corte: waLink("Hola, One Look Salon Spa. Quisiera consultar por un corte de cabello."),
  color: waLink("Hola, One Look Salon Spa. Quisiera consultar por color de cabello."),
  peinado: waLink("Hola, One Look Salon Spa. Quisiera consultar por peinados."),
  unas: waLink("Hola, One Look Salon Spa. Quisiera consultar por cuidado de uñas."),
  relax: waLink("Hola, One Look Salon Spa. Quisiera consultar por sus servicios de spa y relajación."),
  lavado: waLink("Hola, One Look Salon Spa. Quisiera consultar por lavado y cuidado del cabello."),
} as const;

export const MAP_EMBED = `https://www.google.com/maps?q=${BUSINESS.lat},${BUSINESS.lng}&z=16&hl=es&output=embed`;
