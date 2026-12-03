renderSiteInclude(`
<header id="hd" role="banner">
  <h1 id="hd_h1"></h1>

  <div class="to_content"><a href="#container">본문 바로가기</a></div>

  <div id="hd_wrapper">
    <div id="logo">
      <a href="../mobile/index.html"><img src="../img/m_logo.png" alt="탄생의 신비관" /></a>
    </div>

    <button type="button" id="gnb_open" class="hd_opener" aria-controls="gnb" aria-expanded="false">
      <i class="fa fa-bars" aria-hidden="true"></i><span class="sound_only"> 메뉴열기</span>
    </button>

    <div id="gnb" class="hd_div">
      <button type="button" id="gnb_close" class="hd_closer">
        <span class="sound_only">메뉴 닫기</span><i class="fa fa-times" aria-hidden="true"></i>
      </button>

      <ul id="gnb_1dul">
        <li class="gnb_1dli">
          <a href="../mobile/sub/greetings.html" target="_self" class="gnb_1da">센터소개</a>
          <button type="button" class="btn_gnb_op" aria-expanded="false">
            <span class="sound_only">하위분류</span>
          </button>
          <ul class="gnb_2dul">
            <li class="gnb_2dli">
              <a href="../mobile/sub/greetings.html" target="_self" class="gnb_2da"
                ><span></span>인사말</a
              >
            </li>
            <li class="gnb_2dli">
              <a href="../mobile/sub/together.html" target="_self" class="gnb_2da"
                ><span></span>함께하는 사람들</a
              >
            </li>

            <li class="gnb_2dli">
              <a href="../mobile/sub/location.html" target="_self" class="gnb_2da"
                ><span></span>오시는 길</a
              >
            </li>
          </ul>
        </li>

        <li class="gnb_1dli">
          <a href="../mobile/sub/youth.html" target="_self" class="gnb_1da">청년 플랫폼</a>
          <button type="button" class="btn_gnb_op" aria-expanded="false">
            <span class="sound_only">하위분류</span>
          </button>
          <ul class="gnb_2dul">
            <li class="gnb_2dli">
              <a href="../mobile/sub/youth.html" target="_self" class="gnb_2da"
                ><span></span>청년도감</a
              >
            </li>
            <li class="gnb_2dli">
              <a href="../mobile/bbs/gallery.html" target="_self" class="gnb_2da"
                ><span></span>활동 갤러리</a
              >
            </li>
          </ul>
        </li>
        <li class="gnb_1dli">
          <a href="../mobile/bbs/notice.html" target="_self" class="gnb_1da">소통하기</a>
          <button type="button" class="btn_gnb_op" aria-expanded="false">
            <span class="sound_only">하위분류</span>
          </button>
          <ul class="gnb_2dul">
            <li class="gnb_2dli">
              <a href="../mobile/bbs/notice.html" target="_self" class="gnb_2da"
                ><span></span>공지사항</a
              >
            </li>

            <li class="gnb_2dli">
              <a href="../mobile/bbs/faq.html" target="_self" class="gnb_2da"
                ><span></span>자주하는 질문</a
              >
            </li>
          </ul>
        </li>
      </ul>

      <ul id="hd_nb">
        <li class="hd_nb1">
          <a href="../mobile/bbs/faq.html" id="snb_faq"
            ><i class="fa fa-question" aria-hidden="true"></i>FAQ</a
          >
        </li>
      </ul>
    </div>
  </div>
</header>
`);
document.getElementById("hd_h1").textContent = document.title.split(" | ")[0];
const menuButton = document.getElementById("gnb_open");
const menu = $("#gnb");
const closeButton = document.getElementById("gnb_close");
function toggleMenu(show) {
  menu.toggle(show);
  menuButton.setAttribute("aria-expanded", String(show));
}
menuButton.addEventListener("click", () => toggleMenu(!menu.is(":visible")));
closeButton.addEventListener("click", () => {
  toggleMenu(false);
  menuButton.focus();
});
$(document).on("click", "#container", () => toggleMenu(false));
$(".btn_gnb_op").on("click", function () {
  const expanded = this.classList.toggle("btn_gnb_cl");
  this.setAttribute("aria-expanded", String(expanded));
  $(this).next(".gnb_2dul").stop(true, true).slideToggle(300);
});
