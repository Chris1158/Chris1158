const form = document.querySelector("#address-form");
const input = document.querySelector("#address");
const status = document.querySelector("#status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let value = input.value.trim();

  if (!value) {
    status.textContent = "Enter a website address first.";
    input.focus();
    return;
  }

  // Add HTTPS when the user enters a bare domain.
  if (!/^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(value)) {
    value = `https://${value}`;
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    status.textContent = "That address doesn't look valid. Try example.com.";
    return;
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    status.textContent = "Please enter an HTTP or HTTPS website address.";
    return;
  }

  window.open(parsed.href, "_blank", "noopener,noreferrer");
  status.textContent = "Opened in a new tab. This launcher does not route traffic through a proxy.";
});
