(() => {
  // 1. Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    const closeNav = () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("is-open", !expanded);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  // 2. Explore Rosarito Carousel
  const carouselTrack = document.getElementById("rosarito-track");
  const carouselPrev = document.getElementById("rosarito-prev");
  const carouselNext = document.getElementById("rosarito-next");
  const carouselDots = document.getElementById("rosarito-dots");

  if (carouselTrack && carouselPrev && carouselNext && carouselDots) {
    const slides = Array.from(carouselTrack.querySelectorAll(".carousel-slide"));
    let activeSlide = 0;

    const updateDots = (index) => {
      activeSlide = Math.max(0, Math.min(index, slides.length - 1));
      carouselDots.querySelectorAll(".carousel-dot").forEach((dot, i) => {
        dot.setAttribute("aria-selected", String(i === activeSlide));
      });
    };

    const scrollToSlide = (index) => {
      const targetIndex = (index + slides.length) % slides.length;
      const target = slides[targetIndex];
      if (!target) return;
      carouselTrack.scrollTo({ left: target.offsetLeft - carouselTrack.offsetLeft, behavior: "smooth" });
      updateDots(targetIndex);
    };

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to Rosarito photo ${index + 1}`);
      dot.setAttribute("aria-selected", String(index === 0));
      dot.addEventListener("click", () => scrollToSlide(index));
      carouselDots.appendChild(dot);
    });

    carouselPrev.addEventListener("click", () => scrollToSlide(activeSlide - 1));
    carouselNext.addEventListener("click", () => scrollToSlide(activeSlide + 1));

    carouselTrack.addEventListener("scroll", () => {
      const scrollLeft = carouselTrack.scrollLeft;
      let closest = 0;
      let minDist = Infinity;
      slides.forEach((slide, i) => {
        const dist = Math.abs(slide.offsetLeft - carouselTrack.offsetLeft - scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      updateDots(closest);
    }, { passive: true });
  }

  // 3. Copy phone number button
  const copyBtn = document.getElementById("copy-phone-btn");
  const copyStatus = document.getElementById("copy-phone-status");

  if (copyBtn && copyStatus) {
    let statusTimer;
    copyBtn.addEventListener("click", async () => {
      const phone = copyBtn.dataset.phone || "+1 (858) 229-0184";
      try {
        await navigator.clipboard.writeText(phone);
      } catch {
        const input = document.createElement("input");
        input.value = phone;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
      }
      copyStatus.textContent = "Copied +1 (858) 229-0184 to clipboard!";
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => {
        copyStatus.textContent = "";
      }, 3000);
    });
  }

  // 4. Reusable accessible Lightbox scoped per gallery
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (lightbox && lightboxImg && lightboxCaption && lightboxCounter && prevBtn && nextBtn) {
    let items = [];
    let currentIndex = 0;
    let lastTrigger = null;
    let touchStartX = 0;

    const renderSlide = () => {
      const active = items[currentIndex];
      if (!active) return;
      lightboxImg.src = active.src;
      lightboxImg.alt = active.alt;
      lightboxCaption.textContent = active.caption;
      lightboxCaption.hidden = !active.caption;
      lightboxCounter.textContent = `${currentIndex + 1} / ${items.length}`;
    };

    const openLightbox = (galleryItems, index, trigger) => {
      items = galleryItems;
      currentIndex = index;
      lastTrigger = trigger;
      renderSlide();
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lightbox-close").focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    };

    const stepSlide = (delta) => {
      if (!items.length) return;
      currentIndex = (currentIndex + delta + items.length) % items.length;
      renderSlide();
    };

    document.querySelectorAll("[data-gallery]").forEach((gallery) => {
      const triggers = Array.from(gallery.querySelectorAll("[data-gallery-trigger]"));
      const galleryItems = triggers.map((btn) => {
        const img = btn.querySelector("img");
        const caption = btn.querySelector(".gallery-caption");
        return {
          src: img.getAttribute("src"),
          alt: img.getAttribute("alt") || "",
          caption: caption ? caption.textContent.trim() : "",
        };
      });

      triggers.forEach((btn, index) => {
        btn.addEventListener("click", () => openLightbox(galleryItems, index, btn));
      });
    });

    prevBtn.addEventListener("click", () => stepSlide(-1));
    nextBtn.addEventListener("click", () => stepSlide(1));

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepSlide(-1);
      if (event.key === "ArrowRight") stepSlide(1);
    });

    lightbox.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    lightbox.addEventListener("touchend", (event) => {
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 40) {
        stepSlide(deltaX < 0 ? 1 : -1);
      }
    }, { passive: true });
  }
})();
