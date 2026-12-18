const header = document.querySelector("#site-header");
const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const languageToggle = document.querySelector("#language-toggle");
const quoteForm = document.querySelector("#quote-form");
const formFeedback = document.querySelector("#form-feedback");

function setLanguage(language) {
  const isEnglish = language === "en";
  document.documentElement.lang = language;
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  document.title = isEnglish
    ? "Falcon International Transport | Transport & Logistics"
    : "فالكون العالمي للنقليات | Falcon International Transport";
  document.querySelector('meta[name="description"]').content = isEnglish
    ? "Falcon International Transport — transport, logistics and heavy equipment rental solutions in Buraydah, Al-Qassim."
    : "فالكون العالمي للنقليات — حلول النقل والخدمات اللوجستية وتأجير المعدات الثقيلة في بريدة، القصيم.";
  document.title = isEnglish
    ? "Falcon International Transport | Transport & Logistics"
    : "فالكون العالمي للنقليات | Falcon International Transport";
  document.querySelector('meta[name="description"]').content = isEnglish
    ? "Falcon International Transport — transport, logistics and heavy equipment rental solutions in Buraydah, Al-Qassim."
    : "فالكون العالمي للنقليات — حلول النقل والخدمات اللوجستية وتأجير المعدات الثقيلة في بريدة، القصيم.";

  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.textContent = isEnglish ? element.dataset.en : element.dataset.ar;
  });
  document.querySelectorAll("[data-ar-placeholder][data-en-placeholder]").forEach((element) => {
    element.placeholder = isEnglish
      ? element.dataset.enPlaceholder
      : element.dataset.arPlaceholder;
  });
  document.querySelectorAll("[data-ar-alt][data-en-alt]").forEach((element) => {
    element.alt = isEnglish ? element.dataset.enAlt : element.dataset.arAlt;
  });

  languageToggle.textContent = isEnglish ? "العربية" : "English";
  languageToggle.setAttribute(
    "aria-label",
    isEnglish ? "Switch to Arabic" : "التبديل إلى الإنجليزية",
  );
  menuToggle.setAttribute("aria-label", isEnglish ? "Open menu" : "فتح القائمة");
  primaryNav.setAttribute("aria-label", isEnglish ? "Main navigation" : "القائمة الرئيسية");
  primaryNav.setAttribute("aria-label", isEnglish ? "Main navigation" : "القائمة الرئيسية");
}

languageToggle.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "ar" ? "en" : "ar");
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
  header.classList.toggle("menu-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
    header.classList.remove("menu-open");
  }
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.textContent =
    document.documentElement.lang === "ar"
      ? "النموذج للعرض فقط ولا يرسل الطلب. تواصلوا معنا عبر الهاتف أو البريد الإلكتروني."
      : "This demo form does not send requests. Please contact us by phone or email.";
});

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
document.querySelector("#year").textContent = new Date().getFullYear();

const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));

if (heroSlides.length > 1) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const heroDotsContainer = document.querySelector("[data-hero-dots]");
  let heroIndex = 0;
  let heroTimer;

  function showHeroSlide(index) {
    heroSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    heroDots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === index;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
      dot.tabIndex = isActive ? 0 : -1;
    });
  }

  function stopHeroSlideshow() {
    window.clearInterval(heroTimer);
  }

  function startHeroSlideshow() {
    stopHeroSlideshow();
    if (reduceMotion.matches) return;
    heroTimer = window.setInterval(() => {
      heroIndex = (heroIndex + 1) % heroSlides.length;
      showHeroSlide(heroIndex);
    }, 4500);
  }

  document.querySelector(".hero").addEventListener("mouseenter", stopHeroSlideshow);
  document.querySelector(".hero").addEventListener("mouseleave", startHeroSlideshow);
  const heroDots = heroSlides.map((slide, index) => {
    const dot = document.createElement("button");
    dot.className = "service-dot hero-dot";
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `${document.documentElement.lang === "ar" ? "عرض الصورة" : "Show image"} ${index + 1}`);
    dot.setAttribute("aria-controls", "home");
    dot.addEventListener("click", () => {
      heroIndex = index;
      showHeroSlide(heroIndex);
      startHeroSlideshow();
    });
    heroDotsContainer.append(dot);
    return dot;
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHeroSlideshow();
    else startHeroSlideshow();
  });

  showHeroSlide(heroIndex);
  startHeroSlideshow();
}

const serviceCarousel = document.querySelector("[data-service-carousel]");

if (serviceCarousel) {
  const track = serviceCarousel.querySelector("[data-carousel-track]");
  const cards = Array.from(track.querySelectorAll(".service-card"));
  const previousButton = serviceCarousel.querySelector("[data-carousel-prev]");
  const nextButton = serviceCarousel.querySelector("[data-carousel-next]");
  const dotsContainer = serviceCarousel.querySelector("[data-carousel-dots]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let realIndex = cards.length;
  let autoplayTimer;
  let resumeTimer;
  let scrollResetTimer;

  cards.forEach((card, index) => {
    card.id = `service-slide-${index + 1}`;
  });

  const prependFragment = document.createDocumentFragment();
  cards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.removeAttribute("id");
    prependFragment.append(clone);
  });
  track.prepend(prependFragment);

  cards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.removeAttribute("id");
    track.append(clone);
  });

  const allCards = Array.from(track.querySelectorAll(".service-card"));

  let dots = [];

  function renderDots() {
    dotsContainer.replaceChildren();
    dots = [];
    for (let index = 0; index < cards.length; index += 1) {
      const dot = document.createElement("button");
      dot.className = "service-dot";
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `عرض الخدمة ${index + 1}`);
      dot.setAttribute("aria-controls", cards[index].id);
      dot.addEventListener("click", () => goToSlide(index, true));
      dotsContainer.append(dot);
      dots.push(dot);
    }
  }

  function getVisibleCardCount() {
    if (window.matchMedia("(max-width: 480px)").matches) return 1;
    if (window.matchMedia("(max-width: 1050px)").matches) return 2;
    return 3;
  }

  function getMaxIndex() {
    return cards.length - 1;
  }

  function goToSlide(index, userInitiated = false) {
    activeIndex = ((index % cards.length) + cards.length) % cards.length;
    realIndex = cards.length + activeIndex;
    const card = allCards[realIndex];
    track.scrollTo({
      left: card.offsetLeft,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
    updateDots();
    if (userInitiated) pauseAndResume();
  }

  function moveCircular(direction, userInitiated = false) {
    realIndex += direction;
    if (realIndex < cards.length) realIndex = allCards.length - 1;
    if (realIndex >= allCards.length) realIndex = cards.length;

    activeIndex = ((realIndex - cards.length) % cards.length + cards.length) % cards.length;
    track.scrollTo({
      left: allCards[realIndex].offsetLeft,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
    updateDots();
    if (userInitiated) pauseAndResume();
  }

  function updateDots() {
    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
      dot.tabIndex = isActive ? 0 : -1;
    });
  }

  function syncIndexFromScroll() {
    const trackLeft = track.getBoundingClientRect().left;
    let nearestIndex = 0;
    let nearestDistance = Infinity;

    allCards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    realIndex = nearestIndex;
    activeIndex = ((nearestIndex - cards.length) % cards.length + cards.length) % cards.length;
    updateDots();

    window.clearTimeout(scrollResetTimer);
    scrollResetTimer = window.setTimeout(() => {
      if (realIndex < cards.length) {
        realIndex = cards.length + activeIndex;
        track.scrollTo({ left: allCards[realIndex].offsetLeft, behavior: "auto" });
      } else if (realIndex >= cards.length * 2) {
        realIndex = cards.length + activeIndex;
        track.scrollTo({ left: allCards[realIndex].offsetLeft, behavior: "auto" });
      }
    }, reduceMotion.matches ? 0 : 180);
  }

  function stopAutoplay() {
    window.clearInterval(autoplayTimer);
  }

  function startAutoplay() {
    stopAutoplay();
    if (reduceMotion.matches) return;
    autoplayTimer = window.setInterval(() => {
      moveCircular(1);
    }, 5000);
  }

  function pauseAndResume() {
    stopAutoplay();
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(startAutoplay, 8000);
  }

  previousButton.addEventListener("click", () => {
    moveCircular(-1, true);
  });

  nextButton.addEventListener("click", () => {
    moveCircular(1, true);
  });

  track.addEventListener("scroll", syncIndexFromScroll, { passive: true });
  serviceCarousel.addEventListener("mouseenter", stopAutoplay);
  serviceCarousel.addEventListener("mouseleave", startAutoplay);
  serviceCarousel.addEventListener("focusin", stopAutoplay);
  serviceCarousel.addEventListener("focusout", startAutoplay);

  window.addEventListener("resize", () => {
    activeIndex = Math.min(activeIndex, getMaxIndex());
    renderDots();
    goToSlide(activeIndex);
  });

  renderDots();
  updateDots();
  track.scrollTo({ left: allCards[realIndex].offsetLeft, behavior: "auto" });
  startAutoplay();
}
