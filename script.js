// ================= LIGHT / DARK BUTTON =================

let isDarkMode = false;

const lightModeBtn = document.getElementById("lightModeBtn");
const darkModeBtn = document.getElementById("darkModeBtn");

lightModeBtn.addEventListener("click", () => {
  isDarkMode = false;
  updateThemeButtonStyles();
});

darkModeBtn.addEventListener("click", () => {
  isDarkMode = true;
  updateThemeButtonStyles();
});

function updateThemeButtonStyles() {
  const lightIcon = lightModeBtn.querySelector("svg");
  const darkIcon = darkModeBtn.querySelector("svg");

  if (isDarkMode) {

    // DARK AKTIF
    darkModeBtn.classList.add("bg-[#398AFF]");
    lightModeBtn.classList.remove("bg-[#398AFF]");

    darkIcon.classList.remove("text-gray-500");
    darkIcon.classList.add("text-white");

    lightIcon.classList.remove("text-white");
    lightIcon.classList.add("text-gray-600");

  } else {

    // LIGHT AKTIF
    lightModeBtn.classList.add("bg-[#398AFF]");
    darkModeBtn.classList.remove("bg-[#398AFF]");

    lightIcon.classList.remove("text-gray-600");
    lightIcon.classList.add("text-white");

    darkIcon.classList.remove("text-white");
    darkIcon.classList.add("text-gray-500");
  }
}

// kondisi awal = LIGHT
updateThemeButtonStyles();

// Language Toggle
let currentLang = "ID";

const idLangBtn = document.getElementById("idLangBtn");
const enLangBtn = document.getElementById("enLangBtn");

idLangBtn.addEventListener("click", () => {
  currentLang = "ID";
  updateLanguageButtonStyles();
});

enLangBtn.addEventListener("click", () => {
  currentLang = "EN";
  updateLanguageButtonStyles();
});

function updateLanguageButtonStyles() {
  if (currentLang === "ID") {
    idLangBtn.classList.add("font-semibold", "text-[#398AFF]");
    idLangBtn.classList.remove("text-gray-500", "hover:text-gray-800");
    
    enLangBtn.classList.remove("font-semibold", "text-[#398AFF]");
    enLangBtn.classList.add("text-gray-500", "hover:text-gray-800");
  } else {
    idLangBtn.classList.remove("font-semibold", "text-[#398AFF]");
    idLangBtn.classList.add("text-gray-500", "hover:text-gray-800");
    
    enLangBtn.classList.add("font-semibold", "text-[#398AFF]");
    enLangBtn.classList.remove("text-gray-500", "hover:text-gray-800");
  }
}

function renderDeviceOverviewChart() {
  const chart = document.getElementById("deviceOverviewChart");

  if (!chart) return;

  const chartMax = Number(chart.dataset.chartMax) || 2000;

  chart.querySelectorAll("[data-chart-item]").forEach((item) => {
    const value = Math.max(0, Number(item.dataset.value) || 0);
    const bar = item.querySelector("[data-chart-bar]");
    const label = item.querySelector("[data-chart-label]");
    const valueLabel = item.querySelector("[data-chart-value]");
    const barHeight = Math.min((value / chartMax) * 100, 100);

    if (bar) {
      bar.style.height = `${barHeight}%`;
    }

    if (valueLabel) {
      valueLabel.textContent = value.toLocaleString("id-ID");
      valueLabel.style.bottom = `calc(${barHeight}% + 4px)`;
    }

    if (label && item.dataset.label) {
      label.textContent = item.dataset.label;
    }
  });
}

function updateDeviceOverviewChart(response) {
  const chart = document.getElementById("deviceOverviewChart");
  const chartItems = response?.items || response;

  if (!chart || !Array.isArray(chartItems)) return;

  if (response?.max) {
    chart.dataset.chartMax = response.max;
  }

  chart.querySelectorAll("[data-chart-item]").forEach((chartItem) => {
    const backendItem = chartItems.find(
      (item) => item.label === chartItem.dataset.label,
    );

    if (backendItem) {
      chartItem.dataset.value = backendItem.value;
    }
  });

  renderDeviceOverviewChart();
}

window.updateDeviceOverviewChart = updateDeviceOverviewChart;
renderDeviceOverviewChart();

// Sidebar Toggle dengan Hide/Show Text
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const dashboardText = document.getElementById("dashboardText");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const headerActions = document.getElementById("headerActions");
const headerActionsToggle = document.getElementById("headerActionsToggle");
const notificationDropdown = document.getElementById("notificationDropdown");
const profileDropdown = document.getElementById("profileDropdown");
const notificationToggles = document.querySelectorAll(
  "#notificationToggleMobile, #notificationToggleDesktop",
);
const profileToggles = document.querySelectorAll(
  "#profileToggleMobile, #profileAvatarToggle, #profileToggleDesktop",
);

function setSidebarOpen(isOpen) {
  sidebar.classList.toggle("translate-x-0", isOpen);
  sidebar.classList.toggle("-translate-x-full", !isOpen);
  sidebarOverlay.classList.toggle("hidden", !isOpen);
}

sidebarToggle.addEventListener("click", () => {
  if (window.innerWidth < 1280) {
    setSidebarOpen(sidebar.classList.contains("-translate-x-full"));
    return;
  }

  sidebar.classList.toggle("w-64");
  sidebar.classList.toggle("w-20");
  
  // Toggle text visibility
  if (sidebar.classList.contains("w-20")) {
    dashboardText.classList.add("hidden");
  } else {
    dashboardText.classList.remove("hidden");
  }
});

sidebarOverlay.addEventListener("click", () => setSidebarOpen(false));

function closeHeaderDropdowns() {
  notificationDropdown.classList.add("hidden");
  profileDropdown.classList.add("hidden");
  notificationToggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "false"));
  profileToggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "false"));
}

function toggleHeaderDropdown(dropdown, toggles) {
  const isOpen = !dropdown.classList.contains("hidden");
  closeHeaderDropdowns();

  if (!isOpen) {
    dropdown.classList.remove("hidden");
    toggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "true"));
  }
}

notificationToggles.forEach((toggle) => {
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleHeaderDropdown(notificationDropdown, notificationToggles);
  });
});

profileToggles.forEach((toggle) => {
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleHeaderDropdown(profileDropdown, profileToggles);
  });
});

document.addEventListener("click", (event) => {
  if (!notificationDropdown.contains(event.target) && !profileDropdown.contains(event.target)) {
    closeHeaderDropdowns();
  }
});

headerActionsToggle.addEventListener("click", () => {
  const isOpen = !headerActions.classList.contains("hidden");
  headerActions.classList.toggle("hidden", isOpen);
  headerActionsToggle.setAttribute("aria-expanded", String(!isOpen));
  headerActionsToggle.querySelector("svg").classList.toggle("rotate-180", !isOpen);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setSidebarOpen(false);
    closeHeaderDropdowns();
  }
});

function syncResponsiveLayout() {
  if (window.innerWidth >= 1280) {
    setSidebarOpen(false);
    closeHeaderDropdowns();
    headerActions.classList.remove("hidden");
    headerActionsToggle.setAttribute("aria-expanded", "false");
  } else {
    headerActions.classList.add("hidden");
    headerActionsToggle.setAttribute("aria-expanded", "false");
    headerActionsToggle.querySelector("svg").classList.remove("rotate-180");
  }
}

syncResponsiveLayout();
window.addEventListener("resize", syncResponsiveLayout);
