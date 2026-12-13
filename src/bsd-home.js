/* BeeSchool home — IIFE, no globals. Runs only if .bsd-home is on the page. */
(function () {
  "use strict";

  function init() {
    var root = document.querySelector(".bsd-home");
    if (!root) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var revealEls = root.querySelectorAll(".bsd-home__card, .bsd-home__demo, .bsd-home__hive");

    function showAll() {
      for (var i = 0; i < revealEls.length; i++) {
        revealEls[i].classList.add("is-visible");
      }
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      showAll();
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.classList.add("is-visible");
              io.unobserve(entries[i].target);
            }
          }
        },
        { threshold: 0.18, rootMargin: "0px 0px -24px 0px" }
      );
      for (var j = 0; j < revealEls.length; j++) io.observe(revealEls[j]);
    }

    runDemo(root, reduceMotion);
  }

  function runDemo(root, reduceMotion) {
    var box = root.querySelector("[data-bsd-demo]");
    if (!box) return;

    var typed = box.querySelector("[data-bsd-typed]");
    var cursor = box.querySelector("[data-bsd-cursor]");
    var bug = box.querySelector("[data-bsd-bug]");
    var ok = box.querySelector("[data-bsd-ok]");
    var broken = "<buton>Click</buton>";
    var fixed = "<button>Click</button>";
    var timers = [];
    var started = false;

    function later(fn, ms) {
      timers.push(window.setTimeout(fn, ms));
    }

    function clearTimers() {
      for (var i = 0; i < timers.length; i++) window.clearTimeout(timers[i]);
      timers = [];
    }

    function showFixed() {
      typed.textContent = fixed;
      typed.classList.remove("is-broken");
      typed.classList.add("is-fixed");
      if (cursor) cursor.classList.add("is-off");
      if (bug) {
        bug.hidden = true;
        bug.classList.remove("is-in", "is-out");
      }
      if (ok) ok.hidden = false;
    }

    function resetFrame() {
      typed.textContent = "";
      typed.classList.remove("is-broken", "is-fixed");
      if (cursor) cursor.classList.remove("is-off");
      if (bug) {
        bug.hidden = true;
        bug.classList.remove("is-in", "is-out");
      }
      if (ok) ok.hidden = true;
    }

    function play() {
      clearTimers();
      resetFrame();
      var i = 0;

      function typeNext() {
        if (i <= broken.length) {
          typed.textContent = broken.slice(0, i);
          i += 1;
          later(typeNext, 70);
        } else {
          typed.classList.add("is-broken");
          later(showBug, 450);
        }
      }

      function showBug() {
        if (!bug) return later(doFix, 0);
        bug.hidden = false;
        // Next frame so the CSS transition can run.
        later(function () {
          bug.classList.add("is-in");
        }, 20);
        later(doFix, 800);
      }

      function doFix() {
        typed.textContent = fixed;
        typed.classList.remove("is-broken");
        typed.classList.add("is-fixed");
        if (cursor) cursor.classList.add("is-off");
        if (bug) bug.classList.add("is-out");
        if (ok) ok.hidden = false;
        later(function () {
          if (bug) bug.hidden = true;
        }, 350);
        later(play, 3600);
      }

      typeNext();
    }

    if (reduceMotion) {
      showFixed();
      return;
    }

    function startWhenVisible() {
      if (started) return;
      started = true;
      play();
    }

    if ("IntersectionObserver" in window) {
      var demoIo = new IntersectionObserver(
        function (entries) {
          if (entries[0] && entries[0].isIntersecting) {
            startWhenVisible();
            demoIo.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      demoIo.observe(box);
    } else {
      startWhenVisible();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
