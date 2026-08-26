const burger = document.querySelector(".nav-burger");
const navLinks = document.querySelector(".nav-links");
const icon = burger.querySelector("i");

burger.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    if (isOpen) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("active");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});