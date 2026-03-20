const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarList = document.querySelector(".sidebar-nav ul");

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    navList.classList.toggle("is-open");
  });
}

if (sidebarToggle && sidebarList) {
  sidebarToggle.addEventListener("click", () => {
    sidebarList.classList.toggle("is-open");
  });
}
