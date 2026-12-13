const grid = document.getElementById("products-grid");
const statusEl = document.getElementById("status");

const fallbackSvg =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="220" viewBox="0 0 300 220">' +
      '<rect width="100%" height="100%" fill="#f3f4f6"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="14">სურათი მიუწვდომელია</text>' +
      "</svg>",
  );

async function loadProducts() {
  try {
    const response = await fetch(
      "https://api.everrest.educata.dev/shop/products/all",
    );
    if (!response.ok) {
      throw new Error("HTTP შეცდომა: " + response.status);
    }

    const data = await response.json();
    const products = data.products || [];

    statusEl.style.display = "none";

    products.forEach((product) => {
      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.referrerPolicy = "no-referrer";
      const candidates = [
        product.thumbnail,
        ...(Array.isArray(product.images) ? product.images : []),
      ].filter(Boolean);
      let idx = 0;
      img.src = candidates[idx] || fallbackSvg;
      img.alt = product.title;
      img.onerror = () => {
        idx++;
        if (idx < candidates.length) {
          img.src = candidates[idx];
        } else {
          img.onerror = null;
          img.src = fallbackSvg;
        }
      };

      const body = document.createElement("div");
      body.className = "card-body";

      const title = document.createElement("div");
      title.className = "card-title";
      title.textContent = product.title;

      const price = document.createElement("div");
      price.className = "card-price";
      price.textContent = `${product.price.current} ${product.price.currency}`;

      body.appendChild(title);
      body.appendChild(price);
      card.appendChild(img);
      card.appendChild(body);
      grid.appendChild(card);
    });
  } catch (error) {
    statusEl.textContent = "მონაცემების ჩატვირთვა ვერ მოხერხდა.";
  }
}

loadProducts();
