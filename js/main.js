const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

    document.body.classList.toggle("menu-open", isOpen);
  });

  const navLinks = mainNav.querySelectorAll(".nav-link");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  document.addEventListener("click", function (event) {
    const clickedInsideNav = mainNav.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle) {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 980) {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }
  });
}

/* =====================================
   Hide and Show Header on Page Scroll
===================================== */

const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  let lastScrollPosition = window.scrollY;
  let scrollTicking = false;

  const updateHeader = () => {
    const currentScrollPosition = Math.max(window.scrollY, 0);
    const mobileMenu = document.querySelector(".main-nav");
    const menuToggle = document.querySelector(".menu-toggle");

    // Add a small shadow after leaving the top
    siteHeader.classList.toggle(
      "header-scrolled",
      currentScrollPosition > 10
    );

    // Always keep the header visible near the top
    if (currentScrollPosition <= 80) {
      siteHeader.classList.remove("header-hidden");
      lastScrollPosition = currentScrollPosition;
      scrollTicking = false;
      return;
    }

    // Do not hide while the mobile navigation is open
    const mobileMenuIsOpen =
      mobileMenu?.classList.contains("active") ||
      menuToggle?.classList.contains("active");

    if (mobileMenuIsOpen) {
      siteHeader.classList.remove("header-hidden");
      lastScrollPosition = currentScrollPosition;
      scrollTicking = false;
      return;
    }

    const scrollDifference =
      currentScrollPosition - lastScrollPosition;

    // Ignore very small movements to prevent flickering
    if (Math.abs(scrollDifference) < 6) {
      scrollTicking = false;
      return;
    }

    // Scroll down: hide header
    if (scrollDifference > 0) {
      siteHeader.classList.add("header-hidden");
    }

    // Scroll up: show header
    else {
      siteHeader.classList.remove("header-hidden");
    }

    lastScrollPosition = currentScrollPosition;
    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateHeader);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
}