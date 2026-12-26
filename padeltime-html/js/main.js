/* =========================================================
   main.js — sjellja e përbashkët: menuja mobile dhe ora live
   ========================================================= */
$(function () {
  "use strict";

  // ----- Menuja në celular -----
  var $toggle = $(".nav__toggle");
  var $menu = $("#mobile-menu");

  function setMenu(open) {
    $toggle.attr({ "aria-expanded": open, "aria-label": open ? "Mbyll menunë" : "Hap menunë" });
    $menu.prop("hidden", !open);
  }

  $toggle.on("click", function () {
    setMenu($toggle.attr("aria-expanded") !== "true");
  });

  // Mbyll menunë kur klikohet një link ose kur ekrani bëhet i gjerë.
  $menu.on("click", "a", function () { setMenu(false); });
  $(window).on("resize", function () { if (window.innerWidth >= 1024) setMenu(false); });

  // ----- Ora live (vetëm në kryefaqe) -----
  var $clock = $("#live-clock");
  if ($clock.length) {
    var tick = function () {
      var now = new Date();
      $("#clock-date").text(PT.sqDate(now));
      $("#clock-time")
        .text(now.toLocaleTimeString("sq-AL", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }))
        .attr("datetime", now.toISOString());
    };
    tick();
    setInterval(tick, 1000);
  }
});
