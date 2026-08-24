const F = window.FlorentiaProducts || [];

const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

const money = value => `${Number(value).toFixed(2)} €`;

function getLang() {
    return getFlorentiaLanguage();
}

function t(key) {
    return florentiaT(key);
}

const cart = JSON.parse(
    localStorage.getItem("florentia-cart") || "[]"
);

function saveCart() {
    localStorage.setItem(
        "florentia-cart",
        JSON.stringify(cart)
    );
}

function pagePath(page) {
    const pages = {
        home: "./index.html",
        about: "./about.html",
        flowers: "./flowers.html",
        weddings: "./weddings.html",
        gifts: "./gifts.html",
        gallery: "./gallery.html",
        blog: "./blog.html",
        team: "./team.html",
        faq: "./faq.html",
        contact: "./contact.html",
        checkout: "./checkout.html"
    };

    return pages[page] || "./index.html";
}

function toast(message) {
    let element = qs("#toast");

    if (!element) {
        element = document.createElement("div");
        element.id = "toast";
        document.body.appendChild(element);
    }

    element.textContent = message;
    element.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        element.classList.remove("show");
    }, 2200);
}

function renderHeader() {
    const root = qs("#site-header");

    if (!root) {
        return;
    }

    root.innerHTML = `
        <header class="site-header">
            <div class="container nav-wrap">

                <a class="brand" href="./index.html" aria-label="Florentia">
                    <span class="brand-mark">F</span>

                    <span>
                        <b>Florentia</b>
                        <small>${t("flowersWithStory")}</small>
                    </span>
                </a>

                <button
                    class="nav-toggle"
                    aria-label="${t("home")}"
                    type="button"
                >
                    ☰
                </button>

                <nav class="main-nav">

                    <a href="${pagePath("home")}" data-page="home">
                        ${t("home")}
                    </a>

                    <a href="${pagePath("about")}" data-page="about">
                        ${t("about")}
                    </a>

                    <a href="${pagePath("flowers")}" data-page="flowers">
                        ${t("flowers")}
                    </a>

                    <a href="${pagePath("weddings")}" data-page="weddings">
                        ${t("weddings")}
                    </a>

                    <a href="${pagePath("gifts")}" data-page="gifts">
                        ${t("gifts")}
                    </a>

                    <a href="${pagePath("gallery")}" data-page="gallery">
                        ${t("gallery")}
                    </a>

                    <a href="${pagePath("blog")}" data-page="blog">
                        ${t("blog")}
                    </a>

                    <a href="${pagePath("team")}" data-page="team">
                        ${t("team")}
                    </a>

                    <a href="${pagePath("faq")}" data-page="faq">
                        ${t("faq")}
                    </a>

                    <a href="${pagePath("contact")}" data-page="contact">
                        ${t("contact")}
                    </a>

                </nav>

                <div class="nav-tools">

                    <button
                        class="tool-btn search-trigger"
                        aria-label="${t("search")}"
                        type="button"
                    >
                        ⌕
                    </button>

                    <button
                        class="tool-btn theme-toggle"
                        aria-label="Dark Mode"
                        type="button"
                    >
                        ☼
                    </button>

                    <div class="lang-switch">
                        <button
                            data-lang="mk"
                            type="button"
                        >
                            MK
                        </button>

                        <button
                            data-lang="en"
                            type="button"
                        >
                            EN
                        </button>
                    </div>

                    <button
                        class="tool-btn cart-trigger"
                        aria-label="${t("cart")}"
                        type="button"
                    >
                        🛍
                        <span class="cart-badge">0</span>
                    </button>

                </div>

            </div>
        </header>

        <div id="search-panel" class="search-panel">

            <div class="search-box">

                <button
                    class="search-close"
                    aria-label="${t("close")}"
                    type="button"
                >
                    ×
                </button>

                <input
                    id="globalSearch"
                    type="search"
                    placeholder="${t("search")}"
                >

                <p>
                    ${t("searchDescription")}
                </p>

            </div>

        </div>
    `;

    const currentPage = document.body.dataset.page;

    const activeLink = qs(
        `.main-nav a[data-page="${currentPage}"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }

    qs(".nav-toggle")?.addEventListener("click", () => {
        qs(".main-nav").classList.toggle("open");
    });

    qsa(".main-nav a").forEach(link => {
        link.addEventListener("click", () => {
            qs(".main-nav").classList.remove("open");
        });
    });

    qs(".search-trigger")?.addEventListener("click", () => {
        qs("#search-panel").classList.add("show");
        qs("#globalSearch").focus();
    });

    qs(".search-close")?.addEventListener("click", () => {
        qs("#search-panel").classList.remove("show");
    });

    qs("#globalSearch")?.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            const search = event.target.value.trim();

            if (search) {
                location.href =
                    `${pagePath("flowers")}?search=${encodeURIComponent(search)}`;
            }
        }
    });

    qsa("[data-lang]").forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

    qs(".theme-toggle")?.addEventListener(
        "click",
        toggleTheme
    );

    qs(".cart-trigger")?.addEventListener(
        "click",
        openCart
    );

    updateCartBadge();
    applyLanguage();
}

function renderFooter() {
    const root = qs("#site-footer");

    if (!root) {
        return;
    }

    root.innerHTML = `
        <footer class="footer">

            <div class="container footer-grid">

                <div>
                    <a
                        class="brand footer-brand"
                        href="${pagePath("home")}"
                    >
                        <span class="brand-mark">F</span>

                        <span>
                            <b>Florentia</b>
                            <small>${t("flowersWithStory")}</small>
                        </span>
                    </a>

                    <p>
                        ${getLang() === "mk"
        ? "Цвеќе дизајнирано со чувство за простор, боја и момент."
        : "Flowers designed with a feeling for space, color and moment."
    }
                    </p>
                </div>

                <div>
                    <h4>${t("navigation")}</h4>

                    <a href="${pagePath("flowers")}">
                        ${t("flowers")}
                    </a>

                    <a href="${pagePath("weddings")}">
                        ${t("weddings")}
                    </a>

                    <a href="${pagePath("gifts")}">
                        ${t("gifts")}
                    </a>

                    <a href="${pagePath("gallery")}">
                        ${t("gallery")}
                    </a>
                </div>

                <div>
                    <h4>${t("contact")}</h4>

                    <a href="tel:+38970123456">
                        +389 70 123 456
                    </a>

                    <a href="mailto:hello@florentia.mk">
                        hello@florentia.mk
                    </a>

                    <span>
                        ${getLang() === "mk"
        ? "Пон–Саб · 09:00–20:00"
        : "Mon–Sat · 09:00–20:00"
    }
                    </span>
                </div>

                <div>
                    <h4>${t("social")}</h4>

                    <div class="socials">
                        <a href="#" aria-label="Instagram">ig</a>
                        <a href="#" aria-label="Facebook">fb</a>
                        <a href="#" aria-label="TikTok">tt</a>
                    </div>

                    <p class="small-note">
                        © ${new Date().getFullYear()} Florentia.
                        ${t("allRights")}
                    </p>
                </div>

            </div>

            <div class="footer-bottom">

                <div class="container">

                    <span>
                        ${getLang() === "mk"
        ? "Создадено за моменти кои вреди да се паметат."
        : "Made for moments worth remembering."
    }
                    </span>

                    <a href="${pagePath("contact")}">
                        ${t("contactUs")} →
                    </a>

                </div>

            </div>

        </footer>
    `;
}

function applyLanguage() {
    const language = getLang();

    qsa("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (FlorentiaTranslations[language]?.[key]) {
            element.textContent =
                FlorentiaTranslations[language][key];
        }
    });

    qsa("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (FlorentiaTranslations[language]?.[key]) {
            element.placeholder =
                FlorentiaTranslations[language][key];
        }
    });

    qsa("[data-lang]").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.lang === language
        );
    });

    qsa(".product-add").forEach(button => {
        button.textContent = t("add");
    });

    qsa(".product-details").forEach(button => {
        button.textContent = t("details");
    });

    qsa(".cart-checkout-text").forEach(element => {
        element.textContent = t("proceed");
    });

    qsa(".cart-subtotal-label").forEach(element => {
        element.textContent = t("subtotal");
    });
}

function setLanguage(language) {
    if (!["mk", "en"].includes(language)) {
        language = "mk";
    }

    setFlorentiaLanguage(language);

    location.reload();
}

function applyTheme() {
    document.documentElement.dataset.theme =
        localStorage.getItem("florentia-theme") || "light";
}

function toggleTheme() {
    const currentTheme =
        document.documentElement.dataset.theme || "light";

    const nextTheme =
        currentTheme === "light"
            ? "dark"
            : "light";

    localStorage.setItem(
        "florentia-theme",
        nextTheme
    );

    applyTheme();
}

function updateCartBadge() {
    const count = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    qsa(".cart-badge").forEach(element => {
        element.textContent = count;
    });
}

function addToCart(id, quantity = 1, meta = {}) {
    const product = F.find(item => item.id === id);

    if (!product) {
        return;
    }

    const key = meta.key
        ? `${id}-${meta.key}`
        : String(id);

    const existing = cart.find(
        item => item.key === key
    );

    if (existing) {
        existing.qty += quantity;
    } else {
        cart.push({
            key,
            id,
            name: meta.name || product.name,
            price: meta.price ?? product.price,
            image: meta.image || product.image,
            qty: quantity
        });
    }

    saveCart();

    updateCartBadge();

    toast(
        getLang() === "mk"
            ? `${product.name} е додаден во корпа.`
            : `${product.name} was added to your cart.`
    );
}

function removeFromCart(key) {
    const index = cart.findIndex(
        item => item.key === key
    );

    if (index !== -1) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartBadge();
    renderCartPanel();
}

function changeQty(key, change) {
    const item = cart.find(
        cartItem => cartItem.key === key
    );

    if (!item) {
        return;
    }

    item.qty += change;

    if (item.qty < 1) {
        removeFromCart(key);
        return;
    }

    saveCart();
    updateCartBadge();
    renderCartPanel();
}

function cartTotal() {
    return cart.reduce(
        (sum, item) =>
            sum + item.price * item.qty,
        0
    );
}

function openCart() {
    renderCartPanel();

    qs("#cart-panel")?.classList.add("show");
}

function renderCartPanel() {
    let panel = qs("#cart-panel");

    if (!panel) {
        panel = document.createElement("aside");
        panel.id = "cart-panel";
        panel.className = "cart-panel";
        document.body.appendChild(panel);
    }

    const items = cart.map(item => `
        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-main">

                <strong>
                    ${item.name}
                </strong>

                <div class="cart-item-row">

                    <span>
                        ${money(item.price)}
                    </span>

                    <div class="qty">

                        <button
                            type="button"
                            data-cart-dec="${item.key}"
                        >
                            −
                        </button>

                        <span>
                            ${item.qty}
                        </span>

                        <button
                            type="button"
                            data-cart-inc="${item.key}"
                        >
                            +
                        </button>

                    </div>

                </div>

            </div>

            <button
                class="remove-item"
                type="button"
                data-cart-remove="${item.key}"
            >
                ×
            </button>

        </div>
    `).join("");

    panel.innerHTML = `
        <div class="cart-head">

            <div>
                <span class="eyebrow">
                    Florentia
                </span>

                <h3>
                    ${t("cart")}
                </h3>
            </div>

            <button
                class="cart-close"
                type="button"
                aria-label="${t("close")}"
            >
                ×
            </button>

        </div>

        <div class="cart-items">

            ${
        items ||
        `
                <div class="empty-state">

                    <span>✿</span>

                    <p>
                        ${t("emptyCart")}
                    </p>

                    <a
                        class="btn btn-dark"
                        href="${pagePath("flowers")}"
                    >
                        ${t("shop")}
                    </a>

                </div>
                `
    }

        </div>

        ${
        cart.length
            ? `
                <div class="cart-foot">

                    <div>

                        <span class="cart-subtotal-label">
                            ${t("subtotal")}
                        </span>

                        <strong>
                            ${money(cartTotal())}
                        </strong>

                    </div>

                    <a
                        class="btn btn-dark cart-checkout-text"
                        href="${pagePath("checkout")}"
                    >
                        ${t("proceed")}
                    </a>

                </div>
                `
            : ""
    }
    `;

    panel
        .querySelector(".cart-close")
        ?.addEventListener("click", () => {
            panel.classList.remove("show");
        });

    qsa(
        "[data-cart-remove]",
        panel
    ).forEach(button => {
        button.addEventListener("click", () => {
            removeFromCart(
                button.dataset.cartRemove
            );
        });
    });

    qsa(
        "[data-cart-dec]",
        panel
    ).forEach(button => {
        button.addEventListener("click", () => {
            changeQty(
                button.dataset.cartDec,
                -1
            );
        });
    });

    qsa(
        "[data-cart-inc]",
        panel
    ).forEach(button => {
        button.addEventListener("click", () => {
            changeQty(
                button.dataset.cartInc,
                1
            );
        });
    });
}

function renderProducts() {
    const grid = qs("#productGrid");

    if (!grid) {
        return;
    }

    const pageType =
        grid.dataset.pageType || "all";

    let products = [];

    if (pageType === "featured") {
        products = F.filter(product =>
            [
                9,
                10,
                11,
                15,
                17,
                18,
                21,
                22
            ].includes(product.id)
        );
    } else if (pageType === "flowers") {
        products = F.filter(product =>
            [
                "plants",
                "bouquets",
                "roses"
            ].includes(product.category)
        );
    } else if (pageType === "gifts") {
        products = F.filter(product =>
            [
                "gifts",
                "baby"
            ].includes(product.category)
        );
    } else {
        products = F.filter(product =>
            pageType === "all" ||
            product.category === pageType
        );
    }

    const urlSearch =
        new URLSearchParams(location.search)
            .get("search") || "";

    const inputSearch =
        qs("#productSearch")?.value || "";

    const search =
        (inputSearch || urlSearch)
            .toLowerCase()
            .trim();

    if (search) {
        products = products.filter(product =>
            `${product.name}
             ${product.tag}
             ${product.description}`
                .toLowerCase()
                .includes(search)
        );
    }

    const filter =
        qs(".filter-btn.active")
            ?.dataset.filter;

    if (filter && filter !== "all") {
        products = products.filter(product =>
            product.tag.toLowerCase() ===
            filter.toLowerCase()
        );
    }

    grid.innerHTML =
        products.map(product => `
            <article class="product-card">

                <div class="product-image-wrap">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <span class="product-tag">
                        ${product.tag}
                    </span>

                    <button
                        class="quick-view"
                        type="button"
                        data-details="${product.id}"
                        aria-label="${t("details")}"
                    >
                        ⌁
                    </button>

                </div>

                <div class="product-body">

                    <div>

                        <span class="product-kicker">
                            Florentia collection
                        </span>

                        <h3>
                            ${product.name}
                        </h3>

                        <p>
                            ${product.description}
                        </p>

                    </div>

                    <div class="product-bottom">

                        <strong>
                            ${money(product.price)}
                        </strong>

                        <div>

                            <button
                                class="text-btn product-details"
                                type="button"
                                data-details="${product.id}"
                            >
                                ${t("details")}
                            </button>

                            <button
                                class="btn btn-dark product-add"
                                type="button"
                                data-add="${product.id}"
                            >
                                ${t("add")}
                            </button>

                        </div>

                    </div>

                </div>

            </article>
        `).join("") ||
        `
        <div class="empty-state wide">

            <span>✿</span>

            <h3>
                ${t("noResults")}
            </h3>

            <p>
                ${t("tryDifferent")}
            </p>

        </div>
        `;

    qsa("[data-add]", grid).forEach(button => {
        button.addEventListener("click", () => {
            addToCart(
                Number(button.dataset.add)
            );
        });
    });

    qsa(
        "[data-details]",
        grid
    ).forEach(button => {
        button.addEventListener("click", () => {
            openProductModal(
                Number(button.dataset.details)
            );
        });
    });
}

function openProductModal(id) {
    const product = F.find(
        item => item.id === id
    );

    if (!product) {
        return;
    }

    let modal = qs("#product-modal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "product-modal";
        modal.className = "modal";
        document.body.appendChild(modal);
    }

    modal.classList.add("show");

    modal.innerHTML = `
        <div class="modal-card">

            <button
                class="modal-close"
                type="button"
            >
                ×
            </button>

            <div class="modal-grid">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>

                    <span class="eyebrow">
                        ${product.tag}
                    </span>

                    <h2>
                        ${product.name}
                    </h2>

                    <p>
                        ${product.description}
                    </p>

                    <ul class="detail-list">

                        <li>
                            ${t("freshArrangement")}
                        </li>

                        <li>
                            ${t("elegantPackaging")}
                        </li>

                        <li>
                            ${t("messageOption")}
                        </li>

                        <li>
                            ${t("deliverySkopje")}
                        </li>

                    </ul>

                    <strong class="modal-price">
                        ${money(product.price)}
                    </strong>

                    <button
                        class="btn btn-dark"
                        type="button"
                        data-modal-add="${product.id}"
                    >
                        ${t("add")}
                    </button>

                </div>

            </div>

        </div>
    `;

    modal
        .querySelector(".modal-close")
        ?.addEventListener("click", () => {
            modal.classList.remove("show");
        });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });

    modal
        .querySelector("[data-modal-add]")
        ?.addEventListener("click", () => {
            addToCart(id);
            modal.classList.remove("show");
        });
}

function initFilters() {
    qsa(".filter-btn").forEach(button => {
        button.addEventListener("click", () => {

            qsa(".filter-btn").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            renderProducts();
        });
    });

    qs("#productSearch")?.addEventListener(
        "input",
        renderProducts
    );
}

function initRoseBuilder() {
    const root = qs("#rose-builder");

    if (!root) {
        return;
    }

    const priceElement =
        qs("#rose-price", root);

    const summaryElement =
        qs("#rose-summary", root);

    const swatch =
        qs("#rose-swatch", root);

    const basePrices = {
        one: 12,
        three: 22,
        seven: 38,
        eleven: 56,
        twentyfive: 110,
        bouquet: 180
    };

    function calculateRose() {
        const quantity =
            qs("#rose-qty").value;

        const color =
            qs("#rose-color").value;

        let price =
            basePrices[quantity];

        const colorAddition = {
            red: 0,
            pink: 2,
            white: 0,
            yellow: 1,
            peach: 3
        }[color];

        price += colorAddition;

        qsa(
            "[data-addon]:checked",
            root
        ).forEach(check => {
            price += Number(
                check.dataset.price
            );
        });

        priceElement.textContent =
            money(price);

        const quantityText =
            qs("#rose-qty")
                .selectedOptions[0]
                .textContent;

        const colorText =
            qs("#rose-color")
                .selectedOptions[0]
                .textContent;

        summaryElement.textContent =
            `${quantityText} · ${colorText}`;

        swatch.dataset.color = color;
    }

    qsa(
        "select,input",
        root
    ).forEach(element => {
        element.addEventListener(
            "change",
            calculateRose
        );
    });

    calculateRose();

    qs("#rose-add")?.addEventListener(
        "click",
        () => {

            const quantityText =
                qs("#rose-qty")
                    .selectedOptions[0]
                    .textContent;

            const colorText =
                qs("#rose-color")
                    .selectedOptions[0]
                    .textContent;

            const price =
                Number(
                    priceElement
                        .textContent
                        .replace(" €", "")
                );

            const addons =
                qsa(
                    "[data-addon]:checked",
                    root
                )
                    .map(check => check.value)
                    .join(", ");

            addToCart(
                16,
                1,
                {
                    key: `rose-${Date.now()}`,
                    name:
                        `Rose Builder · ${quantityText} · ${colorText}${addons ? ` · ${addons}` : ""}`,
                    price,
                    image:
                        "https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&w=900&q=85"
                }
            );
        }
    );
}

function initGiftBuilder() {
    const root = qs("#gift-builder");

    if (!root) {
        return;
    }

    const priceElement =
        qs("#gift-price", root);

    const summaryElement =
        qs("#gift-summary", root);

    function calculateGift() {
        let price = 35;

        const selected = [];

        qsa(
            "[data-gift-item]",
            root
        ).forEach(check => {

            if (check.checked) {
                price += Number(
                    check.dataset.price
                );

                selected.push(
                    check.value
                );
            }

        });

        priceElement.textContent =
            money(price);

        summaryElement.textContent =
            selected.length
                ? selected.join(" · ")
                : t("chooseElements");
    }

    qsa(
        "[data-gift-item]",
        root
    ).forEach(check => {
        check.addEventListener(
            "change",
            calculateGift
        );
    });

    calculateGift();

    qs("#gift-add")?.addEventListener(
        "click",
        () => {

            const name =
                summaryElement.textContent;

            const price =
                Number(
                    priceElement
                        .textContent
                        .replace(" €", "")
                );

            addToCart(
                18,
                1,
                {
                    key: `gift-${Date.now()}`,
                    name: `Custom Gift · ${name}`,
                    price,
                    image:
                        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85"
                }
            );
        }
    );
}

function initBabyPreview() {
    const nameInput =
        qs("#baby-name");

    const messageInput =
        qs("#baby-message");

    const preview =
        qs("#baby-preview");

    if (!preview) {
        return;
    }

    function updatePreview() {
        const name =
            nameInput.value.trim() ||
            (getLang() === "mk" ? "Бебе" : "Baby");

        const message =
            messageInput.value.trim() ||
            t("welcomeToWorld");

        preview.innerHTML = `
            <span>
                ${t("welcomeBaby")}
            </span>

            <strong>
                ${name}
            </strong>

            <small>
                ${message}
            </small>
        `;
    }

    nameInput?.addEventListener(
        "input",
        updatePreview
    );

    messageInput?.addEventListener(
        "input",
        updatePreview
    );

    updatePreview();
}

function initWeddingBuilder() {
    const root =
        qs("#wedding-builder");

    if (!root) {
        return;
    }

    const priceElement =
        qs("#wedding-estimate", root);

    function calculateWedding() {
        const guests =
            Number(
                qs("#w-guests").value
            ) || 0;

        const tables =
            Number(
                qs("#w-tables").value
            ) || 0;

        const style =
            qs("#w-style").value;

        const basePrices = {
            classic: 280,
            romantic: 350,
            editorial: 490,
            greenery: 320
        };

        const base =
            basePrices[style] || 280;

        const total =
            base +
            guests * 4 +
            tables * 12;

        priceElement.textContent =
            money(total);
    }

    qsa(
        "select,input",
        root
    ).forEach(element => {
        element.addEventListener(
            "input",
            calculateWedding
        );

        element.addEventListener(
            "change",
            calculateWedding
        );
    });

    calculateWedding();
}

function initQuiz() {
    const form =
        qs("#flower-quiz");

    if (!form) {
        return;
    }

    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const occasion =
                qs("#quiz-occasion").value;

            const style =
                qs("#quiz-style").value;

            const budget =
                Number(
                    qs("#quiz-budget").value
                );

            let recommendation =
                F.find(product =>
                    product.category === "bouquets" &&
                    product.tag.toLowerCase() ===
                    style.toLowerCase()
                );

            if (!recommendation) {
                recommendation =
                    F.find(product =>
                        product.category === "bouquets" &&
                        product.price <= budget
                    );
            }

            if (!recommendation) {
                recommendation = F[9];
            }

            if (occasion === "wedding") {
                recommendation =
                    F.find(
                        product => product.id === 15
                    ) || recommendation;
            }

            if (budget < 40) {
                recommendation =
                    F.find(
                        product => product.id === 13
                    ) || recommendation;
            }

            qs("#quiz-result").innerHTML = `
                <div class="quiz-result-card">

                    <img
                        src="${recommendation.image}"
                        alt="${recommendation.name}"
                    >

                    <div>

                        <span class="eyebrow">
                            ${t("ourSuggestion")}
                        </span>

                        <h3>
                            ${recommendation.name}
                        </h3>

                        <p>
                            ${recommendation.description}
                        </p>

                        <strong>
                            ${money(recommendation.price)}
                        </strong>

                        <button
                            class="btn btn-dark"
                            type="button"
                            data-quiz-add="${recommendation.id}"
                        >
                            ${t("add")}
                        </button>

                    </div>

                </div>
            `;

            qs("#quiz-result")
                .querySelector("[data-quiz-add]")
                ?.addEventListener(
                    "click",
                    () => {
                        addToCart(
                            recommendation.id
                        );
                    }
                );
        }
    );
}

function initFlowerOfDay() {
    const root =
        qs("#flower-of-day");

    if (!root) {
        return;
    }

    const flowers = [
        [
            "Ружа",
            "Љубов, посветеност и храброст.",
            F[15]
        ],
        [
            "Peony",
            "Нежност, просперитет и среќа.",
            F[9]
        ],
        [
            "Орхидеја",
            "Елеганција, сила и ретка убавина.",
            F[1]
        ],
        [
            "Лале",
            "Нова енергија и искрена приврзаност.",
            F[12]
        ],
        [
            "Еукалиптус",
            "Свежина, мир и природен ритам.",
            F[0]
        ],
        [
            "Хортензија",
            "Богатство на чувства и емпатија.",
            F[13]
        ],
        [
            "Камилица",
            "Леснотија, топлина и едноставна радост.",
            F[13]
        ]
    ];

    const start =
        new Date(
            new Date().getFullYear(),
            0,
            0
        );

    const day =
        Math.floor(
            (Date.now() - start) /
            86400000
        ) % flowers.length;

    const selected =
        flowers[day];

    const flowerName =
        getLang() === "en"
            ? {
            "Ружа": "Rose",
            "Peony": "Peony",
            "Орхидеја": "Orchid",
            "Лале": "Tulip",
            "Еукалиптус": "Eucalyptus",
            "Хортензија": "Hydrangea",
            "Камилица": "Chamomile"
        }[selected[0]] || selected[0]
            : selected[0];

    const flowerText =
        getLang() === "en"
            ? {
            "Ружа": "Love, devotion and courage.",
            "Peony": "Tenderness, prosperity and happiness.",
            "Орхидеја": "Elegance, strength and rare beauty.",
            "Лале": "New energy and sincere affection.",
            "Еукалиптус": "Freshness, calm and natural rhythm.",
            "Хортензија": "Abundance of feelings and empathy.",
            "Камилица": "Lightness, warmth and simple joy."
        }[selected[0]] || selected[1]
            : selected[1];

    root.innerHTML = `
        <img
            src="${selected[2].image}"
            alt="${flowerName}"
        >

        <div>

            <span class="eyebrow">
                ${t("flowerOfDay")}
            </span>

            <h3>
                ${flowerName}
            </h3>

            <p>
                ${flowerText}
            </p>

            <a
                class="text-link"
                href="${pagePath("flowers")}"
            >
                ${t("exploreFlowers")} →
            </a>

        </div>
    `;
}

function initStats() {
    qsa(".stat-number").forEach(element => {

        const target =
            Number(element.dataset.target) || 0;

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        let current = 0;

                        const step =
                            Math.max(
                                1,
                                Math.ceil(
                                    target / 60
                                )
                            );

                        const timer =
                            setInterval(() => {

                                current += step;

                                if (current >= target) {
                                    current = target;
                                    clearInterval(timer);
                                }

                                element.textContent =
                                    current.toLocaleString(
                                        "en-US"
                                    );

                            }, 18);

                        observer.disconnect();
                    });
                }
            );

        observer.observe(element);
    });
}

function initGallery() {
    qsa(".gallery-item img")
        .forEach(image => {

            image.addEventListener(
                "click",
                () => {

                    let lightbox =
                        qs("#lightbox");

                    if (!lightbox) {
                        lightbox =
                            document.createElement(
                                "div"
                            );

                        lightbox.id = "lightbox";
                        lightbox.className =
                            "lightbox";

                        document.body.appendChild(
                            lightbox
                        );
                    }

                    lightbox.classList.add(
                        "show"
                    );

                    lightbox.innerHTML = `
                        <button
                            class="lightbox-close"
                            type="button"
                            aria-label="${t("close")}"
                        >
                            ×
                        </button>

                        <img
                            src="${image.src}"
                            alt="${image.alt}"
                        >
                    `;

                    lightbox
                        .querySelector(
                            ".lightbox-close"
                        )
                        .addEventListener(
                            "click",
                            () => {
                                lightbox.classList.remove(
                                    "show"
                                );
                            }
                        );

                    lightbox.addEventListener(
                        "click",
                        event => {
                            if (
                                event.target ===
                                lightbox
                            ) {
                                lightbox.classList.remove(
                                    "show"
                                );
                            }
                        }
                    );
                }
            );
        });

    qsa(".gallery-filter button")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    qsa(
                        ".gallery-filter button"
                    ).forEach(item => {
                        item.classList.remove(
                            "active"
                        );
                    });

                    button.classList.add(
                        "active"
                    );

                    const filter =
                        button.dataset.gallery;

                    qsa(".gallery-item")
                        .forEach(item => {

                            item.hidden =
                                filter !== "all" &&
                                item.dataset.category !==
                                filter;

                        });
                }
            );
        });
}

function initPetals() {
    const hero = qs(".hero");

    if (!hero) {
        return;
    }

    for (let i = 0; i < 16; i++) {

        const petal =
            document.createElement("span");

        petal.className = "petal";

        petal.style.left =
            `${Math.random() * 100}%`;

        petal.style.animationDelay =
            `${Math.random() * 8}s`;

        petal.style.animationDuration =
            `${7 + Math.random() * 6}s`;

        hero.appendChild(petal);
    }
}

function initLoading() {
    const loader =
        qs("#loader");

    if (!loader) {
        return;
    }

    window.addEventListener(
        "load",
        () => {
            setTimeout(() => {
                loader.classList.add(
                    "hide"
                );
            }, 550);
        }
    );
}

function initCookies() {
    const banner =
        qs("#cookie-banner");

    if (!banner) {
        return;
    }

    if (
        localStorage.getItem(
            "florentia-cookie"
        )
    ) {
        return;
    }

    const text =
        qs("#cookie-banner p");

    if (text) {
        text.textContent =
            t("cookiesText");
    }

    const acceptButton =
        qs("#cookie-accept");

    const declineButton =
        qs("#cookie-decline");

    const settingsButton =
        qs("#cookie-settings");

    if (acceptButton) {
        acceptButton.textContent =
            t("accept");
    }

    if (declineButton) {
        declineButton.textContent =
            t("decline");
    }

    if (settingsButton) {
        settingsButton.textContent =
            t("settings");
    }

    banner.classList.add("show");

    acceptButton?.addEventListener(
        "click",
        () => {
            localStorage.setItem(
                "florentia-cookie",
                "accept"
            );

            banner.classList.remove(
                "show"
            );
        }
    );

    declineButton?.addEventListener(
        "click",
        () => {
            localStorage.setItem(
                "florentia-cookie",
                "decline"
            );

            banner.classList.remove(
                "show"
            );
        }
    );

    settingsButton?.addEventListener(
        "click",
        () => {
            toast(
                t("cookieSettingsSaved")
            );
        }
    );
}

function initEasterEgg() {
    let clicks = 0;
    let resetTimer;

    qs(".brand")?.addEventListener(
        "click",
        event => {

            if (
                event.currentTarget.tagName === "A" &&
                location.pathname.endsWith(
                    "index.html"
                )
            ) {
                event.preventDefault();

                location.href =
                    pagePath("home");
            }

            clicks++;

            clearTimeout(resetTimer);

            resetTimer =
                setTimeout(() => {
                    clicks = 0;
                }, 1200);

            if (clicks >= 5) {

                toast(
                    t("secretGarden")
                );

                clicks = 0;
            }
        }
    );
}

function renderCheckout() {
    const root =
        qs("#checkout-cart");

    if (!root) {
        return;
    }

    if (!cart.length) {

        root.innerHTML = `
            <div class="empty-state">

                <span>✿</span>

                <p>
                    ${t("emptyCart")}
                </p>

                <a
                    href="${pagePath("flowers")}"
                    class="btn btn-dark"
                >
                    ${t("shop")}
                </a>

            </div>
        `;

        return;
    }

    root.innerHTML = `
        ${cart.map(item => `
            <div class="checkout-cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div>

                    <strong>
                        ${item.name}
                    </strong>

                    <div>
                        ${item.qty} × ${money(item.price)}
                    </div>

                </div>

                <strong>
                    ${money(
        item.price * item.qty
    )}
                </strong>

            </div>
        `).join("")}

        <div class="checkout-total">

            <span>
                ${t("subtotal")}
            </span>

            <strong>
                ${money(cartTotal())}
            </strong>

        </div>
    `;
}

function init() {
    applyTheme();

    renderHeader();
    renderFooter();

    initLoading();
    initCookies();
    initPetals();

    initStats();
    initFilters();

    renderProducts();

    initRoseBuilder();
    initGiftBuilder();
    initBabyPreview();
    initWeddingBuilder();

    initQuiz();
    initFlowerOfDay();

    initGallery();
    initEasterEgg();

    renderCheckout();
}

document.addEventListener(
    "DOMContentLoaded",
    init
);