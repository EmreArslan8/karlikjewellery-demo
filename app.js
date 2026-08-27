const rates = {
  USD: { buy: 41.1240, sell: 41.2670 },
  EUR: { buy: 47.8930, sell: 48.1150 },
  GBP: { buy: 55.4380, sell: 55.7860 },
  CHF: { buy: 50.8220, sell: 51.1040 },
  XAU: { buy: 4482.50, sell: 4518.75 }
};

const symbols = { USD: "$", EUR: "€", GBP: "£", CHF: "₣", XAU: "gr" };
const tr = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 4 });

function tickRates() {
  const visiblePairs = new Set([...document.querySelectorAll("[data-rate]")].map((el) => el.dataset.rate));
  visiblePairs.forEach((pair) => {
    const [code, type] = pair.split("-");
    if (!rates[code]) return;
    const volatility = code === "XAU" ? .65 : .008;
    rates[code][type] += (Math.random() - .48) * volatility;
    document.querySelectorAll(`[data-rate="${pair}"]`).forEach((el) => { el.textContent = tr.format(rates[code][type]); });
  });
  const stamp = document.querySelector("[data-updated]");
  if (stamp) stamp.textContent = `Güncellendi ${new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`;
  calculate();
}

let mode = "sell";
function calculate() {
  const amount = document.querySelector("#amount");
  const currency = document.querySelector("#currency");
  const result = document.querySelector("#result");
  const rateInfo = document.querySelector("#used-rate");
  if (!amount || !currency || !result) return;
  const code = currency.value;
  const value = Math.max(0, Number(amount.value) || 0);
  const rate = rates[code][mode];
  result.textContent = `${tr.format(value * rate)} ₺`;
  if (rateInfo) rateInfo.textContent = `1 ${symbols[code]} = ${tr.format(rate)} ₺ · ${mode === "sell" ? "Satış" : "Alış"} kuru`;
}

document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    mode = btn.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((item) => item.classList.toggle("active", item === btn));
    calculate();
  });
});
document.querySelector("#amount")?.addEventListener("input", calculate);
document.querySelector("#currency")?.addEventListener("change", calculate);

document.querySelector(".menu-btn")?.addEventListener("click", (event) => {
  const nav = document.querySelector(".nav-links");
  const isOpen = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector(".form-message").textContent = "Teşekkürler. Mesajınız demo sisteminde başarıyla alındı.";
  event.currentTarget.reset();
});

document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
if (window.lucide) window.lucide.createIcons({ strokeWidth: 1.8 });
calculate();
tickRates();
if (document.querySelector("[data-rate]")) setInterval(tickRates, 5000);
