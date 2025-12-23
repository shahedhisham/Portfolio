
/* ===================== Theme Toggle ===================== */
let toggleBtn = document.getElementById("theme-toggle-button");
let html = document.documentElement;
let savedTheme = localStorage.getItem("theme");


if (savedTheme === "dark") {
  html.classList.add("dark");
  toggleBtn.setAttribute("aria-pressed", "true");
} else {
  html.classList.remove("dark");
  toggleBtn.setAttribute("aria-pressed", "false");
}


toggleBtn.addEventListener("click", function () {
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
    toggleBtn.setAttribute("aria-pressed", "false");
  } else {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
    toggleBtn.setAttribute("aria-pressed", "true");
  }
});
/* =====================  Active Navbar Link on Scroll ===================== */

function activeNavbar() {
  let sections = document.querySelectorAll("section[id]");
  let navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", function () {
    let currentSection = "";

    for (let i = 0; i < sections.length; i++) {
      if (window.scrollY >= sections[i].offsetTop - 100) {
        currentSection = sections[i].id;
      }
    }

    for (let j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("active");

      if (navLinks[j].getAttribute("href") === "#" + currentSection) {
        navLinks[j].classList.add("active");
      }
    }
  });
}
// ============================ small screen nav ============================

function smallNav() {
  let navLinks = document.querySelector(".nav-links");

  let headerContainer = document.querySelector("#header .container");

  let menuButton = document.createElement("button");

  menuButton.className =
    "mobile-menu-btn lg:hidden text-slate-900 dark:text-white text-2xl";

  menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

  headerContainer.appendChild(menuButton);

  menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });

  let navItems = navLinks.querySelectorAll("a");

  for (let i = 0; i < navItems.length; i++) {
    navItems[i].addEventListener("click", function () {
      navLinks.classList.remove("active");

      let icon = menuButton.querySelector("i");
      icon.className = "fa-solid fa-bars";

      menuButton.setAttribute("aria-label", "فتح القائمة");
    });
  }
}

/* ===================== Scroll to Top Button ===================== */

let scrollToTopBtn = document.getElementById("scroll-to-top");
function toggleScrollToTop() {
    if (window.scrollY > 300) { 
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
}

window.addEventListener('scroll', toggleScrollToTop);

scrollToTopBtn.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ===================== Settings Sidebar ===================== */

function Settings() {
  const settingsSidebar = document.getElementById("settings-sidebar");
  const settingsButton = document.getElementById("settings-toggle");
  const closeButton = document.getElementById("close-settings");
  const resetButton = document.getElementById("reset-settings");
  const fontButtons = document.querySelectorAll(".font-option");
  const colorsContainer = document.getElementById("theme-colors-grid");

  if (!settingsSidebar || !settingsButton) {
    return;
  }

  function openSidebar() {
    settingsSidebar.classList.remove("translate-x-full");
    settingsButton.style.right = "20rem";
  }

  function closeSidebar() {
    settingsSidebar.classList.add("translate-x-full");
    settingsButton.style.right = "0";
  }

  settingsButton.addEventListener("click", openSidebar);

  closeButton.addEventListener("click", closeSidebar);

  document.addEventListener("click", function (event) {
    if (
      !settingsSidebar.contains(event.target) &&
      !settingsButton.contains(event.target) &&
      !settingsSidebar.classList.contains("translate-x-full")
    ) {
      closeSidebar();
    }
  });

  function changeFont(fontName) {
    document.body.classList.remove("font-tajawal");
    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-alexandria");

    document.body.classList.add("font-" + fontName);

    fontButtons.forEach(function (button) {
      if (button.getAttribute("data-font") === fontName) {
        button.classList.add("active", "border-primary");
        button.classList.remove("border-slate-200");
      } else {
        button.classList.remove("active", "border-primary");
        button.classList.add("border-slate-200");
      }
    });

    localStorage.setItem("selectedFont", fontName);
  }

  fontButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const fontName = button.getAttribute("data-font");
      changeFont(fontName);
    });
  });

   const colorToggle = [
    { primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
    { primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
    { primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    { primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
    { primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
    { primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
  ];

  if (colorsContainer) {
    colorsContainer.innerHTML = "";

    colorToggle.forEach(function (theme) {
      const colorButton = document.createElement("button");

      colorButton.className = "color-button";
      colorButton.style.width = "48px";
      colorButton.style.height = "48px";
      colorButton.style.borderRadius = "50%";
      colorButton.style.cursor = "pointer";
      colorButton.style.border = "2px solid #e2e8f0";
      colorButton.style.background =
        "linear-gradient(135deg, " +
        theme.primary +
        ", " +
        theme.secondary +
        ")";

      colorButton.setAttribute("data-primary", theme.primary);
      colorButton.setAttribute("data-secondary", theme.secondary);

      colorButton.addEventListener("click", function () {
        applyThemeColors(theme.primary, theme.secondary, theme.accent);

        const allColorButtons = colorsContainer.querySelectorAll("button");
        allColorButtons.forEach(function (btn) {
          btn.classList.remove("selected");
          btn.style.border = "2px solid #e2e8f0";
        });

        colorButton.classList.add("selected");
        colorButton.style.border = "2px solid #6366f1";
        colorButton.style.boxShadow = "0 0 0 2px white";

        localStorage.setItem(
          "selectedTheme",
          JSON.stringify({
            primary: theme.primary,
            secondary: theme.secondary,
            accent: theme.accent,
          })
        );
      });

      colorsContainer.appendChild(colorButton);
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      localStorage.removeItem("selectedTheme");
      localStorage.removeItem("selectedFont");

      changeFont("tajawal");

      const defaultTheme = colorToggle[0];
      applyThemeColors(
        defaultTheme.primary,
        defaultTheme.secondary,
        defaultTheme.accent
      );

      if (colorsContainer) {
        const allColorButtons = colorsContainer.querySelectorAll("button");
        allColorButtons.forEach(function (btn, index) {
          btn.classList.remove("selected");
          btn.style.border = "2px solid #e2e8f0";
          if (index === 0) {
            btn.classList.add("selected");
            btn.style.border = "2px solid #6366f1";
          }
        });
      }

      closeSidebar();
    });
  }

  function loadSavedFont() {
    const savedFont = localStorage.getItem("selectedFont");
    if (savedFont) {
      changeFont(savedFont);
    } else {
      changeFont("tajawal");
    }
  }

  loadSavedFont();
}
/* ===================== Apply Theme Colors Function ===================== */
function applyThemeColors(primary, secondary, accent) {
  document.documentElement.style.setProperty("--color-primary", primary);
  document.documentElement.style.setProperty("--color-secondary", secondary);
  document.documentElement.style.setProperty("--color-accent", accent);

  const primaryElements = document.querySelectorAll(
    ".bg-primary, .text-primary, .border-primary"
  );
  primaryElements.forEach(function (el) {
    if (el.classList.contains("bg-primary")) {
      el.style.backgroundColor = primary;
    }
    if (el.classList.contains("text-primary")) {
      el.style.color = primary;
    }
    if (el.classList.contains("border-primary")) {
      el.style.borderColor = primary;
    }
  });
}

/* ===================== Load Saved Theme Function===================== */
function loadSavedTheme() {
  const savedTheme = localStorage.getItem("selectedTheme");

  if (savedTheme) {
    const theme = JSON.parse(savedTheme);

    const primary = theme.primary || "#6366f1";
    const secondary = theme.secondary || "#8b5cf6";
    const accent = theme.accent || "#a855f7";

    applyThemeColors(primary, secondary, accent);

    setTimeout(function () {
      const colorButtons = document.querySelectorAll(
        "#theme-colors-grid button"
      );

      colorButtons.forEach(function (button) {
        if (
          button.getAttribute("data-primary") === primary &&
          button.getAttribute("data-secondary") === secondary
        ) {
          colorButtons.forEach(function (btn) {
            btn.classList.remove("selected");
            btn.style.border = "2px solid #e2e8f0";
          });

          button.classList.add("selected");
          button.style.border = "2px solid #6366f1";
        }
      });
    }, 100);
  }
}

/* ===================== Portfolio===================== */

function initPortfolioFilter() {
  let filterButtons = document.querySelectorAll(".portfolio-filter");
  let portfolioItems = document.querySelectorAll(".portfolio-item");

  for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      for (let j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white"
        );

        filterButtons[j].classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
          "border",
          "border-slate-300",
          "dark:border-slate-700"
        );
      }

      this.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );

      this.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700"
      );

      let filterValue = this.getAttribute("data-filter");

      for (let k = 0; k < portfolioItems.length; k++) {
        let category = portfolioItems[k].getAttribute("data-category");

        if (filterValue === "all" || category === filterValue) {
          portfolioItems[k].classList.remove("hidden");
        } else {
          portfolioItems[k].classList.add("hidden");
        }
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initPortfolioFilter();

  Settings();

  loadSavedTheme();

  activeNavbar();

  smallNav();
});
/* =====================  carousel ===================== */

let carousel = document.getElementById("testimonials-carousel");
let cards = document.querySelectorAll(".testimonial-card");
let btnNext = document.getElementById("next-testimonial");
let btnPrev = document.getElementById("prev-testimonial");

let currentIndex = 0;

function getVisibleCards() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  } else {
    return 1;
  }
}

function getCardWidth() {
  const card = cards[0];
  const style = window.getComputedStyle(card);
  const margin = parseFloat(style.marginLeft) + parseFloat(style.marginRight);
  return card.offsetWidth + margin;
}

function updateCarousel() {
  const cardWidth = getCardWidth();
  carousel.style.transition = "transform 0.5s ease-in-out";
  carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;
}

btnNext.addEventListener("click", function () {
  const maxIndex = cards.length - getVisibleCards();

  if (currentIndex >= maxIndex) {
    currentIndex = 0;
  } else {
    currentIndex++;
  }

  updateCarousel();
});

btnPrev.addEventListener("click", function () {
  const maxIndex = cards.length - getVisibleCards();

  if (currentIndex <= 0) {
    currentIndex = maxIndex;
  } else {
    currentIndex--;
  }

  updateCarousel();
});

window.addEventListener("resize", function () {
  updateCarousel();
});

/* =====================  Regex ===================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const projectTypeSelect = document.getElementById("project-type");
  const budgetSelect = document.getElementById("budget");
  const projectDetails = document.getElementById("project-details");

  function showError(input, message) {
    let errorEl = input.nextElementSibling;
    if (!errorEl || !errorEl.classList.contains("text-red-500")) {
      errorEl = document.createElement("p");
      errorEl.className = "text-red-500 mt-1 text-sm";
      input.insertAdjacentElement("afterend", errorEl);
    }
    errorEl.textContent = message;
    input.classList.add("border-red-500");
  }

  function clearError(input) {
    let errorEl = input.nextElementSibling;
    if (errorEl && errorEl.classList.contains("text-red-500")) {
      errorEl.remove();
    }
    input.classList.remove("border-red-500");
  }

  const regex = {
    fullName: /^[\u0600-\u06FF\s]{3,}$/i,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^(?:\+20|0)?1[0125][0-9]{8}$/,
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    if (!fullNameInput.value.trim()) {
      showError(fullNameInput, "الاسم الكامل مطلوب");
      valid = false;
    } else if (!regex.fullName.test(fullNameInput.value)) {
      showError(fullNameInput, "الاسم غير صالح");
      valid = false;
    } else clearError(fullNameInput);

    if (!emailInput.value.trim()) {
      showError(emailInput, "البريد الإلكتروني مطلوب");
      valid = false;
    } else if (!regex.email.test(emailInput.value)) {
      showError(emailInput, "البريد الإلكتروني غير صالح");
      valid = false;
    } else clearError(emailInput);

    if (!phoneInput.value.trim()) {
      showError(phoneInput, "رقم الهاتف مطلوب");
      valid = false;
    } else if (!regex.phone.test(phoneInput.value)) {
      showError(phoneInput, "رقم الهاتف المصري غير صالح");
      valid = false;
    } else clearError(phoneInput);

    if (!projectTypeSelect.value) {
      showError(projectTypeSelect, "اختر نوع المشروع");
      valid = false;
    } else clearError(projectTypeSelect);

    if (!budgetSelect.value) {
      showError(budgetSelect, "اختر الميزانية المتوقعة");
      valid = false;
    } else clearError(budgetSelect);

    if (!projectDetails.value.trim()) {
      showError(projectDetails, "أدخل تفاصيل المشروع");
      valid = false;
    } else clearError(projectDetails);

    if (valid) {
      Swal.fire({
        title: "شكراً!",
        text: "شكراً على المشاركة! سنتواصل معك قريباً.",
        icon: "success",
        confirmButtonText: "حسناً",
      });
      form.reset(); 
    }
  });
});