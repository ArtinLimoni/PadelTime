/* =========================================================
   booking.js — faqja "Rezervo": zgjedhja e fushës/ditës/orës,
   validimi, përmbledhja live dhe lista e rezervimeve (localStorage)
   ========================================================= */
$(function () {
  "use strict";

  var STORE = "padeltime-bookings";
  var courts = PT.courts;
  var hours = PT.hours;

  // ---------- Funksione ndihmëse ----------
  function toMin(t) { var p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fromMin(n) { return pad(Math.floor(n / 60) % 24) + ":" + pad(n % 60); }
  function capitalize(s) {
    return $.map($.trim(s).split(/\s+/), function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(" ");
  }
  function makeCode() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", out = "PT-";
    for (var i = 0; i < 6; i++) out += chars.charAt(Math.floor(Math.random() * 32));
    return out;
  }
  // Orare të zëna: rezervimet reale + disa të simuluara (demo)
  function isDemo(di, si) {
    var d = days[di];
    return (Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) + si) % 4 === 0;
  }
  // A mbivendoset intervali [fillimi, fillimi + kohëzgjatja) me një orar të zënë?
  function overlaps(courtSlug, di, start, duration) {
    var end = start + duration;
    var court = PT.findCourt(courtSlug) || courts[0];
    var date = PT.sqDate(days[di], true);
    var real = $.grep(PT.load(STORE), function (b) {
      if (b.court !== court.name || b.date !== date) return false;
      var r = b.range.split(" – ");
      return start < toMin(r[1]) && end > toMin(r[0]);
    }).length > 0;
    var demo = $.grep(hours, function (h, si) {
      return isDemo(di, si) && start < toMin(h) + 90 && end > toMin(h);
    }).length > 0;
    return real || demo;
  }
  // "taken" = vetë ora është e zënë; "short" = s'ka vend për kohëzgjatjen e zgjedhur
  function slotState(t) {
    var start = toMin(t);
    if (isPast(form.day, t)) return "past";
    if (overlaps(form.court, form.day, start, 1)) return "taken";
    if (start + form.duration > 23 * 60 || overlaps(form.court, form.day, start, form.duration)) return "short";
    return "";
  }
  function dropTime() { if (form.time && slotState(form.time)) form.time = ""; }
  function isPast(di, t) {
    if (di !== 0) return false;
    var n = new Date();
    return toMin(t) <= n.getHours() * 60 + n.getMinutes();
  }

  // ---------- Gjendja ----------
  var params = new URLSearchParams(window.location.search);
  var pre = PT.findCourt(params.get("fusha")) ? params.get("fusha") : courts[0].slug;

  function emptyForm() {
    return { court: pre, day: 0, duration: 90, time: "", name: "", email: "", phone: "", players: "4", rackets: "0", note: "", rules: false };
  }

  var form = emptyForm();
  var errors = {};
  var bookings = PT.load(STORE);
  var days = [];
  for (var i = 0; i < 7; i++) {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + i);
    days.push(d);
  }

  function currentCourt() { return PT.findCourt(form.court) || courts[0]; }
  // Çmimi: fusha minus zbritja e anëtarit, plus raketat (falas për anëtarët)
  var RACKET = { 60: 3, 90: 4, 120: 6 };
  function quote() {
    var user = PT.auth.current(), member = !!(user && user.member);
    var base = currentCourt().price * form.duration / 60;
    var rate = member && form.time ? PT.auth.rate(PT.auth.planFor(days[form.day], form.time)) : 0;
    var rackets = member ? 0 : Number(form.rackets) * RACKET[form.duration];
    return { member: member, rate: rate, discount: base * rate, rackets: rackets, total: base * (1 - rate) + rackets };
  }
  function rangeNow() { return form.time ? form.time + " – " + fromMin(toMin(form.time) + form.duration) : "—"; }

  // ---------- Validimi ----------
  function validate(f) {
    var e = {};
    var name = $.trim(f.name);
    if (!PT.findCourt(f.court)) e.court = "Zgjidh një fushë.";
    if (!f.time) e.time = "Zgjidh një orar.";
    else {
      if (slotState(f.time)) e.time = "Ky orar sapo u zu. Zgjidh një tjetër.";
    }
    if (name.length < 3) e.name = "Emri duhet të ketë të paktën 3 shkronja.";
    else if (!/^[A-Za-zËëÇç\s'-]+$/.test(name)) e.name = "Emri lejon vetëm shkronja.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($.trim(f.email))) e.email = "Shkruaj një email të vlefshëm.";
    if (!/^\+?[0-9\s]{8,15}$/.test($.trim(f.phone))) e.phone = "Numër telefoni i pavlefshëm (8–15 shifra).";
    if (f.note.length > 200) e.note = "Shënimi nuk mund të kalojë 200 karaktere.";
    if (!f.rules) e.rules = "Duhet të pranosh rregullat e qendrës.";
    return e;
  }

  function showError(key, text) {
    var $err = $("#" + key + "-err");
    var $input = $("#" + key);
    if (text) {
      errors[key] = text;
      $err.text(text).prop("hidden", false);
      $input.addClass("has-error").attr({ "aria-invalid": "true", "aria-describedby": key + "-err" });
    } else {
      delete errors[key];
      $err.prop("hidden", true).text("");
      $input.removeClass("has-error").attr("aria-invalid", "false").removeAttr("aria-describedby");
    }
  }

  // Ndryshon një vlerë të formularit dhe heq gabimin e asaj fushe
  function set(key, value) {
    form[key] = value;
    if (errors[key]) showError(key, "");
  }

  // ---------- Vizatimi i pjesëve dinamike ----------
  function renderCourts() {
    $("#court-options").html($.map(courts, function (c) {
      var on = form.court === c.slug;
      return (
        '<label class="tile tile--label' + (on ? " is-on" : "") + '">' +
          '<input type="radio" name="court" class="sr-only" value="' + c.slug + '"' + (on ? ' id="court" checked' : "") + ">" +
          '<span class="tile__name">' + c.name + "</span>" +
          '<span class="tile__meta">' + c.type + " · €" + c.price + "/orë</span>" +
        "</label>"
      );
    }).join(""));
  }

  function renderDays() {
    $("#day-options").html($.map(days, function (d, i) {
      var weekday = i === 0 ? "Sot" : d.toLocaleDateString("sq-AL", { weekday: "short" });
      return (
        '<button type="button" class="tile day' + (form.day === i ? " is-on" : "") + '" data-day="' + i + '" aria-pressed="' + (form.day === i) + '">' +
          '<span class="day__w">' + weekday + "</span>" +
          '<span class="day__d">' + d.getDate() + "</span>" +
          '<span class="day__m">' + d.toLocaleDateString("sq-AL", { month: "short" }) + "</span>" +
        "</button>"
      );
    }).join(""));
  }

  function renderDurations() {
    $("#duration-options").html($.map([60, 90, 120], function (m) {
      return '<button type="button" class="tile duration' + (form.duration === m ? " is-on" : "") + '" data-duration="' + m + '" aria-pressed="' + (form.duration === m) + '">' + m + " min</button>";
    }).join(""));
  }

  function renderTimes() {
    $("#time-options").html($.map(hours, function (t, si) {
      var state = slotState(t), off = state !== "";
      return (
        '<button type="button" class="tile time' + (off ? " is-off" : form.time === t ? " is-on" : "") + '"' +
          (si === 0 ? ' id="time"' : "") + (off ? " disabled" : "") + ' data-time="' + t + '" aria-pressed="' + (form.time === t) + '">' +
          '<span class="time__t">' + t + "</span>" +
          (state === "taken" ? '<span class="time__taken">E zënë</span>' : state === "short" ? '<span class="time__taken">S\'mjafton</span>' : "") +
        "</button>"
      );
    }).join(""));
  }

  function renderRackets() {
    var user = PT.auth.current();
    $("#rent-price").text(user && user.member ? "Falas për anëtarët" :
      PT.euro(RACKET[form.duration]) + " për raketë (" + form.duration + " min)");
    $("#racket-options").html($.map(["0", "1", "2", "3", "4"], function (n) {
      var on = form.rackets === n;
      return '<button type="button" class="tile' + (on ? " is-on" : "") + '" data-rackets="' + n + '" aria-pressed="' + on + '">' + (n === "0" ? "Pa raketa" : n) + "</button>";
    }).join(""));
  }

  function renderSummary() {
    var court = currentCourt();
    var q = quote();
    var rows = [
      ["Fusha", court.name],
      ["Data", PT.sqDate(days[form.day], true)],
      ["Orari", rangeNow()],
      ["Kohëzgjatja", form.duration + " min"],
      ["Lojtarë", form.players],
      ["Raketa", form.rackets === "0" ? "—" : form.rackets + (q.member ? " (falas)" : " · " + PT.euro(q.rackets))],
      ["Zbritja e anëtarit", !q.member ? "—" : q.rate ? "-" + Math.round(q.rate * 100) + "% (-" + PT.euro(q.discount) + ")" : "zgjidh orën"],
      ["Emri", $.trim(form.name) ? capitalize(form.name) : "—"]
    ];
    $("#summary-rows").html($.map(rows, function (r) {
      return "<div><dt>" + r[0] + "</dt><dd>" + PT.esc(r[1]) + "</dd></div>";
    }).join(""));
    $("#summary-total").text(PT.euro(q.total));
    $("#summary-per").text(PT.euro(q.total / Number(form.players)) + " për lojtar");
  }

  function renderBookings() {
    var user = PT.auth.current();
    var mine = $.grep(bookings, function (b) { return user ? b.userId === user.id : !b.userId; });
    $("#bookings").prop("hidden", mine.length === 0);
    $("#bookings-list").html($.map(mine, function (b) {
      return (
        "<li>" +
          '<span class="bookings__code">' + PT.esc(b.code) + "</span>" +
          '<span class="bookings__info">' + PT.esc(b.court) + " · " + PT.esc(b.date) + " · " + PT.esc(b.range) + (Number(b.rackets) ? " · " + PT.esc(b.rackets) + " raketa" : "") + "</span>" +
          '<span class="bookings__price">' + PT.esc(b.price) + "</span>" +
          '<button type="button" class="bookings__cancel" data-code="' + PT.esc(b.code) + '">Anulo</button>' +
        "</li>"
      );
    }).join(""));
  }

  function renderAll() {
    renderCourts(); renderDays(); renderDurations(); renderTimes(); renderRackets(); renderSummary(); renderBookings();
  }

  // ---------- Ngjarjet ----------
  $("#court-options").on("change", "input", function () {
    set("court", this.value);
    dropTime(); renderCourts(); renderTimes(); renderSummary();
  });

  $("#day-options").on("click", "button", function () {
    set("day", Number($(this).data("day")));
    set("time", "");
    renderDays(); renderTimes(); renderSummary();
  });

  $("#duration-options").on("click", "button", function () {
    set("duration", Number($(this).data("duration")));
    dropTime(); renderDurations(); renderRackets(); renderTimes(); renderSummary();
  });

  $("#time-options").on("click", "button", function () {
    set("time", String($(this).data("time")));
    renderTimes(); renderSummary();
  });

  $("#racket-options").on("click", "button", function () {
    set("rackets", String($(this).data("rackets")));
    renderRackets(); renderSummary();
  });

  // Fushat e tekstit, email, telefon, lojtarë, shënim, rregulla
  $("#book-form").on("input change", "#name, #email, #phone, #players, #note, #rules", function () {
    set(this.id, this.type === "checkbox" ? this.checked : $(this).val());
    if (this.id === "note") {
      $("#note-count").text(form.note.length + "/200").toggleClass("is-over", form.note.length > 200);
    }
    renderSummary();
  });

  // Validim kur largohet fokusi nga një fushë
  $("#book-form").on("blur", "#name, #email, #phone, #note, #rules", function () {
    showError(this.id, validate(form)[this.id]);
  });

  $("#book-form").on("submit", function (ev) {
    ev.preventDefault();
    bookings = PT.load(STORE); // mund të ketë ndryshuar në një tab tjetër
    var e = validate(form);
    var keys = $.map(["court", "time", "name", "email", "phone", "note", "rules"], function (k) { return k; });
    $.each(keys, function (_, k) { showError(k, e[k]); });

    var first = $.grep(keys, function (k) { return e[k]; })[0];
    if (first) { if (e.time) { form.time = ""; renderTimes(); } $("#" + first).trigger("focus"); return; }

    var court = currentCourt();
    var price = quote().total;
    var user = PT.auth.current();
    var b = {
      userId: user ? user.id : null,
      rackets: form.rackets,
      code: makeCode(),
      court: court.name,
      date: PT.sqDate(days[form.day], true),
      range: rangeNow(),
      price: PT.euro(price),
      perPlayer: PT.euro(price / Number(form.players)),
      name: capitalize(form.name),
      email: $.trim(form.email),
      phone: $.trim(form.phone),
      players: form.players,
      note: $.trim(form.note)
    };
    bookings.unshift(b);
    PT.save(STORE, bookings);

    var rows = [["Fusha", b.court], ["Data", b.date], ["Orari", b.range], ["Emri", b.name], ["Raketa", b.rackets === "0" ? "—" : b.rackets], ["Totali", b.price], ["Për lojtar", b.perPlayer]];
    $("#done-code").text(b.code);
    $("#done-list").html($.map(rows, function (r) {
      return "<div><dt>" + r[0] + "</dt><dd>" + PT.esc(r[1]) + "</dd></div>";
    }).join(""));

    $("#book-form").prop("hidden", true);
    $("#book-done").prop("hidden", false);
    renderTimes(); renderBookings();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("#book-reset").on("click", function () {
    form = emptyForm();
    errors = {};
    $("#book-form")[0].reset();
    $.each(["court", "time", "name", "email", "phone", "note", "rules"], function (_, k) { showError(k, ""); });
    $("#note-count").text("0/200").removeClass("is-over");
    $("#book-done").prop("hidden", true);
    $("#book-form").prop("hidden", false);
    fillUser(); renderAll();
  });

  $("#bookings-list").on("click", ".bookings__cancel", function () {
    var code = $(this).data("code");
    bookings = $.grep(PT.load(STORE), function (b) { return b.code !== code; });
    PT.save(STORE, bookings);
    dropTime(); renderTimes(); renderSummary(); renderBookings();
  });

  // Plotëson formularin me të dhënat e llogarisë
  function fillUser() {
    var user = PT.auth.current();
    if (!user) return;
    $.each(["name", "email", "phone"], function (_, k) { form[k] = user[k]; $("#" + k).val(user[k]); });
  }

  // Rezervim nga një tab tjetër: rifresko oraret menjëherë
  $(window).on("storage", function () {
    bookings = PT.load(STORE);
    dropTime(); renderTimes(); renderSummary(); renderBookings();
  });

  fillUser();
  renderAll();
});
