const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}


function createProductCard(product) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const nama = document.createElement("h3");
  nama.textContent = product.name;

  const kategori = document.createElement("p");
  kategori.textContent = product.category;

  const deskripsi = document.createElement("p");
  deskripsi.textContent = product.description;

  const harga = document.createElement("p");
  harga.textContent = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(product.price);

  const stok = document.createElement("p");
  stok.textContent = `Stok: ${product.stock}`;

  card.append(nama, kategori, deskripsi, harga, stok);

  return card;
}


function createEmptyState() {
  const empty = document.createElement("p");
  empty.textContent = "Belum ada produk yang tersedia.";
  return empty;
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    products = await response.json();
    renderProducts(products);
    setStatus("success", `${products.length} produk berhasil dimuat.`);

    const unggulan = products.find(
      (product) => product.featured === true
    );

    produkUnggulan.textContent = unggulan
      ? `Produk unggulan: ${unggulan.name}`
      : "Belum ada produk unggulan.";

  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("success", "Request berhasil, tetapi data kosong.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
}

function applyFilter(category) {
  activeCategory = category;
  const filtered = category === "Semua"
    ? products
    : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});
loadProducts();