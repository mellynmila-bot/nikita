export const SITE = {
  name: "Niquita Coffee Shop",
  short: "Niquita",
  domain: "https://niquitacoffee.pt",
  address: {
    street: "R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza",
    postalCode: "9000-116",
    city: "Funchal",
    region: "Madeira",
    country: "PT",
  },
  geo: null as null | { lat: number; lng: number },
  phoneDisplay: "+351 291 654 736",
  phoneTel: "+351291654736",
  whatsapp: "351291654736", // Confirmar número móvel (9xx) para WhatsApp antes de publicar
  instagram: "niquitacoffeeshop.pt",
  instagramUrl: "https://www.instagram.com/niquitacoffeeshop.pt/",
  instagramStats: { posts: "398", followers: "2,8 mil" },
  reelUrl: "" as string,
  hours: {
    weekdays: { open: "09:00", close: "22:00" }, // Seg–Sex
    weekend: { open: "10:00", close: "23:00" }, // Sáb–Dom
  },
  tz: "Atlantic/Madeira",
  mapsQuery: "Niquita Coffee Shop, R. do Vale da Ajuda 46, 9000-116 Funchal, Madeira",
};

export const waLink = (text = "") =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(
  SITE.mapsQuery
)}&t=&z=17&ie=UTF8&iwloc=&output=embed`;

export const routes = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`,
  waze: `https://waze.com/ul?q=${encodeURIComponent(SITE.mapsQuery)}&navigate=yes`,
  apple: `https://maps.apple.com/?daddr=${encodeURIComponent(SITE.mapsQuery)}`,
};

// Substituir pelas fotos reais em /public/images/ quando disponíveis
export const IMAGES = {
  fachada: "/src/assets/images/niquita_fachada_1796218507352.jpg",
  burger: "/src/assets/images/niquita_burger_1796218505939.jpg",
  breakfast: "/src/assets/images/niquita_breakfast_1796218505749.jpg",
  interior: "/src/assets/images/niquita_interior_1796218507606.jpg",
  cake: "/src/assets/images/niquita_cake_1796218505893.jpg",
  smoothie: "/src/assets/images/niquita_smoothie_1796218506650.jpg",
  ig: [
    "/src/assets/images/niquita_breakfast_1796218505749.jpg",
    "/src/assets/images/niquita_cake_1796218505893.jpg",
    "/src/assets/images/niquita_burger_1796218505939.jpg",
    "/src/assets/images/niquita_smoothie_1796218506650.jpg",
    "/src/assets/images/niquita_interior_1796218507606.jpg",
    "/src/assets/images/niquita_fachada_1796218507352.jpg",
  ],
};
