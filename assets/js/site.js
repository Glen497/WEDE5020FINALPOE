const courseCatalogue = [
  { id: "canine-obedience", price: 1500 },
  { id: "pet-grooming", price: 1500 },
  { id: "animal-behaviour", price: 1500 },
  { id: "pet-business", price: 1500 },
  { id: "puppy-care", price: 750 },
  { id: "pet-first-aid", price: 750 },
  { id: "dog-walking", price: 750 }
];

const formatRand = (amount) => `R${new Intl.NumberFormat("en-ZA", {
  minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  maximumFractionDigits: 2
}).format(amount)}`;

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    }
  });
}

const calculatorOptions = [...document.querySelectorAll('input[name="calc-course"]')];

if (calculatorOptions.length) {
  const outputs = {
    count: document.querySelector("[data-calc-count]"),
    subtotal: document.querySelector("[data-calc-subtotal]"),
    discount: document.querySelector("[data-calc-discount]"),
    savings: document.querySelector("[data-calc-savings]"),
    total: document.querySelector("[data-calc-total]")
  };

  const updateCalculator = () => {
    const selected = calculatorOptions.filter((option) => option.checked);
    const subtotal = selected.reduce((sum, option) => sum + Number(option.value), 0);
    const discountRate = selected.length >= 4 ? 0.15 : selected.length === 3 ? 0.1 : selected.length === 2 ? 0.05 : 0;
    const savings = Math.round(subtotal * discountRate * 100) / 100;

    outputs.count.textContent = String(selected.length);
    outputs.subtotal.textContent = formatRand(subtotal);
    outputs.discount.textContent = `${discountRate * 100}%`;
    outputs.savings.textContent = formatRand(savings);
    outputs.total.textContent = formatRand(subtotal - savings);

    const enrolmentLink = document.querySelector('.calculator-card a[href^="enrolment.html"]');
    if (enrolmentLink) {
      const selectedIds = selected.map((option) => option.dataset.courseId).join(",");
      enrolmentLink.href = selectedIds ? `enrolment.html?course=${encodeURIComponent(selectedIds)}` : "enrolment.html";
    }
  };

  calculatorOptions.forEach((option) => option.addEventListener("change", updateCalculator));
  updateCalculator();
}

const enrolmentForm = document.querySelector('[data-form-type="enrolment"]');

if (enrolmentForm) {
  const requestedCourses = new URLSearchParams(window.location.search).get("course");
  if (requestedCourses) {
    const requestedIds = new Set(requestedCourses.split(","));
    enrolmentForm.querySelectorAll('input[name="courses"]').forEach((checkbox) => {
      checkbox.checked = requestedIds.has(checkbox.value);
    });
  }
}

document.querySelectorAll("form[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const courseCheckboxes = form.querySelectorAll('input[name="courses"]');
    const selectionError = form.querySelector("[data-selection-error]");
    if (courseCheckboxes.length && ![...courseCheckboxes].some((checkbox) => checkbox.checked)) {
      selectionError.hidden = false;
      courseCheckboxes[0].focus();
      return;
    }

    if (!form.reportValidity()) return;

    if (selectionError) selectionError.hidden = true;
    const successMessage = form.querySelector(".form-success");
    successMessage.hidden = false;
    successMessage.focus();
  });

  form.querySelectorAll('input[name="courses"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) form.querySelector("[data-selection-error]").hidden = true;
    });
  });
});
