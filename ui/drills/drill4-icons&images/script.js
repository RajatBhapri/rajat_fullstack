const themeToggleButton = document.getElementById("themeToggle");
const weightSlider = document.getElementById("weightSlider");
const weightValue = document.getElementById("weightValue");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

if (themeToggleButton) {
  themeToggleButton.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
  });
}

if (weightSlider && weightValue) {
  weightSlider.addEventListener("input", () => {
    const value = weightSlider.value;
    root.style.setProperty("--sample-weight", value);
    weightValue.textContent = `Current weight: ${value}`;
  });
}
