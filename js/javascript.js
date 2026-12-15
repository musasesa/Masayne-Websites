
const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

// MOBILE NAVIGATION

menuButton.addEventListener("click", function () {

    const isOpen = navbar.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);

});


// CLOSE NAVIGATION AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value.trim();


    const subject = encodeURIComponent(
        "Website Enquiry: " + service
    );

    const body = encodeURIComponent(

        "Hello Masayne Services Company Limited,\n\n" +

        "My name is: " + name + "\n" +

        "Email: " + email + "\n" +

        "Service Required: " + service + "\n\n" +

        "Message:\n" + message

    );


    document.getElementById("formStatus").textContent =
        "Opening your email application...";


    window.location.href =
        "mailto:masaynesrevices001@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

});
