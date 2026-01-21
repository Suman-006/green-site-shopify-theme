$(document).ready(function ($) {
  // Banner Slider
  if ($(".banner_slider").length) {
    $('.banner_slider').slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
    });
  }
  // you might like slider
  if ($(".you-might-like").length) {
    $('.you-might-like').slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
       prevArrow: $(".slick-prod-prev"),
      nextArrow: $(".slick-prod-next"),
           responsive: [
        {
          breakpoint: 1100,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 800,
          settings: {
            slidesToShow: 2,
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 1,
          }
        }
      ]
    });
  }
  // Product Slider
  if ($(".product_slider").length) {
    $('.product_slider').slick({
      infinite: true,
      slidesToShow: 4,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      prevArrow: $(".slick-prod-prev"),
      nextArrow: $(".slick-prod-next"),
      responsive: [
        {
          breakpoint: 1100,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 800,
          settings: {
            slidesToShow: 2,
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
          }
        }
      ]
    });
  };
  // logo Slider
  if ($(".logo-slider").length) {
    $('.logo-slider').slick({
      infinite: true,
      slidesToShow: 5,
      slidesToScroll: 1,
      arrows:false,
      autoplay: true,
      autoplaySpeed: 2000,
      responsive: [
        {
          breakpoint: 1100,
          settings: {
            slidesToShow:4,
          }
        },
        {
          breakpoint: 800,
          settings: {
            slidesToShow: 2,
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 2,
          }
        }
      ]
    });
  };

  // toggle menu bar
  $("#toggle-btn").on("click", () => {
    $("#container-menu").toggleClass("max-xl:top-[100%] max-xl:opacity-100 max-xl:visible");
    $(document.body).toggleClass("max-xl:overflow-hidden");
  });
  
  // single product page slider
  if ($(".productslider-for").length) {
    $('.productslider-for').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      fade: true,
      asNavFor: '.productslider-nav'
    });
  }
  
  if ($(".productslider-nav").length) {
  $('.productslider-nav').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.productslider-for',
    focusOnSelect: true,
    arrows: true,
    prevArrow: $(".product-prev"),
    nextArrow: $(".product-next"),
    responsive: [
        {
          breakpoint: 1100,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 800,
          settings: {
            slidesToShow: 4,
          }
        }
      ]
  });
}
});
// single product page's description js
if ($(".tab-panel").length) {
  $(document).ready(function () {
    $(".tab-panel").hide();
    $("#tab1").show();
    $(".tab-button").first().addClass("border-green").removeClass('border-transparent');

    $(".tab-button").on("click", function () {
      const targetTab = $(this).data("tab");
      $(".tab-button").removeClass("border-green").addClass("border-transparent");
      $(this).addClass("border-green").removeClass("border-transparent");
      $(".tab-panel").hide();
      $(`#${targetTab}`).show();
    });
  });
}
