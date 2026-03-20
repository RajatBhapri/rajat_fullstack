const button = document.getElementById("themeToggle");

button.addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "" : "dark";
});

const weightSlider = document.getElementById("weightSlider");
const weightValue = document.getElementById("weightValue");

if (weightSlider && weightValue) {
  weightSlider.addEventListener("input", () => {
    const value = weightSlider.value;
    document.documentElement.style.setProperty("--sample-weight", value);
    weightValue.textContent = `Current weight: ${value}`;
  });
}