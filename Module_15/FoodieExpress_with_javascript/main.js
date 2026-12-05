// ==========================================
// FoodieExpress - Main JavaScript Application
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------
  // 1. Mobile Navigation Menu Toggle
  // ------------------------------------------
  const menuBtn = document.getElementById("menu-btn");
  const menuIcon = document.getElementById("menu-icon");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const isHidden = mobileNav.classList.contains("hidden");
      if (isHidden) {
        mobileNav.classList.remove("hidden");
        menuIcon.setAttribute("class", "ri-close-line");
      } else {
        mobileNav.classList.add("hidden");
        menuIcon.setAttribute("class", "ri-menu-line");
      }
    });

    // Close mobile nav when clicking any nav link
    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.add("hidden");
        if (menuIcon) menuIcon.setAttribute("class", "ri-menu-line");
      });
    });
  }

  // ------------------------------------------
  // 2. Cart Counter & Toast Notification
  // ------------------------------------------
  let cartItemsCount = 0;
  const cartCountEl = document.getElementById("cart-count");
  const mobileCartCountEl = document.getElementById("mobile-cart-count");
  const orderCards = document.querySelectorAll(".btn-order-card");
  const orderToast = document.getElementById("order-toast");
  const toastMsg = document.getElementById("toast-msg");
  const toastTitle = document.getElementById("toast-title");
  const closeToastBtn = document.getElementById("close-toast-btn");
  let toastTimeout = null;

  function showToast(dishName, price) {
    if (!orderToast) return;
    if (toastTitle) toastTitle.textContent = "Added to Bag! 🛒";
    if (toastMsg) toastMsg.textContent = `${dishName} ($${price}) ready for checkout.`;

    orderToast.classList.remove("toast-hidden");
    orderToast.classList.add("toast-visible");

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      orderToast.classList.remove("toast-visible");
      orderToast.classList.add("toast-hidden");
    }, 3500);
  }

  if (closeToastBtn) {
    closeToastBtn.addEventListener("click", () => {
      if (orderToast) {
        orderToast.classList.remove("toast-visible");
        orderToast.classList.add("toast-hidden");
      }
    });
  }

  orderCards.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      cartItemsCount += 1;
      if (cartCountEl) cartCountEl.textContent = cartItemsCount;
      if (mobileCartCountEl) mobileCartCountEl.textContent = cartItemsCount;

      const dishName = btn.getAttribute("data-dish") || "Delicious Meal";
      const price = btn.getAttribute("data-price") || "12.50";

      // Bounce button micro-animation
      btn.classList.add("scale-95");
      setTimeout(() => btn.classList.remove("scale-95"), 150);

      showToast(dishName, price);
    });
  });

  // Cart button click feedback
  const cartBtn = document.getElementById("cart-btn");
  const mobileCartBtn = document.getElementById("mobile-cart-btn");
  [cartBtn, mobileCartBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => {
        if (cartItemsCount === 0) {
          showToast("Your Bag is Empty", "0.00");
          if (toastTitle) toastTitle.textContent = "Cart Notification 🛍️";
          if (toastMsg) toastMsg.textContent = "Browse our menu & add tasty dishes to order!";
        } else {
          showToast(`Total Items: ${cartItemsCount}`, "Ready");
          if (toastTitle) toastTitle.textContent = "Your Bag 🛍️";
          if (toastMsg) toastMsg.textContent = `You have ${cartItemsCount} item(s) waiting for fast delivery!`;
        }
      });
    }
  });

  // ------------------------------------------
  // 3. Modals: Sign In & Sign Up
  // ------------------------------------------
  const signinModal = document.getElementById("signin-modal");
  const signupModal = document.getElementById("signup-modal");

  const openSigninBtn = document.getElementById("open-signin-btn");
  const mobileSigninBtn = document.getElementById("mobile-signin-btn");
  const closeSigninBtn = document.getElementById("close-signin-btn");

  const openSignupBtn = document.getElementById("open-signup-btn");
  const mobileSignupBtn = document.getElementById("mobile-signup-btn");
  const closeSignupBtn = document.getElementById("close-signup-btn");

  const switchToSignup = document.getElementById("switch-to-signup");
  const switchToSignin = document.getElementById("switch-to-signin");

  function openModal(modal) {
    if (!modal) return;
    modal.classList.remove("modal-hidden");
    modal.classList.add("modal-visible");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("modal-visible");
    modal.classList.add("modal-hidden");
    document.body.style.overflow = "";
  }

  // Open Sign In
  [openSigninBtn, mobileSigninBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => {
        if (mobileNav) mobileNav.classList.add("hidden");
        if (menuIcon) menuIcon.setAttribute("class", "ri-menu-line");
        openModal(signinModal);
      });
    }
  });

  // Close Sign In
  if (closeSigninBtn) {
    closeSigninBtn.addEventListener("click", () => closeModal(signinModal));
  }

  // Open Sign Up
  [openSignupBtn, mobileSignupBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => {
        if (mobileNav) mobileNav.classList.add("hidden");
        if (menuIcon) menuIcon.setAttribute("class", "ri-menu-line");
        openModal(signupModal);
      });
    }
  });

  // Close Sign Up
  if (closeSignupBtn) {
    closeSignupBtn.addEventListener("click", () => closeModal(signupModal));
  }

  // Switch between modals
  if (switchToSignup) {
    switchToSignup.addEventListener("click", () => {
      closeModal(signinModal);
      setTimeout(() => openModal(signupModal), 150);
    });
  }

  if (switchToSignin) {
    switchToSignin.addEventListener("click", () => {
      closeModal(signupModal);
      setTimeout(() => openModal(signinModal), 150);
    });
  }

  // Close on backdrop click
  [signinModal, signupModal].forEach((modal) => {
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(signinModal);
      closeModal(signupModal);
    }
  });

  // Handle Sign In & Sign Up Form Submissions
  const signinForm = document.getElementById("signin-form");
  const signupForm = document.getElementById("signup-form");

  if (signinForm) {
    signinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("signin-email")?.value || "Foodie";
      closeModal(signinModal);
      showToast("Signed In Successfully!", "0.00");
      if (toastTitle) toastTitle.textContent = `Welcome back! 🎉`;
      if (toastMsg) toastMsg.textContent = `Logged in as ${email}`;
      signinForm.reset();
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name")?.value || "Foodie";
      closeModal(signupModal);
      showToast("Account Created!", "0.00");
      if (toastTitle) toastTitle.textContent = `Welcome to FoodieExpress! 🎉`;
      if (toastMsg) toastMsg.textContent = `Hello ${name}, your 20% discount is now active!`;
      signupForm.reset();
    });
  }

  // ------------------------------------------
  // 4. Special Offer Promo Code Copy
  // ------------------------------------------
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const copyBtnText = document.getElementById("copy-btn-text");

  if (copyCodeBtn && copyBtnText) {
    copyCodeBtn.addEventListener("click", () => {
      navigator.clipboard
        .writeText("FOODIE20")
        .then(() => {
          copyBtnText.textContent = "COPIED! 🎉";
          copyCodeBtn.classList.add("bg-green-100", "text-green-700");
          setTimeout(() => {
            copyBtnText.textContent = "Copy Code";
            copyCodeBtn.classList.remove("bg-green-100", "text-green-700");
          }, 2500);
        })
        .catch(() => {
          copyBtnText.textContent = "CODE: FOODIE20";
        });
    });
  }

  // ------------------------------------------
  // 5. Promotional Countdown Timer (Dynamic)
  // ------------------------------------------
  const countdownEl = document.getElementById("offer-countdown");
  if (countdownEl) {
    let totalSeconds = 2 * 3600 + 45 * 60 + 18; // 2h 45m 18s
    setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        const hours = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        countdownEl.textContent = `${String(hours).padStart(2, "0")}h : ${String(
          mins
        ).padStart(2, "0")}m : ${String(secs).padStart(2, "0")}s left`;
      }
    }, 1000);
  }

  // ------------------------------------------
  // 6. Track Order Form Interactivity
  // ------------------------------------------
  const trackOrderForm = document.getElementById("track-order-form");
  const orderSearchInput = document.getElementById("order-search-input");

  if (trackOrderForm && orderSearchInput) {
    trackOrderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = orderSearchInput.value.trim();
      if (!orderId) return;
      showToast(orderId, "Live");
      if (toastTitle) toastTitle.textContent = `Tracking Order ${orderId} 🛵`;
      if (toastMsg) toastMsg.textContent = `Your meal is en route with estimated arrival in 18 minutes!`;
    });
  }

  // ------------------------------------------
  // 7. Swiper Carousel for Testimonials
  // ------------------------------------------
  if (typeof Swiper !== "undefined") {
    new Swiper(".swiper", {
      loop: true,
      spaceBetween: 30,
      grabCursor: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
  }

  // ------------------------------------------
  // 8. ScrollReveal Animations
  // ------------------------------------------
  if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
      distance: "40px",
      duration: 900,
      easing: "ease-out",
      reset: false,
    });

    sr.reveal(".header__content h1", { origin: "bottom", delay: 200 });
    sr.reveal(".header__content h3", { origin: "bottom", delay: 350 });
    sr.reveal(".header__content .section__description", { origin: "bottom", delay: 450 });
    sr.reveal(".header__btn", { origin: "bottom", delay: 550 });
    sr.reveal(".header__image img", { origin: "right", delay: 300 });

    sr.reveal("#category .group", { origin: "bottom", interval: 150 });
    sr.reveal(".special__card", { origin: "bottom", interval: 150 });
    sr.reveal(".banner__card", { origin: "bottom", interval: 200 });

    sr.reveal(".chef__image img", { origin: "left", delay: 300 });
    sr.reveal(".chef__content", { origin: "right", delay: 400 });
  }
});
