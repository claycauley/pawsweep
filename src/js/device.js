// Device / layout detection. A plain (non-module) script loaded in the <head> so the right layout class is on <html>
// before the first paint. It sets exactly one of:
//   html.is-mobile   phones and tablets (any width), plus any window 760px wide or narrower
//   html.is-desktop  everything else
// All "mobile layout" CSS hangs off html.is-mobile, and scripts ask window.PawDevice instead of using their own media queries.
//
// A device counts as handheld (phone / tablet) if ANY of these say so, so we never rely on the viewport width alone:
//   - navigator.userAgentData.mobile (Chromium / Android)
//   - the user agent mentions Android, iPhone, iPad, Mobile, Tablet, Silk ...
//   - iPadOS, which pretends to be a Mac but has a touch screen
//   - the main pointer is a finger with no hover (catches Android's "Desktop site" mode, which hides the Android UA)
//
// To test in a desktop browser, add ?layout=mobile or ?layout=desktop to the address.
(function () {
  var BREAKPOINT = 760; // px: narrow windows get the mobile layout even on a desktop computer
  var root = document.documentElement;
  var narrow = window.matchMedia("(max-width: " + BREAKPOINT + "px)");
  var coarse = window.matchMedia("(pointer: coarse)");
  var noHover = window.matchMedia("(hover: none)");
  var anyCoarse = window.matchMedia("(any-pointer: coarse) and (any-hover: none)");
  var forced = new URLSearchParams(location.search).get("layout"); // "mobile" | "desktop" | null
  var listeners = [];
  var current = null;

  function isHandheld() {
    var uad = navigator.userAgentData, ua = navigator.userAgent || "";
    if (uad && uad.mobile) return true;
    if (/Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|KFAPWI/i.test(ua)) return true;
    if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return true; // iPadOS
    if (coarse.matches && noHover.matches) return true;
    // Android tablets in "desktop site" mode (Chrome's default on big screens) hide the Android UA and may
    // report hover / a fine pointer. A touch screen whose physical screen is small (short side <= 900 CSS px,
    // e.g. Galaxy Tab A9 ~800) is still a tablet, and so is any touch device with a coarse pointer anywhere.
    var touch = navigator.maxTouchPoints > 0 || "ontouchstart" in window;
    var shortSide = Math.min(screen.width, screen.height);
    if (touch && (anyCoarse.matches || shortSide <= 900)) return true;
    return false;
  }

  function isMobile() {
    if (forced === "mobile") return true;
    if (forced === "desktop") return false;
    return isHandheld() || narrow.matches;
  }

  function apply() {
    var mobile = isMobile();
    if (mobile === current) return;
    var first = current === null;
    current = mobile;
    root.classList.toggle("is-mobile", mobile);
    root.classList.toggle("is-desktop", !mobile);
    if (!first) listeners.slice().forEach(function (fn) { fn(mobile); });
  }

  apply();
  [narrow, coarse, noHover].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener("change", apply); else mq.addListener(apply);
  });

  window.PawDevice = {
    isMobile: function () { return current; },
    isHandheld: isHandheld,
    // Call fn(isMobile) whenever the layout flips (window resized across the breakpoint, tablet docked, ...)
    onChange: function (fn) { listeners.push(fn); }
  };
})();
