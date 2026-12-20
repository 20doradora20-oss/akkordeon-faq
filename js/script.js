(() => {
  "use strict";

  const items = document.querySelectorAll(".faq__item");

  items.forEach((item) => {
    const trigger = item.querySelector(".faq__trigger");
    const answer = item.querySelector(".faq__answer");

    if (!trigger || !answer) {
      return;
    }

    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      const nextState = !isOpen;

      trigger.setAttribute("aria-expanded", String(nextState));
      item.classList.toggle("is-open", nextState);
      answer.hidden = !nextState;
    });
  });
})();
