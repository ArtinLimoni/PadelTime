/* =========================================================
   court-detail.js — faqja e një fushe (fusha.html?fusha=slug)
   ========================================================= */
$(function () {
  "use strict";

  var slug = new URLSearchParams(window.location.search).get("fusha");
  var court = PT.findCourt(slug);
  var $root = $("#detail-root");

  if (!court) {
    document.title = "Fusha nuk u gjet — PadelTime";
    $root.html(
      '<div class="notfound-wrap">' +
        '<h1 class="notfound-title animate-rise">Fusha nuk u gjet</h1>' +
        '<p class="notfound-text">Kjo fushë nuk ekziston ose është zhvendosur.</p>' +
        '<a class="btn-outline" href="fushat.html">← Kthehu te fushat</a>' +
      "</div>"
    );
    return;
  }

  document.title = court.name + " — PadelTime";

  var specs = [
    ["Sipërfaqja", court.surface],
    ["Muret", court.walls],
    ["Lojtarë", court.players],
    ["Çmimi", "€" + court.price + "/orë"]
  ];

  var specRows = $.map(specs, function (s) {
    return '<tr><th scope="row">' + s[0] + "</th><td>" + s[1] + "</td></tr>";
  }).join("");

  var features = $.map(court.features, function (f) {
    return '<li><span class="features__dot" aria-hidden="true"></span>' + f + "</li>";
  }).join("");

  var others = $.map($.grep(PT.courts, function (c) { return c.slug !== court.slug; }), function (c) {
    return (
      '<li><a class="court-mini" href="fusha.html?fusha=' + c.slug + '">' +
        '<div class="thumb"><img class="zoom" src="' + c.image + '" alt="' + PT.esc(c.name) + '" loading="lazy"></div>' +
        "<div>" +
          '<p class="eyebrow eyebrow--25">' + c.type + "</p>" +
          '<h3 class="court-mini__name">' + c.name + "</h3>" +
          '<p class="court-mini__price">nga <strong>€' + c.price + "</strong>/orë →</p>" +
        "</div>" +
      "</a></li>"
    );
  }).join("");

  $root.html(
    '<div class="detail-wrap">' +
      '<nav class="breadcrumb" aria-label="Navigimi"><ol>' +
        '<li><a href="index.html">Kryefaqja</a></li><li aria-hidden="true">/</li>' +
        '<li><a href="fushat.html">Fushat</a></li><li aria-hidden="true">/</li>' +
        '<li aria-current="page">' + court.name + "</li>" +
      "</ol></nav>" +
      '<section class="detail">' +
        '<div class="detail__img">' +
          '<img src="' + court.image + '" alt="' + PT.esc(court.name + " — " + court.surface.toLowerCase() + ", " + court.walls.toLowerCase()) + '">' +
          '<span class="price-tag">€' + court.price + "/orë</span>" +
        "</div>" +
        '<div class="detail__info">' +
          '<p class="eyebrow">' + court.type + "</p>" +
          '<h1 class="detail__title animate-rise">' + court.name + "</h1>" +
          '<p class="detail__short animate-rise delay-120">' + court.short + "</p>" +
          '<table class="specs"><caption class="sr-only">Specifikimet e fushës</caption><tbody>' + specRows + "</tbody></table>" +
          '<ul class="features">' + features + "</ul>" +
          '<a class="btn btn--dark-hover detail__cta" href="rezervo.html?fusha=' + court.slug + '">Rezervo këtë fushë</a>' +
        "</div>" +
      "</section>" +
      '<section class="others" aria-labelledby="others-heading">' +
        '<h2 id="others-heading" class="others__title animate-rise">Fusha të tjera</h2>' +
        '<ul class="others__list">' + others + "</ul>" +
      "</section>" +
    "</div>"
  );
});
