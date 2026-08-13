/* =========================================================
   LuxeSpace Studio - Week 3 Interactive Features
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- Mobile navigation ---------- */
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
            menuBtn.setAttribute(
                "aria-expanded",
                navLinks.classList.contains("show") ? "true" : "false"
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => navLinks.classList.remove("show"));
        });
    }

    /* ---------- Dark mode with localStorage ---------- */
    const darkButton = document.getElementById("themeBtn");

    if (darkButton) {
        const savedTheme = localStorage.getItem("luxespace-theme");
        if (savedTheme === "dark") document.body.classList.add("dark");

        const updateThemeButton = () => {
            darkButton.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
            darkButton.setAttribute(
                "aria-label",
                document.body.classList.contains("dark")
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );
        };

        updateThemeButton();

        darkButton.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            localStorage.setItem(
                "luxespace-theme",
                document.body.classList.contains("dark") ? "dark" : "light"
            );
            updateThemeButton();
        });
    }

    /* ---------- Back to top ---------- */
    const topBtn = document.getElementById("topBtn");

    if (topBtn) {
        const updateTopButton = () => {
            topBtn.classList.toggle("visible", window.scrollY > 350);
        };

        updateTopButton();
        window.addEventListener("scroll", updateTopButton);

        topBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---------- Portfolio/gallery filters ---------- */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const filterCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filter = button.dataset.filter || "all";

            filterCards.forEach(card => {
                const show = filter === "all" || card.classList.contains(filter);
                card.style.display = show ? "" : "none";
            });
        });
    });

    /* ---------- Gallery lightbox ---------- */
    const galleryImages = document.querySelectorAll(".gallery img, .gallery-container img");

    if (galleryImages.length) {
        let lightbox = document.getElementById("luxespaceLightbox");

        if (!lightbox) {
            lightbox = document.createElement("div");
            lightbox.id = "luxespaceLightbox";
            lightbox.innerHTML = `
                <button class="lightbox-close" aria-label="Close image">&times;</button>
                <button class="lightbox-prev" aria-label="Previous image">&#10094;</button>
                <img class="lightbox-image" alt="">
                <button class="lightbox-next" aria-label="Next image">&#10095;</button>
                <div class="lightbox-caption"></div>
            `;
            document.body.appendChild(lightbox);
        }

        const imageEl = lightbox.querySelector(".lightbox-image");
        const captionEl = lightbox.querySelector(".lightbox-caption");
        let currentIndex = 0;

        const openLightbox = index => {
            currentIndex = index;
            const image = galleryImages[currentIndex];
            imageEl.src = image.src;
            imageEl.alt = image.alt || "LuxeSpace project";
            captionEl.textContent = image.alt || "";
            lightbox.classList.add("open");
            document.body.classList.add("lightbox-open");
        };

        const closeLightbox = () => {
            lightbox.classList.remove("open");
            document.body.classList.remove("lightbox-open");
        };

        galleryImages.forEach((image, index) => {
            image.style.cursor = "zoom-in";
            image.addEventListener("click", event => {
                event.preventDefault();
                openLightbox(index);
            });
        });

        lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);

        lightbox.querySelector(".lightbox-prev").addEventListener("click", () => {
            openLightbox((currentIndex - 1 + galleryImages.length) % galleryImages.length);
        });

        lightbox.querySelector(".lightbox-next").addEventListener("click", () => {
            openLightbox((currentIndex + 1) % galleryImages.length);
        });

        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) closeLightbox();
        });

        document.addEventListener("keydown", event => {
            if (!lightbox.classList.contains("open")) return;
            if (event.key === "Escape") closeLightbox();
            if (event.key === "ArrowLeft")
                openLightbox((currentIndex - 1 + galleryImages.length) % galleryImages.length);
            if (event.key === "ArrowRight")
                openLightbox((currentIndex + 1) % galleryImages.length);
        });
    }

    /* ---------- FAQ accordion ---------- */
    const faqQuestions = document.querySelectorAll(
        ".faq-question, .faq-item h3, .accordion-header"
    );

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            if (!item) return;
            item.classList.toggle("active");

            const answer = item.querySelector(
                ".faq-answer, .accordion-content, .answer"
            );
            if (answer) {
                answer.style.maxHeight = item.classList.contains("active")
                    ? answer.scrollHeight + "px"
                    : "0px";
            }
        });
    });

    /* ---------- Contact form validation ---------- */
    const contactForm =
        document.getElementById("contactForm") ||
        document.querySelector(".contact-form form") ||
        document.querySelector("form.contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = contactForm.querySelector("input[name='name'], input[type='text']");
            const email = contactForm.querySelector("input[name='email'], input[type='email']");
            const phone = contactForm.querySelector("input[name='phone'], input[type='tel']");
            const message = contactForm.querySelector("textarea");

            if (name && name.value.trim().length < 2) {
                alert("Please enter your name.");
                name.focus();
                return;
            }

            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                alert("Please enter a valid email address.");
                email.focus();
                return;
            }

            if (phone && phone.value.trim() && phone.value.replace(/\D/g, "").length < 10) {
                alert("Please enter a valid phone number.");
                phone.focus();
                return;
            }

            if (message && message.value.trim().length < 10) {
                alert("Please enter a little more detail about your project.");
                message.focus();
                return;
            }

            alert("Thank you! Your consultation request has been submitted successfully.");
            contactForm.reset();
        });
    }

    /* ---------- Newsletter interaction ---------- */
    document.querySelectorAll(".newsletter form").forEach(form => {
        form.addEventListener("submit", event => {
            event.preventDefault();

            const email = form.querySelector("input[type='email']");
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                alert("Please enter a valid email address.");
                email?.focus();
                return;
            }

            alert("You're subscribed to LuxeSpace updates!");
            form.reset();
        });
    });

    /* ---------- Project search (only if a search box exists) ---------- */
    const searchInput = document.getElementById("projectSearch");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const term = searchInput.value.toLowerCase().trim();

            document.querySelectorAll(".project-card").forEach(card => {
                card.style.display =
                    card.innerText.toLowerCase().includes(term) ? "" : "none";
            });
        });
    }

});
