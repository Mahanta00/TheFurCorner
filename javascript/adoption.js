
$(document).ready(function () {

    function searchPets() {

        let animal = $("#animal").val().toLowerCase();
        let age = $("#age").val().toLowerCase();
        let gender = $("#gender").val().toLowerCase();
        let location = $("#location").val().trim().toLowerCase();

        let visiblePets = 0;

        $(".pet-card").each(function () {

            let pet = $(this);

            let petAnimal = pet.attr("data-animal").toLowerCase();
            let petAge = pet.attr("data-age").toLowerCase();
            let petGender = pet.attr("data-gender").toLowerCase();
            let petLocation = pet.attr("data-location").toLowerCase();

            let matchesAnimal = animal === "" || petAnimal === animal;
            let matchesAge = age === "" || petAge === age;
            let matchesGender = gender === "" || petGender === gender;
            let matchesLocation = location === "" || petLocation.includes(location);

            if (
                matchesAnimal &&
                matchesAge &&
                matchesGender &&
                matchesLocation
            ) {

                pet.stop(true, true).fadeIn(300);
                visiblePets++;

            } else {

                pet.stop(true, true).fadeOut(300);

            }

        });



        $("#result-count").text(
            visiblePets + " pet(s) found matching your search."
        );

     

        if (visiblePets === 0) {

            $("#no-results").stop(true, true).fadeIn(300);

        } else {

            $("#no-results").stop(true, true).fadeOut(300);

        }

    }



    $("#search-pets").on("click", function () {

        searchPets();

    });



    $("#location").on("keypress", function (event) {

        if (event.which === 13) {

            event.preventDefault();
            searchPets();

        }

    });




    $("#reset-filters").on("click", function () {

        $("#animal").val("");
        $("#age").val("");
        $("#gender").val("");
        $("#location").val("");

        $(".pet-card").stop(true, true).fadeIn(300);

        $("#no-results").hide();

        $("#result-count").text(
            "Meet some lovely companions waiting for their forever families."
        );

    });


//info on each pets


const petDetails = {

    "Aki-kun": {
        animal: "Dog",
        age: "Young (1 year old)",
        gender: "Male",
        location: "Feltham",
        description: "Aki-kun is a playful and affectionate puppy who loves attention and outdoor adventures.",
        personality: "Playful, friendly and energetic.",
        needs: "Aki-kun needs a loving home with regular exercise, training and companionship."
    },

    "Tama-chan": {
        animal: "Cat",
        age: "Young (6 months old)",
        gender: "Female",
        location: "London",
        description: "Tama-chan is a gentle and curious kitten looking for a caring family.",
        personality: "Curious, gentle and affectionate.",
        needs: "Tama-chan needs a safe and comfortable home with plenty of care and attention."
    },

    "Taro": {
        animal: "Dog",
        age: "Young (4 months old) ",
        gender: "Male",
        location: "Hounslow",
        description: "Taro is a friendly young dog who enjoys walks, playtime and spending time with people.",
        personality: "Friendly, active and sociable.",
        needs: "Taro would enjoy a home where he receives regular exercise and companionship."
    },

    "Coco": {
        animal: "Cat",
        age: "Young (1 year old)",
        gender: "Female",
        location: "Feltham",
        description: "Coco is a relaxed and loving cat who enjoys peaceful surroundings.",
        personality: "Calm, loving and independent.",
        needs: "Coco needs a caring home where she can feel safe and comfortable."
    },

    "Momo-chan": {
        animal: "Rabbit",
        age: "Young 1 year 2 months old",
        gender: "Female",
        location: "London",
        description: "Momo-chan is a sweet and curious little rabbit who loves exploring her surroundings.",
        personality: "Curious, gentle and playful.",
        needs: "Momo-chan needs suitable housing, enrichment, companionship and appropriate daily care."
    },

    "Maruko": {
        animal: "Hamster",
        age: "Young (8 months old)",
        gender: "Male",
        location: "Hounslow",
        description: "Maruko is an active and friendly hamster who enjoys playing and exploring his habitat.",
        personality: "Active, curious and friendly.",
        needs: "Maruko needs a suitable enclosure, enrichment, fresh food and appropriate daily care."
    }

};


//pet details popup

    $(".view-details").on("click", function () {

        let petName = $(this).attr("data-pet");

        let pet = petDetails[petName];

        if (!pet) {
            return;
        }

        $("#modal-name").text("Meet " + petName);

        $("#modal-details").html(
            "<p><strong>Animal:</strong> " + pet.animal + "</p>" +
            "<p><strong>Age:</strong> " + pet.age + "</p>" +
            "<p><strong>Gender:</strong> " + pet.gender + "</p>" +
            "<p><strong>Location:</strong> " + pet.location + "</p>" +
            "<p><strong>About:</strong> " + pet.description + "</p>" +
            "<p><strong>Personality:</strong> " + pet.personality + "</p>" +
            "<p><strong>Care needs:</strong> " + pet.needs + "</p>"
        );

        $("#pet-modal")
            .css("display", "flex")
            .attr("aria-hidden", "false")
            .hide()
            .fadeIn(300);

    });


//popup close

    function closeModal() {

        $("#pet-modal").fadeOut(300, function () {

            $(this).attr("aria-hidden", "true");

        });

    }


    $("#close-modal").on("click", function () {

        closeModal();

    });


 

    $("#pet-modal").on("click", function (event) {

        if (event.target === this) {

            closeModal();

        }

    });



    $(document).on("keydown", function (event) {

        if (event.key === "Escape") {

            closeModal();

        }

    });


//enquiry on pets

    $("#modal-enquire").on("click", function () {

        let selectedPet = $("#modal-name").text().replace("Meet ", "");

        $("#pet-name").val(selectedPet);

        closeModal();

        // Move user to enquiry form

        $("html, body").animate({

            scrollTop: $("#enquiry").offset().top

        }, 600);

        $("#fullname").trigger("focus");

    });


//enquiry form
    $("#enquiry-form").on("submit", function (event) {

        event.preventDefault();

        let form = this;

     

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }

   

        let fullName = $("#fullname").val().trim();
        let email = $("#email").val().trim();
        let petName = $("#pet-name").val();
        let message = $("#message").val().trim();

    

        if (
            fullName === "" ||
            email === "" ||
            petName === "" ||
            message === ""
        ) {

            $("#enquiry-feedback")
                .text("Please complete all the fields.")
                .css("color", "#A33A2B");

            return;

        }

     

        let confirmation =
            "Thank you, " + fullName + "! " +
            "Your enquiry about " + petName +
            " has been recorded in this demonstration. " +
            "A real enquiry would need to be connected to the relevant rescue organisation.";

        $("#enquiry-feedback")
            .text(confirmation)
            .css("color", "#514033");

   

        form.reset();

    });

});
