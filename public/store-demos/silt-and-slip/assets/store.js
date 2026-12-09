(() => {
  const { products, base, routes } = window.siltCatalog;
  const prices = new Map(
    products.flatMap((product) =>
      product.variants.map((variant) => [variant.id, { product, variant }]),
    ),
  );
  const bagKey = "silt-and-slip.bag.v1";
  const receiptKey = "silt-and-slip.receipt.v1";
  function load(key, fallback) {
    try {
      return JSON.parse(sessionStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function save(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      window.alert(
        "Allow session storage in this browser to try the sample order.",
      );
      return false;
    }
  }
  function bag() {
    const saved = load(bagKey, []);
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (line) =>
        prices.get(line?.id)?.variant.available &&
        Number.isSafeInteger(line.qty) &&
        line.qty > 0 &&
        line.qty <= 99,
    );
  }
  const money = (cents) => "PKR " + (cents / 100).toLocaleString("en-US");
  const subtotal = (lines) =>
    lines.reduce(
      (sum, line) => sum + prices.get(line.id).variant.price * line.qty,
      0,
    );
  function node(tag, text, attrs = {}) {
    const el = document.createElement(tag);
    if (text !== null) el.textContent = text;
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }
  function link(label, href) {
    return node("a", label, { href });
  }
  function updateCount() {
    document.querySelector("[data-count]").textContent =
      "(" + bag().reduce((s, l) => s + l.qty, 0) + ")";
  }
  function empty(host) {
    host.replaceChildren(
      node("p", "Your bag is empty."),
      link("Browse the collection →", routes.all_products_collection_url),
    );
  }
  function drawBag(host) {
    const lines = bag();
    host.replaceChildren();
    updateCount();
    if (!lines.length) return empty(host);
    for (const line of lines) {
      const { product, variant } = prices.get(line.id);
      const row = node("div", null, { class: "bag-row" });
      const label = node("label", "Quantity");
      const input = node("input", null, {
        type: "number",
        min: 1,
        max: 99,
        value: line.qty,
        "aria-label": "Quantity for " + product.title + " " + variant.title,
      });
      input.addEventListener("change", () => {
        if (
          !input.checkValidity() ||
          !Number.isSafeInteger(input.valueAsNumber)
        ) {
          input.reportValidity();
          input.value = line.qty;
          return;
        }
        line.qty = input.valueAsNumber;
        if (save(bagKey, lines)) drawBag(host);
      });
      label.append(input);
      const remove = node("button", "Remove", {
        "aria-label": "Remove " + product.title + " " + variant.title,
      });
      remove.addEventListener("click", () => {
        if (
          save(
            bagKey,
            lines.filter((l) => l.id !== line.id),
          )
        )
          drawBag(host);
      });
      row.append(
        link(product.title + " · " + variant.title, product.url),
        label,
        node("strong", money(line.qty * variant.price)),
        remove,
      );
      host.append(row);
    }
    const checkout = link(
      "Continue to demo checkout →",
      base + "/checkout.html",
    );
    checkout.className = "button";
    host.append(node("p", "Subtotal " + money(subtotal(lines))), checkout);
  }
  document.querySelector("#product-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = Number(e.target.elements.id.value),
      qty = Number(e.target.elements.quantity.value);
    const lines = bag(),
      existing = lines.find((l) => l.id === id);
    if (
      !prices.get(id)?.variant.available ||
      !Number.isSafeInteger(qty) ||
      qty < 1 ||
      qty + (existing?.qty ?? 0) > 99
    ) {
      window.alert("Choose an available option and up to 99 pieces per size.");
      return;
    }
    if (existing) existing.qty += qty;
    else lines.push({ id, qty });
    if (save(bagKey, lines)) location.assign(routes.cart_url);
  });
  const checkout = document.querySelector("#checkout");
  if (checkout) {
    const lines = bag();
    if (!lines.length) empty(checkout);
    else {
      const form = node("form", null);
      const method = node("select", null, { id: "method" });
      method.append(
        node("option", "Lahore delivery · PKR 250", { value: "delivery" }),
        node("option", "Studio pickup · Free", { value: "pickup" }),
      );
      const total = node("p", "", { "aria-live": "polite" });
      const calculate = () =>
        subtotal(lines) + (method.value === "delivery" ? 25000 : 0);
      const refresh = () =>
        (total.textContent = "Order total " + money(calculate()));
      refresh();
      method.addEventListener("change", refresh);
      for (const line of lines) {
        const { product, variant } = prices.get(line.id);
        checkout.append(
          node(
            "p",
            line.qty +
              " × " +
              product.title +
              " · " +
              variant.title +
              " — " +
              money(variant.price * line.qty),
          ),
        );
      }
      form.append(
        node("label", "Delivery method", { for: "method" }),
        method,
        node(
          "p",
          "Payment on receipt · Simulation only. No address or payment details required.",
        ),
        total,
        node("button", "Confirm sample order", {
          class: "button",
          type: "submit",
        }),
      );
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!bag().length) return empty(checkout);
        if (
          save(receiptKey, {
            total: calculate(),
            method: method.value,
            lines,
          }) &&
          save(bagKey, [])
        )
          location.assign(base + "/receipt.html");
      });
      checkout.append(form, link("Edit bag", routes.cart_url));
    }
  }
  const receipt = document.querySelector("#receipt");
  if (receipt) {
    const last = load(receiptKey, null);
    if (last && Number.isSafeInteger(last.total) && Array.isArray(last.lines)) {
      receipt.append(
        node("p", "Your sample order is complete."),
        node(
          "p",
          (last.method === "pickup" ? "Studio pickup" : "Lahore delivery") +
            " · " +
            money(last.total),
        ),
      );
      for (const line of last.lines) {
        const item = prices.get(line?.id);
        if (item)
          receipt.append(
            node(
              "p",
              line.qty +
                " × " +
                item.product.title +
                " · " +
                item.variant.title,
            ),
          );
      }
    } else
      receipt.append(node("p", "There is no sample order in this session."));
    receipt.append(
      link("Return to the collection →", routes.all_products_collection_url),
    );
  }
  const results = document.querySelector("#results");
  if (results) {
    const q = (new URLSearchParams(location.search).get("q") || "").trim();
    document.querySelector("#q").value = q;
    if (q) {
      const hits = products.filter((p) =>
        (p.title + " " + p.text + " " + p.type)
          .toLowerCase()
          .includes(q.toLowerCase()),
      );
      results.append(
        node(
          "p",
          hits.length
            ? hits.length +
                " matching " +
                (hits.length === 1 ? "piece" : "pieces")
            : "No matching pieces. Try “cup” or “olive”.",
        ),
      );
      const grid = node("div", null, { class: "grid" });
      for (const p of hits) {
        const card = node("article", null, { class: "card" }),
          a = link("", p.url),
          tile = node("div", null, { class: "tile" });
        tile.append(
          node("img", null, {
            src: p.photo,
            alt: p.text,
            width: 621,
            height: 621,
          }),
        );
        a.append(tile, node("h3", p.title));
        card.append(a, node("p", money(p.variants[0].price)));
        grid.append(card);
      }
      results.append(grid);
    }
  }
  document.querySelector("#contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    document.querySelector("#contact-status").textContent =
      "Sample enquiry complete. No message was sent.";
  });
  const refresh = () => {
    updateCount();
    const host = document.querySelector("#demo-bag");
    if (host) drawBag(host);
  };
  document.querySelectorAll("[data-local-form]").forEach((fieldset) => {
    fieldset.disabled = false;
  });
  refresh();
  window.addEventListener("pageshow", refresh);
})();
