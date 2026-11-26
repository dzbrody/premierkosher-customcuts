/* Product / order pages (half-front.html, full-front.html). Prices come ONLY from js/config.js. */
(function () {
  const C = window.PK_CONFIG, P = window.PK_PRIMALS;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => new Intl.NumberFormat(C.locale, { style: "currency", currency: C.currency, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  const key = document.body.dataset.package, p = C.packages[key];
  const otherKey = Object.keys(C.packages).find(k => k !== key), o = C.packages[otherKey];
  const takeLo = Math.round(p.hangingLbLow * p.takeHomePct / 100), takeHi = Math.round(p.hangingLbHigh * p.takeHomePct / 100);
  const vals = {
    range: `${money(p.priceLow)} – ${money(p.priceHigh)}`, perlb: money(p.pricePerLbHanging), deposit: money(p.deposit),
    hang: `${p.hangingLbLow}–${p.hangingLbHigh} lb`, take: `${takeLo}–${takeHi} lb`, pct: p.takeHomePct,
    freezer: p.freezer, tagline: p.tagline
  };
  $$("[data-p]").forEach(el => el.textContent = vals[el.dataset.p] ?? "");
  $$("[data-c]").forEach(el => el.textContent = C.ordering[el.dataset.c] ?? "");
  $$("[data-a]").forEach(el => el.textContent = money(C.addOns[el.dataset.a]));
  $$("[data-ph]").forEach(el => el.innerHTML = C.showPlaceholderNotice ? '<span class="ph" title="Placeholder — edit js/config.js">placeholder</span>' : "");
  $$("[data-other-tag]").forEach(el => el.textContent = `${o.tagline}. Approx. ${o.hangingLbLow}–${o.hangingLbHigh} lb hanging weight.`);
  if (C.showPlaceholderNotice) $("#conceptRibbon").hidden = false;

  // contact bits (shared footer)
  const tel = C.contact.salesPhone.replace(/\D/g, "");
  $$(".js-phone-link").forEach(a => a.href = "tel:+1" + tel);
  $$(".js-phone-text").forEach(a => a.textContent = C.contact.salesPhone);
  $$(".js-plant-phone").forEach(a => { a.href = "tel:+1" + C.contact.plantPhone.replace(/\D/g, ""); a.textContent = C.contact.plantPhone; });
  $$(".js-email-ca").forEach(a => { a.href = "mailto:" + C.contact.emailCanada; a.textContent = C.contact.emailCanada; });
  $$(".js-email-us").forEach(a => { a.href = "mailto:" + C.contact.emailUSA; a.textContent = C.contact.emailUSA; });
  $$(".js-address-meat").forEach(el => el.textContent = C.contact.meatPlant.name + ", " + C.contact.meatPlant.address);
  $$(".js-address-head").forEach(el => el.textContent = C.contact.headOffice.address);
  $$(".js-label-meat").forEach(el => el.textContent = C.contact.meatPlant.label);
  $$(".js-label-head").forEach(el => el.textContent = C.contact.headOffice.label);
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  // gallery
  $$(".gallery-thumbs button").forEach(b => b.addEventListener("click", () => {
    $("#galleryMain").src = b.dataset.src; $("#galleryMain").classList.toggle("is-svg", b.classList.contains("thumb-svg"));
    $$(".gallery-thumbs button").forEach(x => x.classList.toggle("active", x === b));
  }));

  // what's included
  $("#inclGrid").innerHTML = P.map(pr => `<div class="incl">
      <h3>${pr.name}${pr.whenCertified ? ' <span class="cert-flag">When certified</span>' : ""}</h3>
      <p class="muted small">${pr.cook}</p>
      <ul>${pr.cuts.map(c => `<li>${c.name}</li>`).join("")}</ul></div>`).join("");

  // buy box
  const f = $("#buyForm");
  $("#buyDelivery").innerHTML = C.deliveryAreas.map(a => `<option>${a}</option>`).join("");
  $("#buyFreezer").options[1].textContent = `Yes — starting at ${money(C.addOns.freezerFrom)}`;
  const params = () => new URLSearchParams({ pkg: key, freezer: f.freezer.value, delivery: f.delivery.value, contact: f.contact.value, qty: f.qty.value });
  const updateEmail = () => {
    const body = [`I'd like to reserve: ${p.name} (${p.tagline})`, `Quantity: ${f.qty.value}`, `Delivery / pickup: ${f.delivery.value}`,
      `Include freezer: ${f.freezer.value === "1" ? "Yes" : "No"}`, `Preferred contact: ${f.contact.value}`, "", "Name:", "Phone:", "", "Please send me an estimate and deposit details."].join("\n");
    $("#buyEmail").href = `mailto:${C.contact.orderEmail}?subject=${encodeURIComponent("Reserve a " + p.name)}&body=${encodeURIComponent(body)}`;
  };
  f.addEventListener("change", updateEmail); updateEmail();
  f.addEventListener("submit", e => { e.preventDefault(); location.href = `index.html?${params()}#cutsheet`; });

  // mobile nav
  const tg = $(".nav-toggle"), nav = $("#mainNav");
  tg.addEventListener("click", () => { const op = nav.classList.toggle("open"); tg.setAttribute("aria-expanded", op); });
})();
