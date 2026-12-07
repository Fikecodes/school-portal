const pages = Array.from(document.querySelectorAll(".page"));
const serviceMenu = document.getElementById("navDrop");
const menuToggle = document.getElementById("menuToggle");
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileNav = document.getElementById("mobileNav");

function showPage(pageId) {
    const targetPage = document.getElementById(pageId);
    if (!targetPage) return;

    pages.forEach((page) => {
        page.classList.toggle("active-page", page === targetPage);
    });

    serviceMenu.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("mobile-nav-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
    const pageLink = event.target.closest("[data-page]");
    if (pageLink) {
        event.preventDefault();
        showPage(pageLink.dataset.page);
        return;
    }

    if (event.target.closest("#menuToggle")) {
        const isOpen = serviceMenu.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        return;
    }

    if (event.target.closest("#mobileMenuToggle")) {
        const isOpen = mobileNav.classList.toggle("mobile-nav-open");
        mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
        return;
    }

    if (!event.target.closest(".menu-container")) {
        serviceMenu.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

document.getElementById("documentUpload").addEventListener("change", (event) => {
    const file = event.target.files[0];
    document.getElementById("fileName").textContent = file ? file.name : "PDF, JPG, or PNG";
});
