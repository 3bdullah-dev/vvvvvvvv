// ============ تهيئة AOS ============
document.addEventListener("DOMContentLoaded", () => {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      // تقليل الحركات على الموبايل لأداء أفضل
      disable: window.innerWidth < 480 ? "phone" : false,
    });
  }
});

// ============ SCROLL PROGRESS ============
let scrollTicking = false;
const scrollProgress = document.getElementById("scroll-progress");
const header = document.getElementById("header");

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Scroll progress bar
        if (scrollProgress) {
          scrollProgress.style.width = ((scrollTop / docHeight) * 100) + "%";
        }

        // Header
        if (header) {
          header.classList.toggle("scrolled", scrollTop > 50);
        }

        // Back to top
        const backToTop = document.getElementById("back-to-top");
        if (backToTop) {
          backToTop.classList.toggle("visible", scrollTop > 500);
        }

        // Active nav link
        updateActiveNav(scrollTop);

        scrollTicking = false;
      });
      scrollTicking = true;
    }
  },
  { passive: true }
);

// ============ ACTIVE NAV LINK ============
function updateActiveNav(scrollPos) {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  let current = "";
  const pos = scrollPos + 150;

  sections.forEach((section) => {
    if (pos >= section.offsetTop && pos < section.offsetTop + section.offsetHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

// ============ MOBILE MENU ============
const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

if (menuIcon && navbar) {
  menuIcon.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");
    menuIcon.classList.toggle("active", isOpen);
    menuIcon.setAttribute("aria-expanded", isOpen);
    // منع scroll الصفحة لما القائمة مفتوحة
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuIcon.classList.remove("active");
      menuIcon.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // إغلاق القائمة بالضغط على ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navbar.classList.contains("active")) {
      navbar.classList.remove("active");
      menuIcon.classList.remove("active");
      menuIcon.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });
}

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 80;
      window.scrollTo({
        top: target.offsetTop - headerHeight,
        behavior: "smooth",
      });
    }
  });
});

// ============ TYPED.JS ============
document.addEventListener("DOMContentLoaded", () => {
  if (typeof Typed !== "undefined") {
    new Typed(".multiple-text", {
      strings: [
        "مونتير فيديوهات ريلز",
        "Reels Editor",
        "Shorts Creator",
        "TikTok Specialist",
        "Motion Designer",
      ],
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
    });
  }
});

// ============ COUNTER ANIMATION ============
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.count);
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }
        };
        updateCounter();
        counterObserver.unobserve(counter);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-number").forEach((counter) => {
  counterObserver.observe(counter);
});

// ============ BACK TO TOP ============
const backToTop = document.getElementById("back-to-top");
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ============ PARALLAX - محسوق ومقلل على الموبايل ============
const orbs = document.querySelectorAll(".gradient-orb");
const isMobile = window.innerWidth < 768;

if (!isMobile && orbs.length) {
  let parallaxTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!parallaxTicking) {
        requestAnimationFrame(() => {
          const scrolled = window.pageYOffset;
          orbs.forEach((orb, index) => {
            const speed = (index + 1) * 0.12;
            orb.style.transform = `translate(${scrolled * speed * 0.2}px, ${scrolled * speed * 0.35}px)`;
          });
          parallaxTicking = false;
        });
        parallaxTicking = true;
      }
    },
    { passive: true }
  );
}

// ============ LIGHTBOX للتقييمات ============
(function () {
  const overlay = document.getElementById("lightbox-overlay");
  const img = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("lightbox-close");
  if (!overlay || !img) return;

  function openLightbox(src, alt) {
    img.src = src;
    img.alt = alt || "";
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
    setTimeout(() => { img.src = ""; }, 350);
  }

  document.querySelectorAll(".testimonial-screenshot").forEach((el) => {
    const image = el.querySelector("img");
    if (!image) return;
    el.addEventListener("click", () => openLightbox(image.src, image.alt));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("active")) closeLightbox();
  });
})();

// ============ LAZY LOAD IMAGES ============
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.classList.add("loaded");
          }
          imageObserver.unobserve(img);
        }
      });
    },
    { rootMargin: "200px" }
  );

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ============ CONSOLE EASTER EGG ============
console.log(
  "%c🎬 Abdullah Ahmed - Video Editor",
  "font-size: 24px; font-weight: bold; color: #38bdf8;"
);
console.log(
  "%cLooking for a video editor? Let's work together!",
  "font-size: 14px; color: #8b5cf6;"
);
