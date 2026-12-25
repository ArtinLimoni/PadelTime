/* =========================================================
   contact.js — formulari i kontaktit me validim dhe ruajtje në localStorage
   ========================================================= */
$(function () {
  "use strict";

  var STORE = "padeltime-messages";
  var TOPICS = ["Rezervim", "Turne", "Mësime", "Tjetër"];
  var MAX = 500;

  var $form = $("#contact-form");
  var $thanks = $("#contact-thanks");
  var fields = ["name", "email", "topic", "message"];
  var messages = PT.load(STORE);

  $.each(TOPICS, function (_, t) { $("<option>", { value: t, text: t }).appendTo("#topic"); });

  function values() {
    return { name: $("#name").val(), email: $("#email").val(), topic: $("#topic").val(), message: $("#message").val() };
  }

  function validate(f) {
    var e = {};
    var name = $.trim(f.name);
    if (!name) e.name = "Emri është i detyrueshëm.";
    else if (name.length < 3) e.name = "Emri duhet të ketë të paktën 3 shkronja.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($.trim(f.email))) e.email = "Shkruaj një email të vlefshëm.";
    if ($.inArray(f.topic, TOPICS) === -1) e.topic = "Zgjidh një temë.";
    var msg = $.trim(f.message);
    if (msg.length < 10) e.message = "Mesazhi duhet të ketë të paktën 10 karaktere.";
    else if (msg.length > MAX) e.message = "Mesazhi nuk mund të kalojë " + MAX + " karaktere.";
    return e;
  }

  // Shfaq ose fsheh gabimin e një fushe (dhe përditëson atributet ARIA)
  function showError(key, text) {
    var $input = $("#" + key);
    var $err = $("#" + key + "-err");
    if (text) {
      $err.text(text).prop("hidden", false);
      $input.addClass("has-error").attr({ "aria-invalid": "true", "aria-describedby": key + "-err" });
    } else {
      $err.prop("hidden", true).text("");
      $input.removeClass("has-error").attr("aria-invalid", "false").removeAttr("aria-describedby");
    }
  }

  function updateCount() {
    var count = $.trim($("#message").val()).length;
    $("#msg-count").text(count + "/" + MAX).toggleClass("is-over", count > MAX);
  }

  // Kur përdoruesi shkruan, fshijmë gabimin e asaj fushe
  $form.on("input change", "input, select, textarea", function () {
    if ($("#" + this.id + "-err").text()) showError(this.id, "");
    if (this.id === "message") updateCount();
  });

  $form.on("submit", function (ev) {
    ev.preventDefault();
    var f = values();
    var errors = validate(f);
    var first = null;

    $.each(fields, function (_, k) {
      showError(k, errors[k]);
      if (errors[k] && !first) first = k;
    });
    if (first) { $("#" + first).trigger("focus"); return; }

    var entry = { name: $.trim(f.name), email: $.trim(f.email), topic: f.topic, message: $.trim(f.message), at: new Date().toISOString() };
    messages.unshift(entry);
    PT.save(STORE, messages);

    $("#thanks-name").text(entry.name.split(/\s+/)[0]);
    $("#thanks-topic").text(entry.topic);
    $("#thanks-time").text(new Date(entry.at).toLocaleString("sq-AL"));
    $form.prop("hidden", true);
    $thanks.prop("hidden", false);
  });

  $("#contact-reset").on("click", function () {
    $form[0].reset();
    $.each(fields, function (_, k) { showError(k, ""); });
    updateCount();
    $thanks.prop("hidden", true);
    $form.prop("hidden", false);
  });

  updateCount();
});