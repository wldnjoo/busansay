$(function () {
  function makeDep(title, $items) {
    var $dep = $('<div class="snb_dep"></div>');
    var $btn = $(
      '<button type="button" class="snb_btn" aria-expanded="false"><span></span></button>',
    );
    $btn.find("span").text(title);
    $dep.append($btn).append($('<ul class="snb_list"></ul>').append($items));
    return $dep;
  }

  $("#sidebar .snb").each(function () {
    var $snb = $(this);
    var $cur = $snb.find("> ul a.over").first();
    if (!$cur.length) $cur = $snb.find("> ul a").first();
    var curPath = $cur.length ? $cur[0].pathname + $cur[0].search : "";
    var title1 = $.trim($(".sVisual h1").first().text());

    var $dep1Items = $();
    $("#gnb_1dul > .gnb_1dli").each(function () {
      var $a1 = $(this).children(".gnb_1da");
      var isCur = false;
      $(this)
        .find(".gnb_2da")
        .each(function () {
          if (this.pathname + this.search === curPath) isCur = true;
        });
      if (isCur) title1 = $.trim($a1.text());
      $dep1Items = $dep1Items.add(
        $("<li></li>").append(
          $("<a></a>")
            .attr("href", $a1.attr("href"))
            .text($.trim($a1.text()))
            .toggleClass("over", isCur),
        ),
      );
    });

    var $dep2Items = $snb.find("> ul > li").clone();

    var $m = $('<div class="snb_m"></div>');
    $m.append(
      '<a class="snb_home" title="홈으로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg></a>',
    );
    $m.find(".snb_home").attr("href", $("#logo a").attr("href"));
    if ($dep1Items.length) $m.append(makeDep(title1, $dep1Items));
    $m.append(makeDep($.trim($cur.text()), $dep2Items));
    $snb.prepend($m);
  });

  $(document).on("click", "#sidebar .snb_btn", function (e) {
    e.stopPropagation();
    var $dep = $(this).closest(".snb_dep");
    var open = !$dep.hasClass("is-open");
    $("#sidebar .snb_dep")
      .not($dep)
      .removeClass("is-open")
      .find(".snb_btn")
      .attr("aria-expanded", "false");
    $dep.toggleClass("is-open", open);
    $(this).attr("aria-expanded", open);
  });

  $(document).on("click", function (e) {
    if (!$(e.target).closest("#sidebar .snb_dep").length) {
      $("#sidebar .snb_dep").removeClass("is-open").find(".snb_btn").attr("aria-expanded", "false");
    }
  });
});
