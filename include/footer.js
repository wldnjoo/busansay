renderSiteInclude(`
<div id="ft" class="ft_station" role="contentinfo">
  <div id="together">
    <div class="together_inner">
      <h2>함께 하는 기관</h2>
      <div class="together_rolling">
        <ul class="together_list">
          <li>
            <a href="https://www.mogef.go.kr/" target="_blank" rel="noopener"
              ><img src="../theme/basic/img/main/together01.png" alt="성평등가족부"
            /></a>
          </li>
          <li>
            <a href="https://www.busan.go.kr/index" target="_blank" rel="noopener"
              ><img src="../theme/basic/img/main/together02.png" alt="부산광역시"
            /></a>
          </li>
          <li>
            <a href="http://www.bokgwon.go.kr/main.do" target="_blank" rel="noopener"
              ><img src="../theme/basic/img/main/together03.png" alt="복권위원회"
            /></a>
          </li>
          <li>
            <a href="http://www.woman21.org/default/" target="_blank" rel="noopener"
              ><img
                src="../theme/basic/img/main/together04.png"
                alt="가족상담센터 희망의전화 WOMAN21"
            /></a>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <div id="ft_wr">
    <div class="ft_station_inner">
      <div class="ft_info">
        <h2 class="sound_only">사이트 하단 정보</h2>

        <ul class="ft_centers">
          <li>탄생의신비관청소년성문화센터 (621 -82 -71195)</li>
          <li>탄생의신비관이동형청소년성문화센터Ⅰ (301-82-83711)</li>
          <li>탄생의신비관이동형청소년성문화센터Ⅱ (502-82-86908)</li>
        </ul>

        <div class="ft_contact">
          <p>
            <span>센터장 : 김혜윤</span>
            <span>E-mail : say1800@hanmail.net</span>
            <span>Fax. 051-508-1805</span>
          </p>
          <p>
            <span
              >주소 : (46207) 부산광역시 금정구 체육공원로 399번길 324 부산시설공단 스포원 내</span
            >
            <span class="ft_tel">TEL : 051-508-1808/1802/1308</span>
          </p>
        </div>

        <p id="ft_copy">
          Copyright © All Rights Reserved. Design by
          <a href="https://www.pibs.co.kr/" target="_blank" rel="noopener">메이크디자인</a>
        </p>
      </div>

      <div class="ft_side">
        <ul id="ft_link">
          <li><a href="../sub/introduce.html">센터소개</a></li>
          <li><a href="../sub/location.html">오시는길</a></li>
          <li><a href="../sub/provision.html">이용약관</a></li>
          <li><a href="../sub/privacy.html">개인정보처리방침</a></li>
          <li><a href="../sub/email.html">이메일무단수집거부</a></li>
        </ul>

        <ul class="ft_logos">
          <li><img src="../theme/basic/img/main/fot_logo.png" alt="탄생의신비" /></li>
        </ul>
      </div>
    </div>
  </div>
</div>

<div id="quick">
  <button type="button" id="top_btn">
    <i class="fa fa-arrow-up" aria-hidden="true"></i><span class="sound_only">상단으로</span>
  </button>
</div>
`);
(function () {
  var rolling = document.querySelector("#together .together_rolling");
  if (!rolling) return;

  var list = rolling.querySelector(".together_list");
  var items = Array.prototype.slice.call(list.children);
  if (!items.length) return;

  var SPEED = 30;

  function build() {
    Array.prototype.slice.call(list.querySelectorAll(".is-clone")).forEach(function (el) {
      list.removeChild(el);
    });

    var setWidth = list.scrollWidth;
    var copies = Math.max(1, Math.ceil(rolling.clientWidth / setWidth)) * 2 - 1;

    for (var i = 0; i < copies; i++) {
      items.forEach(function (item) {
        var clone = item.cloneNode(true);
        clone.classList.add("is-clone");
        clone.setAttribute("aria-hidden", "true");
        clone.querySelector("a").setAttribute("tabindex", "-1");
        list.appendChild(clone);
      });
    }

    list.style.animationDuration = list.scrollWidth / 2 / SPEED + "s";
    list.classList.add("is-rolling");
  }

  window.addEventListener("load", build);
})();
document
  .getElementById("top_btn")
  .addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
