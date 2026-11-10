(() => {
  "use strict";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneCharactersPattern = /^\+?[0-9\s().-]+$/;

  const messageFor = (field) => {
    const value = field.value.trim();
    if (field.required && !value) return "Please complete this required field.";
    if (field.type === "email" && value && !emailPattern.test(value)) return "Enter a valid email address, such as name@example.com.";
    if (field.dataset.validate === "phone" && value) {
      const digits = value.replace(/\D/g, "");
      if (!phoneCharactersPattern.test(value) || digits.length < 7 || digits.length > 15) {
        return "Enter a valid phone number with 7 to 15 digits.";
      }
    }
    if (field.dataset.validate === "name" && value.length < 2) return "Enter your name using at least 2 characters.";
    if (field.minLength > 0 && value && value.length < field.minLength) {
      return `Enter at least ${field.minLength} characters.`;
    }
    if (field.type === "number" && value) {
      const number = Number(value);
      if (!Number.isFinite(number)) return "Enter a valid number.";
      if (field.min !== "" && number < Number(field.min)) return `Enter a value of at least ${field.min}.`;
      if (field.max !== "" && number > Number(field.max)) return `Enter a value no greater than ${field.max}.`;
    }
    if (!field.checkValidity()) return field.validationMessage || "Check this field and try again.";
    return "";
  };

  const setFieldError = (field, message) => {
    let error = field.parentElement.querySelector(".field-error");
    if (message) {
      if (!error) {
        error = document.createElement("span");
        error.className = "field-error";
        error.id = `${field.id}-error`;
        field.parentElement.append(error);
      }
      error.textContent = message;
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
      return false;
    }
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    error?.remove();
    return true;
  };

  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    const errorSummary = form.querySelector("[data-form-error]");
    const successMessage = form.querySelector(".form-success");
    const fields = [...form.querySelectorAll("input, select, textarea")];

    fields.forEach((field) => {
      field.addEventListener("input", () => {
        successMessage.hidden = true;
        setFieldError(field, messageFor(field));
        if (errorSummary) errorSummary.hidden = true;
      });
      field.addEventListener("change", () => {
        successMessage.hidden = true;
        setFieldError(field, messageFor(field));
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      successMessage.hidden = true;
      if (errorSummary) errorSummary.hidden = true;

      const invalidFields = fields.filter((field) => !setFieldError(field, messageFor(field)));
      if (invalidFields.length) {
        if (errorSummary) {
          errorSummary.textContent = `Please correct ${invalidFields.length === 1 ? "the highlighted field" : "the highlighted fields"} and submit again.`;
          errorSummary.hidden = false;
        }
        invalidFields[0].focus();
        return;
      }

      successMessage.hidden = false;
      successMessage.focus();
    });
  });
})();
