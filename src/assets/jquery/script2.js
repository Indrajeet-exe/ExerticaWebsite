
window.addEventListener("scroll", function () {
    var navbar = this.document.querySelector("nav");
    navbar.classList.toggle("scroll-nav", this.window.scrollY > 0)
})