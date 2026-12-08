$(document).ready(function () {

    $(".info-toggle").on("click", function () {

        const button = $(this);
        const infoId = button.attr("aria-controls");
        const extraInfo = $("#" + infoId);

        const isExpanded = button.attr("aria-expanded") === "true";

        if (isExpanded) {

            button.attr("aria-expanded", "false");
            button.text("Read More");

            extraInfo.stop(true, true).slideUp(300, function () {
                extraInfo.prop("hidden", true);
            });

        } else {

            button.attr("aria-expanded", "true");
            button.text("Read Less");

            extraInfo.prop("hidden", false);
            extraInfo.hide().slideDown(300);

        }

    });

});