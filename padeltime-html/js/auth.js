/* =========================================================
   auth.js — llogaritë, sesioni, anëtarësimi dhe zbritjet.
   DEMO pa server: gjithçka ruhet në localStorage, pra nuk
   është siguri e vërtetë.
   ========================================================= */
(function () {
  "use strict";
  var USERS = "padeltime-users", SESSION = "padeltime-session", BOOKINGS = "padeltime-bookings";

  function mail(s) { return $.trim(s).toLowerCase(); }
  function users() { return PT.load(USERS); }
  function session() { try { return localStorage.getItem(SESSION); } catch (e) { return null; } }
  function setSession(id) {
    try { if (id) localStorage.setItem(SESSION, id); else localStorage.removeItem(SESSION); } catch (e) {}
  }
  function current() {
    var id = session();
    return $.grep(users(), function (u) { return u.id === id; })[0] || null;
  }
  function byEmail(email) { return $.grep(users(), function (u) { return u.email === mail(email); })[0] || null; }

  function update(changes) {
    var id = session();
    PT.save(USERS, $.map(users(), function (u) { return u.id === id ? $.extend(u, changes) : u; }));
  }
  // Rezervimet e bëra si vizitor me të njëjtin email i kalojnë llogarisë
  function claim(u) {
    PT.save(BOOKINGS, $.map(PT.load(BOOKINGS), function (b) {
      if (!b.userId && mail(b.email || "") === u.email) b.userId = u.id;
      return b;
    }));
  }

  // Secili funksion kthen tekstin e gabimit, ose "" kur ka sukses
  function register(name, email, phone, password) {
    if (byEmail(email)) return "Ky email është i regjistruar. Provo të hysh.";
    var u = { id: "u" + Date.now().toString(36), name: $.trim(name), email: mail(email), phone: $.trim(phone), pass: password, member: false };
    var all = users(); all.push(u); PT.save(USERS, all);
    setSession(u.id); claim(u);
    return current() ? "" : "Shfletuesi nuk po lejon ruajtjen e të dhënave.";
  }
  function login(email, password) {
    var u = byEmail(email);
    if (!u || u.pass !== password) return "Email ose fjalëkalim i gabuar.";
    setSession(u.id); claim(u);
    return "";
  }
  function saveProfile(name, email, phone) {
    var other = byEmail(email);
    if (other && other.id !== session()) return "Ky email përdoret nga një llogari tjetër.";
    update({ name: $.trim(name), email: mail(email), phone: $.trim(phone) });
    return "";
  }
  function changePassword(oldPass, newPass) {
    var u = current();
    if (!u || u.pass !== oldPass) return "Fjalëkalimi aktual nuk është i saktë.";
    update({ pass: newPass });
    return "";
  }
  function resetPassword(email, newPass) {
  var found = byEmail(email);
  if (!found) return "Nuk ka llogari me këtë email.";
  PT.save(USERS, $.map(users(), function (u) {
    return u.id === found.id ? $.extend(u, { pass: newPass }) : u;
  }));
  return "";}


  // Zbritja si numër (0.2 = 20%), e lexuar nga tabela e çmimeve në data.js
  function rate(planIndex) { return Math.abs(parseInt(PT.plans[planIndex].member, 10)) / 100; }
  // Fundjava ka përparësi; përndryshe vendos ora e fillimit
  function planFor(date, time) {
    if (date.getDay() === 0 || date.getDay() === 6) return 2;
    return parseInt(time, 10) < 16 ? 0 : 1;
  }

  PT.auth = {
    resetPassword: resetPassword,
    current: current, register: register, login: login, saveProfile: saveProfile, changePassword: changePassword,
    logout: function () { setSession(null); },
    setMember: function (on) { update({ member: on }); },
    rate: rate, planFor: planFor,
    
  };

  // ----- Linku "Hyr" / "Llogaria" në header dhe menunë mobile -----
  $(function () {
    var u = current();
    var label = u ? u.name.split(" ")[0] : "Hyr";
    var on = /llogaria\.html$/.test(location.pathname) ? " is-active" : "";
    $("<a>", { "class": "nav__account" + on, href: "llogaria.html", text: label, title: u ? "Llogaria ime" : "Hyr ose regjistrohu" })
      .prependTo(".nav__actions");
    $("<li>").append($("<a>", { "class": "mobile-menu__link" + on, href: "llogaria.html", text: u ? "Llogaria ime" : "Hyr / Regjistrohu" }))
      .appendTo(".mobile-menu__list");
  });
})();


