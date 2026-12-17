(() => {
  "use strict";
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
  }

  const dialog = document.querySelector("#task-dialog");
  const openButton = document.querySelector("#open-task-dialog");
  const closeButton = document.querySelector("#close-task-dialog");
  const cancelButton = document.querySelector("#cancel-task-dialog");
  const form = document.querySelector("#task-form");
  const nameInput = document.querySelector("#task-name");
  const ownerInput = document.querySelector("#task-owner");
  const message = document.querySelector("#form-message");

  if (!dialog || !openButton || !form) return;
  const closeDialog = () => {
    dialog.close();
    openButton.focus();
  };
  openButton.addEventListener("click", () => {
    dialog.showModal();
    nameInput.focus();
  });
  closeButton?.addEventListener("click", closeDialog);
  cancelButton?.addEventListener("click", closeDialog);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameError = document.querySelector("#task-name-error");
    const ownerError = document.querySelector("#task-owner-error");
    nameError.textContent = "";
    ownerError.textContent = "";
    message.textContent = "";
    let valid = true;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
      nameError.textContent = "Enter a task name containing at least 3 characters.";
      nameInput.setAttribute("aria-invalid", "true");
      valid = false;
    } else {
      nameInput.removeAttribute("aria-invalid");
    }
    if (!ownerInput.value) {
      ownerError.textContent = "Choose an owner.";
      ownerInput.setAttribute("aria-invalid", "true");
      valid = false;
    } else {
      ownerInput.removeAttribute("aria-invalid");
    }
    if (!valid) {
      (nameInput.getAttribute("aria-invalid") ? nameInput : ownerInput).focus();
      return;
    }
    message.textContent = `Task "${nameInput.value.trim()}" is ready. This demo does not save to a server.`;
    form.reset();
    window.setTimeout(closeDialog, 1200);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener("close", () => {
    form.reset();
    document.querySelector("#task-name-error").textContent = "";
    document.querySelector("#task-owner-error").textContent = "";
    message.textContent = "";
  });
})();