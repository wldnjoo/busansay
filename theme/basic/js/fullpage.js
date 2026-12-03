(function () {
  "use strict";

  var DURATION = 800;
  var WHEEL_THRESHOLD = 10;
  var TOUCH_THRESHOLD = 50;
  var SCROLL_SYNC_DELAY = 150;
  var WHEEL_IDLE = 250;

  function FullPage(root) {
    this.root = root;
    this.html = document.documentElement;
    this.body = document.body;
    this.header = document.getElementById("hd");
    this.footer = document.getElementById("ft");
    this.breakpoint = parseInt(root.getAttribute("data-fp-breakpoint"), 10) || 0;
    this.sections = [];
    this.index = 0;
    this.enabled = false;
    this.animating = false;
    this.touchStartY = null;
    this.scrollTimer = null;
    this.wheelLocked = false;
    this.wheelTimer = null;

    this.onWheel = this.onWheel.bind(this);
    this.onKeydown = this.onKeydown.bind(this);
    this.onTouchStart = this.onTouchStart.bind(this);
    this.onTouchEnd = this.onTouchEnd.bind(this);
    this.onResize = this.onResize.bind(this);
    this.onScroll = this.onScroll.bind(this);

    this.collect();
    this.updateHeaderHeight();
    this.toggle();

    window.addEventListener("resize", this.onResize);
    window.addEventListener("scroll", this.onScroll, { passive: true });
  }

  FullPage.prototype.collect = function () {
    var list = Array.prototype.slice.call(this.root.querySelectorAll(":scope > section"));
    if (this.footer) {
      list.push(this.footer);
    }
    this.sections = list;
  };

  FullPage.prototype.isAvailable = function () {
    return window.innerWidth > this.breakpoint;
  };

  FullPage.prototype.toggle = function () {
    if (this.isAvailable()) {
      this.enable();
    } else {
      this.disable();
    }
  };

  FullPage.prototype.enable = function () {
    if (this.enabled) {
      return;
    }
    this.enabled = true;
    this.html.classList.add("fp-on");
    window.addEventListener("wheel", this.onWheel, { passive: false });
    window.addEventListener("keydown", this.onKeydown);
    window.addEventListener("touchstart", this.onTouchStart, { passive: true });
    window.addEventListener("touchend", this.onTouchEnd, { passive: true });
    this.index = this.nearestIndex();
    this.moveTo(this.index, false);
  };

  FullPage.prototype.disable = function () {
    if (!this.enabled) {
      return;
    }
    this.enabled = false;
    this.html.classList.remove("fp-on");
    window.removeEventListener("wheel", this.onWheel);
    window.removeEventListener("keydown", this.onKeydown);
    window.removeEventListener("touchstart", this.onTouchStart);
    window.removeEventListener("touchend", this.onTouchEnd);
  };

  FullPage.prototype.updateHeaderHeight = function () {
    if (this.header) {
      this.body.style.setProperty("--fp-header-height", this.header.offsetHeight + "px");
    }
  };

  FullPage.prototype.maxScroll = function () {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };

  FullPage.prototype.targetTop = function (index) {
    var section = this.sections[index];
    var top = section.getBoundingClientRect().top + window.pageYOffset;
    return Math.min(top, this.maxScroll());
  };

  FullPage.prototype.nearestIndex = function () {
    var current = window.pageYOffset;
    var nearest = 0;
    var gap = Infinity;
    for (var i = 0; i < this.sections.length; i++) {
      var diff = Math.abs(this.targetTop(i) - current);
      if (diff < gap) {
        gap = diff;
        nearest = i;
      }
    }
    return nearest;
  };

  FullPage.prototype.setActive = function () {
    for (var i = 0; i < this.sections.length; i++) {
      this.sections[i].classList.toggle("is-active", i === this.index);
    }
    this.body.setAttribute("data-fp-index", this.index);
  };

  FullPage.prototype.moveTo = function (index, animate) {
    var self = this;
    var next = Math.max(0, Math.min(index, this.sections.length - 1));
    var from = window.pageYOffset;
    var to = this.targetTop(next);

    this.index = next;
    this.setActive();

    if (animate === false || from === to) {
      window.scrollTo(0, to);
      return;
    }

    this.animating = true;
    var start = null;

    function ease(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(time) {
      if (start === null) {
        start = time;
      }
      var progress = Math.min((time - start) / DURATION, 1);
      window.scrollTo(0, from + (to - from) * ease(progress));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        self.animating = false;
      }
    }

    window.requestAnimationFrame(step);
  };

  FullPage.prototype.next = function () {
    this.moveTo(this.index + 1);
  };

  FullPage.prototype.prev = function () {
    this.moveTo(this.index - 1);
  };

  FullPage.prototype.isInsideScrollable = function (target, direction) {
    var node = target;
    while (node && node !== this.body && node.nodeType === 1) {
      var style = window.getComputedStyle(node);
      var canScroll =
        /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight;
      if (canScroll) {
        if (direction > 0 && node.scrollTop + node.clientHeight < node.scrollHeight) {
          return true;
        }
        if (direction < 0 && node.scrollTop > 0) {
          return true;
        }
      }
      node = node.parentNode;
    }
    return false;
  };

  FullPage.prototype.onWheel = function (e) {
    if (Math.abs(e.deltaY) < WHEEL_THRESHOLD) {
      return;
    }
    var direction = e.deltaY > 0 ? 1 : -1;
    if (this.isInsideScrollable(e.target, direction)) {
      return;
    }
    e.preventDefault();
    this.waitWheelIdle();
    if (this.animating || this.wheelLocked) {
      return;
    }
    this.wheelLocked = true;
    if (direction > 0) {
      this.next();
    } else {
      this.prev();
    }
  };

  FullPage.prototype.waitWheelIdle = function () {
    var self = this;
    window.clearTimeout(this.wheelTimer);
    this.wheelTimer = window.setTimeout(function () {
      if (self.animating) {
        self.waitWheelIdle();
        return;
      }
      self.wheelLocked = false;
    }, WHEEL_IDLE);
  };

  FullPage.prototype.onKeydown = function (e) {
    var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (
      tag === "input" ||
      tag === "textarea" ||
      tag === "select" ||
      (e.target && e.target.isContentEditable)
    ) {
      return;
    }
    var key = e.key;
    var handled = true;
    if (this.animating) {
      if (["ArrowDown", "PageDown", " ", "ArrowUp", "PageUp", "Home", "End"].indexOf(key) > -1) {
        e.preventDefault();
      }
      return;
    }
    if (key === "ArrowDown" || key === "PageDown" || key === " ") {
      this.next();
    } else if (key === "ArrowUp" || key === "PageUp") {
      this.prev();
    } else if (key === "Home") {
      this.moveTo(0);
    } else if (key === "End") {
      this.moveTo(this.sections.length - 1);
    } else {
      handled = false;
    }
    if (handled) {
      e.preventDefault();
    }
  };

  FullPage.prototype.onTouchStart = function (e) {
    this.touchStartY = e.touches.length ? e.touches[0].clientY : null;
  };

  FullPage.prototype.onTouchEnd = function (e) {
    if (this.touchStartY === null || this.animating) {
      return;
    }
    var endY = e.changedTouches.length ? e.changedTouches[0].clientY : this.touchStartY;
    var diff = this.touchStartY - endY;
    this.touchStartY = null;
    if (Math.abs(diff) < TOUCH_THRESHOLD) {
      return;
    }
    if (diff > 0) {
      this.next();
    } else {
      this.prev();
    }
  };

  FullPage.prototype.onResize = function () {
    this.updateHeaderHeight();
    this.toggle();
    if (this.enabled) {
      this.moveTo(this.index, false);
    }
  };

  FullPage.prototype.onScroll = function () {
    var self = this;
    if (!this.enabled || this.animating) {
      return;
    }
    window.clearTimeout(this.scrollTimer);
    this.scrollTimer = window.setTimeout(function () {
      if (!self.animating) {
        self.index = self.nearestIndex();
        self.setActive();
      }
    }, SCROLL_SYNC_DELAY);
  };

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.querySelector("#main.fp-wrap");
    if (root) {
      window.mainFullPage = new FullPage(root);
    }
  });
})();
