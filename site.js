
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        }

        menuToggle.addEventListener("click", function () {

            const opened = navLinks.classList.toggle("open");

            menuToggle.textContent = opened ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", String(opened));
            menuToggle.setAttribute(
                "aria-label",
                opened ? "Close menu" : "Open menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {
            if (
                navLinks.classList.contains("open") &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeMenu();
        });
    }


    // =========================
    // NAVIGATION SEARCH
    // =========================

    const navSearch = document.getElementById("navSearch");
    const searchInput = document.getElementById("searchInput");

    if (navSearch && searchInput) {

        navSearch.addEventListener("submit", function (event) {
            event.preventDefault();

            const query = searchInput.value.trim();

            if (!query) {
                alert("Please enter a food or drink name.");
                return;
            }

            window.location.href =
                "menu.html?q=" + encodeURIComponent(query);
        });
    }


    // =========================
    // MENU SEARCH
    // =========================

    const menuSearch = document.getElementById("menuSearch");
    const clearSearch = document.getElementById("clearSearch");
    const menuProducts = document.querySelectorAll(".menu-product");
    const searchMessage = document.getElementById("searchMessage");

    function filterProducts(query) {

        let found = 0;
        const value = query.toLowerCase().trim();

        menuProducts.forEach(function (product) {

            const name = product.dataset.name || "";
            const description = product.dataset.description || "";

            const matches =
                name.toLowerCase().includes(value) ||
                description.toLowerCase().includes(value);

            product.style.display = matches ? "" : "none";

            if (matches) found++;
        });

        if (searchMessage) {
            if (!value) {
                searchMessage.textContent = "";
            } else if (found === 0) {
                searchMessage.textContent =
                    "Sorry! No matching products found.";
            } else {
                searchMessage.textContent =
                    found + " product(s) found.";
            }
        }
    }

    if (menuSearch) {

        const params = new URLSearchParams(window.location.search);
        const initialQuery = params.get("q") || "";

        menuSearch.value = initialQuery;
        filterProducts(initialQuery);

        menuSearch.addEventListener("input", function () {
            filterProducts(menuSearch.value);
        });
    }

    if (clearSearch) {
        clearSearch.addEventListener("click", function () {
            if (menuSearch) {
                menuSearch.value = "";
                filterProducts("");
                menuSearch.focus();
            }
        });
    }


    // =========================
    // PRODUCT DETAILS POPUP
    // =========================

    const modal = document.getElementById("productModal");
    const modalClose = document.getElementById("modalClose");

    const modalImage = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalPrice = document.getElementById("modalPrice");

    const detailButtons =
        document.querySelectorAll(".details-button");

    function closeModal() {
        if (!modal) return;

        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    detailButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const product = button.closest(".menu-product");

            if (!product || !modal) return;

            modalTitle.textContent = product.dataset.name;
            modalDescription.textContent =
                product.dataset.description;
            modalPrice.textContent = product.dataset.price;

            modalImage.src = product.dataset.image;
            modalImage.alt = product.dataset.name;

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            if (modalClose) modalClose.focus();
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (modal) {

        modal.addEventListener("click", function (event) {
            if (event.target === modal) closeModal();
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeModal();
        });
    }

});
