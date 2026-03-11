$(document).ready(function(){

  $(".menu-carousel").owlCarousel({
    loop:true,
    margin:0,
    nav:false,
    dots:true,
    autoplay:true,
    autoplayTimeout:3500,
    smartSpeed:800,
    responsive:{
      0:{ items:1 },
      768:{ items:2 },
      1200:{ items:3 }
    }
  });

});

