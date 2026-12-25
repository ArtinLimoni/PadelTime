/* account.js — faqja "Llogaria": hyrja, regjistrimi dhe cilësimet */
$(function () {
  "use strict";
  var A = PT.auth, STORE = "padeltime-bookings";

  function say($form, text, ok) {
    $form.find(".form-msg").text(text).toggleClass("is-ok", !!ok).prop("hidden", !text);
  }
  function val($form, name) { return $form.find('[name="' + name + '"]').val(); }
  function checkProfile(name, email, phone) {
    if ($.trim(name).length < 3 || !/^[A-Za-zËëÇç\s'-]+$/.test($.trim(name))) return "Emri: së paku 3 shkronja, vetëm shkronja.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($.trim(email))) return "Shkruaj një email të vlefshëm.";
    if (!/^\+?[0-9\s]{8,15}$/.test($.trim(phone))) return "Telefoni: 8–15 shifra.";
    return "";
  }
  function checkPassword(p, again) {
    if (p.length < 8) return "Fjalëkalimi duhet të ketë së paku 8 karaktere.";
    if (p !== again) return "Fjalëkalimet nuk përputhen.";
    return "";
  }

  function render() {
    var u = A.current();
    $("#guest").prop("hidden", !!u);
    $("#account").prop("hidden", !u).parent().prop("hidden", !u);
    if (!u) return;
    $("#hello").text("Përshëndetje, " + u.name.split(" ")[0]);
    var $p = $("#profile-form");
    $.each(["name", "email", "phone"], function (_, k) { $p.find('[name="' + k + '"]').val(u[k]); });
    $("#member-status").text(u.member ? "Je anëtar. Zbritjet aplikohen automatikisht kur rezervon." : "Nuk je anëtar ende.");
    $("#member-toggle").text(u.member ? "Anulo anëtarësimin" : "Bëhu anëtar");
    $("#member-rows").html($.map(PT.plans, function (p) {
      return '<tr><th scope="row">' + p.name + '</th><td class="td-badge"><span class="badge">' + p.member + "</span></td></tr>";
    }).join(""));
    var mine = $.grep(PT.load(STORE), function (b) { return b.userId === u.id; });
    $("#my-bookings").html(mine.length ? $.map(mine, function (b) {
      return '<li><span class="bookings__code">' + PT.esc(b.code) + '</span><span class="bookings__info">' +
        PT.esc(b.court) + " · " + PT.esc(b.date) + " · " + PT.esc(b.range) + (Number(b.rackets) ? " · " + PT.esc(b.rackets) + " raketa" : "") + '</span><span class="bookings__price">' + PT.esc(b.price) +
        '</span><button type="button" class="bookings__cancel" data-code="' + PT.esc(b.code) + '">Anulo</button></li>';
    }).join("") : '<li>Ende nuk ke rezervime. <a href="rezervo.html">Rezervo një fushë</a></li>');
  }

  $(".auth__tabs button").on("click", function () {
    var name = $(this).data("form");
    $(".auth__tabs button").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    $(".auth__form").prop("hidden", true);
    $("#" + name + "-form").prop("hidden", false);
  });

  // Pas hyrjes ringarkohet faqja që edhe header-i të përditësohet
  $("#login-form").on("submit", function (e) {
    e.preventDefault();
    var $f = $(this), err = A.login(val($f, "email"), val($f, "password"));
    if (err) say($f, err); else location.reload();
  });
  $("#register-form").on("submit", function (e) {
    e.preventDefault();
    var $f = $(this), n = val($f, "name"), m = val($f, "email"), t = val($f, "phone"), p = val($f, "password");
    var err = checkProfile(n, m, t) || checkPassword(p, val($f, "again")) || A.register(n, m, t, p);
    if (err) say($f, err); else location.reload();
  });
  $("#profile-form").on("submit", function (e) {
    e.preventDefault();
    var $f = $(this), n = val($f, "name"), m = val($f, "email"), t = val($f, "phone");
    var err = checkProfile(n, m, t) || A.saveProfile(n, m, t);
    say($f, err || "Të dhënat u ruajtën.", !err);
    if (!err) { $(".nav__account").text($.trim(n).split(" ")[0]); render(); }
  });
  $("#password-form").on("submit", function (e) {
    e.preventDefault();
    var $f = $(this), p = val($f, "password");
    var err = checkPassword(p, val($f, "again")) || A.changePassword(val($f, "old"), p);
    say($f, err || "Fjalëkalimi u ndryshua.", !err);
    if (!err) this.reset();
  });
  $("#member-toggle").on("click", function () { A.setMember(!A.current().member); render(); });
  $("#my-bookings").on("click", ".bookings__cancel", function () {
    var code = String($(this).data("code"));
    PT.save(STORE, $.grep(PT.load(STORE), function (b) { return b.code !== code; }));
    render();
  });
  $("#logout").on("click", function () { A.logout(); location.reload(); });
  var resetCode = "", resetEmail = "";

$("#forgot-link").on("click", function () {
  $(".auth__form").prop("hidden", true);
  $("#reset-form").prop("hidden", false);
});

$("#send-code").on("click", function () {
  var $f = $("#reset-form");
  resetEmail = $.trim(val($f, "email")).toLowerCase();
  resetCode = String(Math.floor(100000 + Math.random() * 900000));
  say($f, "Duke dërguar...", true);
  setTimeout(function () {
    say($f, "DEMO: kodi yt është " + resetCode, true);
  }, 1500);
});

$("#reset-form").on("submit", function (e) {
  e.preventDefault();
  var $f = $(this), p = val($f, "password");
  if (!resetCode || val($f, "code") !== resetCode ||
      $.trim(val($f, "email")).toLowerCase() !== resetEmail) {
    say($f, "Kodi nuk është i saktë.");
    return;
  }
  var err = checkPassword(p, val($f, "again")) || A.resetPassword(resetEmail, p);
  say($f, err || "Fjalëkalimi u ndryshua. Tash mund të hysh.", !err);
  if (!err) { resetCode = ""; this.reset(); }
});
  render();
});
