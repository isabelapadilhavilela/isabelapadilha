// Shows the biography that matches the selected language button.
const buttons = document.querySelectorAll(".lang-switch button");
const bios = document.querySelectorAll("[data-bio]");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const lang = button.dataset.lang;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    bios.forEach((bio) => { bio.hidden = bio.dataset.bio !== lang; });
  });
});
