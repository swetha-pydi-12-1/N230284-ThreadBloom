alert("Welcome to the ThreadBloom website!");


const contactForm = document.getElementById("contactForm");

const formResponse = document.getElementById("formResponse");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    const email = document.getElementById("contactEmail").value.trim();

    const message = document.getElementById("contactMessage").value.trim();

    if (name === "" || email === "" || message === "") {

        formResponse.textContent = "Please fill in all the fields.";

    } else {

        formResponse.textContent =
            "Thank you, " + name +
            "! Your message has been noted. We appreciate you contacting ThreadBloom.";

        contactForm.reset();
    }

});
