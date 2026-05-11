$(document).ready(function() {
    $('.acc-header').click(function() {
        $(this).next('.acc-body').slideToggle(400);
        $(this).find('i').toggleClass('rotate-icon');
    });

    $('nav a').click(function(e) {
        e.preventDefault();
        var target = $(this).attr('href');
        $('html, body').animate({
            scrollTop: $(target).offset().top - 70
        }, 800);
    });

    $(window).on('scroll', function() {
        $('.progress').each(function() {
            var pos = $(this).offset().top;
            if (pos < $(window).scrollTop() + $(window).height() - 50) {
                $(this).css('width', $(this).data('width'));
            }
        });
    });
});