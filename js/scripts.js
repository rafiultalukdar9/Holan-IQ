$(document).ready(function() {	

	// Scroll to Top
	$(".scrolltotop").click(function(){
        $("html").animate({"scrollTop" : "0px"}, 1200)
    });
    $(window).scroll(function(){
        var upto = jQuery(window).scrollTop();
        if(upto > 500) {
            $('.scrolltotop').fadeIn(700);
        } else {
            $('.scrolltotop').fadeOut(700);
        }
    });
    
    $(".sidebar-menu ul li").click(function(){
		$(this).find("i").toggleClass("rotate");
		$(this).find("ul").slideToggle(600);
	});

    // Owl Carousel
    $("#owl-csel1").owlCarousel({
        items: 2,
        margin: 20,
        autoplay: true,
        loop: true,
        autoplayTimeout: 1500,
        autoplayHoverPause: true,
        responsive: {
            576: {
                items: 3,
            },
            768: {
                items: 5,
            },
            992: {
                items: 6,
            },
            1200: {
                items: 8,
            }
        }
    });

    // Counter
    var counted = 0;
    $(window).scroll(function() {
    var oTop = $('.counter').offset().top - window.innerHeight;
    if (counted == 0 && $(window).scrollTop() > oTop) {
        $('.count').each(function() {
        var $this = $(this),
            countTo = $this.attr('data-count');
        $({
            countNum: $this.text()
        }).animate({
            countNum: countTo
            },

            {
            duration: 2200,
            easing: 'swing',
            step: function() {
                $this.text(Math.floor(this.countNum));
            },
            complete: function() {
                $this.text(this.countNum);
                //alert('finished');
            }
            });
        });
        counted = 1;
        }
    });

    // Owl Carousel
    $("#owl-csel2").owlCarousel({
        items: 1,
        margin: 25,
        autoplay: true,
        loop: true,
        autoplayTimeout: 1500,
        autoplayHoverPause: true,
        responsive: {
            576: {
                items: 2,
            },
            768: {
                items: 2,
            },
            992: {
                items: 3,
            },
            1200: {
                items: 4,
            }
        }
    });

    // Accordion Plugins
    $(".set > a").on("click", function() {
        if ($(this).hasClass("active")) {
          $(this).removeClass("active");
          $(this)
            .siblings(".content")
            .slideUp(400);
          $(".set > a i")
            .removeClass("fa-minus")
            .addClass("fa-plus");
        } else {
          $(".set > a i")
            .removeClass("fa-minus")
            .addClass("fa-plus");
          $(this)
            .find("i")
            .removeClass("fa-plus")
            .addClass("fa-minus");
          $(".set > a").removeClass("active");
          $(this).addClass("active");
          $(".content").slideUp(400);
          $(this)
            .siblings(".content")
            .slideDown(400);
        }
    });

    // wow js hook -----------
    new WOW().init();
    























	
		
});
