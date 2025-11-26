const MODAL_BUTTON_TRIGGER = ".js-create-modal";

export const CreateModal = () => {
  function createModal(title) {
    const modal = document.createElement("div");
    modal.className = "modal";

    const content = document.createElement("div");
    content.className = "modal__content";

    const closeBtn = document.createElement("button");
    closeBtn.className = "modal__close-button";
    closeBtn.textContent = "×";

    const text = document.createElement("h3");
    text.className = "modal__text";
    text.textContent = `${title} has been added to your cart.`;

    content.appendChild(closeBtn);
    content.appendChild(text);
    modal.appendChild(content);
    document.body.appendChild(modal);

    requestAnimationFrame(() => {
      modal.classList.add("show");
    });

    document.body.style.overflow = "hidden";

    closeBtn.addEventListener("click", () => removeModal(modal));

    modal.addEventListener("click", (e) => {
      if (e.target === modal) removeModal(modal);
    });
  }

  function removeModal(modal) {
    modal.classList.remove("show");

    document.body.style.overflow = "";

    setTimeout(() => {
      modal.remove();
    }, 300);
  }

  document.querySelectorAll(MODAL_BUTTON_TRIGGER).forEach((button) => {
    button?.addEventListener("click", () => {
      const title = button?.dataset.title || "Product";
      createModal(title);
    });
  });
};
