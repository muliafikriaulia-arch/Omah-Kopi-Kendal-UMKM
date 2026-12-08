const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(nilai);
}

function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Stok Habis", className: "empty" };
  }

  if (stok <= 5) {
    return { label: "Stok Terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "available" };
}

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

function createProductCard(product) {
  // Bootstrap grid: wrapper kolom responsif, lalu card di dalamnya.
  const column = document.createElement("article");
  column.classList.add("col-md-6", "col-lg-4");

  const card = document.createElement("div");
  card.classList.add("js-product-card", "card", "h-100", "shadow-sm");

  const body = document.createElement("div");
  body.classList.add("card-body", "d-flex", "flex-column", "gap-2");

  const title = document.createElement("h3");
  title.classList.add("h5", "card-title");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = product.category;

  const description = document.createElement("p");
  description.classList.add("card-text");
  description.textContent = product.description;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(product.price);

  const stock = document.createElement("span");
  const status = statusStok(product.stock);
  stock.classList.add("stock-badge", "align-self-start", status.className);
  stock.textContent = status.label;

  body.append(title, category, description, price, stock);
  card.append(body);
  column.append(card);
  return column;
}

function createEmptyState() {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");

  if (products.length === 0) {
    empty.textContent = "Belum ada produk pada data JSON.";
  } else {
    empty.textContent = `Belum ada produk pada kategori ${activeCategory}.`;
  }

  return empty;
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus(
      "success",
      products.length === 0
        ? "Request berhasil, tetapi data kosong."
        : "Request berhasil, tetapi tidak ada produk pada kategori ini."
    );
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
}

function renderFeatured() {
  const featured = products.find((product) => product.featured === true);

  produkUnggulan.textContent = featured
    ? `Produk unggulan: ${featured.name}`
    : "Belum ada produk unggulan.";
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
    renderFeatured();

    if (products.length > 0) {
      setStatus("success", `${products.length} produk berhasil dimuat.`);
    }

    console.table(products);
  } catch (error) {
    produkRingkasan.textContent = "Data produk tidak dapat ditampilkan.";
    produkUnggulan.textContent = "Produk unggulan tidak tersedia.";
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

function applyFilter(category) {
  activeCategory = category;
  setStatus("success", `${products.length} produk berhasil dimuat.`);

  const filtered = category === "Semua"
    ? products
    : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    event.currentTarget.classList.add("is-active");
    event.currentTarget.setAttribute("aria-pressed", "true");
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

if (catalogStatus && produkGrid && produkRingkasan && produkUnggulan) {
  console.log("Target grid:", produkGrid);
  console.log("Jumlah tombol filter:", tombolFilter.length);
  loadProducts();
} else {
  console.warn("Target DOM katalog tidak ditemukan.");
}