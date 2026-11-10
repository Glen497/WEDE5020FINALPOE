(() => {
  "use strict";

  const formatRand = (amount) => `R${new Intl.NumberFormat("en-ZA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)}`;

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");

  if (menuToggle && primaryNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
      primaryNav.classList.toggle("is-open", !isExpanded);
    });

    primaryNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (target.id) history.replaceState(null, "", `#${target.id}`);
    });
  });

  document.querySelectorAll(".faq-item").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      document.querySelectorAll(".faq-item[open]").forEach((openItem) => {
        if (openItem !== item) openItem.open = false;
      });
    });
  });

  const lightbox = document.querySelector("#lightbox");
  if (lightbox) {
    const lightboxImage = lightbox.querySelector("img");
    const caption = lightbox.querySelector(".lightbox-caption");
    document.querySelectorAll("[data-lightbox]").forEach((button) => {
      button.addEventListener("click", () => {
        lightboxImage.src = button.dataset.lightbox;
        lightboxImage.alt = button.dataset.alt || "";
        caption.textContent = button.dataset.alt || "";
        lightbox.showModal();
      });
    });
    lightbox.querySelector("[data-close-dialog]").addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
  }

  const programmeDialog = document.querySelector("#programme-dialog");
  if (programmeDialog) {
    const fields = {
      category: programmeDialog.querySelector("[data-dialog-category]"),
      title: programmeDialog.querySelector("[data-dialog-title]"),
      description: programmeDialog.querySelector("[data-dialog-description]"),
      duration: programmeDialog.querySelector("[data-dialog-duration]"),
      audience: programmeDialog.querySelector("[data-dialog-audience]"),
      price: programmeDialog.querySelector("[data-dialog-price]")
    };

    programmeDialog.querySelector("[data-close-dialog]").addEventListener("click", () => programmeDialog.close());
    programmeDialog.addEventListener("click", (event) => {
      if (event.target === programmeDialog) programmeDialog.close();
    });

    document.addEventListener("pawsitive:programmesready", (event) => {
      const programmes = event.detail;
      document.querySelectorAll("[data-programme-info]").forEach((button) => {
        button.addEventListener("click", () => {
          const programme = programmes.find((item) => item.id === button.dataset.programmeInfo);
          if (!programme) return;
          fields.category.textContent = programme.category;
          fields.title.textContent = programme.name;
          fields.description.textContent = programme.description;
          fields.duration.textContent = programme.duration;
          fields.audience.textContent = programme.audience;
          fields.price.textContent = `${formatRand(programme.basePrice)} per 4-week estimate`;
          const enquiryLink = programmeDialog.querySelector('a[href^="enquiry.html"]');
          enquiryLink.href = `enquiry.html?programme=${encodeURIComponent(programme.id)}`;
          programmeDialog.showModal();
        });
      });
    });
  }

  const programmeGrid = document.querySelector("#programme-grid");
  const programmeCount = document.querySelector("#programme-count");
  const search = document.querySelector("#programme-search");
  const categoryFilter = document.querySelector("#programme-category");

  const addText = (parent, tag, text, className) => {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    parent.append(element);
    return element;
  };

  const createProgrammeCard = (programme, index) => {
    const card = document.createElement("article");
    card.className = "detail-card";
    card.id = programme.id;
    card.dataset.category = programme.category;
    card.dataset.search = `${programme.name} ${programme.description} ${programme.audience} ${programme.skills.join(" ")}`.toLowerCase();

    const top = document.createElement("div");
    top.className = "detail-card-top";
    addText(top, "span", String(index + 1).padStart(2, "0"), "detail-number");
    addText(top, "span", programme.duration, "detail-duration");
    card.append(top);

    const image = document.createElement("img");
    image.src = programme.image;
    image.alt = programme.imageAlt;
    image.loading = "lazy";
    image.className = "programme-image";
    card.append(image);

    addText(card, "h2", programme.name);
    addText(card, "p", programme.description);
    addText(card, "h3", "What you’ll practise");
    const skills = document.createElement("ul");
    programme.skills.forEach((skill) => addText(skills, "li", skill));
    card.append(skills);

    const bottom = document.createElement("div");
    bottom.className = "detail-card-bottom";
    addText(bottom, "strong", `${formatRand(programme.basePrice)} / 4 weeks`);
    const actions = document.createElement("div");
    actions.className = "card-actions";
    const info = document.createElement("button");
    info.type = "button";
    info.textContent = "Learn more";
    info.dataset.programmeInfo = programme.id;
    const enquiry = document.createElement("a");
    enquiry.href = `enquiry.html?programme=${encodeURIComponent(programme.id)}`;
    enquiry.className = "card-link";
    enquiry.textContent = "Enquire →";
    actions.append(info, enquiry);
    bottom.append(actions);
    card.append(bottom);
    return card;
  };

  const applyProgrammeFilters = () => {
    if (!programmeGrid) return;
    const query = (search?.value || "").trim().toLowerCase();
    const category = categoryFilter?.value || "all";
    let visible = 0;
    programmeGrid.querySelectorAll(".detail-card").forEach((card) => {
      const matches = (category === "all" || card.dataset.category === category)
        && card.dataset.search.includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    const empty = programmeGrid.querySelector(".no-results");
    if (visible === 0 && !empty) addText(programmeGrid, "p", "No programmes match those filters. Try another search.", "no-results");
    if (visible > 0 && empty) empty.remove();
    if (programmeCount) programmeCount.textContent = `${visible} ${visible === 1 ? "programme" : "programmes"} shown`;
  };

  if (search) search.addEventListener("input", applyProgrammeFilters);
  if (categoryFilter) categoryFilter.addEventListener("change", applyProgrammeFilters);

  const loadProgrammes = async () => {
    try {
      const response = await fetch("assets/programmes.json");
      if (!response.ok) throw new Error(`Programme data request failed (${response.status}).`);
      const programmes = await response.json();
      if (!Array.isArray(programmes) || programmes.length === 0
        || programmes.some((item) => !item.id || !item.name || !Number.isFinite(item.basePrice))) {
        throw new Error("Programme data is missing required information.");
      }

      window.pawsitiveProgrammes = programmes;
      if (programmeGrid) {
        programmeGrid.replaceChildren(...programmes.map(createProgrammeCard));
        applyProgrammeFilters();
      }
      document.dispatchEvent(new CustomEvent("pawsitive:programmesready", { detail: programmes }));
    } catch (error) {
      console.error("Unable to load Pawsitive Pet Academy programme data.", error);
      if (programmeGrid) addText(programmeGrid, "p", "Programme information could not be loaded. Check that the project is running through Live Server and try refreshing.", "no-results");
      if (programmeCount) programmeCount.textContent = "Programme information is unavailable.";
      document.dispatchEvent(new CustomEvent("pawsitive:programmeserror", { detail: error }));
    }
  };

  loadProgrammes();
})();
