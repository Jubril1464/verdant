const sidebarTrigger = document.querySelector(".sidebar-trigger");
const sidebar = document.querySelector(".nav-lists");
const sidebarClose = document.querySelector(".sidebar-close");
sidebarTrigger.addEventListener("click", function () {
  sidebar.classList.add("active");
});

sidebarClose.addEventListener("click", () => {
  sidebar.classList.remove("active");
});
