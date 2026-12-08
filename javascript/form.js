
$(document).ready(function () {

    const contactForm = $("#contactForm");



    const urlParams = new URLSearchParams(window.location.search);

    const enquiryCategory = urlParams.get("category");
    const selectedPet = urlParams.get("pet");
    const enquirySubject = urlParams.get("subject");
    const enquiryMessage = urlParams.get("message");

    if (
        enquiryCategory === "adoption" &&
        selectedPet
    ) {

        $("#enquiryType").val("Adoption Enquiry");

        $("#subject").val(
            enquirySubject || "Adoption enquiry about " + selectedPet
        );

        $("#message").val(
            enquiryMessage ||
            "I am interested in adopting " + selectedPet +
            ". Please provide me with more information about this pet and the adoption process."
        );

        setTimeout(function () {

            $("html, body").animate({

                scrollTop: $("#contact-form").offset().top - 20

            }, 600);

            $("#fullName").trigger("focus");

        }, 300);

    }


    const errorIds = {

        fullName: "nameError",
        email: "emailError",
        enquiryType: "categoryError",
        subject: "subjectError",
        message: "messageError"

    };


    function showError(fieldId, message) {

        $("#" + errorIds[fieldId]).text(message);

        $("#" + fieldId).attr("aria-invalid", "true");

    }


    function clearError(fieldId) {

        $("#" + errorIds[fieldId]).text("");

        $("#" + fieldId).attr("aria-invalid", "false");

    }


    function validateForm() {

        let isValid = true;

        const name = $("#fullName").val().trim();
        const email = $("#email").val().trim();
        const category = $("#enquiryType").val();
        const subject = $("#subject").val().trim();
        const message = $("#message").val().trim();

        // Clear previous errors.

        Object.keys(errorIds).forEach(function (fieldId) {

            clearError(fieldId);

        });


       

        if (name === "") {

            showError("fullName", "Please enter your full name.");

            isValid = false;

        } else if (name.length < 2) {

            showError(
                "fullName",
                "Your name must contain at least 2 characters."
            );

            isValid = false;

        }


        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            showError("email", "Please enter your email address.");

            isValid = false;

        } else if (!emailPattern.test(email)) {

            showError("email", "Please enter a valid email address.");

            isValid = false;

        }


  

        if (category === "") {

            showError(
                "enquiryType",
                "Please select an enquiry category."
            );

            isValid = false;

        }


       

        if (subject === "") {

            showError("subject", "Please enter a subject.");

            isValid = false;

        } else if (subject.length < 3) {

            showError(
                "subject",
                "The subject must contain at least 3 characters."
            );

            isValid = false;

        }


    

        if (message === "") {

            showError("message", "Please enter your message.");

            isValid = false;

        } else if (message.length < 10) {

            showError(
                "message",
                "Your message must contain at least 10 characters."
            );

            isValid = false;

        }

        return isValid;

    }




    Object.keys(errorIds).forEach(function (fieldId) {

        $("#" + fieldId).on("input change", function () {

            clearError(fieldId);

        });

    });


  

    contactForm.on("submit", function (event) {

        event.preventDefault();

        if (validateForm()) {

            const name = $("#fullName").val().trim();
            const email = $("#email").val().trim();
            const category = $("#enquiryType").val();
            const subject = $("#subject").val().trim();
            const message = $("#message").val().trim();

            const submittedDetails = $("#submittedDetails");

            submittedDetails.empty();


      

            function addDetail(label, value) {

                submittedDetails.append(

                    $("<div>")
                        .addClass("submitted-detail")
                        .append(
                            $("<strong>").text(label + ": ")
                        )
                        .append(
                            document.createTextNode(value)
                        )

                );

            }


            addDetail("Full Name", name);

            addDetail("Email Address", email);

            addDetail("Enquiry Category", category);

            addDetail("Subject", subject);

            addDetail("Message", message);


  

            contactForm.slideUp(400, function () {

                $("#submissionResult")
                    .removeAttr("hidden")
                    .hide()
                    .slideDown(400, function () {

                        $("#submissionResult").trigger("focus");

                    });

            });

        } else {

    

            const firstInvalid = contactForm
                .find('[aria-invalid="true"]')
                .first();

            if (firstInvalid.length) {

                firstInvalid.trigger("focus");

            }

        }

    });




    $("#newEnquiry").on("click", function () {

        $("#submissionResult").slideUp(400, function () {

            $("#submissionResult").attr("hidden", true);

            contactForm[0].reset();

            contactForm.find(".field-error").text("");

            contactForm
                .find("[aria-invalid]")
                .attr("aria-invalid", "false");

            contactForm.slideDown(400);

            $("#fullName").trigger("focus");

        });

    });


   

    $(".faq-question").on("click", function () {

        const button = $(this);

        const answerId = button.attr("aria-controls");

        const answer = $("#" + answerId);

        const isExpanded =
            button.attr("aria-expanded") === "true";


   

        $(".faq-question")
            .not(button)
            .attr("aria-expanded", "false");

        $(".faq-question")
            .not(button)
            .find("span")
            .text("+");


        $(".faq-answer").not(answer).each(function () {

            const otherAnswer = $(this);

            if (!otherAnswer.prop("hidden")) {

                otherAnswer.stop(true, true).slideUp(250, function () {

                    otherAnswer.prop("hidden", true);

                });

            }

        });


  

        if (isExpanded) {

            button.attr("aria-expanded", "false");

            button.find("span").text("+");

            answer.stop(true, true).slideUp(250, function () {

                answer.prop("hidden", true);

            });

        } else {

            button.attr("aria-expanded", "true");

            button.find("span").text("−");

            answer.prop("hidden", false);

            answer.hide().slideDown(250);

        }

    });

});
