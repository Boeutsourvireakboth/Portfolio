import { contactFormEndpoint } from "../data/contact-config.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const note = document.querySelector("#form-note");
  const submit = form.querySelector(".contact-submit");
  const submitLabel = form.querySelector(".submit-label");
  const fields = [...form.querySelectorAll("input:not([name='_gotcha']), textarea")];
  let sending = false;

  const validateField = field => {
    const error = field.nextElementSibling;
    const value = field.value.trim();
    let message = "";

    if (!value) message = "Please complete this field.";
    else if (field.type === "email" && !emailPattern.test(value)) message = "Enter a valid email address.";
    else if (field.minLength > 0 && value.length < field.minLength) message = `Please enter at least ${field.minLength} characters.`;

    error.textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  fields.forEach(field => field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validateField(field);
    if (!sending) note.textContent = "";
  }));

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;

    let valid = true;
    fields.forEach(field => { if (!validateField(field)) valid = false; });
    if (!valid) {
      fields.find(field => field.getAttribute("aria-invalid") === "true")?.focus();
      note.textContent = "Please correct the highlighted fields and try again.";
      note.dataset.state = "error";
      return;
    }

    if (form.elements._gotcha.value) return;

    let endpoint;
    try {
      endpoint = new URL(contactFormEndpoint);
      if (endpoint.origin !== "https://formspree.io" || !/^\/f\/[a-zA-Z0-9_-]+$/.test(endpoint.pathname)) throw new Error("Invalid form endpoint");
    } catch {
      note.textContent = "Form delivery is not connected yet. Email me directly using the address on the left.";
      note.dataset.state = "error";
      return;
    }

    sending = true;
    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");
    form.setAttribute("aria-busy", "true");
    submitLabel.textContent = "Sending…";
    note.textContent = "Sending your message…";
    note.dataset.state = "sending";

    const payload = new FormData(form);
    payload.set("_submission_date", new Date().toISOString());
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(endpoint.href, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
        signal: controller.signal
      });

      if (!response.ok) {
        let detail = "";
        try {
          const result = await response.json();
          detail = result.errors?.map(error => error.message).filter(Boolean).join(" ") || result.error || "";
        } catch {}
        throw new Error(detail || "The form service could not deliver your message. Please try email instead.");
      }

      form.reset();
      fields.forEach(field => field.setAttribute("aria-invalid", "false"));
      form.querySelectorAll(".field-error").forEach(error => { error.textContent = ""; });
      note.textContent = "Your message was sent. Thank you for getting in touch.";
      note.dataset.state = "success";
    } catch (error) {
      note.textContent = error.name === "AbortError"
        ? "The request timed out. Please try again or email me directly."
        : error.message || "We couldn’t send your message. Please try again or email me directly.";
      note.dataset.state = "error";
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
      form.removeAttribute("aria-busy");
      submitLabel.textContent = "Send Message";
    }
  });
}
