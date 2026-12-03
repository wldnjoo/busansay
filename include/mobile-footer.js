renderSiteInclude(`
<div id="ft" role="contentinfo">
  <div id="ft_copy">
    <div id="ft_company">
      <a href="../mobile/bbs/privacy.html"><strong>개인정보처리방침</strong></a>
      <a href="../mobile/bbs/provision.html">이용약관</a>
      <a href="../mobile/sub/location.html">오시는 길</a>
    </div>
    Copyright © <b>탄생의 신비관</b> All rights reserved.<br />
  </div>

  <button type="button" id="top_btn">
    <i class="fa fa-arrow-up" aria-hidden="true"></i><span class="sound_only">상단으로</span>
  </button>
  <a href="../index.html" id="device_change">PC 버전으로 보기</a>
</div>
`);
document
  .getElementById("top_btn")
  .addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
