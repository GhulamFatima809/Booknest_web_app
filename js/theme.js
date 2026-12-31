const page = document.documentElement;

// use the theme the user picked last time
page.dataset.theme = localStorage.getItem("booknest-theme") || "light";

// makes the button and adds it to the menu
function addThemeButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-btn";

  // the button shows the theme you can change to
  function updateText() {
    button.textContent = page.dataset.theme === "dark" ? "Light mode" : "Dark mode";
  }

  button.addEventListener("click", () => {
    page.dataset.theme = page.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("booknest-theme", page.dataset.theme);
    updateText();
  });

  updateText();
  const item = document.createElement("li");
  item.append(button);
  document.querySelector("nav ul").append(item);
}

// wait until the page is ready, then add the button
document.addEventListener("DOMContentLoaded", addThemeButton);