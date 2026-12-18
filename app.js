const countDisplay = document.querySelector("#count");
const plusButton = document.querySelector("#plus");
const minusButton = document.querySelector("#minus");
const resetButton = document.querySelector("#reset");

const STORAGE_KEY = "tap-counter-count";
let count = Number.parseInt(localStorage.getItem(STORAGE_KEY) ?? "0", 10);
if (!Number.isFinite(count)) count = 0;

function render() {
  countDisplay.textContent = String(count);
  localStorage.setItem(STORAGE_KEY, String(count));
}

plusButton.addEventListener("click", () => {
  count += 1;
  render();
});

minusButton.addEventListener("click", () => {
  count -= 1;
  render();
});

resetButton.addEventListener("click", () => {
  count = 0;
  render();
});

render();

// Register offline support. The app still works online if service workers
// are unavailable (for example, when opened from a non-secure local file).
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.warn("Service worker registration failed:", error);
    });
  });
}
