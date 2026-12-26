/* =========================================================
   courts.js — faqja "Fushat": filtrim sipas llojit + renditje sipas çmimit
   ========================================================= */
$(function () {
  "use strict";

  var FILTERS = ["Të gjitha", "E brendshme", "E jashtme"];
  var state = { filter: FILTERS[0], sort: "asc" };

  var $buttons = $("#filter-group");
  var $list = $("#court-list");
  var $count = $("#court-count");

  // Krijon butonat e filtrit
  $.each(FILTERS, function (_, f) {
    $("<button>", { type: "button", "class": "filter-btn", text: f, "aria-pressed": f === state.filter, "data-filter": f }).appendTo($buttons);
  });

  function cardHtml(c) {
    return (
      '<li><a class="court-card" href="fusha.html?fusha=' + c.slug + '">' +
        '<div class="thumb thumb--rel">' +
          '<img class="zoom" src="' + c.image + '" alt="' + PT.esc(c.name + " — fushë padeli " + c.type.toLowerCase()) + '" loading="lazy">' +
          '<span class="price-tag">€' + c.price + "/orë</span>" +
        "</div>" +
        '<p class="eyebrow eyebrow--25">' + c.type + "</p>" +
        '<h2 class="court-card__name">' + c.name + "</h2>" +
        '<p class="court-card__short">' + c.short + "</p>" +
        '<span class="court-card__more">Shiko detajet →</span>' +
      "</a></li>"
    );
  }

  function render() {
    var items = $.grep(PT.courts, function (c) {
      return state.filter === FILTERS[0] || c.type === state.filter;
    });
    items.sort(function (a, b) { return state.sort === "asc" ? a.price - b.price : b.price - a.price; });

    $list.html($.map(items, cardHtml).join(""));
    $count.text(items.length);
    $buttons.children().each(function () {
      $(this).attr("aria-pressed", $(this).data("filter") === state.filter);
    });
  }

  $buttons.on("click", ".filter-btn", function () {
    state.filter = $(this).data("filter");
    render();
  });
  $("#court-sort").on("change", function () {
    state.sort = $(this).val();
    render();
  });

  render();
});
