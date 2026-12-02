const $ = (selector) => document.querySelector(selector);
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const rates = { "1500": "Basic", "1800": "Standard", "2200": "Premium", "2800": "Luxury" };
function updateEstimate() {
  const area = Math.max(0, Number($("#areaInput").value) || 0);
  const rate = Number($("#packageInput").value);
  const floors = Number($("#floorsInput").value) || 1;
  const total = area * rate;
  $("#estimateValue").textContent = total.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  $("#rateLabel").textContent = `₹${rate.toLocaleString("en-IN")} per sq. ft. · ${rates[String(rate)]} package · ${floors} floor(s) selected`;
  return { area, rate, floors, total, packageName: rates[String(rate)], city: $("#cityInput").value };
}
$("#calculateBtn").addEventListener("click", updateEstimate);
["areaInput", "packageInput", "floorsInput"].forEach(id => $("#" + id).addEventListener("change", updateEstimate));
$("#downloadEstimate").addEventListener("click", () => {
  const estimate = updateEstimate();
  const content = [
    "MAA BHAWANI CONSTRUCTION",
    "Indicative Construction Estimate",
    "--------------------------------",
    `Location: ${estimate.city}`,
    `Construction area: ${estimate.area} sq. ft.`,
    `Floors selected: ${estimate.floors}`,
    `Package: ${estimate.packageName}`,
    `Sample rate: Rs. ${estimate.rate} per sq. ft.`,
    `Indicative estimate: Rs. ${estimate.total.toLocaleString("en-IN")}`,
    "",
    "This is an illustrative estimate only, not a final quotation. Actual cost depends on drawings, site conditions, specifications, taxes and agreed scope.",
    "Contact: +91 72948 12115"
  ].join("\\n");
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "maa-bhawani-construction-estimate.txt"; a.click();
  URL.revokeObjectURL(url);
});
updateEstimate();

$("#projectFilters").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  document.querySelectorAll(".project-card").forEach(card => {
    card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
  });
});

$("#enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent("Construction enquiry - " + data.get("name"));
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\\nPhone: ${data.get("phone")}\\nEmail: ${data.get("email") || "Not provided"}\\nLocation: ${data.get("location")}\\nType: ${data.get("type")}\\nArea: ${data.get("area") || "Not provided"}\\nMessage: ${data.get("message") || "Not provided"}`
  );
  $("#formMessage").textContent = "Your email application will open with the enquiry details. Please press Send there.";
  window.location.href = `mailto:maabhawaniconstruction@gmail.com?subject=${subject}&body=${body}`;
});

$("#year").textContent = new Date().getFullYear();
const backTop = $("#backTop");
window.addEventListener("scroll", () => backTop.classList.toggle("show", window.scrollY > 500));
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
