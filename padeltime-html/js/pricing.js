/* =========================================================
   pricing.js — llogaritësi i çmimit dhe akordioni i pyetjeve
   ========================================================= */
$(function () {
  "use strict";

  // ---------- Llogaritësi ----------
  var state = { planIndex: 1, hours: 1.5, players: 4 };
  var $plan = $("#calc-plan");

  // Opsionet e orarit (vetëm tri të parat — pa "Qira raketash")
  $.each(PT.plans.slice(0, 3), function (i, p) {
    $("<option>", { value: i, text: p.name + " — €" + p.hour + "/orë" }).appendTo($plan);
  });
  $plan.val(state.planIndex);

  function render() {
    var plan = PT.plans[state.planIndex];
    var user = PT.auth.current();
    var off = user && user.member ? PT.auth.rate(state.planIndex) : 0;
    var total = plan.hour * state.hours * (1 - off);
    $("#calc-hours-out").text(state.hours + " orë");
    $("#calc-total").text(PT.euro(total));
    $("#calc-per").text(PT.euro(total / state.players));
    $("#calc-players button").each(function () {
      $(this).attr("aria-pressed", Number($(this).data("players")) === state.players);
    });
  }

  $plan.on("change", function () { state.planIndex = Number($(this).val()); render(); });
  $("#calc-hours").on("input", function () { state.hours = Number($(this).val()); render(); });
  $("#calc-players").on("click", "button", function () { state.players = Number($(this).data("players")); render(); });
  render();

  // ---------- Akordioni (një panel i hapur njëkohësisht, mund të mbyllet) ----------
  var $acc = $("#faq-accordion");

  $.each(PT.faqs, function (i, f) {
    $acc.append(
      '<div class="accordion__item">' +
        '<h3><button type="button" class="accordion__trigger" id="faq-btn-' + i + '" aria-expanded="false" aria-controls="faq-panel-' + i + '">' +
          "<span>" + f.q + "</span>" +
          '<svg class="accordion__chev" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>' +
        "</button></h3>" +
        '<div class="accordion__panel" id="faq-panel-' + i + '" role="region" aria-labelledby="faq-btn-' + i + '" hidden>' + f.a + "</div>" +
      "</div>"
    );
  });

  $acc.on("click", ".accordion__trigger", function () {
    var $btn = $(this);
    var wasOpen = $btn.attr("aria-expanded") === "true";

    $acc.find(".accordion__trigger").attr("aria-expanded", "false");
    $acc.find(".accordion__panel").prop("hidden", true);

    if (!wasOpen) {
      $btn.attr("aria-expanded", "true");
      $("#" + $btn.attr("aria-controls")).prop("hidden", false);
    }
  });
});
