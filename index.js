$(document).ready(function(){
    $('.slider-1').slick({
        arrows: false,
        autoplay: true,
        autoplaySpeed: 2000,
  });
  $(document).ready(function(){
    $('.slider-2').slick({
        slidesToShow: 6
    });
  });
  $(document).ready(function(){
    $('.slider-3').slick({
        dots: true,
        slidesToShow: 2
    });
  });
  $('.slider-2-phone').slick({
      arrows: false,
      autoplay: true,
      autoplaySpeed: 2000,
      slidesToShow: 2
  });
  $(document).ready(function(){
    $('.slider-3-phone').slick({
        arrows: false,
        dots: true,
        slidesToShow: 1
    });
  });
});