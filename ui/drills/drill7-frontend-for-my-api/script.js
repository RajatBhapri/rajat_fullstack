const toggleButton = document.getElementById("theme-toggle");
const body = document.body;
const storageKey = "theme";

function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark");
    toggleButton.textContent = "Light Mode";
  } else {
    body.classList.remove("dark");
    toggleButton.textContent = "Dark Mode";
  }
}

const savedTheme = localStorage.getItem(storageKey);

if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme("light");
}

toggleButton.addEventListener("click", () => {
  const isDark = body.classList.contains("dark");
  const nextTheme = isDark ? "light" : "dark";

  applyTheme(nextTheme);
  localStorage.setItem(storageKey, nextTheme);
});
