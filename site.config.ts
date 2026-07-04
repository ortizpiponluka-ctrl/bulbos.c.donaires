export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  badge?: string;
  description: string;
  planting: string;
  light: string;
  stock?: number;
  compareAtPrice?: number;
  colors?: string[];
  isActive?: boolean;
  sortOrder?: number;
};

export const siteConfig = {
  name: "Bulbos C. Donaire",
  shortName: "C. Donaire",
  legalName: "Bulbos C. Donaire",
  logo: "/brand/logo.jpg",
  description: "Bulbos de flores seleccionados y plantas para llenar de vida tu jardín. Venta y orientación personalizada en Santiago de Chile.",
  url: "https://bulbos-c-donaire.vercel.app",
  locale: "es_CL",
  country: "Chile",
  city: "Santiago",
  colors: {
    ink: "#252D1C",
    cream: "#F5F0E5",
    olive: "#3D4A2F",
    wine: "#7B2738",
    sage: "#A9B59A",
    gold: "#C79A58",
  },
  contact: {
    whatsapp: "56993538387",
    whatsappDisplay: "+56 9 9353 8387",
    instagram: "https://www.instagram.com/bulbos.c.donaire/",
    instagramHandle: "@bulbos.c.donaire",
    email: "contacto@bulboscdonaire.cl",
    address: "Víctor Manuel 2210, local 40B",
    city: "Santiago, Chile",
    hours: "Lunes a sábado · 10:00 a 18:00",
  },
  announcement: "Stock de temporada · Consulta disponibilidad antes de visitar",
  navigation: [
    { label: "Catálogo", href: "#catalogo" },
    { label: "Cómo plantar", href: "#como-funciona" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  hero: {
    eyebrow: "Colección de temporada · Santiago",
    title: "La próxima floración empieza hoy.",
    text: "Bulbos seleccionados, orientación sencilla y el acompañamiento que necesitas para ver tu jardín florecer.",
    primaryCta: "Ver bulbos disponibles",
    secondaryCta: "Pedir orientación",
    image: "/images/hero-tulipanes.png",
    imageAlt: "Tulipanes en tonos vino, rosa y crema floreciendo en un jardín",
  },
  benefits: [
    { title: "Selección cuidada", text: "Bulbos firmes y escogidos para darte una mejor experiencia de cultivo.", icon: "Sprout" },
    { title: "Te orientamos", text: "Resolvemos tus dudas por WhatsApp antes y después de tu compra.", icon: "MessagesSquare" },
    { title: "Retiro sencillo", text: "Coordina tu pedido y retíralo en nuestro local de Santiago.", icon: "MapPin" },
    { title: "Compra directa", text: "Sin formularios complejos: arma tu pedido y confírmalo con una persona.", icon: "ShieldCheck" },
  ],
  categories: ["Todos", "Tulipanes", "Amarilis", "Lirios", "Otros bulbos"],
  products: [
    { id: "tulipan-saigon", name: "Tulipán Saigón Doble", category: "Tulipanes", price: 6990, unit: "pack de bulbos", image: "/instagram/saigon-doble.webp", badge: "Favorito", description: "Flor doble de tono púrpura intenso, ideal para macetas y bordes protagonistas.", planting: "Otoño–invierno", light: "Sol suave" },
    { id: "mix-tulipanes", name: "Mix de tulipanes", category: "Tulipanes", price: 7990, unit: "pack surtido", image: "/images/hero-tulipanes.png", badge: "De temporada", description: "Una combinación armónica de colores para una floración abundante y variada.", planting: "Otoño–invierno", light: "Sol a semisombra" },
    { id: "amarilis-bicolor", name: "Amarilis bicolor", category: "Amarilis", price: 10990, unit: "bulbo seleccionado", image: "/images/amarillis.png", badge: "Gran floración", description: "Bulbo de gran calibre, apreciado por sus tallos altos y flores espectaculares.", planting: "Primavera", light: "Luz abundante" },
    { id: "lirio-blanco", name: "Lirio blanco doble", category: "Lirios", price: 7490, unit: "pack de bulbos", image: "/instagram/lirio-blanco.webp", description: "Flores blancas de gran presencia y perfume delicado para espacios luminosos.", planting: "Otoño–primavera", light: "Sol a semisombra" },
    { id: "ixias", name: "Ixias surtidas", category: "Otros bulbos", price: 5490, unit: "pack de bulbos", image: "/instagram/ixias.webp", description: "Espigas alegres y coloridas, fáciles de combinar en jardineras y macizos.", planting: "Otoño", light: "Pleno sol" },
    { id: "kit-inicio", name: "Kit primera floración", category: "Otros bulbos", price: 14990, unit: "kit completo", image: "/images/bulbos-mesa.png", badge: "Ideal para comenzar", description: "Selección de bulbos, guía básica y recomendación de cultivo para partir sin dudas.", planting: "Según variedad", light: "Incluye orientación" },
  ] satisfies Product[],
  about: {
    eyebrow: "Cultivar también es esperar",
    title: "Cada bulbo guarda una promesa.",
    text: "En Bulbos C. Donaire creemos que todo nacimiento es vida y, con él, todo cambia. Seleccionamos bulbos y compartimos nuestra experiencia para que más personas disfruten el proceso completo: elegir, plantar, cuidar y finalmente ver florecer.",
    image: "/images/bulbos-mesa.png",
    stats: [
      { value: "+11 mil", label: "personas en nuestra comunidad" },
      { value: "Atención real", label: "antes y después de comprar" },
      { value: "Santiago", label: "retiro en Víctor Manuel" },
    ],
  },
  steps: [
    { number: "01", title: "Elige", text: "Revisa las variedades y agrega a tu pedido las que más te gusten." },
    { number: "02", title: "Consulta", text: "Te llevamos a WhatsApp con el pedido escrito para confirmar stock y resolver dudas." },
    { number: "03", title: "Coordina", text: "Acordamos retiro, pago y los detalles de cada variedad directamente contigo." },
    { number: "04", title: "Planta", text: "Sigue nuestras indicaciones y disfruta el proceso hasta la floración." },
  ],
  testimonials: [
    { quote: "Me explicaron con paciencia cuándo plantar y cómo regar. Fue mucho más fácil de lo que imaginaba.", name: "María Elena", detail: "Clienta · Santiago" },
    { quote: "Los bulbos llegaron firmes y la orientación por WhatsApp marcó la diferencia. Volveré por otra variedad.", name: "Patricia R.", detail: "Aficionada a la jardinería" },
    { quote: "Armé una jardinera completa y me ayudaron a combinar colores y fechas de floración.", name: "Carlos M.", detail: "Cliente habitual" },
  ],
  faqs: [
    { question: "¿Cómo sé qué bulbos están disponibles?", answer: "El stock cambia según la temporada. Agrega tus favoritos al pedido y confírmalos por WhatsApp; te responderemos con disponibilidad actualizada." },
    { question: "¿Hacen envíos?", answer: "La modalidad y cobertura se coordinan según el pedido. También puedes retirar en Víctor Manuel 2210, local 40B, Santiago." },
    { question: "¿Qué medios de pago aceptan?", answer: "Los medios disponibles se confirman al coordinar tu compra. La arquitectura del sitio está preparada para integrar Mercado Pago más adelante." },
    { question: "Nunca he plantado bulbos, ¿me pueden ayudar?", answer: "Por supuesto. Te orientamos para elegir una variedad adecuada y te indicamos profundidad, luz y riego de manera sencilla." },
    { question: "¿Cuándo van a florecer?", answer: "Depende de la variedad, el momento de plantación y las condiciones del lugar. En cada producto indicamos la época sugerida y por WhatsApp afinamos la recomendación." },
    { question: "¿Puedo comprar para regalo?", answer: "Sí. Podemos ayudarte a elegir una opción adecuada para alguien que recién comienza o ya disfruta de la jardinería." },
  ],
  contactSection: {
    eyebrow: "Conversemos",
    title: "¿No sabes cuál elegir?",
    text: "Cuéntanos dónde quieres plantar y cuánta luz recibe el lugar. Te ayudamos a encontrar una buena alternativa.",
  },
  integrations: {
    shopifyDomain: "",
    mercadoPagoPublicKey: "",
    metaPixelId: "",
    googleAnalyticsId: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
