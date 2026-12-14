const result = document.querySelector("#result");
const status = document.querySelector("#status");
const count = document.querySelector("#bit-count");
const generate = document.querySelector("#generate");
const copy = document.querySelector("#copy");
const clear = document.querySelector("#clear");
let currentValue = "";
function selectedBytes() { return Number(document.querySelector('input[name="size"]:checked')?.value ?? 16); }
function renderValue(bytes) {
  const data = new Uint8Array(bytes);
  crypto.getRandomValues(data);
  currentValue = Array.from(data, byte => byte.toString(16).padStart(2, "0")).join("");
  result.textContent = currentValue.match(/.{1,8}/g)?.join(" ") ?? "";
  count.textContent = (bytes * 8) + " bits · " + currentValue.length + " hex characters";
  copy.disabled = false;
  status.textContent = "Generated locally";
}
generate.addEventListener("click", () => {
  try {
    if (!globalThis.crypto?.getRandomValues) throw new Error("Web Crypto is unavailable. Open this page in a secure context (HTTPS or localhost).");
    renderValue(selectedBytes());
  } catch (error) {
    status.textContent = "Generation failed";
    result.textContent = error.message;
    copy.disabled = true;
  }
});
copy.addEventListener("click", async () => {
  if (!currentValue) return;
  try { await navigator.clipboard.writeText(currentValue); status.textContent = "Copied to clipboard"; }
  catch { status.textContent = "Clipboard permission unavailable"; }
});
clear.addEventListener("click", () => {
  currentValue = "";
  result.textContent = "Select Generate to create a value.";
  count.textContent = "Choose an output size";
  copy.disabled = true;
  status.textContent = "Cleared";
});
