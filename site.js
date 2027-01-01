(function () {
  const toggle = document.getElementById("nav-toggle");
  const mobile = document.getElementById("nav-mobile");
  if (toggle && mobile) {
    toggle.addEventListener("click", function () {
      const open = mobile.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobile.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobile.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const params = new URLSearchParams(window.location.search);
  const service = params.get("service");
  const message = document.querySelector('form[name="contact-v8"] textarea[name="message"]');
  const serviceField = document.querySelector('form[name="contact-v8"] select[name="service"]');
  if (service === "web-design") {
    if (serviceField) serviceField.value = "Web design";
    if (message && !message.value) {
      message.value = "I would like a free quote for a website for my local service business.";
    }
    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
  }
  if (service === "ai-receptionist") {
    if (serviceField) serviceField.value = "AI Receptionist";
    if (message && !message.value) {
      message.value = "I would like a free demo number for the AI Receptionist that answers as my business.";
    }
    const contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
  }

  document.querySelectorAll(".animated-section").forEach(function (section) {
    section.classList.add("is-visible");
    section.style.opacity = "1";
  });

  const calcBtn = document.getElementById("calculate-btn");
  if (calcBtn) {
    calcBtn.addEventListener("click", function () {
      const employees = parseFloat(document.getElementById("employees").value) || 0;
      const avgWage = parseFloat(document.getElementById("avgWage").value) || 0;
      const avgRevenue = parseFloat(document.getElementById("avgRevenue").value) || 0;
      const downtimeHours = parseFloat(document.getElementById("downtimeHours").value) || 0;
      const productivityCost = employees * avgWage * downtimeHours;
      const revenueCost = avgRevenue * downtimeHours;
      const totalCost = productivityCost + revenueCost;
      const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
      document.getElementById("lost-productivity").textContent = formatter.format(productivityCost);
      document.getElementById("lost-revenue").textContent = formatter.format(revenueCost);
      document.getElementById("total-impact").textContent = formatter.format(totalCost);
      document.getElementById("downtime-result").classList.remove("hidden");
    });
  }
})();
