const detail = document.querySelector("#detail");
const settingsPanel = document.querySelector("#settings");
const defaults = { name: "QUATUOR", logo: "Q", primary: "#d7f36a", secondary: "#a6c45b", background: "#0b1020", card: "#151e30", theme: "dark" };
let brandSettings = { ...defaults };
try { brandSettings = { ...defaults, ...JSON.parse(localStorage.getItem("quatuorBrandSettings") || "{}") }; } catch (_) {}
function applySettings() {
  document.documentElement.style.setProperty("--accent", brandSettings.primary);
  document.documentElement.style.setProperty("--accent-secondary", brandSettings.secondary);
  document.documentElement.style.setProperty("--page-bg", brandSettings.background);
  document.documentElement.style.setProperty("--card-bg", brandSettings.card);
  document.documentElement.dataset.theme = brandSettings.theme;
  document.querySelector("#brandName").textContent = brandSettings.name || "QUATUOR";
  document.querySelector("#brandLogo").textContent = brandSettings.logo || "Q";
  document.title = `${brandSettings.name || "QUATUOR"} — Production Hub`;
}
function showSettings() {
  detail.classList.add("hidden");
  settingsPanel.classList.remove("hidden");
  document.querySelector("#settingName").value = brandSettings.name;
  document.querySelector("#settingLogo").value = brandSettings.logo;
  document.querySelector("#settingPrimary").value = brandSettings.primary;
  document.querySelector("#settingSecondary").value = brandSettings.secondary;
  document.querySelector("#settingBackground").value = brandSettings.background;
  document.querySelector("#settingCard").value = brandSettings.card;
  document.querySelector("#settingTheme").value = brandSettings.theme;
  document.querySelectorAll("[data-nav]").forEach(item => item.classList.toggle("active", item.dataset.nav === "Paramètres"));
  settingsPanel.scrollIntoView({ behavior: "smooth", block: "center" });
}
function openModule(name) {
  if (name === "Paramètres") { showSettings(); return; }
  settingsPanel.classList.add("hidden");
  detail.textContent = "";
  const title = document.createElement("b"); title.textContent = name;
  const message = document.createElement("small"); message.textContent = "Ce module sera connecté aux données réelles dans la prochaine étape.";
  detail.append(title, message); detail.classList.remove("hidden");
  detail.scrollIntoView({ behavior: "smooth", block: "center" });
  document.querySelectorAll("[data-nav]").forEach(item => item.classList.toggle("active", item.dataset.nav === name));
}
document.querySelectorAll("[data-name]").forEach(button => button.addEventListener("click", () => openModule(button.dataset.name)));
document.querySelectorAll("[data-nav]").forEach(button => button.addEventListener("click", () => {
  if (button.dataset.nav === "home") {
    settingsPanel.classList.add("hidden"); detail.classList.add("hidden");
    document.querySelectorAll("[data-nav]").forEach(item => item.classList.toggle("active", item.dataset.nav === "home"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else openModule(button.dataset.nav);
}));
document.querySelector("#saveSettings").addEventListener("click", () => {
  brandSettings = { name: document.querySelector("#settingName").value.trim() || defaults.name, logo: document.querySelector("#settingLogo").value.trim() || defaults.logo, primary: document.querySelector("#settingPrimary").value, secondary: document.querySelector("#settingSecondary").value, background: document.querySelector("#settingBackground").value, card: document.querySelector("#settingCard").value, theme: document.querySelector("#settingTheme").value };
  localStorage.setItem("quatuorBrandSettings", JSON.stringify(brandSettings)); applySettings();
  document.querySelector("#settingsFeedback").textContent = "Modifications enregistrées sur cet appareil.";
});
document.querySelector("#resetSettings").addEventListener("click", () => {
  brandSettings = { ...defaults }; localStorage.removeItem("quatuorBrandSettings"); applySettings(); showSettings();
  document.querySelector("#settingsFeedback").textContent = "Réglages provisoires restaurés.";
});
applySettings();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(() => {});
