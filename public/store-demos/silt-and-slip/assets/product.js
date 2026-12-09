document.querySelector("#Variant")?.addEventListener("change", (event) => {
  document.querySelector(".price").textContent =
    event.target.selectedOptions[0].dataset.price;
});
