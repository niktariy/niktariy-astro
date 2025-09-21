type Theme = "light" | "dark";

function setTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

function loadTheme(): void {
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
  const savedTheme = localStorage.getItem("theme") as Theme | null;
  const preferredTheme = systemPrefersDark ? "dark" : "light";

  savedTheme ? setTheme(savedTheme) : setTheme(preferredTheme);
}

function toggleTheme(): void {
  const currentTheme = document.documentElement.getAttribute(
    "data-theme",
  ) as Theme;
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
}

document.addEventListener("DOMContentLoaded", () => {
  loadTheme();

  const themeToggle = document.getElementById("theme-toggle");
  themeToggle && themeToggle.addEventListener("click", toggleTheme);
});
