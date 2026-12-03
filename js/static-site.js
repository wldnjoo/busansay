(function () {
  "use strict";

  const previewMessage = "이 화면은 미리보기입니다. 등록이나 조회는 운영 사이트에서 이용해 주세요.";

  document.addEventListener(
    "submit",
    function (event) {
      if (!event.target.matches("form[data-local-form]")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      window.alert(previewMessage);
    },
    true,
  );
})();
