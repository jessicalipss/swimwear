// SIMPLE FADE-IN

const hero = document.querySelector(".hero");
const editorialNav = document.querySelector(".editorial-nav");
const menuToggle = document.querySelector(".hero-menu-toggle");

if (!hero || !editorialNav || !(menuToggle instanceof HTMLButtonElement)) {
    throw new Error("The hero and navigation elements are required.");
}

const navObserver = new IntersectionObserver(([entry]) => {
    const hasPassedHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
    editorialNav.classList.toggle("is-visible", hasPassedHero);
}, { threshold: 0 });

navObserver.observe(hero);

const setNavigationOpen = isOpen => {
    editorialNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
};

menuToggle.addEventListener("click", () => {
    setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

editorialNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        setNavigationOpen(false);
    }
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden");
    observer.observe(section);

});

const products = [
    { id: "coastal-sun-towel", name: "Coastal Sun Towel", category: "towels", categoryName: "Beach towel", sizes: ["Standard", "Oversized"], price: 89, image: "assets/images/Towel.jpg", description: "A bright, easy towel for long afternoons by the water." },
    { id: "color-coast-towel", name: "Color Your Coast Towel", category: "towels", categoryName: "Beach towel", sizes: ["Standard", "Oversized"], price: 95, image: "assets/images/download%20(89).jpg", description: "A bold beach-day print made to bring the sunshine." },
    { id: "easy-layer-wrap", name: "The Easy Layer Wrap", category: "wraps", categoryName: "Wrap towel", sizes: ["One size"], price: 99, image: "assets/images/download%20(84).jpg", description: "An easy-to-wear wrap for the shoreline and beyond." },
    { id: "sunny-wrap", name: "Sunny Day Wrap", category: "wraps", categoryName: "Wrap towel", sizes: ["One size"], price: 105, image: "assets/images/download%20(85).jpg", description: "A soft statement layer for beach days that linger." },
    { id: "sun-tile-coverup", name: "Sun Tile Cover-up", category: "coverups", categoryName: "Cover-up", sizes: ["XS", "S", "M", "L"], price: 129, image: "assets/images/download%20(86).jpg", description: "A lightweight cover-up in a warm, sun-inspired print." },
    { id: "sunny-day-coverup", name: "Sunny Day Cover-up", category: "coverups", categoryName: "Cover-up", sizes: ["XS", "S", "M", "L"], price: 135, image: "assets/images/download%20(87).jpg", description: "An easy layer to throw on from swim to sunset." },
    { id: "coastline-fringe-wrap", name: "Coastline Fringe Wrap", category: "wraps", categoryName: "Wrap towel", sizes: ["One size"], price: 115, image: "assets/images/Cacao%20Beach%20Towel.jpg", description: "A richly textured wrap with an easy fringe finish." },
    { id: "golden-hour-wrap", name: "Golden Hour Wrap", category: "wraps", categoryName: "Wrap towel", sizes: ["One size"], price: 109, image: "assets/images/wrap%20towel%20skirt%20(1).jpg", description: "A sunny, soft wrap for a slow afternoon by the water." },
    { id: "sunny-coast-wrap", name: "Sunny Coast Wrap", category: "wraps", categoryName: "Wrap towel", sizes: ["One size"], price: 112, image: "assets/images/download%20(88).jpg", description: "A bright print and a comfortable fit for beach days." },
    { id: "rose-tide-coverup", name: "Rose Tide Cover-up", category: "coverups", categoryName: "Cover-up", sizes: ["XS", "S", "M", "L"], price: 139, image: "assets/images/download%20(83).jpg", description: "A relaxed cover-up in a soft, coastal pink." },
    { id: "cacao-coast-wrap", name: "Cacao Coast Wrap", category: "wraps", categoryName: "Wrap towel", sizes: ["One size"], price: 119, image: "assets/images/Cacao%20Beach%20Towel.jpg", description: "A warm-toned wrap made for shoreline strolls." },
    { id: "golden-shore-coverup", name: "Golden Shore Cover-up", category: "coverups", categoryName: "Cover-up", sizes: ["XS", "S", "M", "L"], price: 145, image: "assets/images/wrap%20towel%20skirt%20(1).jpg", description: "An easy sunlit layer to take from beach to beyond." },
    { id: "soft-sun-beach-towel", name: "Soft Sun Beach Towel", category: "towels", categoryName: "Beach towel", sizes: ["Standard", "Oversized"], price: 99, image: "assets/images/download%20(88).jpg", description: "A sunny, soft towel for a little more time by the water." }
];

const productGrid = document.querySelector("[data-product-grid]");
const productSearch = document.querySelector("[data-product-search]");
const productFilters = Array.from(document.querySelectorAll("[data-product-filter]"));
const productResults = document.querySelector("[data-product-results]");
const productPagination = document.querySelector("[data-product-pagination]");
const shopFeedback = document.querySelector("[data-shop-feedback]");
const cartToast = document.querySelector("[data-cart-toast]");
const cartToastMessage = document.querySelector("[data-cart-toast-message]");
const shopCategoryButtons = Array.from(document.querySelectorAll("[data-shop-category]"));
const productExplorer = document.querySelector("#product-explorer");
const shopItemsToggle = document.querySelector("[data-toggle-shop-items]");
const shopItemsToggleLabel = document.querySelector("[data-shop-toggle-label]");
const shopItemsToggleIcon = document.querySelector("[data-shop-toggle-icon]");
const cartDialog = document.querySelector(".cart-dialog");
const openCartButton = document.querySelector("[data-open-cart]");
const closeCartButton = document.querySelector("[data-close-cart]");
const cartCount = document.querySelector("[data-cart-count]");
const cartItemsContainer = document.querySelector("[data-cart-items]");
const cartEmptyMessage = document.querySelector("[data-cart-empty]");
const cartSubtotal = document.querySelector("[data-cart-subtotal]");
const startCheckoutButton = document.querySelector("[data-start-checkout]");
const cartView = document.querySelector("[data-cart-view]");
const checkoutView = document.querySelector("[data-checkout-view]");
const checkoutItems = document.querySelector("[data-checkout-items]");
const checkoutTotal = document.querySelector("[data-checkout-total]");
const backToCartButton = document.querySelector("[data-back-to-cart]");
const placeDemoOrderButton = document.querySelector("[data-place-demo-order]");
const checkoutStatus = document.querySelector("[data-checkout-status]");

if (!(productGrid instanceof HTMLElement) ||
    !(productSearch instanceof HTMLInputElement) ||
    productFilters.length === 0 ||
    !(productResults instanceof HTMLElement) ||
    !(productPagination instanceof HTMLElement) ||
    !(shopFeedback instanceof HTMLElement) ||
    !(cartToast instanceof HTMLElement) ||
    !(cartToastMessage instanceof HTMLElement) ||
    shopCategoryButtons.length === 0 ||
    !(productExplorer instanceof HTMLElement) ||
    !(shopItemsToggle instanceof HTMLButtonElement) ||
    !(shopItemsToggleLabel instanceof HTMLElement) ||
    !(shopItemsToggleIcon instanceof HTMLElement) ||
    !(cartDialog instanceof HTMLDialogElement) ||
    !(openCartButton instanceof HTMLButtonElement) ||
    !(closeCartButton instanceof HTMLButtonElement) ||
    !(cartCount instanceof HTMLElement) ||
    !(cartItemsContainer instanceof HTMLElement) ||
    !(cartEmptyMessage instanceof HTMLElement) ||
    !(cartSubtotal instanceof HTMLElement) ||
    !(startCheckoutButton instanceof HTMLButtonElement) ||
    !(cartView instanceof HTMLElement) ||
    !(checkoutView instanceof HTMLElement) ||
    !(checkoutItems instanceof HTMLElement) ||
    !(checkoutTotal instanceof HTMLElement) ||
    !(backToCartButton instanceof HTMLButtonElement) ||
    !(placeDemoOrderButton instanceof HTMLButtonElement) ||
    !(checkoutStatus instanceof HTMLElement)) {
    throw new Error("Shop explorer or cart markup is incomplete.");
}

const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" });
const cart = new Map();
let activeCategory = "all";
let currentPage = 1;
let cartToastTimeout;

const showCartToast = message => {
    cartToastMessage.textContent = message;
    cartToast.hidden = false;
    window.clearTimeout(cartToastTimeout);
    cartToastTimeout = window.setTimeout(() => {
        cartToast.hidden = true;
    }, 3500);
};

const setActiveCategory = category => {
    activeCategory = category;
    currentPage = 1;
    productFilters.forEach(filter => {
        const isActive = filter.dataset.productFilter === category;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
    });
};

const openProductExplorer = category => {
    productExplorer.hidden = false;
    shopItemsToggle.setAttribute("aria-expanded", "true");
    shopItemsToggleLabel.textContent = "Close shop";
    shopItemsToggleIcon.textContent = "×";
    productSearch.value = "";
    shopFeedback.textContent = "";
    currentPage = 1;
    setActiveCategory(category);
    renderProducts();
    productExplorer.scrollIntoView({ behavior: "smooth", block: "start" });
};

const createElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) {
        element.className = className;
    }
    if (text) {
        element.textContent = text;
    }
    return element;
};

function renderProducts() {
    const searchTerm = productSearch.value.trim().toLocaleLowerCase();
    const matchingProducts = products.filter(product => {
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        const searchableText = `${product.name} ${product.categoryName} ${product.description}`.toLocaleLowerCase();
        return matchesCategory && searchableText.includes(searchTerm);
    });

    const pageSize = 6;
    const pageCount = Math.max(1, Math.ceil(matchingProducts.length / pageSize));
    currentPage = Math.min(currentPage, pageCount);
    const startIndex = (currentPage - 1) * pageSize;
    const pageProducts = matchingProducts.slice(startIndex, startIndex + pageSize);

    productGrid.replaceChildren();
    productResults.textContent = matchingProducts.length === 0
        ? `0 pieces · ${pageSize} per page`
        : `Showing ${startIndex + 1}–${Math.min(startIndex + pageSize, matchingProducts.length)} of ${matchingProducts.length} pieces · ${pageSize} per page`;
    productPagination.replaceChildren();
    productPagination.hidden = pageCount <= 1;

    if (pageCount > 1) {
        const previousButton = createElement("button", "product-page-button", "Previous");
        previousButton.type = "button";
        previousButton.dataset.pageAction = "previous";
        previousButton.disabled = currentPage === 1;

        const pageStatus = createElement("span", "product-page-status", `Page ${currentPage} of ${pageCount}`);
        pageStatus.setAttribute("aria-current", "page");

        const nextButton = createElement("button", "product-page-button", "Next");
        nextButton.type = "button";
        nextButton.dataset.pageAction = "next";
        nextButton.disabled = currentPage === pageCount;
        productPagination.append(previousButton, pageStatus, nextButton);
    }

    if (matchingProducts.length === 0) {
        productGrid.append(createElement("p", "product-empty", "No pieces match that search. Try another word or category."));
        return;
    }

    pageProducts.forEach(product => {
        const card = createElement("article", "product-card");
        const image = createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const category = createElement("span", "product-category", product.categoryName);
        const name = createElement("h3", "", product.name);
        const description = createElement("p", "product-description", product.description);
        const sizeField = createElement("div", "product-size-field");
        const sizeLabel = createElement("label", "product-size-label", "Choose size");
        const sizeSelect = createElement("select", "product-size-select");
        const sizeError = createElement("p", "product-size-error", `Choose a size for ${product.name} before adding it.`);
        sizeSelect.id = `product-size-${product.id}`;
        sizeSelect.dataset.productSize = product.id;
        sizeLabel.htmlFor = sizeSelect.id;
        sizeSelect.setAttribute("aria-label", `Choose a sample size for ${product.name}`);
        sizeError.id = `product-size-error-${product.id}`;
        sizeError.hidden = true;
        sizeError.setAttribute("role", "alert");
        sizeSelect.setAttribute("aria-describedby", sizeError.id);
        const placeholderOption = createElement("option", "", "Select size");
        placeholderOption.value = "";
        placeholderOption.disabled = true;
        placeholderOption.selected = true;
        sizeSelect.append(placeholderOption);
        product.sizes.forEach(size => {
            const option = createElement("option", "", size);
            option.value = size;
            sizeSelect.append(option);
        });
        sizeField.append(sizeLabel, sizeSelect, sizeError);
        const footer = createElement("div", "product-card-footer");
        const price = createElement("span", "product-price", `${money.format(product.price)} · sample`);
        const addButton = createElement("button", "add-to-cart", "Add to cart");
        addButton.type = "button";
        addButton.dataset.addToCart = product.id;

        footer.append(price, addButton);
        card.append(image, category, name, description, sizeField, footer);
        productGrid.append(card);
    });
}

const getCartQuantity = () => Array.from(cart.values()).reduce((total, item) => total + item.quantity, 0);
const getCartTotal = () => Array.from(cart.values()).reduce((total, item) => total + item.product.price * item.quantity, 0);

const getCartKey = (product, size) => `${product.id}::${size}`;

const renderCartLine = (product, size, quantity, container, checkoutMode = false) => {
    if (checkoutMode) {
        const line = createElement("div", "checkout-line");
        line.append(
            createElement("span", "", `${product.name} · ${size} × ${quantity}`),
            createElement("span", "", money.format(product.price * quantity))
        );
        container.append(line);
        return;
    }

    const line = createElement("article", "cart-line");
    const image = createElement("img");
    image.src = product.image;
    image.alt = "";
    image.loading = "lazy";

    const main = createElement("div", "cart-line-main");
    main.append(
        createElement("h3", "", product.name),
        createElement("p", "cart-line-size", `Size: ${size} · sample`),
        createElement("p", "", money.format(product.price))
    );

    const quantityControls = createElement("div", "quantity-controls");
    const decrease = createElement("button", "", "−");
    decrease.type = "button";
    decrease.dataset.cartAction = "decrease";
    const key = getCartKey(product, size);
    decrease.dataset.cartKey = key;
    decrease.setAttribute("aria-label", `Remove one ${product.name}, size ${size}`);
    const quantityLabel = createElement("span", "", String(quantity));
    const increase = createElement("button", "", "+");
    increase.type = "button";
    increase.dataset.cartAction = "increase";
    increase.dataset.cartKey = key;
    increase.setAttribute("aria-label", `Add one ${product.name}, size ${size}`);
    quantityControls.append(decrease, quantityLabel, increase);
    main.append(quantityControls);

    const remove = createElement("button", "remove-cart-item");
    remove.type = "button";
    remove.dataset.cartAction = "remove";
    remove.dataset.cartKey = key;
    remove.setAttribute("aria-label", `Remove ${product.name}, size ${size}, from cart`);
    const bin = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    bin.setAttribute("viewBox", "0 0 24 24");
    bin.setAttribute("aria-hidden", "true");
    bin.setAttribute("focusable", "false");
    const binPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    binPath.setAttribute("d", "M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5");
    bin.append(binPath);
    remove.append(bin);
    line.append(image, main, remove);
    container.append(line);
};

const renderCart = () => {
    const items = Array.from(cart.values());
    const quantity = getCartQuantity();
    cartCount.textContent = String(quantity);
    openCartButton.setAttribute("aria-label", `Cart, ${quantity} ${quantity === 1 ? "item" : "items"}`);
    cartEmptyMessage.hidden = items.length > 0;
    startCheckoutButton.disabled = items.length === 0;
    cartItemsContainer.replaceChildren();
    checkoutItems.replaceChildren();

    items.forEach(({ product, size, quantity: itemQuantity }) => {
        renderCartLine(product, size, itemQuantity, cartItemsContainer);
        renderCartLine(product, size, itemQuantity, checkoutItems, true);
    });

    cartSubtotal.textContent = money.format(getCartTotal());
    checkoutTotal.textContent = money.format(getCartTotal());
};

shopItemsToggle.addEventListener("click", () => {
    if (productExplorer.hidden) {
        openProductExplorer("all");
    } else {
        productExplorer.hidden = true;
        shopItemsToggle.setAttribute("aria-expanded", "false");
        shopItemsToggleLabel.textContent = "Explore all pieces";
        shopItemsToggleIcon.textContent = "+";
    }
});

document.querySelectorAll("[data-explore-all]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        openProductExplorer("all");
    });
});

shopCategoryButtons.forEach(button => {
    button.addEventListener("click", () => openProductExplorer(button.dataset.shopCategory));
});

productFilters.forEach(filter => {
    filter.addEventListener("click", () => {
        currentPage = 1;
        setActiveCategory(filter.dataset.productFilter);
        renderProducts();
    });
});

productSearch.addEventListener("input", () => {
    currentPage = 1;
    renderProducts();
});

productPagination.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) {
        return;
    }

    const button = target.closest("[data-page-action]");
    if (!(button instanceof HTMLButtonElement) || button.disabled) {
        return;
    }

    currentPage += button.dataset.pageAction === "next" ? 1 : -1;
    renderProducts();
    productExplorer.scrollIntoView({ behavior: "smooth", block: "start" });
});

productGrid.addEventListener("change", event => {
    const target = event.target;
    if (target instanceof HTMLSelectElement && target.matches("[data-product-size]")) {
        target.removeAttribute("aria-invalid");
        const error = document.getElementById(`product-size-error-${target.dataset.productSize}`);
        if (!(error instanceof HTMLElement)) {
            throw new Error("The product size error message could not be found.");
        }
        error.hidden = true;
    }
});

productGrid.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) {
        return;
    }

    const addButton = target.closest("[data-add-to-cart]");
    if (!(addButton instanceof HTMLButtonElement)) {
        return;
    }

    const product = products.find(item => item.id === addButton.dataset.addToCart);
    if (!product) {
        throw new Error("The selected shop product could not be found.");
    }

    const sizeSelect = productGrid.querySelector(`[data-product-size="${product.id}"]`);
    if (!(sizeSelect instanceof HTMLSelectElement)) {
        throw new Error(`The size selector for ${product.name} could not be found.`);
    }

    if (!sizeSelect.value) {
        sizeSelect.setAttribute("aria-invalid", "true");
        const sizeError = document.getElementById(`product-size-error-${product.id}`);
        if (!(sizeError instanceof HTMLElement)) {
            throw new Error(`The size error message for ${product.name} could not be found.`);
        }
        sizeError.hidden = false;
        sizeSelect.focus();
        return;
    }

    sizeSelect.removeAttribute("aria-invalid");
    const sizeError = document.getElementById(`product-size-error-${product.id}`);
    if (!(sizeError instanceof HTMLElement)) {
        throw new Error(`The size error message for ${product.name} could not be found.`);
    }
    sizeError.hidden = true;
    const size = sizeSelect.value;
    const key = getCartKey(product, size);
    const existing = cart.get(key);
    cart.set(key, { product, size, quantity: (existing?.quantity ?? 0) + 1 });
    renderCart();
    const confirmation = `${product.name} (${size}) added to your cart.`;
    shopFeedback.textContent = confirmation;
    showCartToast(confirmation);
});

cartItemsContainer.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) {
        return;
    }

    const actionButton = target.closest("[data-cart-action]");
    if (!(actionButton instanceof HTMLButtonElement)) {
        return;
    }

    const key = actionButton.dataset.cartKey;
    const item = key ? cart.get(key) : undefined;
    if (!key || !item) {
        throw new Error("The selected cart item could not be found.");
    }

    if (actionButton.dataset.cartAction === "remove" || (actionButton.dataset.cartAction === "decrease" && item.quantity === 1)) {
        cart.delete(key);
    } else if (actionButton.dataset.cartAction === "decrease") {
        cart.set(key, { ...item, quantity: item.quantity - 1 });
    } else if (actionButton.dataset.cartAction === "increase") {
        cart.set(key, { ...item, quantity: item.quantity + 1 });
    }

    renderCart();
});

openCartButton.addEventListener("click", () => {
    cartView.hidden = false;
    checkoutView.hidden = true;
    checkoutStatus.textContent = "";
    cartDialog.showModal();
});

closeCartButton.addEventListener("click", () => cartDialog.close());

cartDialog.addEventListener("click", event => {
    if (event.target === cartDialog) {
        cartDialog.close();
    }
});

startCheckoutButton.addEventListener("click", () => {
    if (cart.size === 0) {
        return;
    }
    cartView.classList.remove("is-returning");
    cartView.hidden = true;
    checkoutView.hidden = false;
    checkoutStatus.textContent = "";
});

backToCartButton.addEventListener("click", () => {
    checkoutView.hidden = true;
    cartView.hidden = false;
    window.requestAnimationFrame(() => cartView.classList.add("is-returning"));
});

cartView.addEventListener("animationend", event => {
    if (event.animationName === "cart-view-return") {
        cartView.classList.remove("is-returning");
    }
});

placeDemoOrderButton.addEventListener("click", () => {
    checkoutStatus.textContent = "Preview only — your sample order was not placed and no payment was processed.";
});

setActiveCategory("all");
renderProducts();
renderCart();

const reviewTrack = document.querySelector(".review-track");
const reviewSlides = Array.from(document.querySelectorAll(".review-card"));
const reviewDots = Array.from(document.querySelectorAll("[data-review-slide]"));
const previousReviewButton = document.querySelector("[data-review-previous]");
const nextReviewButton = document.querySelector("[data-review-next]");

if (!(reviewTrack instanceof HTMLElement) ||
    reviewSlides.length === 0 ||
    reviewSlides.length !== reviewDots.length ||
    !(previousReviewButton instanceof HTMLButtonElement) ||
    !(nextReviewButton instanceof HTMLButtonElement)) {
    throw new Error("Review carousel markup is incomplete.");
}

let activeReviewIndex = 0;

const showReview = index => {
    activeReviewIndex = (index + reviewSlides.length) % reviewSlides.length;
    reviewTrack.style.transform = `translateX(-${activeReviewIndex * 100}%)`;

    reviewSlides.forEach((slide, slideIndex) => {
        slide.setAttribute("aria-hidden", String(slideIndex !== activeReviewIndex));
    });

    reviewDots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeReviewIndex;
        dot.classList.toggle("is-active", isActive);

        if (isActive) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
};

previousReviewButton.addEventListener("click", () => {
    showReview(activeReviewIndex - 1);
});

nextReviewButton.addEventListener("click", () => {
    showReview(activeReviewIndex + 1);
});

reviewDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showReview(index);
    });
});

showReview(activeReviewIndex);

const newsletterDialog = document.querySelector(".newsletter-dialog");
const newsletterForm = document.querySelector(".newsletter-form");
const newsletterStatus = document.querySelector(".newsletter-status");
const closeNewsletterButton = document.querySelector("[data-close-newsletter]");
const newsletterTriggers = document.querySelectorAll("[data-open-newsletter]");

if (!(newsletterDialog instanceof HTMLDialogElement) ||
    !(newsletterForm instanceof HTMLFormElement) ||
    !(newsletterStatus instanceof HTMLElement) ||
    !(closeNewsletterButton instanceof HTMLButtonElement) ||
    newsletterTriggers.length === 0) {
    throw new Error("Newsletter dialog markup is incomplete.");
}

const openNewsletter = () => {
    if (!newsletterDialog.open && !cartDialog.open) {
        newsletterDialog.showModal();
    }
};

newsletterTriggers.forEach(trigger => {
    trigger.addEventListener("click", openNewsletter);
});

closeNewsletterButton.addEventListener("click", () => {
    newsletterDialog.close();
});

newsletterDialog.addEventListener("click", event => {
    if (event.target === newsletterDialog) {
        newsletterDialog.close();
    }
});

newsletterForm.addEventListener("submit", event => {
    event.preventDefault();
    newsletterStatus.textContent = "This preview is not connected to a mailing list yet. Your email was not sent or saved.";
});

window.setTimeout(openNewsletter, 6500);