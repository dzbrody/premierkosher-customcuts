/* Premier Kosher — Custom Cut Program. Renders prices from js/config.js (never hard-coded). */
(function () {
  const C = window.PK_CONFIG, P = window.PK_PRIMALS, O = window.PK_OPTIONS;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => new Intl.NumberFormat(C.locale, { style: "currency", currency: C.currency, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  const ph = () => C.showPlaceholderNotice ? ' <span class="ph" title="Placeholder price — edit js/config.js">placeholder</span>' : "";
  const get = (obj, path) => path.split(".").reduce((o, k) => (o || {})[k], obj);

  /* ---------- ribbon + simple config bindings ---------- */
  if (C.showPlaceholderNotice) $("#conceptRibbon").hidden = false;
  const cfgVals = { ...C.ordering, takeHomePct: C.packages.halfFront.takeHomePct };
  $$("[data-cfg]").forEach(el => el.textContent = cfgVals[el.dataset.cfg] ?? "");
  $$("[data-pkg]").forEach(el => el.textContent = get(C.packages, el.dataset.pkg) ?? "");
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
  $("#year").textContent = new Date().getFullYear();
  $("#freezerOffer").innerHTML = `— starting at ${money(C.addOns.freezerFrom)}${ph()} with any front order, or delivered &amp; installed from ${money(C.addOns.freezerDeliveredFrom)}${ph()}`;
  $("#freezerNote").innerHTML = `(from ${money(C.addOns.freezerFrom)})`;
  $("#deliveryList").textContent = C.deliveryAreas.filter(a => !/pickup/i.test(a)).join(", ") + " and surrounding areas.";

  /* ---------- package cards ---------- */
  const miniSVG = full => `<svg viewBox="0 0 120 56" aria-hidden="true">
      <path d="M8 18c10-10 30-12 50-8v38H18C10 48 6 38 6 30z" fill="${full ? "#bd9b60" : "#bd9b60"}"/>
      <path d="M62 10c20-4 40-2 50 8l2 12c0 8-4 18-12 18H62z" fill="${full ? "#bd9b60" : "none"}" stroke="#bd9b60" stroke-width="3" stroke-dasharray="${full ? "0" : "5 4"}"/>
    </svg>`;
  const incl = "Pasture-raised, grass-fed US Black Angus from family farms, certified kosher. Your choice of rib steaks &amp; roasts, chuck roasts, brisket, short ribs &amp; flanken, stew / cholent meat, ground beef, plus marrow &amp; soup bones.";
  $("#pkgGrid").innerHTML = Object.entries(C.packages).map(([key, p]) => {
    const full = key === "fullFront";
    const takeLo = Math.round(p.hangingLbLow * p.takeHomePct / 100), takeHi = Math.round(p.hangingLbHigh * p.takeHomePct / 100);
    return `<article class="pkg ${full ? "featured" : ""}">
      <div class="pkg-media"><img src="${p.image}" alt="${p.name} — custom-cut US Black Angus kosher beef packages" loading="lazy">
        <span class="pkg-badge ${full ? "gold" : ""}">${full ? "Best value" : "Perfect starter"}</span>
        <div class="pkg-mini" title="${full ? "Both forequarters" : "One forequarter"}">${miniSVG(full)}</div></div>
      <div class="pkg-body">
        <h3>${p.name}</h3><div class="pkg-tag">${p.tagline}</div>
        <div class="price-row"><span class="price">${money(p.priceLow)} – ${money(p.priceHigh)}</span>${ph()}
          <span class="price-sub">${money(p.pricePerLbHanging)}/lb hanging weight, incl. cut &amp; wrap</span></div>
        <ul class="spec">
          <li><span>Approx. hanging weight</span><span>${p.hangingLbLow}–${p.hangingLbHigh} lb</span></li>
          <li><span>Approx. take-home (~${p.takeHomePct}%)</span><span>${takeLo}–${takeHi} lb</span></li>
          <li><span>Deposit to reserve</span><span>${money(p.deposit)}${ph()}</span></li>
          <li><span>Freezer space needed</span><span>${p.freezer}</span></li>
          <li><span>Cutting</span><span>Fully custom</span></li>
        </ul>
        <p class="pkg-incl">${incl}</p>
        <div class="pkg-btns"><a class="btn ${full ? "btn-gold" : "btn-outline-navy"} js-choose" data-pkg="${key}" href="#cutsheet">Reserve a ${p.name}</a>
        <a class="pkg-details" href="${p.page}">View ${p.name} details &amp; terms →</a></div>
      </div></article>`;
  }).join("");
  $("#pkgFine").textContent = "Price ranges are estimates; your final price is based on the actual hanging weight of your front. Remaining balance is due " + C.ordering.balanceDue + ".";

  /* ---------- cut diagram ---------- */
  const panel = $("#primalPanel"), chips = $("#primalChips");
  chips.innerHTML = P.map(p => `<button type="button" class="chip" role="tab" data-primal="${p.id}">${p.name}</button>`).join("");
  function showPrimal(id) {
    const p = P.find(x => x.id === id); if (!p) return;
    $$(".primal").forEach(g => g.classList.toggle("active", g.dataset.primal === id));
    $$(".chip").forEach(c => c.setAttribute("aria-selected", c.dataset.primal === id));
    panel.innerHTML = `<p class="cook">${p.cook}</p>
      <h3>${p.name}${p.whenCertified ? '<span class="cert-flag">When certified</span>' : ""}</h3>
      <p class="sum">${p.summary}</p>
      <ul>${p.cuts.map(c => `<li><strong>${c.name}</strong><span>${c.note}</span></li>`).join("")}</ul>
      <a href="#cutsheet" class="btn btn-gold btn-sm js-add-primal" data-primal="${p.id}">Add ${p.name.split(" ")[0]} cuts to my sheet</a>`;
  }
  $$(".primal:not(.primal--off)").forEach(g => {
    g.addEventListener("click", () => showPrimal(g.dataset.primal));
    g.addEventListener("mouseenter", () => showPrimal(g.dataset.primal));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showPrimal(g.dataset.primal); } });
  });
  chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) showPrimal(b.dataset.primal); });
  showPrimal("rib");

  /* ---------- cut sheet ---------- */
  $("#pkgRadios").innerHTML = Object.entries(C.packages).map(([k, p], i) =>
    `<label class="pkg-radio"><input type="radio" name="package" value="${k}" ${k === "fullFront" ? "checked" : ""}>
     <span><strong>${p.name}</strong><small>${p.tagline} · deposit ${money(p.deposit)}${C.showPlaceholderNotice ? " (placeholder)" : ""}</small></span></label>`).join("");
  $$("select[data-opts]").forEach(s => s.innerHTML = O[s.dataset.opts].map((o, i) => `<option ${i === 1 ? "selected" : ""}>${o}</option>`).join(""));
  $("#deliverySelect").innerHTML = C.deliveryAreas.map(a => `<option>${a}</option>`).join("");
  $("#sheetPrimals").innerHTML = P.map(p => `<div class="sp" data-primal="${p.id}">
      <h4>${p.name}${p.whenCertified ? ' <span class="cert-flag">When certified</span>' : ""}<button type="button" class="js-all" data-primal="${p.id}">All</button></h4>
      ${p.cuts.map(c => `<label><input type="checkbox" name="cut" value="${c.id}" data-primal="${p.id}"><span>${c.name}<small>${c.note}</small></span></label>`).join("")}
    </div>`).join("");
  const form = $("#cutSheet");
  // preselect package / freezer from product pages: index.html?pkg=halfFront&freezer=1#cutsheet
  const qs = new URLSearchParams(location.search);
  if (qs.get("pkg") && C.packages[qs.get("pkg")]) $(`input[name=package][value=${qs.get("pkg")}]`).checked = true;
  if (qs.get("freezer") === "1") form.elements.freezer.checked = true;
  if (qs.get("delivery")) { const o = [...form.elements.delivery.options].find(o => o.value === qs.get("delivery")); if (o) o.selected = true; }
  if (qs.get("contact")) { const o = [...form.elements.contactMethod.options].find(o => o.value === qs.get("contact")); if (o) o.selected = true; }
  const count = () => { const n = $$('input[name=cut]:checked').length; $("#sheetCount").textContent = `${n} cut${n === 1 ? "" : "s"} selected`; };
  form.addEventListener("change", count);
  const selectPrimal = id => { const boxes = $$(`input[name=cut][data-primal="${id}"]`); const all = boxes.every(b => b.checked); boxes.forEach(b => b.checked = !all); count(); };
  form.addEventListener("click", e => { const b = e.target.closest(".js-all"); if (b) selectPrimal(b.dataset.primal); });
  document.addEventListener("click", e => {
    const ch = e.target.closest(".js-choose"); if (ch) { const r = $(`input[name=package][value=${ch.dataset.pkg}]`); if (r) r.checked = true; }
    const ap = e.target.closest(".js-add-primal"); if (ap) { $$(`input[name=cut][data-primal="${ap.dataset.primal}"]`).forEach(b => b.checked = true); count(); }
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    ["name", "phone"].forEach(n => { const el = form.elements[n]; const bad = !el.value.trim(); el.classList.toggle("field-error", bad); if (bad) ok = false; });
    if (!ok) { form.elements.name.focus(); return; }
    const f = form.elements, pk = C.packages[f.package.value];
    const lines = [];
    lines.push("PREMIER KOSHER — CUSTOM CUT SHEET", "", `Package: ${pk.name} (${pk.tagline})`, "");
    P.forEach(p => {
      const sel = p.cuts.filter(c => $(`input[name=cut][value="${c.id}"]`).checked);
      if (sel.length) lines.push(`${p.name.toUpperCase()}${p.whenCertified ? " (when certified)" : ""}`, ...sel.map(c => `  • ${c.name}`), "");
    });
    if (!$$('input[name=cut]:checked').length) lines.push("Cuts: Butcher’s choice (standard front)", "");
    lines.push("PREFERENCES",
      `  Steak thickness: ${f.steakThickness.value}`, `  Steaks per pack: ${f.steaksPerPack.value}`,
      `  Roast size: ${f.roastSize.value}`, `  Stew / cholent: ${f.stewCube.value}`,
      `  Ground beef: ${f.groundPack.value}, ${f.groundLean.value}`,
      `  Keep fat / suet: ${f.keepFat.checked ? "Yes" : "No"}`, `  Keep extra bones: ${f.keepBones.checked ? "Yes" : "No"}`, "",
      "LOGISTICS", `  Pickup / delivery: ${f.delivery.value}`, `  Add freezer: ${f.freezer.checked ? "Yes" : "No"}`,
      `  Needed by: ${f.neededBy.value || "—"}`, "",
      "CONTACT", `  Name: ${f.name.value}`, `  Phone: ${f.phone.value}`, `  Email: ${f.email.value || "—"}`, `  Preferred contact: ${f.contactMethod.value}`);
    if (f.notes.value.trim()) lines.push("", "NOTES", "  " + f.notes.value.trim());
    const text = lines.join("\n");
    $("#summaryText").textContent = text;
    $("#emailSummary").href = `mailto:${C.contact.orderEmail}?subject=${encodeURIComponent("Custom Cut Order — " + pk.name + " — " + f.name.value)}&body=${encodeURIComponent(text)}`;
    $("#summaryDialog").showModal();
  });
  $("#copySummary").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#summaryText").textContent); $("#copySummary").textContent = "Copied ✓"; } catch { $("#copySummary").textContent = "Select & copy"; }
  });

  /* ---------- mobile nav ---------- */
  const tg = $(".nav-toggle"), nav = $("#mainNav");
  tg.addEventListener("click", () => { const o = nav.classList.toggle("open"); tg.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", e => { if (e.target.closest("a")) nav.classList.remove("open"); });
})();
