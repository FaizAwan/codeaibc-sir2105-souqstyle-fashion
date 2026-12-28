const WA = "923012481127";
const CATS = [
  { id: "all", label: "All pieces" },
  { id: "abayas", label: "Abayas" },
  { id: "kaftans", label: "Kaftans & Jalabiya" },
  { id: "dresses", label: "Dresses & Gowns" },
  { id: "hijabs", label: "Hijabs" },
  { id: "mens", label: "Men" },
];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const PRODUCTS = [
  { id: "sand-abaya", name: "Sand Embroidered Abaya", cat: "abayas", price: 649, img: "assets/abaya-sand.jpg",
    desc: "Flowing crepe with gold-thread embroidery at the cuffs and a matching sheila included.",
    colours: [["Sand", "#d9c3a3"], ["Noir", "#1c1a18"], ["Mocha", "#7a5c42"]] },
  { id: "noir-abaya", name: "Noir Essential Abaya", cat: "abayas", price: 549, img: "assets/abaya-noir.jpg",
    desc: "Our signature black abaya in matte nida — clean lines, hidden snaps, all-day drape.",
    colours: [["Noir", "#1c1a18"], ["Charcoal", "#45413c"], ["Deep Plum", "#4a2b3a"]] },
  { id: "mocha-abaya", name: "Mocha Drape Abaya", cat: "abayas", price: 599, img: "assets/abaya-mocha.jpg",
    desc: "Soft taupe wrap silhouette with wide sleeves, cut for movement and quiet elegance.",
    colours: [["Mocha", "#8a6f55"], ["Sand", "#d9c3a3"], ["Olive", "#6b6a4e"]] },
  { id: "zahra-kaftan", name: "Zahra Embroidered Kaftan", cat: "kaftans", price: 899, img: "assets/kaftan.jpg",
    desc: "Occasion kaftan with dense hand-placed embroidery — made for Ramadan evenings and weddings.",
    colours: [["Ivory Gold", "#e8dcc0"], ["Rose", "#c99a92"], ["Sage", "#9aa88f"]] },
  { id: "azure-jalabiya", name: "Azure Jalabiya", cat: "kaftans", price: 729, img: "assets/jalabiya.jpg",
    desc: "Traditional jalabiya in soft azure with tonal chest embroidery and a relaxed, regal fall.",
    colours: [["Azure", "#7fa3bd"], ["Ivory", "#efe6d4"], ["Coral", "#d98d72"]] },
  { id: "rose-maxi", name: "Rose Modest Maxi Dress", cat: "dresses", price: 479, img: "assets/dress-rose.jpg",
    desc: "Dusty-rose maxi with full sleeves and a gathered waist — modest, feminine, effortless.",
    colours: [["Dusty Rose", "#c99a92"], ["Sage", "#9aa88f"], ["Sand", "#d9c3a3"]] },
  { id: "ivory-set", name: "Ivory Day Dress & Hijab Set", cat: "dresses", price: 529, img: "assets/dress-beige.jpg",
    desc: "A complete daytime look: beige modest dress with its matching hijab, ready to wear.",
    colours: [["Ivory Beige", "#e3d5bd"], ["Blush", "#e0c2b8"], ["Stone", "#b3a68f"]] },
  { id: "sage-gown", name: "Sage Evening Gown", cat: "dresses", price: 1249, img: "assets/gown-sage.jpg",
    desc: "Heavily embellished evening gown with full sleeves and hijab styling — our couture piece.",
    colours: [["Sage", "#9aa88f"], ["Blush Pink", "#e3c3c8"], ["Champagne", "#e6d3a8"]] },
  { id: "silk-hijab", name: "Silk Georgette Hijab", cat: "hijabs", price: 149, img: "assets/hijab-silk.jpg", oneSize: true,
    desc: "Feather-light silk georgette that drapes without pins and stays cool through a Riyadh day.",
    colours: [["Dusty Rose", "#c99a92"], ["Bordeaux", "#6e2434"], ["Ivory", "#efe6d4"], ["Noir", "#1c1a18"]] },
  { id: "riyadh-thobe", name: "Riyadh White Thobe", cat: "mens", price: 399, img: "assets/thobe.jpg",
    desc: "Crisp Saudi-cut thobe in breathable cotton blend, tailored collar and pearl buttons.",
    colours: [["White", "#f5f2ea"], ["Sand", "#d9c3a3"], ["Slate", "#5c6066"]] },
];
const catLabel = id => (CATS.find(c => c.id === id) || {}).label || id;
const money = n => "SAR " + n.toLocaleString("en-US");
const $ = s => document.querySelector(s);

let selected = PRODUCTS[0], selSize = "M", selColour = PRODUCTS[0].colours[0][0], qty = 1;
let builderCat = "all", railCat = "all";
const cart = []; // {id,size,colour,qty}

let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- builder ---------- */
function renderTabs(el, current, onPick) {
  el.innerHTML = CATS.map(c =>
    `<button class="tab${c.id === current ? " active" : ""}" data-cat="${c.id}">${c.label}</button>`).join("");
  el.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => onPick(b.dataset.cat)));
}
function renderBuilderList() {
  const list = PRODUCTS.filter(p => builderCat === "all" || p.cat === builderCat);
  $("#builder-list").innerHTML = list.map(p => `
    <button class="pick${p.id === selected.id ? " selected" : ""}" data-id="${p.id}">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <span class="pick-info"><h4>${p.name}</h4><p>${catLabel(p.cat)} · demo price</p></span>
      <span class="pick-price">${money(p.price)}</span>
    </button>`).join("");
  document.querySelectorAll(".pick").forEach(b =>
    b.addEventListener("click", () => selectProduct(b.dataset.id)));
}
function selectProduct(id, scroll) {
  selected = PRODUCTS.find(p => p.id === id);
  selColour = selected.colours[0][0];
  selSize = selected.oneSize ? "One Size" : "M";
  qty = 1;
  renderBuilderList(); renderLook();
  if (scroll) document.getElementById("builder").scrollIntoView({ behavior: "smooth" });
}
function renderLook() {
  $("#look-img").src = selected.img;
  $("#look-img").alt = selected.name;
  $("#look-cat").textContent = catLabel(selected.cat);
  $("#look-name").textContent = selected.name;
  $("#look-desc").textContent = selected.desc;
  $("#size-note").textContent = selected.oneSize ? "— one size fits all" : "— true to size";
  const sizes = selected.oneSize ? ["One Size"] : SIZES;
  $("#sizes").innerHTML = sizes.map(s =>
    `<button class="size-btn${s === selSize ? " active" : ""}" data-size="${s}">${s}</button>`).join("");
  document.querySelectorAll(".size-btn").forEach(b =>
    b.addEventListener("click", () => { selSize = b.dataset.size; renderLook(); }));
  $("#colour-name").textContent = selColour;
  $("#swatches").innerHTML = selected.colours.map(([name, hex]) =>
    `<button class="swatch${name === selColour ? " active" : ""}" data-colour="${name}" style="background:${hex}" aria-label="Colour ${name}" title="${name}"></button>`).join("");
  document.querySelectorAll(".swatch").forEach(b =>
    b.addEventListener("click", () => { selColour = b.dataset.colour; renderLook(); }));
  $("#qty-val").textContent = qty;
  $("#look-price").textContent = money(selected.price * qty);
  $("#look-hint").textContent =
    `${selected.name} · size ${selSize} · ${selColour} × ${qty} — ` +
    (selected.price * qty >= 500 ? "this alone earns free Riyadh delivery." : "add SAR " + (500 - selected.price * qty) + " more for free Riyadh delivery.");
}
$("#qty-minus").addEventListener("click", () => { if (qty > 1) qty--; renderLook(); });
$("#qty-plus").addEventListener("click", () => { if (qty < 9) qty++; renderLook(); });
$("#add-btn").addEventListener("click", () => {
  addToCart(selected.id, selSize, selColour, qty);
  toast(`Added: ${selected.name} (${selSize}, ${selColour}) × ${qty}`);
});

/* ---------- rail ---------- */
function renderRail() {
  const list = PRODUCTS.filter(p => railCat === "all" || p.cat === railCat);
  $("#rail").innerHTML = list.map(p => `
    <article class="card" data-id="${p.id}">
      <div class="card-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="card-body">
        <p class="card-cat">${catLabel(p.cat)}</p>
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="card-foot">
          <span class="card-price">${money(p.price)}<small>demo price</small></span>
          <button class="quick-add" data-id="${p.id}">Quick add</button>
        </div>
      </div>
    </article>`).join("");
  document.querySelectorAll(".card").forEach(card =>
    card.addEventListener("click", e => {
      if (e.target.closest(".quick-add")) return;
      selectProduct(card.dataset.id, true);
    }));
  document.querySelectorAll(".quick-add").forEach(b =>
    b.addEventListener("click", () => {
      const p = PRODUCTS.find(x => x.id === b.dataset.id);
      addToCart(p.id, p.oneSize ? "One Size" : "M", p.colours[0][0], 1);
      toast(`Added: ${p.name} (${p.oneSize ? "One Size" : "M"}, ${p.colours[0][0]})`);
    }));
}
const rail = $("#rail");
$("#rail-prev").addEventListener("click", () => rail.scrollBy({ left: -340, behavior: "smooth" }));
$("#rail-next").addEventListener("click", () => rail.scrollBy({ left: 340, behavior: "smooth" }));
let dragging = false, dragX = 0, dragScroll = 0, dragMoved = false;
rail.addEventListener("pointerdown", e => { dragging = true; dragMoved = false; dragX = e.clientX; dragScroll = rail.scrollLeft; rail.classList.add("dragging"); });
window.addEventListener("pointermove", e => {
  if (!dragging) return;
  const dx = e.clientX - dragX;
  if (Math.abs(dx) > 6) dragMoved = true;
  rail.scrollLeft = dragScroll - dx;
});
window.addEventListener("pointerup", () => { dragging = false; rail.classList.remove("dragging"); });
rail.addEventListener("click", e => { if (dragMoved) { e.stopPropagation(); e.preventDefault(); dragMoved = false; } }, true);

/* ---------- cart ---------- */
function addToCart(id, size, colour, q) {
  const found = cart.find(i => i.id === id && i.size === size && i.colour === colour);
  if (found) found.qty = Math.min(9, found.qty + q);
  else cart.push({ id, size, colour, qty: q });
  renderCart();
  const badge = $("#cart-badge");
  badge.animate([{ transform: "scale(1.5)" }, { transform: "scale(1)" }], { duration: 350 });
}
function cartTotals() {
  const subtotal = cart.reduce((s, i) => s + PRODUCTS.find(p => p.id === i.id).price * i.qty, 0);
  const delivery = subtotal === 0 ? 0 : (subtotal >= 500 ? 0 : 35);
  return { subtotal, delivery, total: subtotal + delivery, count: cart.reduce((s, i) => s + i.qty, 0) };
}
function renderCart() {
  const t = cartTotals();
  $("#cart-badge").textContent = t.count;
  if (!cart.length) {
    $("#cart-items").innerHTML = `<p class="cart-empty">Your cart is empty.<br>Build your outfit and add a piece.</p>`;
  } else {
    $("#cart-items").innerHTML = cart.map((i, idx) => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="${p.name}">
        <div class="ci-info">
          <h4>${p.name}</h4><p>Size ${i.size} · ${i.colour} · ${money(p.price)} each</p>
          <div class="ci-row">
            <span class="ci-stepper">
              <button data-act="minus" data-idx="${idx}" aria-label="Decrease">−</button>
              <strong>${i.qty}</strong>
              <button data-act="plus" data-idx="${idx}" aria-label="Increase">+</button>
            </span>
            <strong>${money(p.price * i.qty)}</strong>
          </div>
          <button class="ci-remove" data-act="remove" data-idx="${idx}">Remove</button>
        </div></div>`;
    }).join("");
    document.querySelectorAll("#cart-items [data-act]").forEach(b =>
      b.addEventListener("click", () => {
        const i = cart[+b.dataset.idx];
        if (b.dataset.act === "plus") i.qty = Math.min(9, i.qty + 1);
        if (b.dataset.act === "minus") i.qty--;
        if (b.dataset.act === "remove" || i.qty < 1) cart.splice(+b.dataset.idx, 1);
        renderCart();
      }));
  }
  $("#cart-subtotal").textContent = money(t.subtotal);
  $("#cart-delivery").textContent = t.subtotal === 0 ? "—" : (t.delivery === 0 ? "Free" : money(t.delivery));
  $("#cart-total").textContent = money(t.total);
  $("#delivery-note").textContent = t.subtotal === 0
    ? "Free delivery on orders over SAR 500."
    : t.delivery === 0 ? "Your order qualifies for free Riyadh delivery."
    : `Add ${money(500 - t.subtotal)} more for free Riyadh delivery.`;
  $("#order-btn").disabled = !cart.length;
}
function openDrawer(open) {
  $("#drawer").classList.toggle("open", open);
  $("#scrim").classList.toggle("open", open);
}
$("#cart-btn").addEventListener("click", () => openDrawer(true));
$("#drawer-close").addEventListener("click", () => openDrawer(false));
$("#scrim").addEventListener("click", () => openDrawer(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openDrawer(false); });
$("#order-btn").addEventListener("click", () => {
  const t = cartTotals();
  const lines = cart.map(i => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return `• ${p.name} — size ${i.size}, ${i.colour} × ${i.qty} = ${money(p.price * i.qty)}`;
  });
  const msg = `Assalamu alaikum SouqStyle Fashion, I would like to order:\n${lines.join("\n")}\n` +
    `Subtotal: ${money(t.subtotal)}\nDelivery: ${t.delivery === 0 ? "Free" : money(t.delivery)}\nTotal: ${money(t.total)} (demo prices)\nPlease confirm availability.`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank");
});

/* ---------- fitting ---------- */
function fitSummary() {
  const name = $("#fit-name").value.trim(), date = $("#fit-date").value,
        time = $("#fit-time").value, interest = $("#fit-interest").value;
  if (!date) { $("#fit-summary").textContent = "Pick a day to see your summary."; return null; }
  const nice = new Date(date + "T00:00:00").toLocaleDateString("en-GB",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const text = `${name ? name + " — " : ""}Private fitting for ${interest.toLowerCase()} on ${nice} at ${time}, SouqStyle salon, King Fahd Road, Riyadh.`;
  $("#fit-summary").textContent = text;
  return text;
}
["fit-name", "fit-date", "fit-time", "fit-interest"].forEach(id =>
  document.getElementById(id).addEventListener("input", fitSummary));
$("#fit-date").min = new Date().toISOString().slice(0, 10);
$("#fit-btn").addEventListener("click", () => {
  const text = fitSummary();
  if (!text) { toast("Please choose a day for your fitting first."); return; }
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent("Assalamu alaikum SouqStyle Fashion, " + text + " Please confirm my appointment.")}`, "_blank");
});

/* ---------- nav, hero zoom, reveal ---------- */
const nav = $("#nav"), heroImg = $("#hero-img"), heroText = $("#hero-text"), heroMeta = $("#hero-meta");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 40);
  if (reduced) return;
  const pin = document.querySelector(".hero-pin");
  const progress = Math.min(1, Math.max(0, window.scrollY / (pin.offsetHeight - window.innerHeight)));
  heroImg.style.transform = `scale(${1.02 + progress * 0.38})`;
  heroText.style.opacity = String(1 - progress * 1.4);
  heroText.style.transform = `translateY(calc(-50% - ${progress * 70}px))`;
  heroMeta.style.opacity = String(1 - progress * 2);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
$("#burger").addEventListener("click", () => {
  const links = $("#nav-links"), open = links.classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#nav-links a").forEach(a =>
  a.addEventListener("click", () => $("#nav-links").classList.remove("open")));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- init ---------- */
function onBuilderTab(c) { builderCat = c; renderTabs($("#builder-tabs"), builderCat, onBuilderTab); renderBuilderList(); }
function onRailTab(c) { railCat = c; renderTabs($("#rail-tabs"), railCat, onRailTab); renderRail(); }
renderTabs($("#builder-tabs"), builderCat, onBuilderTab);
renderTabs($("#rail-tabs"), railCat, onRailTab);
renderBuilderList(); renderLook(); renderRail(); renderCart();
