renderSiteInclude(`
<div id="hd" class="hd_station" role="banner">
  <h1 id="hd_h1"></h1>
  <div id="skip_to_container"><a href="#container">본문 바로가기</a></div>

  <div id="hd_wrapper" class="hd_station_inner">
    <div id="logo" class="hd_station_logo">
      <a href="../index.html">
        <img src="../theme/basic/img/main/logo.png" alt="탄생의 신비관" />
      </a>
    </div>

    <button type="button" class="hd_nav_toggle" aria-expanded="false" aria-controls="gnb">
      <span></span>
      <span></span>
      <span></span>
      <span class="sound_only">메뉴 열기</span>
    </button>

    <nav id="gnb" class="hd_station_nav">
      <h2 class="sound_only">메인메뉴</h2>

      <ul id="gnb_1dul" class="hd_station_gnb">
        <li class="gnb_1dli is-parent">
          <a href="../bbs/notice.html" target="_self" class="gnb_1da"> 소식ㆍ자료 </a>

          <button type="button" class="gnb_sub_toggle" aria-expanded="false">
            <span class="sound_only">소식ㆍ자료 하위메뉴 열기</span>
          </button>

          <div class="gnb_2dul">
            <ul class="gnb_2dul_box">
              <li class="gnb_2dli">
                <a href="../bbs/notice.html" target="_self" class="gnb_2da"> 공지사항 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../bbs/gallery.html" target="_self" class="gnb_2da"> 뉴스레터 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../bbs/activity.html" target="_self" class="gnb_2da"> 활동보고 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../bbs/careers.html" target="_self" class="gnb_2da"> 채용정보 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../bbs/infor.html" target="_self" class="gnb_2da"> 정보고시 </a>
              </li>
            </ul>
          </div>
        </li>
        <li class="gnb_1dli">
          <a href="../sub/guide.html" target="_self" class="gnb_1da"> 교육안내 </a>
        </li>
        <li class="gnb_1dli is-parent">
          <a href="../bbs/face-write.html" target="_self" class="gnb_1da"> 상담 </a>

          <button type="button" class="gnb_sub_toggle" aria-expanded="false">
            <span class="sound_only">상담 하위메뉴 열기</span>
          </button>

          <div class="gnb_2dul">
            <ul class="gnb_2dul_box">
              <li class="gnb_2dli">
                <a href="../bbs/face-write.html" target="_self" class="gnb_2da"> 면접 상담 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../bbs/online.html" target="_self" class="gnb_2da"> 온라인 상담 </a>
              </li>
            </ul>
          </div>
        </li>
        <li class="gnb_1dli is-parent">
          <a href="../sub/introduce.html" target="_self" class="gnb_1da"> 소개 </a>

          <button type="button" class="gnb_sub_toggle" aria-expanded="false">
            <span class="sound_only">소개 하위메뉴 열기</span>
          </button>

          <div class="gnb_2dul">
            <ul class="gnb_2dul_box">
              <li class="gnb_2dli">
                <a href="../sub/introduce.html" target="_self" class="gnb_2da"> 인사말 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../sub/history.html" target="_self" class="gnb_2da"> 걸어온길 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../sub/space.html" target="_self" class="gnb_2da"> 공간둘러보기 </a>
              </li>
              <li class="gnb_2dli">
                <a href="../sub/location.html" target="_self" class="gnb_2da"> 오시는 길 </a>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </nav>

    <div class="hd_station_btn">
      <a href="../bbs/apply-write.html" class="hd_btn hd_btn_fill">
        교육 신청
        <span class="hd_btn_ico" aria-hidden="true"
          ><svg viewBox="0 0 24 24">
            <path
              d="M8 16L16 8M9.5 8H16v6.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path></svg
        ></span>
      </a>
      <a href="../sub/apply_check.html" class="hd_btn hd_btn_line">
        예약 확인
        <span class="hd_btn_ico" aria-hidden="true"
          ><svg viewBox="0 0 24 24">
            <path
              d="M8 16L16 8M9.5 8H16v6.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path></svg
        ></span>
      </a>
    </div>
  </div>
</div>
`);
document.getElementById("hd_h1").textContent = document.title.split(" | ")[0];
