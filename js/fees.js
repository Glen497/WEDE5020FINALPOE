(() => {
  "use strict";

  const calculator = document.querySelector("#fees-calculator");
  const enquirySelect = document.querySelector("#enquiry-programme");
  const programmeSelect = document.querySelector("#fee-programme");
  const enquiryProgrammeError = document.querySelector("[data-programme-error]");
  if (!calculator && !enquirySelect) return;

  const formatRand = (amount) => `R${new Intl.NumberFormat("en-ZA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)}`;

  const fillProgrammeOptions = (programmes) => {
    if (enquiryProgrammeError) enquiryProgrammeError.hidden = true;
    [programmeSelect, enquirySelect].filter(Boolean).forEach((select) => {
      const initial = document.createElement("option");
      initial.value = "";
      initial.textContent = select === programmeSelect ? "Choose a programme" : "Select a programme";
      const options = programmes.map((programme) => {
        const option = document.createElement("option");
        option.value = programme.id;
        option.textContent = `${programme.name} — ${formatRand(programme.basePrice)} / 4 weeks`;
        return option;
      });
      select.replaceChildren(initial, ...options);
      select.disabled = false;

      if (select === enquirySelect) {
        const requested = new URLSearchParams(window.location.search).get("programme");
        if (requested && programmes.some((programme) => programme.id === requested)) {
          select.value = requested;
        }
      }
    });
  };

  document.addEventListener("pawsitive:programmesready", (event) => fillProgrammeOptions(event.detail));
  document.addEventListener("pawsitive:programmeserror", () => {
    if (enquiryProgrammeError) enquiryProgrammeError.hidden = false;
    [programmeSelect, enquirySelect].filter(Boolean).forEach((select) => {
      select.replaceChildren(new Option("Programme information unavailable", ""));
      select.disabled = true;
    });
  });
  if (Array.isArray(window.pawsitiveProgrammes)) fillProgrammeOptions(window.pawsitiveProgrammes);

  if (!calculator) return;

  const durationInput = calculator.querySelector("#fee-duration");
  const dogsInput = calculator.querySelector("#fee-dogs");
  const vatEnabled = calculator.querySelector("#vat-enabled");
  const vatRateInput = calculator.querySelector("#vat-rate");
  const errorOutput = calculator.querySelector("#calculator-error");
  const outputs = {
    programme: calculator.querySelector("[data-calc-programme]"),
    programmeCost: calculator.querySelector("[data-calc-programme-cost]"),
    extras: calculator.querySelector("[data-calc-extras]"),
    subtotal: calculator.querySelector("[data-calc-subtotal]"),
    discountRate: calculator.querySelector("[data-calc-discount-rate]"),
    discount: calculator.querySelector("[data-calc-discount]"),
    beforeVat: calculator.querySelector("[data-calc-before-vat]"),
    vatRate: calculator.querySelector("[data-calc-vat-rate]"),
    vat: calculator.querySelector("[data-calc-vat]"),
    total: calculator.querySelector("[data-calc-total]")
  };

  const setError = (message) => {
    errorOutput.textContent = message;
    errorOutput.hidden = !message;
  };

  const clearBreakdown = () => {
    outputs.programme.textContent = "Choose a programme";
    outputs.programmeCost.textContent = formatRand(0);
    outputs.extras.textContent = formatRand(0);
    outputs.subtotal.textContent = formatRand(0);
    outputs.discountRate.textContent = "(0%)";
    outputs.discount.textContent = `−${formatRand(0)}`;
    outputs.beforeVat.textContent = formatRand(0);
    outputs.vatRate.textContent = "(0%)";
    outputs.vat.textContent = formatRand(0);
    outputs.total.textContent = formatRand(0);
  };

  const updateCalculator = () => {
    const programmes = window.pawsitiveProgrammes;
    if (!Array.isArray(programmes)) {
      setError("Programme data is not available. Refresh the page using Live Server.");
      clearBreakdown();
      return;
    }

    const programme = programmes.find((item) => item.id === programmeSelect.value);
    const weeks = Number(durationInput.value);
    const dogs = Number(dogsInput.value);
    const vatRate = vatEnabled.checked && vatRateInput.value.trim()
      ? Number(vatRateInput.value) / 100
      : vatEnabled.checked ? Number.NaN : 0;
    const validDurations = [4, 8, 12];

    if (!programme) {
      setError("");
      clearBreakdown();
      return;
    }
    if (!validDurations.includes(weeks)) {
      setError("Choose a training duration of 4, 8 or 12 weeks.");
      clearBreakdown();
      return;
    }
    if (!Number.isInteger(dogs) || dogs < 1 || dogs > 5) {
      setError("Choose between 1 and 5 dogs.");
      clearBreakdown();
      return;
    }
    if (vatEnabled.checked && (!Number.isFinite(vatRate) || vatRate < 0 || vatRate > 1)) {
      setError("Enter a VAT rate between 0% and 100%.");
      clearBreakdown();
      return;
    }

    const programmeCost = Math.round(programme.basePrice * (weeks / 4) * dogs * 100) / 100;
    const extras = [...calculator.querySelectorAll('input[name="extra"]:checked')]
      .reduce((sum, option) => sum + Number(option.value), 0);
    const subtotal = programmeCost + extras;
    const discountRate = weeks === 12 ? 0.1 : weeks === 8 ? 0.05 : 0;
    const discount = Math.round(subtotal * discountRate * 100) / 100;
    const beforeVat = subtotal - discount;
    const vat = Math.round(beforeVat * vatRate * 100) / 100;
    const total = beforeVat + vat;

    setError("");
    outputs.programme.textContent = programme.name;
    outputs.programmeCost.textContent = formatRand(programmeCost);
    outputs.extras.textContent = formatRand(extras);
    outputs.subtotal.textContent = formatRand(subtotal);
    outputs.discountRate.textContent = `(${discountRate * 100}%)`;
    outputs.discount.textContent = `−${formatRand(discount)}`;
    outputs.beforeVat.textContent = formatRand(beforeVat);
    outputs.vatRate.textContent = `(${vatRate * 100}%)`;
    outputs.vat.textContent = formatRand(vat);
    outputs.total.textContent = formatRand(total);
  };

  document.addEventListener("pawsitive:programmesready", () => updateCalculator());
  calculator.addEventListener("input", updateCalculator);
  calculator.addEventListener("change", updateCalculator);
  vatEnabled.addEventListener("change", () => {
    vatRateInput.disabled = !vatEnabled.checked;
    updateCalculator();
  });
  updateCalculator();
})();
