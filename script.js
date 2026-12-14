// Initialize Lucide icons after the page loads.
if (window.lucide) {
  window.lucide.createIcons({
    attrs: {
      "stroke-width": 1.6
    }
  });
}

// Print the A4 CV to PDF using the browser print dialog.
document.getElementById("downloadPdf").addEventListener("click", () => {
  window.print();
});

// Optional light/dark preview mode. PDF printing always uses the white theme.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("cv-theme");

if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
  updateThemeIcon("sun");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("cv-theme", "light");
    updateThemeIcon("moon");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("cv-theme", "dark");
    updateThemeIcon("sun");
  }
});

function updateThemeIcon(iconName) {
  themeToggle.innerHTML = `<i data-lucide="${iconName}"></i>`;
  if (window.lucide) {
    window.lucide.createIcons({
      attrs: { "stroke-width": 1.6 }
    });
  }
}
