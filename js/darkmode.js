// Finder knappen som skal bruges til at skifte mellem dark og light tema
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");

  if (currentTheme === "dark") {
    document.documentElement.removeAttribute("data-theme");
    toggleBtn.textContent = "Dark mode";
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    toggleBtn.textContent = "Light mode";
    localStorage.setItem("theme", "dark");
  }
});
