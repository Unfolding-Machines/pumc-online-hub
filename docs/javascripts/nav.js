// On narrow screens the navigation drawer opens at the current page's
// section. Open it at the top level instead, so the whole manual is in view.
(function () {
  var mobile = window.matchMedia("(max-width: 76.1875em)");
  function openAtTop() {
    if (!mobile.matches) return;
    document
      .querySelectorAll(".md-nav--primary > .md-nav__list > .md-nav__item > input.md-nav__toggle")
      .forEach(function (toggle) { toggle.checked = false; });
  }
  document.addEventListener("change", function (event) {
    if (event.target && event.target.id === "__drawer" && event.target.checked) openAtTop();
  });
})();
