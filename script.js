(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===== Header: more opaque on scroll ===== */
  const header = $("#site-header") || $(".site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 25);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ===== Mobile Nav ===== */
  const hamburger = $("#hamburger") || $(".hamburger");
  const navLinks = $("#nav-links") || $(".nav-links");

  const setMenuOpen = (open) => {
    if (!navLinks) return;
    navLinks.classList.toggle("active", open);

    if (hamburger) {
      hamburger.setAttribute("aria-expanded", String(open));
      hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
  };

  const isMenuOpen = () => !!navLinks && navLinks.classList.contains("active");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

    // Close on nav click
    navLinks.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenuOpen(false);
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isMenuOpen()) setMenuOpen(false);
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!isMenuOpen()) return;
      const clickedInsideNav = navLinks.contains(e.target);
      const clickedHamburger = hamburger.contains(e.target);
      if (!clickedInsideNav && !clickedHamburger) setMenuOpen(false);
    });
  }

  /* ===== Reveal on scroll (pop-in) ===== */
  const revealEls = $$(".reveal");
  const reveal = (el) => el.classList.add("visible");

  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            reveal(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.16, rootMargin: "0px 0px -60px 0px" }
      );

      revealEls.forEach((el) => obs.observe(el));
    } else {
      revealEls.forEach(reveal);
    }
  }

  /* ===== Back to top ===== */
  const backToTop = $("#back-to-top");
  const toggleBackToTop = () => {
    if (!backToTop) return;
    backToTop.style.display = window.scrollY > 520 ? "block" : "none";
  };

  if (backToTop) {
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ===== Forms (clean client-side UX) ===== */
  const orderForm = $("#order-form");
  const orderMsg = $("#order-message");

  const subForm = $("#subscribe-form");
  const subMsg = $("#subscribe-message");

  const setMsg = (el, msg) => { if (el) el.textContent = msg; };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = orderForm.elements.name?.value?.trim();
      const email = orderForm.elements.email?.value?.trim();
      const product = orderForm.elements.product?.value;
      const quantity = Number(orderForm.elements.quantity?.value);

      if (!name) return setMsg(orderMsg, "Please enter your name.");
      if (!email || !isValidEmail(email)) return setMsg(orderMsg, "Please enter a valid email.");
      if (!product) return setMsg(orderMsg, "Please select a product.");
      if (!Number.isFinite(quantity) || quantity < 1) return setMsg(orderMsg, "Quantity must be 1 or more.");

      const pretty = product
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

      setMsg(orderMsg, `Thanks, ${name}! Your order for ${quantity} ${pretty}${quantity > 1 ? "s" : ""} is in.`);
      orderForm.reset();
    });
  }

  if (subForm) {
    subForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = subForm.elements.email?.value?.trim();
      if (!email || !isValidEmail(email)) return setMsg(subMsg, "Please enter a valid email.");

      setMsg(subMsg, `You’re subscribed! (${email})`);
      subForm.reset();
    });
  }
})();
