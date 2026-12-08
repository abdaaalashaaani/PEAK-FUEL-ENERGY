
/* =====================================
   PEAK ENERGY - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // ===================================
  // STICKY NAVIGATION
  // ===================================

  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });


  // ===================================
  // MOBILE NAVIGATION
  // ===================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");

    });

  });


  // ===================================
  // SCROLL REVEAL ANIMATIONS
  // ===================================

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // ===================================
  // ANIMATED STATISTICS
  // ===================================

  const counters = document.querySelectorAll("[data-count]");

  const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      const counter = entry.target;

      const target = Number(counter.dataset.count);
      const suffix = counter.dataset.suffix || "";

      const duration = 1800;
      const startTime = performance.now();

      function updateCounter(currentTime) {

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progress, 4);

        const value = Math.floor(target * eased);

        counter.textContent = value.toLocaleString() + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }

      }

      requestAnimationFrame(updateCounter);

      observer.unobserve(counter);

    });

  }, {
    threshold: 0.6
  });

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });


  // ===================================
  // GALLERY LIGHTBOX
  // ===================================

  const galleryItems = document.querySelectorAll(".gallery-item");

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  let previousFocus = null;

  function openLightbox(item) {

    const image = item.querySelector("img");
    const caption = item.querySelector("span");

    if (!image) return;

    previousFocus = document.activeElement;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = caption ? caption.textContent : "";

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

    lightboxClose.focus();

  }

  function closeLightbox() {

    lightbox.classList.remove("active");
    document.body.style.overflow = "";

    lightboxImage.src = "";

    if (previousFocus) {
      previousFocus.focus();
    }

  }

  galleryItems.forEach(item => {

    item.addEventListener("click", () => {
      openLightbox(item);
    });

    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "Open gallery image");

    item.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(item);
      }

    });

  });

  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }

  });


  // ===================================
  // DEMONSTRATION SIGN IN
  // ===================================

  const signinForm = document.getElementById("signinForm");
  const signinMessage = document.getElementById("signinMessage");

  signinForm.addEventListener("submit", event => {

    event.preventDefault();

    signinMessage.textContent =
      "This is a demonstration portal. Account authentication is not yet connected.";

    // Do not store or transmit passwords from this demo.
    signinForm.reset();

  });


  // ===================================
  // CONTACT FORM
  // ===================================

  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !message) {

      formMessage.textContent = "Please complete all fields.";

      return;

    }

    const subject = encodeURIComponent(
      "New Peak Energy Website Enquiry"
    );

    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n\n` +
      `Message:\n${message}`
    );

    const mailtoLink =
      `mailto:info@peakenergy.com?subject=${subject}&body=${body}`;

    formMessage.textContent =
      "Opening your email application to send this enquiry...";

    window.location.href = mailtoLink;

  });


  // ===================================
  // SMOOTH SCROLLING
  // ===================================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", event => {

      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });


  // ===================================
  // IMAGE LOADING FALLBACK
  // ===================================

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.style.background = "#DCE8F7";

      img.alt = "Image unavailable - replace with a company photograph";

    });

  });


  console.log("PEAK ENERGY WEBSITE INITIALIZED");

});
