document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".hd_station_nav");
  const toggleBtn = document.querySelector(".hd_nav_toggle");
  const menuItems = document.querySelectorAll(".hd_station_gnb > .gnb_1dli.is-parent");

  function closeAllMenus(current) {
    menuItems.forEach(function (item) {
      if (item !== current) {
        item.classList.remove("is-open");
        const btn = item.querySelector(".gnb_sub_toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      toggleBtn.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");

      if (!isOpen) {
        closeAllMenus();
      }
    });
  }

  menuItems.forEach(function (item) {
    const subToggle = item.querySelector(".gnb_sub_toggle");

    item.addEventListener("mouseenter", function () {
      if (window.innerWidth > 1080) {
        closeAllMenus(item);
        item.classList.add("is-open");
      }
    });

    item.addEventListener("mouseleave", function () {
      if (window.innerWidth > 1080) {
        item.classList.remove("is-open");
      }
    });

    if (subToggle) {
      subToggle.addEventListener("click", function (e) {
        e.preventDefault();

        if (window.innerWidth <= 1080) {
          const isOpen = item.classList.contains("is-open");
          closeAllMenus(item);
          item.classList.toggle("is-open", !isOpen);
          subToggle.setAttribute("aria-expanded", !isOpen ? "true" : "false");
        }
      });
    }
  });

  document.addEventListener("click", function (e) {
    if (window.innerWidth > 1080) {
      const insideHeader = e.target.closest(".hd_station_nav");
      if (!insideHeader) {
        closeAllMenus();
      }
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1080) {
      if (nav) nav.classList.remove("is-open");
      if (toggleBtn) {
        toggleBtn.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    } else {
      closeAllMenus();
    }
  });
});
$(function () {
  var hide_menu = false;
  var mouse_event = false;
  var oldX = 0,
    oldY = 0;

  $(document).mousemove(function (e) {
    if (oldX == 0) {
      oldX = e.pageX;
      oldY = e.pageY;
    }

    if (oldX != e.pageX || oldY != e.pageY) {
      mouse_event = true;
    }
  });

  var $gnb = $(".gnb_1dli > a");
  $gnb.mouseover(function () {
    if (mouse_event) {
      $("#hd").addClass("hd_zindex");
      $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
      $(this).parent().addClass("gnb_1dli_over gnb_1dli_on");
      menu_rearrange($(this).parent());
      hide_menu = false;
    }
  });

  $gnb.mouseout(function () {
    hide_menu = true;
  });

  $(".gnb_2dli").mouseover(function () {
    hide_menu = false;
  });

  $(".gnb_2dli").mouseout(function () {
    hide_menu = true;
  });

  $gnb.focusin(function () {
    $("#hd").addClass("hd_zindex");
    $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
    $(this).parent().addClass("gnb_1dli_over gnb_1dli_on");
    menu_rearrange($(this).parent());
    hide_menu = false;
  });

  $gnb.focusout(function () {
    hide_menu = true;
  });

  $(".gnb_2da").focusin(function () {
    $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
    var $gnb_li = $(this).closest(".gnb_1dli").addClass("gnb_1dli_over gnb_1dli_on");
    menu_rearrange($(this).closest(".gnb_1dli"));
    hide_menu = false;
  });

  $(".gnb_2da").focusout(function () {
    hide_menu = true;
  });

  $("#gnb_1dul>li").bind("mouseleave", function () {
    submenu_hide();
  });

  $(document).bind("click focusin", function () {
    if (hide_menu) {
      submenu_hide();
    }
  });
});

function submenu_hide() {
  $("#hd").removeClass("hd_zindex");
  $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
}

function menu_rearrange(el) {
  var width = $("#gnb_1dul").width();
  var left = 0,
    w1 = 0,
    w2 = 0;
  var idx = $(".gnb_1dli").index(el);
  var max_menu_count = 0;
  var $gnb_1dli;

  for (var i = 0; i <= idx; i++) {
    $gnb_1dli = $(".gnb_1dli:eq(" + i + ")");
    w1 = $gnb_1dli.outerWidth();

    if ($gnb_1dli.find(".gnb_2dul").length) w2 = $gnb_1dli.find(".gnb_2dli > a").outerWidth(true);
    else w2 = w1;

    if (left + w2 > width) {
      if (max_menu_count == 0) max_menu_count = i + 1;
    }

    if (max_menu_count > 0 && (idx + 1) % max_menu_count == 0) {
      el.removeClass("gnb_1dli_over").addClass("gnb_1dli_over2");
      left = 0;
    } else {
      left += w1;
    }
  }
}

(function () {
  var hd = document.getElementById("hd");
  if (!hd) return;

  function updateHeader() {
    var top = window.pageYOffset || document.documentElement.scrollTop;
    hd.classList.toggle("on", top <= 0);
  }

  function updateHeight() {
    document.body.style.setProperty("--hd-height", hd.offsetHeight + "px");
  }

  updateHeader();
  updateHeight();
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("load", updateHeader);
  window.addEventListener("load", updateHeight);
  window.addEventListener("resize", updateHeight);
})();
