document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const message = document.getElementById("successMessage");
    message.style.display = "block";
    this.reset();
    setTimeout(() => {
        message.style.display = "none";
    }, 3000);
});