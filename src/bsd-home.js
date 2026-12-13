/* BeeSchool home: IIFE, no globals. Runs only if .bsd-home is on the page.
   Keep this file free of ampersands and angle brackets: WordPress encodes them
   inside inline scripts (Custom HTML block) and the whole script breaks. */
(function () {
  "use strict";

  var LT = String.fromCharCode(60);
  var GT = String.fromCharCode(62);

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  function init() {
    var root = document.querySelector(".bsd-home");
    if (!root) return;

    // Reveal styles in the CSS only apply once this class is present.
    root.classList.add("bsd-home--js");

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var revealEls = root.querySelectorAll(".bsd-home__card, .bsd-home__demo, .bsd-home__hive");

    function show(el) {
      el.classList.add("is-visible");
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      each(revealEls, show);
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          each(entries, function (entry) {
            if (entry.isIntersecting) {
              show(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18, rootMargin: "0px 0px -24px 0px" }
      );
      each(revealEls, function (el) {
        io.observe(el);
      });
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
    var broken = LT + "buton" + GT + "Click" + LT + "/buton" + GT;
    var fixed = LT + "button" + GT + "Click" + LT + "/button" + GT;
    var timers = [];
    var started = false;

    function later(fn, ms) {
      timers.push(window.setTimeout(fn, ms));
    }

    function clearTimers() {
      each(timers, function (t) {
        window.clearTimeout(t);
      });
      timers = [];
    }

    function setOk(on) {
      if (!ok) return;
      ok.classList.toggle("is-on", on);
      ok.setAttribute("aria-hidden", on ? "false" : "true");
    }

    function showFixed() {
      typed.textContent = fixed;
      typed.classList.remove("is-broken");
      typed.classList.add("is-fixed");
      if (cursor) cursor.classList.add("is-off");
      if (bug) bug.classList.remove("is-in", "is-out");
      setOk(true);
    }

    function resetFrame() {
      typed.textContent = "";
      typed.classList.remove("is-broken", "is-fixed");
      if (cursor) cursor.classList.remove("is-off");
      if (bug) bug.classList.remove("is-in", "is-out");
      setOk(false);
    }

    function play() {
      clearTimers();
      resetFrame();

      function typeNext() {
        var current = typed.textContent;
        if (current !== broken) {
          typed.textContent = broken.slice(0, current.length + 1);
          later(typeNext, 70);
        } else {
          typed.classList.add("is-broken");
          later(showBug, 450);
        }
      }

      function showBug() {
        if (!bug) return later(doFix, 0);
        bug.classList.remove("is-out");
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
        if (bug) {
          bug.classList.remove("is-in");
          bug.classList.add("is-out");
        }
        setOk(true);
        later(play, 3600);
      }

      later(typeNext, 70);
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
          if (entries[0]) {
            if (entries[0].isIntersecting) {
              startWhenVisible();
              demoIo.disconnect();
            }
          }
        },
        { threshold: 0.4 }
      );
      demoIo.observe(box);
    } else {
      startWhenVisible();
    }
  }

  // The script sits right after the markup, so run now to avoid a flash of hidden cards.
  if (document.querySelector(".bsd-home")) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
