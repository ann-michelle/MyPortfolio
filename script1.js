
// MOBILE NAVIGATION
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");

        const icon = menuIcon.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });

});


// JAVA PROJECTS MODAL
const viewProjectsButton = document.getElementById("view-projects");
const projectModal = document.getElementById("project-modal");
const closeProjectsButton = document.getElementById("close-projects");


// OPEN PROJECTS
viewProjectsButton.addEventListener("click", function () {
    projectModal.classList.add("active");
    document.body.style.overflow = "hidden";
});


// CLOSE PROJECTS USING CLOSE BUTTON
closeProjectsButton.addEventListener("click", function () {
    projectModal.classList.remove("active");
    document.body.style.overflow = "auto";
});


// CLOSE PROJECTS WHEN CLICKING OUTSIDE THE CONTENT
projectModal.addEventListener("click", function (event) {

    if (event.target === projectModal) {
        projectModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }

});


// CLOSE PROJECTS USING ESCAPE KEY
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        projectModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }

});
