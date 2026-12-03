/* ============================================================
   Ghost Swarm engine
   A team of named ghost cursors that flies in formation and
   "builds" each portfolio section as it scrolls into view.

   Functional contract (not just decoration):
   - Sections reveal in reading order, block by block.
   - A section counts as built only when every block is visible.
   - Turning the swarm off (or reduced-motion) reveals everything
     immediately, so content is never held hostage by the effect.
   ============================================================ */
(function () {
  "use strict";

  var GHOSTS = [
    { name: "Specter",     color: "#ffb35c" },
    { name: "Phantom",     color: "#9be15d" },
    { name: "Wraith",      color: "#8b5cf6" },
    { name: "Banshee",     color: "#f472b6" },
    { name: "Ghoul",       color: "#67e8f9" },
    { name: "Poltergeist", color: "#facc15" }
  ];

  var GHOST_SVG =
    '<svg class="ghost-body" width="30" height="34" viewBox="0 0 30 34" aria-hidden="true">' +
    '<path d="M15 1c7 0 12 5.4 12 12.4V31l-4-3.2L19 31l-4-3.2L11 31l-4-3.2L3 31V13.4C3 6.4 8 1 15 1z" ' +
    'fill="rgba(243,238,252,0.92)" stroke="rgba(139,92,246,0.65)" stroke-width="1.4"/>' +
    '<circle cx="10.5" cy="13.5" r="2.1" fill="#160b26"/>' +
    '<circle cx="19.5" cy="13.5" r="2.1" fill="#160b26"/>' +
    '<ellipse cx="15" cy="19.5" rx="2.4" ry="3" fill="#160b26"/>' +
    "</svg>";

  var layer = document.getElementById("swarm-layer");
  var running = false;
  var rafId = null;
  var ghosts = [];
  var queue = [];        // pending build jobs: {el, section}
  var builtSections = new WeakSet();

  function makeGhost(def, i) {
    var el = document.createElement("div");
    el.className = "ghost-cursor";
    el.innerHTML = GHOST_SVG +
      '<span class="ghost-label" style="background:' + def.color + '">' + def.name + "</span>";
    layer.appendChild(el);
    return {
      def: def,
      el: el,
      // start gathered around the hero headline
      x: window.innerWidth / 2 + (i - GHOSTS.length / 2) * 46,
      y: 150 + (i % 2) * 36,
      tx: 0, ty: 0,
      job: null,
      busy: false,
      dwellUntil: 0
    };
  }

  function gatherPoint(i) {
    return {
      x: window.innerWidth / 2 + (i - GHOSTS.length / 2) * 46,
      y: Math.min(170 + (i % 2) * 36, window.innerHeight - 60)
    };
  }

  function poof(x, y) {
    var p = document.createElement("div");
    p.className = "poof";
    p.style.left = x + "px";
    p.style.top = y + "px";
    layer.appendChild(p);
    setTimeout(function () { p.remove(); }, 500);
  }

  function assignJobs() {
    for (var i = 0; i < ghosts.length; i++) {
      var g = ghosts[i];
      if (!g.busy && queue.length) {
        var job = queue.shift();
        var r = job.el.getBoundingClientRect();
        g.job = job;
        g.busy = true;
        // aim at the block's top-left "build corner"
        g.tx = Math.max(8, r.left + 10);
        g.ty = Math.max(8, r.top + 6);
        g.dwellUntil = 0;
      }
    }
  }

  function step(now) {
    if (!running) return;
    assignJobs();
    var idleSpot = 0;
    ghosts.forEach(function (g, i) {
      if (g.busy && g.job) {
        var dx = g.tx - g.x, dy = g.ty - g.y;
        var dist = Math.hypot(dx, dy);
        if (dist < 6) {
          if (!g.dwellUntil) g.dwellUntil = now + 160; // hover a beat, then "build"
          if (now >= g.dwellUntil) {
            g.job.el.classList.add("is-built");
            poof(g.x + 12, g.y + 10);
            maybeFinishSection(g.job.section);
            g.job = null;
            g.busy = false;
            g.dwellUntil = 0;
          }
        } else {
          var speed = Math.min(dist, 14 + dist * 0.16); // ease toward target
          g.x += (dx / dist) * speed;
          g.y += (dy / dist) * speed;
        }
      } else {
        // idle ghosts drift back to a loose formation near the top
        var home = gatherPoint(i);
        var hx = home.x - g.x, hy = home.y - g.y;
        var hd = Math.hypot(hx, hy);
        if (hd > 4) {
          var hs = Math.min(hd, 5 + hd * 0.06);
          g.x += (hx / hd) * hs;
          g.y += (hy / hd) * hs + Math.sin(now / 600 + i) * 0.3;
        }
        idleSpot++;
      }
      g.el.style.transform = "translate(" + g.x + "px," + g.y + "px)";
    });
    rafId = requestAnimationFrame(step);
  }

  function maybeFinishSection(section) {
    if (!section || builtSections.has(section)) return;
    var remaining = section.querySelectorAll("[data-build]:not(.is-built)");
    if (remaining.length === 0) {
      builtSections.add(section);
      section.setAttribute("data-built", "true");
    }
  }

  function buildSection(section) {
    if (!section || builtSections.has(section)) return;
    var blocks = section.querySelectorAll("[data-build]:not(.is-built)");
    blocks.forEach(function (el) { queue.push({ el: el, section: section }); });
    if (!blocks.length) maybeFinishSection(section);
  }

  function revealAll() {
    document.querySelectorAll("[data-build]").forEach(function (el) {
      el.classList.add("is-built");
    });
    document.querySelectorAll("[data-section]").forEach(function (s) {
      builtSections.add(s);
      s.setAttribute("data-built", "true");
    });
    queue = [];
  }

  var observer = null;

  function start() {
    if (running) return;
    running = true;
    document.body.classList.remove("swarm-off");
    layer.style.display = "";
    if (!ghosts.length) {
      ghosts = GHOSTS.map(makeGhost);
    }
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) buildSection(e.target);
      });
    }, { threshold: 0.18 });
    document.querySelectorAll("[data-section]").forEach(function (s) {
      observer.observe(s);
    });
    rafId = requestAnimationFrame(step);
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (observer) observer.disconnect();
    layer.style.display = "none";
    document.body.classList.add("swarm-off");
    revealAll();
  }

  window.GhostSwarm = { start: start, stop: stop, revealAll: revealAll };
})();
