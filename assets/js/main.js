/* ============================================================
   Ghost Swarm — page wiring
   Decides whether the swarm runs at all:
   - prefers-reduced-motion  -> content shown instantly, no swarm
   - toggle button           -> visitor can switch the effect off/on
   ============================================================ */
(function () {
  "use strict";

  var toggle = document.getElementById("swarm-toggle");
  var toggleState = document.getElementById("swarm-toggle-state");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setToggle(on) {
    toggle.setAttribute("aria-pressed", on ? "true" : "false");
    toggleState.textContent = on ? "On" : "Off";
  }

  function enable() {
    setToggle(true);
    window.GhostSwarm.start();
  }

  function disable() {
    setToggle(false);
    window.GhostSwarm.stop();
  }

  // Respect the visitor's motion preference from the very first paint:
  // no swarm, everything visible, no animation debt.
  if (reduceMotion.matches) {
    document.body.classList.add("swarm-off");
    window.GhostSwarm.revealAll();
    setToggle(false);
  } else {
    enable();
  }

  toggle.addEventListener("click", function () {
    var isOn = toggle.getAttribute("aria-pressed") === "true";
    if (isOn) {
      disable();
    } else if (!reduceMotion.matches) {
      enable();
    } else {
      // Even under reduced-motion the visitor may explicitly opt in;
      // honor the explicit click but keep movement minimal via CSS.
      enable();
    }
  });

  // If the OS setting flips mid-visit, follow it.
  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", function (e) {
      if (e.matches) disable();
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
