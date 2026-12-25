// Të dhënat e fushave (demo). Fotot ndodhen në public/images.
export const courts = [
  {
    slug: "fusha-panoramike",
    name: "Fusha Panoramike",
    type: "E brendshme",
    price: 24,
    image: "/images/fusha1.png",
    short: "Muret prej xhami pa kolona — shikueshmëri e plotë për lojtarët dhe publikun.",
  },
  {
    slug: "fusha-arena",
    name: "Fusha Arena",
    type: "E brendshme",
    price: 20,
    image: "/images/mainimg.png",
    short: "Fusha jonë kryesore për ndeshje të shpejta dhe turne në mbrëmje.",
  },
  {
    slug: "fusha-perendimi",
    name: "Fusha Perëndimi",
    type: "E jashtme",
    price: 16,
    image: "/images/fusha2.png",
    short: "Lojë në ajër të pastër, me pamje nga malet dhe perëndimin e diellit.",
  },
];

export const FILTERS = ["Të gjitha", "E brendshme", "E jashtme"];

export const SORT_OPTIONS = [
  { value: "asc", label: "Çmimi: ulët→lartë" },
  { value: "desc", label: "Çmimi: lartë→ulët" },
];

export const NAV_LINKS = ["Kryefaqja", "Fushat", "Çmimet", "Kontakt"];
