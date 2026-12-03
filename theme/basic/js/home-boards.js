document.querySelectorAll(".main03_swiper").forEach((slider) => {
  new Swiper(slider, {
    slidesPerView: 2,
    spaceBetween: 16,
    grabCursor: true,
    autoplay: true,
    loop: true,
  });
});
