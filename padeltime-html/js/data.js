/* =========================================================
   data.js — të dhënat e përbashkëta (fushat, çmimet, FAQ)
   dhe funksione ndihmëse. Ngarkohet para skripteve të faqeve.
   ========================================================= */
window.PT = (function () {
  "use strict";

  var courts = [
    {
      slug: "fusha-panoramike",
      name: "Fusha Panoramike",
      type: "E brendshme",
      surface: "Bar artificial blu",
      walls: "Xham i plotë 360°",
      price: 24,
      players: 4,
      image: "images/fusha1.png",
      short: "Muret prej xhami pa kolona — shikueshmëri e plotë për lojtarët dhe publikun.",
      features: ["Ndriçim LED pa reflektim", "Ajër i kondicionuar", "Tribunë për 40 persona"]
    },
    {
      slug: "fusha-arena",
      name: "Fusha Arena",
      type: "E brendshme",
      surface: "Bar artificial me rërë",
      walls: "Xham + rrjetë metalike",
      price: 20,
      players: 4,
      image: "images/mainimg.png",
      short: "Fusha jonë kryesore për ndeshje të shpejta dhe turne në mbrëmje.",
      features: ["Tabelë elektronike rezultati", "Ndriçim profesional", "Dhoma zhveshjeje pranë"]
    },
    {
      slug: "fusha-perendimi",
      name: "Fusha Perëndimi",
      type: "E jashtme",
      surface: "Bar artificial blu",
      walls: "Xham i temperuar",
      price: 16,
      players: 4,
      image: "images/fusha2.png",
      short: "Lojë në ajër të pastër, me pamje nga malet dhe perëndimin e diellit.",
      features: ["Hapur nga prilli në tetor", "Ndriçim për lojë natën", "Pranë kafenesë"]
    }
  ];

  var plans = [
    { name: "Mëngjes (08:00–16:00)", hour: 16, ninety: 22, member: "-20%" },
    { name: "Mbrëmje (16:00–23:00)", hour: 22, ninety: 30, member: "-15%" },
    { name: "Fundjavë", hour: 24, ninety: 33, member: "-10%" },
    { name: "Qira raketash", hour: 3, ninety: 4, member: "Falas" }
  ];

  var faqs = [
    { q: "Sa lojtarë nevojiten për një ndeshje padeli?", a: "Padeli luhet zakonisht dyshe: 2 kundër 2, pra 4 lojtarë në fushë." },
    { q: "A mund të anuloj rezervimin?", a: "Po, deri në 24 orë përpara orarit të rezervuar, pa asnjë kosto." },
    { q: "A duhet të kem raketën time?", a: "Jo. Raketat dhe topat mund t'i marrësh me qira në recepsion." },
    { q: "A ka mësime për fillestarë?", a: "Po, trajnerët tanë ofrojnë seanca hyrëse për individë dhe grupe." }
  ];

  var hours = ["08:00", "09:30", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30", "20:00", "21:30"];

  // Formatim datash në shqip (pa u varur nga mbështetja e shfletuesit për "sq-AL").
  var DAYS = ["e diel", "e hënë", "e martë", "e mërkurë", "e enjte", "e premte", "e shtunë"];
  var MONTHS = ["janar", "shkurt", "mars", "prill", "maj", "qershor", "korrik", "gusht", "shtator", "tetor", "nëntor", "dhjetor"];

  function sqDate(d, withYear) {
    return DAYS[d.getDay()] + ", " + d.getDate() + " " + MONTHS[d.getMonth()] + (withYear ? " " + d.getFullYear() : "");
  }

  function euro(n) { return "€" + n.toFixed(2); }

  // Escape i tekstit që vjen nga përdoruesi (parandalon XSS kur e shtojmë si HTML).
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function findCourt(slug) {
    for (var i = 0; i < courts.length; i++) if (courts[i].slug === slug) return courts[i];
    return null;
  }

  // Lexon të dhëna nga localStorage pa u rrëzuar nëse JSON-i është i prishur.
  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ruajtja nuk është e disponueshme */ }
  }

  return { courts: courts, plans: plans, faqs: faqs, hours: hours, sqDate: sqDate, euro: euro, esc: esc, findCourt: findCourt, load: load, save: save };
})();
