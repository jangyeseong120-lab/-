/*==================================================
CAFE BLOOM
main.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================
    LOADER
    =========================*/

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        loader.classList.add("hide");

    });

    /*=========================
    YEAR
    =========================*/

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    /*=========================
    HEADER
    =========================*/

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

    /*=========================
    MOBILE MENU
    =========================*/

    const menu = document.querySelector(".menu");

    const toggle =
    const menuToggle = document.querySelector(".menu-toggle");

    menuToggle.addEventListener("click", () => {

        menu.classList.toggle("active");

    });

    document.querySelectorAll(".menu a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("active");

        });

    });

    /*=========================
    SMOOTH SCROLL
    =========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

    /*=========================
    HERO SLIDER
    =========================*/

    const slides = document.querySelectorAll(".slide");

    const dots = document.querySelectorAll(".dot");

    let currentSlide = 0;

    function showSlide(index) {

        slides.forEach(slide => {

            slide.classList.remove("active");

        });

        dots.forEach(dot => {

            dot.classList.remove("active");

        });

        slides[index].classList.add("active");

        dots[index].classList.add("active");

    }

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length) {

            currentSlide = 0;

        }

        showSlide(currentSlide);

    }

    let slider = setInterval(nextSlide, 5000);

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            currentSlide = index;

            showSlide(currentSlide);

            clearInterval(slider);

            slider = setInterval(nextSlide, 5000);

        });

    });

    /*=========================
    LIGHTBOX
    =========================*/

    const gallery = document.querySelectorAll(".gallery-grid img");

    const lightbox = document.querySelector(".lightbox");

    const lightboxImg = document.getElementById("lightbox-img");

    const closeLightbox = document.querySelector(".close-lightbox");

    gallery.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.classList.add("show");

            lightboxImg.src = image.src;

            lightboxImg.alt = image.alt;

        });

    });

    closeLightbox.addEventListener("click", () => {

        lightbox.classList.remove("show");

    });

    lightbox.addEventListener("click", e => {

        if (e.target === lightbox) {

            lightbox.classList.remove("show");

        }

    });

    document.addEventListener("keydown", e => {

        if (e.key === "Escape") {

            lightbox.classList.remove("show");

        }

    });

    /*=========================
    SEARCH
    =========================*/

    const searchOverlay = document.querySelector(".search-overlay");

    const searchBtn = document.querySelector(".search-btn");

    const searchClose = document.querySelector(".search-close");

    const searchInput = document.getElementById("searchInput");

    const menuItems = document.querySelectorAll(".menu-item");

    searchBtn.addEventListener("click", () => {

        searchOverlay.classList.add("show");

        searchInput.focus();

    });

    searchClose.addEventListener("click", () => {

        searchOverlay.classList.remove("show");

        searchInput.value = "";

    });

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        menuItems.forEach(item => {

            const text = item.dataset.name.toLowerCase();

            item.style.display = text.includes(value) ? "" : "none";

        });

    });
    /*=========================
    DARK MODE
    =========================*/

    const themeToggle = document.querySelector(".theme-toggle");

    const body = document.body;

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        body.classList.add("dark");

        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';

    }

    themeToggle.addEventListener("click", () => {

        body.classList.toggle("dark");

        if (body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';

        } else {

            localStorage.setItem("theme", "light");

            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';

        }

    });

    /*=========================
    COUNTER
    =========================*/

    const counters = document.querySelectorAll(".count");

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.count);

            let current = 0;

            const step = Math.ceil(target / 100);

            function update() {

                current += step;

                if (current >= target) {

                    counter.textContent = target.toLocaleString();

                } else {

                    counter.textContent = current.toLocaleString();

                    requestAnimationFrame(update);

                }

            }

            update();

            counterObserver.unobserve(counter);

        });

    }, {

        threshold: 0.5

    });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

    /*=========================
    SCROLL ANIMATION
    =========================*/

    const fadeElements = document.querySelectorAll(".fade-up");

    const fadeObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.15

    });

    fadeElements.forEach(item => {

        fadeObserver.observe(item);

    });

    /*=========================
    ACTIVE MENU
    =========================*/

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".menu a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;

            const height = section.offsetHeight;

            if (window.scrollY >= top && window.scrollY < top + height) {

                current = section.id;

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    /*=========================
    BACK TO TOP
    =========================*/

    const topButton = document.querySelector(".top-button");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topButton.classList.add("show");

        } else {

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    /*=========================
    RIPPLE EFFECT
    =========================*/

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            ripple.className = "ripple";

            ripple.style.left = `${e.offsetX}px`;

            ripple.style.top = `${e.offsetY}px`;

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });

});