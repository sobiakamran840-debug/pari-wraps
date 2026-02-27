document.addEventListener("DOMContentLoaded", () => {
    // Preloader
    const preloader = document.querySelector(".preloader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            if(preloader) preloader.classList.add("hidden");
        }, 500);
    });

    // Sticky Navbar
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            if(navbar) navbar.classList.add("scrolled");
        } else {
            if(navbar) navbar.classList.remove("scrolled");
        }
    });

    // Back to top button
    const backToTopBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            if(backToTopBtn) backToTopBtn.classList.add("active");
        } else {
            if(backToTopBtn) backToTopBtn.classList.remove("active");
        }
    });

    if(backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Product filtering
    const filterBtns = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            productCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // Countdown Timer (Visual demo)
    const countdownDays = document.getElementById("days");
    const countdownHours = document.getElementById("hours");
    const countdownMinutes = document.getElementById("minutes");
    const countdownSeconds = document.getElementById("seconds");

    let time = 7 * 24 * 60 * 60 + 12 * 60 * 60 + 45 * 60 + 30; // seconds

    setInterval(() => {
        if (time <= 0) return;
        time--;
        if (countdownDays && countdownHours && countdownMinutes && countdownSeconds) {
            const d = Math.floor(time / (24 * 60 * 60));
            const h = Math.floor((time / (3600)) % 24);
            const m = Math.floor((time / 60) % 60);
            const s = time % 60;

            countdownDays.innerText = d.toString().padStart(2, "0");
            countdownHours.innerText = h.toString().padStart(2, "0");
            countdownMinutes.innerText = m.toString().padStart(2, "0");
            countdownSeconds.innerText = s.toString().padStart(2, "0");
        }
    }, 1000);
});
