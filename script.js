const phoneNumber = "5575988667053";

const products = [
  {
    id: "arroz-cristal",
    name: "Arroz Cristal 5kg",
    category: "Mercearia",
    description: "Arroz branco tipo 1, pacote econômico para a rotina da família.",
    price: 28.9,
    offer: true,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "feijao-carioca",
    name: "Feijão Carioca 1kg",
    category: "Mercearia",
    description: "Feijão selecionado, grãos uniformes e ótimo rendimento.",
    price: 7.99,
    offer: true,
    image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "acucar",
    name: "Açúcar Cristal 1kg",
    category: "Mercearia",
    description: "Açúcar cristal para receitas, café e uso diário.",
    price: 4.49,
    offer: true,
    image: "https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "cafe",
    name: "Café Torrado 250g",
    category: "Mercearia",
    description: "Café moído com aroma encorpado para começar bem o dia.",
    price: 9.98,
    offer: true,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "leite",
    name: "Leite Integral 1L",
    category: "Frios e Laticínios",
    description: "Leite integral longa vida para toda a casa.",
    price: 4.89,
    offer: true,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "oleo",
    name: "Óleo de Soja 900ml",
    category: "Mercearia",
    description: "Óleo de soja para preparo de refeições do dia a dia.",
    price: 6.99,
    offer: true,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "refrigerante",
    name: "Refrigerante 2L",
    category: "Bebidas",
    description: "Bebida gelada para almoço, churrasco e encontros.",
    price: 8.49,
    offer: true,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "frango-abatido",
    name: "Frango Abatido kg",
    category: "Frango Abatido",
    description: "Frango fresco, ideal para assar, cozinhar ou grelhar.",
    price: 12.99,
    offer: true,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "carne-bovina",
    name: "Carne Bovina kg",
    category: "Açougue",
    description: "Corte bovino selecionado para refeições especiais.",
    price: 34.9,
    offer: true,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "banana",
    name: "Banana Prata kg",
    category: "Hortifruti",
    description: "Bananas selecionadas, doces e frescas.",
    price: 5.49,
    offer: true,
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "detergente",
    name: "Detergente 500ml",
    category: "Limpeza",
    description: "Detergente eficiente para louças e limpeza leve.",
    price: 2.49,
    offer: true,
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "frango-vivo",
    name: "Frango Vivo kg",
    category: "Frango Vivo",
    description: "Atendimento para famílias, comerciantes, varejo e atacado.",
    price: 10.9,
    offer: false,
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "pao-frances",
    name: "Pão Francês kg",
    category: "Padaria",
    description: "Pão fresquinho para café da manhã e lanche.",
    price: 15.9,
    offer: false,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "queijo",
    name: "Queijo Mussarela 200g",
    category: "Frios e Laticínios",
    description: "Fatiado e embalado para sanduíches, massas e lanches.",
    price: 8.99,
    offer: false,
    image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "sabonete",
    name: "Sabonete 85g",
    category: "Higiene Pessoal",
    description: "Cuidado diário com fragrância suave.",
    price: 2.99,
    offer: false,
    image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "maca",
    name: "Maçã Nacional kg",
    category: "Hortifruti",
    description: "Fruta fresca para lancheira, sobremesa e sucos.",
    price: 8.9,
    offer: false,
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=900&q=80"
  }
];

const categories = [
  "Todos",
  "Mercearia",
  "Açougue",
  "Frango Vivo",
  "Frango Abatido",
  "Hortifruti",
  "Padaria",
  "Bebidas",
  "Frios e Laticínios",
  "Limpeza",
  "Higiene Pessoal",
  "Ofertas"
];

const cart = new Map();

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function formatPrice(value) {
  return money.format(value);
}

function productCard(product) {
  return `
    <article class="product-card">
      <button class="product-image" type="button" data-view-product="${product.id}" aria-label="Ver ${product.name}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.offer ? '<span class="offer-badge">Oferta</span>' : ""}
      </button>
      <div class="product-body">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price-row">
          <span class="price">${formatPrice(product.price)}</span>
        </div>
        <div class="card-actions">
          <button class="secondary-button" type="button" data-buy="${product.id}">Comprar</button>
          <button class="icon-button" type="button" data-add="${product.id}" aria-label="Adicionar ${product.name} ao carrinho">
            <i data-lucide="plus"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(category = "Todos") {
  const list = category === "Todos"
    ? products
    : category === "Ofertas"
      ? products.filter((product) => product.offer)
      : products.filter((product) => product.category === category);

  $("[data-products]").innerHTML = list.map(productCard).join("");
  lucide.createIcons();
}

function renderOffers() {
  $("[data-offers]").innerHTML = products.filter((product) => product.offer).slice(0, 8).map(productCard).join("");
}

function renderCategories() {
  $("[data-categories]").innerHTML = categories.map((category, index) => `
    <button type="button" class="${index === 0 ? "active" : ""}" data-category="${category}">${category}</button>
  `).join("");
}

function addToCart(productId, quantity = 1) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const current = cart.get(productId) || { product, quantity: 0 };
  current.quantity += quantity;
  cart.set(productId, current);
  renderCart();
}

function updateQuantity(productId, change) {
  const item = cart.get(productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart.delete(productId);
  } else {
    cart.set(productId, item);
  }
  renderCart();
}

function totals() {
  return Array.from(cart.values()).reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

function cartItemsCount() {
  return Array.from(cart.values()).reduce((sum, item) => sum + item.quantity, 0);
}

function renderCart() {
  const container = $("[data-cart-items]");
  const items = Array.from(cart.values());

  $("[data-cart-count]").textContent = cartItemsCount();
  $("[data-subtotal]").textContent = formatPrice(totals());
  $("[data-total]").textContent = formatPrice(totals());

  if (!items.length) {
    container.innerHTML = '<div class="empty-cart">Seu carrinho está vazio.</div>';
    return;
  }

  container.innerHTML = items.map(({ product, quantity }) => `
    <article class="cart-item">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <h3>${product.name}</h3>
        <small>${formatPrice(product.price)} unidade</small>
        <div class="qty-row">
          <div class="qty-controls">
            <button type="button" data-qty="${product.id}" data-change="-1" aria-label="Diminuir ${product.name}">−</button>
            <span>${quantity}</span>
            <button type="button" data-qty="${product.id}" data-change="1" aria-label="Aumentar ${product.name}">+</button>
          </div>
          <strong>${formatPrice(product.price * quantity)}</strong>
        </div>
      </div>
    </article>
  `).join("");
}

function openCart() {
  const drawer = $("[data-cart-drawer]");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const drawer = $("[data-cart-drawer]");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function whatsappMessage() {
  const items = Array.from(cart.values());
  if (!items.length) {
    return "Olá, quero fazer um pedido no Supermercado Tem de Tudo.";
  }

  const lines = items.map(({ product, quantity }) => {
    return `- ${quantity}x ${product.name} (${formatPrice(product.price)} cada)`;
  });

  return [
    "Olá, quero fazer este pedido no Supermercado Tem de Tudo:",
    "",
    ...lines,
    "",
    `Total estimado: ${formatPrice(totals())}`
  ].join("\n");
}

function sendWhatsAppList() {
  const message = encodeURIComponent(whatsappMessage());
  window.open(`https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${message}&type=phone_number&app_absent=0`, "_blank", "noopener");
}

function openProduct(productId) {
  const product = products.find((item) => item.id === productId);
  const dialog = $("[data-product-dialog]");
  if (!product || !dialog) return;

  const related = products
    .filter((item) => item.id !== product.id && (item.category === product.category || item.offer === product.offer))
    .slice(0, 3);

  $("[data-product-detail]").innerHTML = `
    <div class="detail-gallery">
      <img src="${product.image}" alt="${product.name}">
      <div class="detail-thumbs">
        <img src="${product.image}" alt="${product.name}">
        <img src="${product.image}" alt="${product.name}">
        <img src="${product.image}" alt="${product.name}">
      </div>
    </div>
    <div class="detail-copy">
      <span class="eyebrow">${product.category}</span>
      <h2>${product.name}</h2>
      <span class="price">${formatPrice(product.price)}</span>
      <p>${product.description} Produto demonstrativo preparado para uma futura página individual com estoque, variações, imagens reais e pagamentos online.</p>
      <div class="qty-controls" aria-label="Quantidade">
        <button type="button" data-modal-qty="-1">−</button>
        <span data-modal-quantity>1</span>
        <button type="button" data-modal-qty="1">+</button>
      </div>
      <div class="detail-actions">
        <button type="button" class="primary-button" data-modal-buy="${product.id}">Comprar Agora</button>
        <button type="button" class="secondary-button" data-modal-add="${product.id}">Adicionar ao Carrinho</button>
      </div>
      <div>
        <strong>Produtos relacionados</strong>
        <div class="related-products">
          ${related.map((item) => `<button type="button" data-view-product="${item.id}">${item.name}</button>`).join("")}
        </div>
      </div>
    </div>
  `;

  if (!dialog.open) {
    dialog.showModal();
  }
}

function setupEvents() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    const buyButton = event.target.closest("[data-buy]");
    const viewButton = event.target.closest("[data-view-product]");
    const qtyButton = event.target.closest("[data-qty]");
    const categoryButton = event.target.closest("[data-category]");
    const modalQtyButton = event.target.closest("[data-modal-qty]");
    const modalAddButton = event.target.closest("[data-modal-add]");
    const modalBuyButton = event.target.closest("[data-modal-buy]");

    if (addButton) addToCart(addButton.dataset.add);
    if (buyButton) {
      addToCart(buyButton.dataset.buy);
      openCart();
    }
    if (viewButton) openProduct(viewButton.dataset.viewProduct);
    if (qtyButton) updateQuantity(qtyButton.dataset.qty, Number(qtyButton.dataset.change));

    if (categoryButton) {
      $$("[data-category]").forEach((button) => button.classList.remove("active"));
      categoryButton.classList.add("active");
      renderProducts(categoryButton.dataset.category);
    }

    if (modalQtyButton) {
      const quantity = $("[data-modal-quantity]");
      const next = Math.max(1, Number(quantity.textContent) + Number(modalQtyButton.dataset.modalQty));
      quantity.textContent = next;
    }

    if (modalAddButton || modalBuyButton) {
      const productId = (modalAddButton || modalBuyButton).dataset.modalAdd || (modalAddButton || modalBuyButton).dataset.modalBuy;
      const quantity = Number($("[data-modal-quantity]").textContent);
      addToCart(productId, quantity);
      if (modalBuyButton) openCart();
    }
  });

  $("[data-open-cart]").addEventListener("click", openCart);
  $("[data-close-cart]").addEventListener("click", closeCart);
  $("[data-cart-drawer]").addEventListener("click", (event) => {
    if (event.target.matches("[data-cart-drawer]")) closeCart();
  });
  $("[data-checkout]").addEventListener("click", () => $("[data-checkout-dialog]").showModal());
  $$("[data-whatsapp-list]").forEach((button) => button.addEventListener("click", sendWhatsAppList));
  $("[data-close-product]").addEventListener("click", () => $("[data-product-dialog]").close());
  $("[data-close-checkout]").addEventListener("click", () => $("[data-checkout-dialog]").close());

  const menuToggle = $(".menu-toggle");
  const navLinks = $(".nav-links");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.15 });

  $$(".reveal").forEach((element) => observer.observe(element));
}

function init() {
  renderCategories();
  renderOffers();
  renderProducts();
  renderCart();
  setupEvents();
  setupReveal();
  lucide.createIcons();
}

document.addEventListener("DOMContentLoaded", init);
