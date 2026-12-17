$(document).ready(function() {

    $("section").hide();

    $("section").each(function(index) {
        $(this).delay(index * 200).fadeIn(500);
    });

    $("h2").click(function() {
        $(this).next().slideToggle();
    });

});