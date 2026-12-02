import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en" | "de" | "es";
export const LANGS: Lang[] = ["pt", "en", "de", "es"];

const fromPath = (): Lang => {
  const seg = window.location.pathname.split("/")[1] as Lang;
  if (LANGS.includes(seg)) return seg;
  try {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved && LANGS.includes(saved) && window.location.pathname === "/") {
      return "pt";
    }
  } catch {
    // ignore storage errors
  }
  return "pt";
};

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (typeof T)[Lang] }>(null as any);
export const useT = () => useContext(Ctx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(fromPath);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.history.pushState({}, "", l === "pt" ? "/" : `/${l}`);
    try {
      localStorage.setItem("lang", l);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-PT" : lang;
    document.title = T[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", T[lang].meta.desc);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", T[lang].meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", T[lang].meta.desc);
  }, [lang]);

  useEffect(() => {
    const onPop = () => setLangState(fromPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return <Ctx.Provider value={{ lang, setLang, t: T[lang] }}>{children}</Ctx.Provider>;
}

export const T = {
  pt: {
    meta: {
      title: "Niquita Coffee Shop | Café, hambúrgueres e bolos no Funchal",
      desc: "Café, pequeno-almoço, hambúrgueres, pepitos, bolos e opções veganas no Funchal, Madeira. Aberto todos os dias. Reserva por WhatsApp.",
    },
    nav: {
      menu: "Ementa",
      services: "Serviços",
      gallery: "Galeria",
      about: "A casa",
      instagram: "Instagram",
      find: "Como chegar",
      book: "Reservar",
    },
    status: { open: "Aberto agora", closed: "Fechado agora", until: "até às", opensAt: "abre às" },
    hero: {
      eyebrow: "Funchal · Madeira",
      title: "Entras por um café. Ficas pelo bolo.",
      sub: "Café, pequeno-almoço, hambúrgueres, pepitos, bolos e smoothies, num espaço acolhedor de madeira e plantas. Aberto todos os dias.",
      book: "Reservar mesa",
      menu: "Ver ementa",
      scroll: "Desliza",
    },
    themes: {
      burgers: "Hambúrgueres",
      breakfast: "Pequeno-almoço",
      cakes: "Bolos",
      smoothies: "Smoothies",
    },
    cards: {
      where: "Onde estamos",
      whereText: "R. do Vale da Ajuda 46, Funchal",
      hours: "Horário",
      week: "Seg–Sex 9h–22h",
      weekend: "Sáb–Dom 10h–23h",
      book: "Reservas e pedidos",
      bookText: "Fala connosco no WhatsApp",
    },
    marquee: ["Café", "Burgers", "Pepitos", "Bolos", "Smoothies", "Vegano"],
    services: {
      eyebrow: "O que te espera",
      title: "Uma casa, muitas vontades.",
      sub: "Da primeira bica ao último bocado de bolo.",
      items: [
        {
          k: "breakfast",
          t: "Pequeno-almoço & café",
          d: "Panquecas, ovos mexidos com bacon, tostas e café para começar o dia como deve ser.",
        },
        {
          k: "burgers",
          t: "Hambúrgueres & pepitos",
          d: "Hambúrgueres bem recheados, pepitos e cachorros com queijo e bacon para quem chega com fome.",
        },
        {
          k: "cakes",
          t: "Bolos & sobremesas",
          d: "Cheesecakes, bolos e doces na vitrine. Escolhe com os olhos.",
        },
        {
          k: "smoothies",
          t: "Smoothies & batidos",
          d: "Batidos e smoothies gelados, com chocolate, fruta e natas.",
        },
        {
          k: "vegan",
          t: "Opções veganas",
          d: "Empanada, arepa, prego, nuggets e prato vegano. Ninguém fica de fora da mesa.",
        },
      ],
    },
    menu: {
      eyebrow: "Ementa",
      title: "O que toda a gente pede.",
      sub: "Alguns favoritos da casa. A ementa completa está no restaurante.",
      favs: "Favoritos",
      vegan: "Vegano",
      veganTitle: "Ementa vegana",
      veganNote: "Preços indicativos. Confirma no restaurante.",
      extra: "Extra",
      favItems: [
        "Hambúrguer",
        "Panquecas com gelado e chocolate",
        "Cheesecake de Oreo",
        "Batido de chocolate",
        "Pepito",
        "Cachorro com queijo e bacon",
      ],
      veganItems: [
        ["Empanada Vegana", "4,99€"],
        ["Arepa Vegana", "8,99€"],
        ["Prego Vegano", "9,99€"],
        ["Nuggets Veganos", "9,99€"],
        ["Salada Vegana", "10,99€"],
        ["Cachapa Vegana", "13,99€"],
        ["Prato Vegano", "13,99€"],
        ["Prego no Prato Vegano", "13,99€"],
        ["Pepito Vegano", "13,99€"],
        ["Sobremesa Vegana (Açaí)", "9,99€"],
      ],
    },
    gallery: {
      eyebrow: "Galeria",
      title: "Já tens fome?",
      sub: "Pratos, bolos e o ambiente da casa.",
    },
    about: {
      eyebrow: "A casa",
      title: "Feito para ficares mais um bocadinho.",
      p1: "O Niquita Coffee Shop é um café, hamburgueria e bistrô no Funchal, onde a madeira, as plantas e as cadeiras amarelas te fazem sentir em casa. Vens por um café e acabas por ficar para o bolo.",
      p2: "Aqui cabe tudo: o pequeno-almoço de quem vai trabalhar, o hambúrguer da pausa, a sobremesa da tarde e as opções veganas para quem as procura.",
      quote: "Chega como cliente. Sai como da casa.",
      by: "A equipa do Niquita",
    },
    space: {
      eyebrow: "O nosso cantinho",
      title: "O espaço do Niquita.",
      sub: "Madeira, plantas e boa energia no coração do Funchal. Toca numa foto para ampliar.",
    },
    ig: {
      eyebrow: "Instagram",
      title: "Segue-nos e vê o que está a sair da cozinha.",
      sub: "Pratos novos, bolos do dia e o ambiente da casa.",
      follow: "Seguir no Instagram",
      posts: "publicações",
      followers: "seguidores",
      reel: "Ver no Instagram",
    },
    map: {
      eyebrow: "Como chegar",
      title: "Estamos no Funchal. Vem ter connosco.",
      sub: "R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal.",
      google: "Google Maps",
      waze: "Waze",
      apple: "Apple Maps",
      call: "Ligar",
    },
    form: {
      eyebrow: "Reservar",
      title: "Reserva em 30 segundos.",
      sub: "Escolhe o que queres, vê a mensagem a formar-se e envia por WhatsApp. Sem registos.",
      type: "O que queres fazer?",
      types: ["Reservar mesa", "Fazer um pedido", "Encomendar um bolo", "Tirar uma dúvida"],
      name: "O teu nome",
      people: "Pessoas",
      date: "Data",
      time: "Hora",
      pick: "Escolhe",
      where: "Onde preferes?",
      wheres: ["Indiferente", "Interior", "Esplanada"],
      vegan: "Preciso de opção vegana",
      notes: "Notas (opcional)",
      preview: "A tua mensagem",
      send: "Enviar por WhatsApp",
      note: "A mensagem é enviada em português para a equipa.",
      missing: "Preenche o nome para enviar.",
    },
    faq: {
      eyebrow: "Perguntas frequentes",
      title: "Tira as tuas dúvidas.",
      items: [
        {
          q: "Onde fica o Niquita Coffee Shop?",
          a: "Na R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal, Madeira.",
        },
        {
          q: "Qual é o horário?",
          a: "De segunda a sexta, das 9h às 22h. Ao sábado e domingo, das 10h às 23h.",
        },
        {
          q: "Como posso reservar mesa?",
          a: "Usa o formulário desta página: a mensagem fica pronta e abre no WhatsApp. Também podes ligar.",
        },
        {
          q: "Têm opções veganas?",
          a: "Sim. Temos empanada, arepa, prego, nuggets, salada, cachapa, pepito, prato e sobremesa vegana.",
        },
        {
          q: "Posso encomendar um bolo?",
          a: "Escreve-nos por WhatsApp com a data e o tipo de bolo e confirmamos a disponibilidade.",
        },
        {
          q: "Há esplanada?",
          a: "[[confirmar com o dono]] Temos mesas no exterior, junto à entrada.",
        },
      ],
    },
    footer: {
      rights: "Todos os direitos reservados.",
      made: "Feito no Funchal, Madeira",
      contact: "Contacto",
    },
    sticky: { book: "Reservar", route: "Como chegar", wa: "WhatsApp" },
  },

  en: {
    meta: {
      title: "Niquita Coffee Shop | Coffee, burgers & cakes in Funchal",
      desc: "Coffee, breakfast, burgers, pepitos, cakes and vegan options in Funchal, Madeira. Open every day. Book via WhatsApp.",
    },
    nav: {
      menu: "Menu",
      services: "Services",
      gallery: "Gallery",
      about: "Our place",
      instagram: "Instagram",
      find: "Find us",
      book: "Book",
    },
    status: { open: "Open now", closed: "Closed now", until: "until", opensAt: "opens at" },
    hero: {
      eyebrow: "Funchal · Madeira",
      title: "You come for a coffee. You stay for the cake.",
      sub: "Coffee, breakfast, burgers, pepitos, cakes and smoothies in a cosy space of wood and plants. Open every day.",
      book: "Book a table",
      menu: "See the menu",
      scroll: "Scroll",
    },
    themes: {
      burgers: "Burgers",
      breakfast: "Breakfast",
      cakes: "Cakes",
      smoothies: "Smoothies",
    },
    cards: {
      where: "Where we are",
      whereText: "R. do Vale da Ajuda 46, Funchal",
      hours: "Opening hours",
      week: "Mon–Fri 9am–10pm",
      weekend: "Sat–Sun 10am–11pm",
      book: "Bookings & orders",
      bookText: "Message us on WhatsApp",
    },
    marquee: ["Coffee", "Burgers", "Pepitos", "Cakes", "Smoothies", "Vegan"],
    services: {
      eyebrow: "What awaits you",
      title: "One place, many cravings.",
      sub: "From the first coffee to the last bite of cake.",
      items: [
        {
          k: "breakfast",
          t: "Breakfast & coffee",
          d: "Pancakes, scrambled eggs with bacon, toasts and coffee to start your day right.",
        },
        {
          k: "burgers",
          t: "Burgers & pepitos",
          d: "Generously filled burgers, pepitos and hot dogs with cheese and bacon for when you're hungry.",
        },
        {
          k: "cakes",
          t: "Cakes & desserts",
          d: "Cheesecakes, cakes and sweets in the display. Choose with your eyes.",
        },
        {
          k: "smoothies",
          t: "Smoothies & shakes",
          d: "Iced smoothies and shakes with chocolate, fruit and whipped cream.",
        },
        {
          k: "vegan",
          t: "Vegan options",
          d: "Empanada, arepa, prego, nuggets and a vegan plate. Everyone has a seat at the table.",
        },
      ],
    },
    menu: {
      eyebrow: "Menu",
      title: "What everyone orders.",
      sub: "A few house favourites. The full menu is at the restaurant.",
      favs: "Favourites",
      vegan: "Vegan",
      veganTitle: "Vegan menu",
      veganNote: "Indicative prices. Please confirm at the restaurant.",
      extra: "Extra",
      favItems: [
        "Burger",
        "Pancakes with ice cream and chocolate",
        "Oreo cheesecake",
        "Chocolate shake",
        "Pepito",
        "Hot dog with cheese and bacon",
      ],
      veganItems: [
        ["Vegan Empanada", "4,99€"],
        ["Vegan Arepa", "8,99€"],
        ["Vegan Prego Sandwich", "9,99€"],
        ["Vegan Nuggets", "9,99€"],
        ["Vegan Salad", "10,99€"],
        ["Vegan Cachapa", "13,99€"],
        ["Vegan Plate", "13,99€"],
        ["Vegan Prego on a Plate", "13,99€"],
        ["Vegan Pepito", "13,99€"],
        ["Vegan Dessert (Açaí)", "9,99€"],
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Hungry yet?",
      sub: "Dishes, cakes and the atmosphere of the place.",
    },
    about: {
      eyebrow: "Our place",
      title: "Made for staying a little longer.",
      p1: "Niquita Coffee Shop is a café, burger place and bistro in Funchal, where wood, plants and yellow chairs make you feel at home. You come for a coffee and end up staying for the cake.",
      p2: "There is something for everyone: a workday breakfast, a burger on your break, an afternoon dessert and vegan options for those who look for them.",
      quote: "Arrive as a guest. Leave like family.",
      by: "The Niquita team",
    },
    space: {
      eyebrow: "Inside",
      title: "The Niquita space.",
      sub: "Wood, greenery and warm vibes in the heart of Funchal. Tap any photo to expand.",
    },
    ig: {
      eyebrow: "Instagram",
      title: "Follow us and see what's coming out of the kitchen.",
      sub: "New dishes, cakes of the day and the atmosphere of the place.",
      follow: "Follow on Instagram",
      posts: "posts",
      followers: "followers",
      reel: "Watch on Instagram",
    },
    map: {
      eyebrow: "Find us",
      title: "We're in Funchal. Come and see us.",
      sub: "R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal.",
      google: "Google Maps",
      waze: "Waze",
      apple: "Apple Maps",
      call: "Call",
    },
    form: {
      eyebrow: "Book",
      title: "Book in 30 seconds.",
      sub: "Pick what you want, watch the message take shape and send it on WhatsApp. No sign-up.",
      type: "What would you like to do?",
      types: ["Book a table", "Place an order", "Order a cake", "Ask a question"],
      name: "Your name",
      people: "People",
      date: "Date",
      time: "Time",
      pick: "Select",
      where: "Where do you prefer?",
      wheres: ["No preference", "Inside", "Terrace"],
      vegan: "I need a vegan option",
      notes: "Notes (optional)",
      preview: "Your message",
      send: "Send on WhatsApp",
      note: "The message is sent in Portuguese to our team.",
      missing: "Please enter your name to send.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Your questions, answered.",
      items: [
        {
          q: "Where is Niquita Coffee Shop?",
          a: "At R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal, Madeira.",
        },
        {
          q: "What are the opening hours?",
          a: "Monday to Friday 9am to 10pm. Saturday and Sunday 10am to 11pm.",
        },
        {
          q: "How can I book a table?",
          a: "Use the form on this page: your message is prepared and opens in WhatsApp. You can also call us.",
        },
        {
          q: "Do you have vegan options?",
          a: "Yes. We have empanada, arepa, prego, nuggets, salad, cachapa, pepito, a plate and a vegan dessert.",
        },
        {
          q: "Can I order a cake?",
          a: "Message us on WhatsApp with the date and the type of cake and we'll confirm availability.",
        },
        {
          q: "Is there a terrace?",
          a: "[[confirm with the owner]] We have outdoor tables by the entrance.",
        },
      ],
    },
    footer: {
      rights: "All rights reserved.",
      made: "Funchal, Madeira",
      contact: "Contact",
    },
    sticky: { book: "Book", route: "Directions", wa: "WhatsApp" },
  },

  de: {
    meta: {
      title: "Niquita Coffee Shop | Kaffee, Burger & Kuchen in Funchal",
      desc: "Kaffee, Frühstück, Burger, Pepitos, Kuchen und vegane Optionen in Funchal, Madeira. Täglich geöffnet. Reservierung per WhatsApp.",
    },
    nav: {
      menu: "Speisekarte",
      services: "Angebot",
      gallery: "Galerie",
      about: "Unser Haus",
      instagram: "Instagram",
      find: "Anfahrt",
      book: "Reservieren",
    },
    status: { open: "Jetzt geöffnet", closed: "Jetzt geschlossen", until: "bis", opensAt: "öffnet um" },
    hero: {
      eyebrow: "Funchal · Madeira",
      title: "Du kommst für einen Kaffee. Du bleibst für den Kuchen.",
      sub: "Kaffee, Frühstück, Burger, Pepitos, Kuchen und Smoothies in gemütlichem Ambiente aus Holz und Pflanzen. Täglich geöffnet.",
      book: "Tisch reservieren",
      menu: "Speisekarte ansehen",
      scroll: "Scrollen",
    },
    themes: {
      burgers: "Burger",
      breakfast: "Frühstück",
      cakes: "Kuchen",
      smoothies: "Smoothies",
    },
    cards: {
      where: "So finden Sie uns",
      whereText: "R. do Vale da Ajuda 46, Funchal",
      hours: "Öffnungszeiten",
      week: "Mo–Fr 9–22 Uhr",
      weekend: "Sa–So 10–23 Uhr",
      book: "Reservierung & Bestellung",
      bookText: "Schreiben Sie uns per WhatsApp",
    },
    marquee: ["Kaffee", "Burger", "Pepitos", "Kuchen", "Smoothies", "Vegan"],
    services: {
      eyebrow: "Das erwartet dich",
      title: "Ein Haus, viele Gelüste.",
      sub: "Vom ersten Kaffee bis zum letzten Bissen Kuchen.",
      items: [
        {
          k: "breakfast",
          t: "Frühstück & Kaffee",
          d: "Pancakes, Rührei mit Speck, Toasts und Kaffee für einen guten Start in den Tag.",
        },
        {
          k: "burgers",
          t: "Burger & Pepitos",
          d: "Reichlich belegte Burger, Pepitos und Hot Dogs mit Käse und Speck für den großen Hunger.",
        },
        {
          k: "cakes",
          t: "Kuchen & Desserts",
          d: "Cheesecakes, Kuchen und Süßes in der Vitrine. Such dir etwas mit den Augen aus.",
        },
        {
          k: "smoothies",
          t: "Smoothies & Shakes",
          d: "Eiskalte Smoothies und Shakes mit Schokolade, Früchten und Sahne.",
        },
        {
          k: "vegan",
          t: "Vegane Optionen",
          d: "Empanada, Arepa, Prego, Nuggets und ein veganer Teller. Bei uns hat jeder einen Platz am Tisch.",
        },
      ],
    },
    menu: {
      eyebrow: "Speisekarte",
      title: "Was alle bestellen.",
      sub: "Einige Favoriten des Hauses. Die komplette Karte gibt es im Restaurant.",
      favs: "Favoriten",
      vegan: "Vegan",
      veganTitle: "Vegane Karte",
      veganNote: "Richtpreise. Bitte vor Ort bestätigen.",
      extra: "Extra",
      favItems: [
        "Burger",
        "Pancakes mit Eis und Schokolade",
        "Oreo-Cheesecake",
        "Schokoladen-Shake",
        "Pepito",
        "Hot Dog mit Käse und Speck",
      ],
      veganItems: [
        ["Vegane Empanada", "4,99€"],
        ["Vegane Arepa", "8,99€"],
        ["Veganes Prego-Sandwich", "9,99€"],
        ["Vegane Nuggets", "9,99€"],
        ["Veganer Salat", "10,99€"],
        ["Vegane Cachapa", "13,99€"],
        ["Veganer Teller", "13,99€"],
        ["Veganes Prego auf dem Teller", "13,99€"],
        ["Veganes Pepito", "13,99€"],
        ["Veganes Dessert (Açaí)", "9,99€"],
      ],
    },
    gallery: {
      eyebrow: "Galerie",
      title: "Schon Hunger?",
      sub: "Gerichte, Kuchen und die Atmosphäre des Hauses.",
    },
    about: {
      eyebrow: "Unser Haus",
      title: "Gemacht, um noch ein bisschen zu bleiben.",
      p1: "Das Niquita Coffee Shop ist Café, Burger-Restaurant und Bistro in Funchal. Holz, Pflanzen und gelbe Stühle lassen dich sofort wohlfühlen. Du kommst für einen Kaffee und bleibst für den Kuchen.",
      p2: "Hier ist für jeden etwas dabei: das Frühstück vor der Arbeit, der Burger in der Pause, das Dessert am Nachmittag und vegane Optionen für alle, die sie suchen.",
      quote: "Komm als Gast. Geh wie ein Freund.",
      by: "Das Niquita-Team",
    },
    space: {
      eyebrow: "Unser Raum",
      title: "Das Ambiente im Niquita.",
      sub: "Holz, Pflanzen und gute Stimmung mitten in Funchal. Tippe auf ein Foto zum Vergrößern.",
    },
    ig: {
      eyebrow: "Instagram",
      title: "Folge uns und sieh, was aus der Küche kommt.",
      sub: "Neue Gerichte, Kuchen des Tages und die Atmosphäre des Hauses.",
      follow: "Auf Instagram folgen",
      posts: "Beiträge",
      followers: "Follower",
      reel: "Auf Instagram ansehen",
    },
    map: {
      eyebrow: "Anfahrt",
      title: "Wir sind in Funchal. Komm vorbei.",
      sub: "R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal.",
      google: "Google Maps",
      waze: "Waze",
      apple: "Apple Maps",
      call: "Anrufen",
    },
    form: {
      eyebrow: "Reservieren",
      title: "Reservieren in 30 Sekunden.",
      sub: "Wähle aus, sieh zu, wie die Nachricht entsteht, und sende sie per WhatsApp. Ohne Anmeldung.",
      type: "Was möchtest du tun?",
      types: ["Tisch reservieren", "Bestellung aufgeben", "Kuchen bestellen", "Frage stellen"],
      name: "Dein Name",
      people: "Personen",
      date: "Datum",
      time: "Uhrzeit",
      pick: "Auswählen",
      where: "Wo möchtest du sitzen?",
      wheres: ["Egal", "Drinnen", "Terrasse"],
      vegan: "Ich brauche eine vegane Option",
      notes: "Anmerkungen (optional)",
      preview: "Deine Nachricht",
      send: "Per WhatsApp senden",
      note: "Die Nachricht wird auf Portugiesisch an unser Team gesendet.",
      missing: "Bitte gib deinen Namen ein.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Deine Fragen, unsere Antworten.",
      items: [
        {
          q: "Wo befindet sich das Niquita Coffee Shop?",
          a: "In der R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal, Madeira.",
        },
        {
          q: "Wie sind die Öffnungszeiten?",
          a: "Montag bis Freitag 9 bis 22 Uhr. Samstag und Sonntag 10 bis 23 Uhr.",
        },
        {
          q: "Wie kann ich einen Tisch reservieren?",
          a: "Nutze das Formular auf dieser Seite: Die Nachricht wird vorbereitet und öffnet sich in WhatsApp. Du kannst auch anrufen.",
        },
        {
          q: "Gibt es vegane Optionen?",
          a: "Ja. Wir haben Empanada, Arepa, Prego, Nuggets, Salat, Cachapa, Pepito, einen Teller und ein veganes Dessert.",
        },
        {
          q: "Kann ich einen Kuchen bestellen?",
          a: "Schreib uns per WhatsApp mit Datum und Kuchenart, wir bestätigen die Verfügbarkeit.",
        },
        {
          q: "Gibt es eine Terrasse?",
          a: "[[mit dem Inhaber bestätigen]] Wir haben Tische im Freien am Eingang.",
        },
      ],
    },
    footer: {
      rights: "Alle Rechte vorbehalten.",
      made: "Funchal, Madeira",
      contact: "Kontakt",
    },
    sticky: { book: "Reservieren", route: "Anfahrt", wa: "WhatsApp" },
  },

  es: {
    meta: {
      title: "Niquita Coffee Shop | Café, hamburguesas y tartas en Funchal",
      desc: "Café, desayunos, hamburguesas, pepitos, tartas y opciones veganas en Funchal, Madeira. Abierto todos los días. Reserva por WhatsApp.",
    },
    nav: {
      menu: "Carta",
      services: "Servicios",
      gallery: "Galería",
      about: "La casa",
      instagram: "Instagram",
      find: "Cómo llegar",
      book: "Reservar",
    },
    status: { open: "Abierto ahora", closed: "Cerrado ahora", until: "hasta las", opensAt: "abre a las" },
    hero: {
      eyebrow: "Funchal · Madeira",
      title: "Entras por un café. Te quedas por la tarta.",
      sub: "Café, desayunos, hamburguesas, pepitos, tartas y smoothies en un espacio acogedor de madera y plantas. Abierto todos los días.",
      book: "Reservar mesa",
      menu: "Ver la carta",
      scroll: "Desliza",
    },
    themes: {
      burgers: "Hamburguesas",
      breakfast: "Desayunos",
      cakes: "Tartas",
      smoothies: "Smoothies",
    },
    cards: {
      where: "Dónde estamos",
      whereText: "R. do Vale da Ajuda 46, Funchal",
      hours: "Horario",
      week: "Lun–Vie 9h–22h",
      weekend: "Sáb–Dom 10h–23h",
      book: "Reservas y pedidos",
      bookText: "Escríbenos por WhatsApp",
    },
    marquee: ["Café", "Burgers", "Pepitos", "Tartas", "Smoothies", "Vegano"],
    services: {
      eyebrow: "Lo que te espera",
      title: "Una casa, muchos antojos.",
      sub: "Del primer café al último bocado de tarta.",
      items: [
        {
          k: "breakfast",
          t: "Desayunos y café",
          d: "Tortitas, huevos revueltos con bacon, tostadas y café para empezar el día como se debe.",
        },
        {
          k: "burgers",
          t: "Hamburguesas y pepitos",
          d: "Hamburguesas bien rellenas, pepitos y perritos con queso y bacon para cuando llegas con hambre.",
        },
        {
          k: "cakes",
          t: "Tartas y postres",
          d: "Cheesecakes, tartas y dulces en la vitrina. Elige con los ojos.",
        },
        {
          k: "smoothies",
          t: "Smoothies y batidos",
          d: "Smoothies y batidos helados, con chocolate, fruta y nata.",
        },
        {
          k: "vegan",
          t: "Opciones veganas",
          d: "Empanada, arepa, prego, nuggets y plato vegano. Nadie se queda fuera de la mesa.",
        },
      ],
    },
    menu: {
      eyebrow: "Carta",
      title: "Lo que todos piden.",
      sub: "Algunos favoritos de la casa. La carta completa está en el local.",
      favs: "Favoritos",
      vegan: "Vegano",
      veganTitle: "Carta vegana",
      veganNote: "Precios orientativos. Confírmalos en el local.",
      extra: "Extra",
      favItems: [
        "Hamburguesa",
        "Tortitas con helado y chocolate",
        "Cheesecake de Oreo",
        "Batido de chocolate",
        "Pepito",
        "Perrito con queso y bacon",
      ],
      veganItems: [
        ["Empanada Vegana", "4,99€"],
        ["Arepa Vegana", "8,99€"],
        ["Prego Vegano", "9,99€"],
        ["Nuggets Veganos", "9,99€"],
        ["Ensalada Vegana", "10,99€"],
        ["Cachapa Vegana", "13,99€"],
        ["Plato Vegano", "13,99€"],
        ["Prego al Plato Vegano", "13,99€"],
        ["Pepito Vegano", "13,99€"],
        ["Postre Vegano (Açaí)", "9,99€"],
      ],
    },
    gallery: {
      eyebrow: "Galería",
      title: "¿Ya tienes hambre?",
      sub: "Platos, tartas y el ambiente de la casa.",
    },
    about: {
      eyebrow: "La casa",
      title: "Hecho para quedarte un ratito más.",
      p1: "Niquita Coffee Shop es un café, hamburguesería y bistró en Funchal, donde la madera, las plantas y las sillas amarillas te hacen sentir como en casa. Vienes por un café y te quedas por la tarta.",
      p2: "Aquí cabe de todo: el desayuno de quien va a trabajar, la hamburguesa de la pausa, el postre de la tarde y opciones veganas para quien las busca.",
      quote: "Llega como cliente. Sal como de la casa.",
      by: "El equipo de Niquita",
    },
    space: {
      eyebrow: "Nuestro local",
      title: "El espacio de Niquita.",
      sub: "Madera, plantas y buena energía en el corazón de Funchal. Toca una foto para ampliar.",
    },
    ig: {
      eyebrow: "Instagram",
      title: "Síguenos y mira lo que sale de la cocina.",
      sub: "Platos nuevos, tartas del día y el ambiente de la casa.",
      follow: "Seguir en Instagram",
      posts: "publicaciones",
      followers: "seguidores",
      reel: "Ver en Instagram",
    },
    map: {
      eyebrow: "Cómo llegar",
      title: "Estamos en Funchal. Ven a vernos.",
      sub: "R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal.",
      google: "Google Maps",
      waze: "Waze",
      apple: "Apple Maps",
      call: "Llamar",
    },
    form: {
      eyebrow: "Reservar",
      title: "Reserva en 30 segundos.",
      sub: "Elige lo que quieres, mira cómo se forma el mensaje y envíalo por WhatsApp. Sin registros.",
      type: "¿Qué quieres hacer?",
      types: ["Reservar mesa", "Hacer un pedido", "Encargar una tarta", "Hacer una pregunta"],
      name: "Tu nombre",
      people: "Personas",
      date: "Fecha",
      time: "Hora",
      pick: "Elige",
      where: "¿Dónde prefieres?",
      wheres: ["Indiferente", "Interior", "Terraza"],
      vegan: "Necesito opción vegana",
      notes: "Notas (opcional)",
      preview: "Tu mensaje",
      send: "Enviar por WhatsApp",
      note: "El mensaje se envía en portugués al equipo.",
      missing: "Escribe tu nombre para enviar.",
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Resuelve tus dudas.",
      items: [
        {
          q: "¿Dónde está Niquita Coffee Shop?",
          a: "En R. do Vale da Ajuda 46, Edf. Jardim Fórum Plaza, 9000-116 Funchal, Madeira.",
        },
        {
          q: "¿Cuál es el horario?",
          a: "De lunes a viernes de 9h a 22h. Sábado y domingo de 10h a 23h.",
        },
        {
          q: "¿Cómo puedo reservar mesa?",
          a: "Usa el formulario de esta página: el mensaje queda listo y se abre en WhatsApp. También puedes llamar.",
        },
        {
          q: "¿Tienen opciones veganas?",
          a: "Sí. Tenemos empanada, arepa, prego, nuggets, ensalada, cachapa, pepito, plato y postre vegano.",
        },
        {
          q: "¿Puedo encargar una tarta?",
          a: "Escríbenos por WhatsApp con la fecha y el tipo de tarta y confirmamos la disponibilidad.",
        },
        {
          q: "¿Hay terraza?",
          a: "[[confirmar con el dueño]] Tenemos mesas en el exterior, junto a la entrada.",
        },
      ],
    },
    footer: {
      rights: "Todos los derechos reservados.",
      made: "Funchal, Madeira",
      contact: "Contacto",
    },
    sticky: { book: "Reservar", route: "Cómo llegar", wa: "WhatsApp" },
  },
} as const;
