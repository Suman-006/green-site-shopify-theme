$(document).ready(function ($) {
  $('.cart-link').click(function () {
    $('.g_side_cart').addClass('active');
    $('body').addClass('no-scroll');
  });

  $('.close_cart, .PageOverlay').click(function () {
    $('.g_side_cart').removeClass('active');
    $('body').removeClass('no-scroll');
  });
});