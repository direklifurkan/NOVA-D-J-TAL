
// MOBİL MENÜ

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

const menuButton = document.createElement("button");

menuButton.classList.add("menu-button");
menuButton.textContent = "☰";

navbar.appendChild(menuButton);

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// MENÜ LİNKLERİ

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// KAYDIRMA ANİMASYONU

const sections = document.querySelectorAll(
    ".about, .services, .projects, .contact"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function (section) {
    section.classList.add("hidden");
    observer.observe(section);
});


// YUKARI ÇIKMA BUTONU

const topButton = document.createElement("button");

topButton.textContent = "↑";
topButton.classList.add("top-button");

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        topButton.classList.add("visible");
    } else {
        topButton.classList.remove("visible");
    }

});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// FOOTER YILI

const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()} NOVA DIGITAL. 
    Tüm hakları saklıdır.</p>
`;


// PROJE KARTLARI

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {
        card.style.cursor = "pointer";
    });

});

console.log("NOVA DIGITAL başarıyla yüklendi!");
