const harmburger = document.querySelector(".harmburger-btn");

const navbar = document.querySelector("header nav");


harmburger.addEventListener("click", function() {
    navbar.classList.toggle("active");
})