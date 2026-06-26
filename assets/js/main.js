document.addEventListener("DOMContentLoaded", () => {
  // 1. Reveal on Scroll logic
  const observerOptions = { threshold: 0.15 };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  document
    .querySelectorAll(".reveal")
    .forEach((el) => revealObserver.observe(el));

  // 2. Smart Navigation (Active Link tracking)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { threshold: 0.5 },
  );

  sections.forEach((section) => navObserver.observe(section));

  // 3. Floating WhatsApp & Scroll to Top Visibility
  const waFloat = document.querySelector(".wa-float");
  const scrollTopBtn = document.getElementById("scrollToTop");
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      waFloat?.classList.add("visible");
      scrollTopBtn?.classList.add("visible");
      navbar?.classList.add("scrolled");
    } else {
      waFloat?.classList.remove("visible");
      scrollTopBtn?.classList.remove("visible");
      navbar?.classList.remove("scrolled");
    }
  });

  // 4. Smooth Scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const href = this.getAttribute("href");
      
      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 5. Mobile Menu Toggle
  const navbarToggle = document.getElementById("navbarToggle");
  const navMenu = document.querySelector(".navbar-nav");
  
  if (navbarToggle && navMenu) {
    // Create overlay
    let navOverlay = document.querySelector(".navbar-overlay");
    if (!navOverlay) {
      navOverlay = document.createElement("div");
      navOverlay.className = "navbar-overlay";
      document.body.appendChild(navOverlay);
    }

    const toggleMenu = () => {
      navMenu.classList.toggle("open");
      navOverlay.classList.toggle("visible");
      const isExpanded = navMenu.classList.contains("open");
      navbarToggle.setAttribute("aria-expanded", isExpanded);
      navbarToggle.classList.toggle("active");
      document.body.style.overflow = isExpanded ? "hidden" : "";
    };

    navbarToggle.addEventListener("click", toggleMenu);
    navOverlay.addEventListener("click", toggleMenu);

    // Close menu when a link is clicked
    const mobileLinks = navMenu.querySelectorAll(".nav-link, .nav-cta-btn");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navMenu.classList.contains("open")) {
          toggleMenu();
        }
      });
    });
  }
});
