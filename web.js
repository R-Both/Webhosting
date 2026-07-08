$(document).ready(function() {
    $(".menu-icon").click(function(e) {
        e.stopPropagation();
        $(".nav-links-mobile").slideToggle("slow");
        $(this).toggleClass("open");
    });

    $(".nav-links-mobile li").click(function() {
        $(".nav-links-mobile").slideUp("fast");
        $(".menu-icon").removeClass("open");
    });

    $(window).resize(function() {
        if ($(window).width() > 768) {
            $(".nav-links-mobile").removeAttr("style");
            $(".menu-icon").removeClass("open");
        }
    });

    $(".accordion-header").click(function() {
        $(".accordion-content").not($(this).next()).slideUp("fast");
        $(this).next(".accordion-content").slideToggle("slow");
    });
});