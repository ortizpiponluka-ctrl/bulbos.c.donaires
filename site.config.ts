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
  categories: ["Todos", "Tulipanes", "Dalias", "Flor de lis", "Gladiolos", "Lilium", "Nardos", "Peonías", "Narcisos"],
  products: [
    { id: "tulipanes", name: "Tulipanes", category: "Tulipanes", price: 1000, unit: "cada bulbo", image: "/catalogo/tulipanes.jpg", badge: "Fin de temporada", description: "Ofertas por cantidad: 7 bulbos por $5.000 o 15 bulbos por $10.000.", planting: "Consultar", light: "Consultar" },
    { id: "dalias", name: "Dalias", category: "Dalias", price: 1000, unit: "cada bulbo", image: "/catalogo/dalias.jpg", description: "Disponibles en rojo, morado, fucsia con amarillo y rojo con blanco.", planting: "Consultar", light: "Consultar", colors: ["Rojo", "Morado", "Fucsia con amarillo", "Rojo con blanco"] },
    { id: "flor-de-lis", name: "Flor de lis", category: "Flor de lis", price: 4800, unit: "la unidad", image: "/catalogo/flor-de-lis.jpg", description: "Rizomas seleccionados. Consulta disponibilidad antes de confirmar tu pedido.", planting: "Consultar", light: "Consultar" },
    { id: "gladiolos", name: "Gladiolos", category: "Gladiolos", price: 650, unit: "cada bulbo", image: "/catalogo/gladiolos.jpg", badge: "2 por $1.000", description: "Variedades: Princes Margareth, Green Star, Red Balance y Ovatie.", planting: "Consultar", light: "Consultar", colors: ["Princes Margareth", "Green Star", "Red Balance", "Ovatie"] },
    { id: "lilium-la-dobles", name: "Lilium LA dobles fragantes", category: "Lilium", price: 1500, unit: "cada bulbo", image: "/catalogo/lilium-dobles.jpg", badge: "4 por $5.000", description: "Lilium dobles fragantes disponibles en rosado y blanco.", planting: "Consultar", light: "Consultar", colors: ["Rosado", "Blanco"] },
    { id: "lilium-la-sencillos", name: "Lilium LA sencillos fragantes", category: "Lilium", price: 1000, unit: "cada bulbo", image: "/catalogo/lilium-sencillos.jpg", badge: "6 por $5.000", description: "Lilium sencillos fragantes disponibles en blanco y rosado.", planting: "Consultar", light: "Consultar", colors: ["Blanco", "Rosado"] },
    { id: "nardos", name: "Polianthes fragantes · Nardos", category: "Nardos", price: 6500, unit: "la malla", image: "/catalogo/nardos.jpg", badge: "Fragantes", description: "Polianthes tuberosa, conocidas comúnmente como nardos.", planting: "Consultar", light: "Consultar" },
    { id: "peonias", name: "Peonías", category: "Peonías", price: 15000, unit: "cada rizoma", image: "/catalogo/peonias.jpg", description: "Rizomas disponibles en rosado, blanco y fucsia.", planting: "Consultar", light: "Consultar", colors: ["Rosado", "Blanco", "Fucsia"] },
    { id: "narcisos", name: "Narcisos", category: "Narcisos", price: 1000, unit: "cada bulbo", image: "/catalogo/narcisos.jpg", badge: "2 por $1.500", description: "Diferentes variedades en oferta por término de temporada.", planting: "Consultar", light: "Consultar" },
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
