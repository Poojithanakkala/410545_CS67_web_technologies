(function () {
  // -------- Mobile Menu Toggle --------
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // -------- Theme Toggle --------
  const toggleTheme = document.getElementById("toggleTheme");
  if (toggleTheme) {
    toggleTheme.addEventListener("click", () => {
      const body = document.body;
      const isDeep = body.classList.toggle("theme-deep");
      body.classList.toggle("theme-pastel", !isDeep);
      toggleTheme.setAttribute("aria-pressed", String(isDeep));
    });
  }

  // -------- Preview Toggle (Before/After) --------
  const togglePreview = document.getElementById("togglePreview");
  const beforeView = document.getElementById("beforeView");
  const afterView = document.getElementById("afterView");

  if (togglePreview && beforeView && afterView) {
    togglePreview.addEventListener("click", () => {
      const afterIsVisible = !afterView.hidden;
      afterView.hidden = afterIsVisible;
      beforeView.hidden = !afterIsVisible;
      togglePreview.setAttribute("aria-pressed", String(!afterIsVisible));
    });
  }

  // -------- Modal Logic (FIXED) --------
  const modal = document.getElementById("modal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  function openModal(title, body) {
    if (!modal || !modalBackdrop || !modalTitle || !modalBody) return;

    modalTitle.textContent = title || "Details";
    modalBody.textContent = body || "No description available.";

    modalBackdrop.hidden = false;
    modal.hidden = false;
  }

  function closeModal() {
    if (!modal || !modalBackdrop) return;
    modalBackdrop.hidden = true;
    modal.hidden = true;
  }

  // Attach to buttons
  document.querySelectorAll("[data-modal-title]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.modalTitle, btn.dataset.modalBody);
    });
  });

  // Close button
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  // Backdrop click closes
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeModal);
  }

  // ESC closes
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  // -------- Form Validation --------
  const form = document.getElementById("form");
  if (!form) return;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const msg = document.getElementById("msg");

  const nameErr = document.getElementById("nameErr");
  const emailErr = document.getElementById("emailErr");
  const msgErr = document.getElementById("msgErr");
  const formStatus = document.getElementById("formStatus");

  function validEmail(x) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(x).trim());
  }
  function setErr(el, text) {
    el.textContent = text;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (formStatus) formStatus.textContent = "";

    setErr(nameErr, "");
    setErr(emailErr, "");
    setErr(msgErr, "");

    let ok = true;

    if (!name.value || name.value.trim().length < 2) {
      setErr(nameErr, "Please write your name (minimum 2 characters).");
      ok = false;
    }

    if (!validEmail(email.value)) {
      setErr(emailErr, "Please enter a valid email (example@mail.com).");
      ok = false;
    }

    if (!msg.value || msg.value.trim().length < 25) {
      setErr(msgErr, "Please write at least 25 characters for the message.");
      ok = false;
    }

    if (!ok) return;

    if (formStatus) formStatus.textContent = "Validated successfully (coursework demonstration only).";
    form.reset();
  });
})();
