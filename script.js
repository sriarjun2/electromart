
/* =====================================
   ELECTROMART - PRODUCT DATA
===================================== */

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 2499,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        description: "Premium wireless headphones with clear sound."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 3299,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
        description: "Track your fitness and stay connected."
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 1899,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
        description: "Comfortable keyboard for work and gaming."
    },
    {
        id: 4,
        name: "Laptop",
        price: 54999,
        category: "Computers",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
        description: "Powerful laptop for everyday productivity."
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        price: 1599,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
        description: "Portable speaker with immersive audio."
    },
    {
        id: 6,
        name: "Wireless Mouse",
        price: 899,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
        description: "Smooth and responsive wireless mouse."
    },
    {
        id: 7,
        name: "Fitness Band",
        price: 1299,
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600",
        description: "Monitor your daily activity and health goals."
    },
    {
        id: 8,
        name: "Gaming Headset",
        price: 2799,
        category: "Audio",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600",
        description: "Enjoy immersive gaming audio."
    },
    {
        id: 9,
        name: "Tablet",
        price: 18999,
        category: "Computers",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
        description: "A versatile tablet for entertainment and work."
    },
    {
        id: 10,
        name: "USB-C Hub",
        price: 1199,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600",
        description: "Expand your device connectivity."
    }
];

/* =====================================
   DOM ELEMENTS
===================================== */

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const searchSuggestions = document.getElementById("searchSuggestions");

const categoryButtons = document.querySelectorAll("[data-category]");

/* =====================================
   FILTER SETTINGS
===================================== */

let selectedCategory = "All";
let searchText = "";

/* =====================================
   PRICE FORMATTING
===================================== */

function formatPrice(price) {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });
}

/* =====================================
   DISPLAY PRODUCTS
===================================== */

function displayProducts(productList) {

    productGrid.innerHTML = "";

    productCount.textContent = `${productList.length} Products`;

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <p class="empty-message">
                No products found. Try another search.
            </p>
        `;

        return;
    }

    productList.forEach(product => {

        const productCard = document.createElement("article");

        productCard.className = "product-card";
        productCard.id = `product-card-${product.id}`;

        productCard.innerHTML = `
            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-category">
                    ${product.category}
                </span>

            </div>

            <div class="product-details">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-cart-button"
                        data-id="${product.id}"
                    >
                        + Add
                    </button>

                </div>

            </div>
        `;

        productGrid.appendChild(productCard);
    });
}

/* =====================================
   FILTER PRODUCTS
===================================== */

function getFilteredProducts() {

    return products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });
}

function filterProducts() {

    const filteredProducts = getFilteredProducts();

    displayProducts(filteredProducts);
}

/* =====================================
   SEARCH SUGGESTIONS
===================================== */

function showSearchSuggestions() {

    const query = searchInput.value.trim().toLowerCase();

    searchSuggestions.innerHTML = "";

    if (query.length === 0) {
        hideSearchSuggestions();
        return;
    }

    const matchingProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    if (matchingProducts.length === 0) {

        searchSuggestions.innerHTML = `
            <div class="no-suggestions">
                No matching products found.
            </div>
        `;

    } else {

        matchingProducts.slice(0, 5).forEach(product => {

            const suggestion = document.createElement("button");

            suggestion.type = "button";
            suggestion.className = "search-suggestion-item";
            suggestion.dataset.id = product.id;
            suggestion.setAttribute("role", "option");

            suggestion.innerHTML = `
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="suggestion-details">
                    <h4>${product.name}</h4>
                    <p>${product.category}</p>
                </div>

                <span class="suggestion-price">
                    ${formatPrice(product.price)}
                </span>
            `;

            searchSuggestions.appendChild(suggestion);
        });
    }

    searchSuggestions.classList.add("show");
    searchInput.setAttribute("aria-expanded", "true");
}

/* =====================================
   HIDE SEARCH SUGGESTIONS
===================================== */

function hideSearchSuggestions() {

    searchSuggestions.classList.remove("show");

    searchInput.setAttribute("aria-expanded", "false");
}

/* =====================================
   SEARCH INPUT EVENT
===================================== */

searchInput.addEventListener("input", function () {

    searchText = searchInput.value.trim().toLowerCase();

    // Update the main product catalogue.
    filterProducts();

    // Display matching products below the search bar.
    showSearchSuggestions();

    // No scrolling is performed while typing.
});

/* =====================================
   SEARCH SUGGESTION CLICK
===================================== */

searchSuggestions.addEventListener("click", function (event) {

    const suggestion = event.target.closest(".search-suggestion-item");

    if (!suggestion) return;

    const productId = Number(suggestion.dataset.id);

    const selectedProduct = products.find(
        product => product.id === productId
    );

    if (!selectedProduct) return;

    searchInput.value = selectedProduct.name;

    searchText = selectedProduct.name.toLowerCase();

    filterProducts();

    hideSearchSuggestions();

    // Scroll only after the user deliberately selects a product.
    requestAnimationFrame(() => {

        const productCard = document.getElementById(
            `product-card-${productId}`
        );

        if (productCard) {
            productCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    });
});

/* =====================================
   SEARCH BOX FOCUS
===================================== */

searchInput.addEventListener("focus", function () {

    if (searchInput.value.trim() !== "") {
        showSearchSuggestions();
    }

});

/* =====================================
   CLOSE SUGGESTIONS ON ESCAPE
===================================== */

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        hideSearchSuggestions();
        searchInput.blur();
    }

});

/* =====================================
   CLOSE SUGGESTIONS OUTSIDE SEARCH
===================================== */

document.addEventListener("click", function (event) {

    if (
        !event.target.closest(".search-box")
    ) {
        hideSearchSuggestions();
    }

});

/* =====================================
   CATEGORY BUTTON EVENTS
===================================== */

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(categoryButton => {
            categoryButton.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

        hideSearchSuggestions();

    });

});

/* =====================================
   INITIAL PRODUCT DISPLAY
===================================== */

displayProducts(products);
/* =====================================
   SHOPPING CART - INITIAL SETUP
===================================== */

const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const continueShopping = document.getElementById("continueShopping");

const cart = JSON.parse(localStorage.getItem("electroMartCart")) || [];

/* =====================================
   OPEN CART
===================================== */

function openCart() {
    cartOverlay.classList.add("active");
    document.body.classList.add("cart-open");
}

/* =====================================
   CLOSE CART
===================================== */

function closeCartModal() {
    cartOverlay.classList.remove("active");
    document.body.classList.remove("cart-open");
}

/* =====================================
   CART BUTTON EVENTS
===================================== */

cartButton.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartModal);

continueShopping.addEventListener("click", closeCartModal);

/* =====================================
   CLOSE WHEN CLICKING OUTSIDE
===================================== */

cartOverlay.addEventListener("click", function(event) {

    if (event.target === cartOverlay) {
        closeCartModal();
    }

});

/* =====================================
   CLOSE USING ESCAPE KEY
===================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeCartModal();
    }

});


/* =====================================
   SAVE CART DATA
===================================== */

function saveCart() {

    localStorage.setItem(
        "electroMartCart",
        JSON.stringify(cart)
    );

}

/* =====================================
   UPDATE CART DISPLAY
===================================== */

function updateCartDisplay() {

    const cartCount = document.getElementById("cartCount");
    const cartItemCount = document.getElementById("cartItemCount");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartBody = document.getElementById("cartBody");
    const checkoutButton = document.getElementById("checkoutButton");

    // Calculate total quantity.
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculate subtotal.
    const subtotal = cart.reduce((total, item) => {

        const product = products.find(
            product => product.id === item.id
        );

        return total + (product ? product.price * item.quantity : 0);

    }, 0);

    cartCount.textContent = totalQuantity;

    cartItemCount.textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"} in your cart`;

    cartSubtotal.textContent = formatPrice(subtotal);

    checkoutButton.disabled = cart.length === 0;

    // Display empty cart message.
    if (cart.length === 0) {

        cartBody.innerHTML = `
            <div class="empty-cart">

                <div class="empty-cart-icon">🛒</div>

                <h3>Your cart is empty</h3>

                <p>Looks like you haven't added anything yet.</p>

                <button class="continue-shopping" id="continueShopping">
                    Continue Shopping
                </button>

            </div>
        `;

        document.getElementById("continueShopping")
            .addEventListener("click", closeCartModal);

        return;
    }

    // Display cart products.
    cartBody.innerHTML = cart.map(item => {

        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return "";

        return `
            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-item-details">

                    <h3>${product.name}</h3>

                    <p>${formatPrice(product.price)}</p>

                    <div class="quantity-controls">

                        <button
                            class="quantity-button"
                            data-id="${product.id}"
                            data-action="decrease"
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            class="quantity-button"
                            data-id="${product.id}"
                            data-action="increase"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-item-right">

                    <strong>
                        ${formatPrice(product.price * item.quantity)}
                    </strong>

                    <button
                        class="remove-cart-item"
                        data-id="${product.id}"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `;

    }).join("");

}

/* =====================================
   ADD PRODUCT TO CART
===================================== */

function addToCart(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === id
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveCart();

    updateCartDisplay();

}

/* =====================================
   CHANGE PRODUCT QUANTITY
===================================== */

function changeQuantity(id, delta) {

    const item = cart.find(
        item => item.id === id
    );

    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {

        removeItem(id);

        return;

    }

    saveCart();

    updateCartDisplay();

}

/* =====================================
   REMOVE PRODUCT FROM CART
===================================== */

function removeItem(id) {

    const itemIndex = cart.findIndex(
        item => item.id === id
    );

    if (itemIndex === -1) return;

    cart.splice(itemIndex, 1);

    saveCart();

    updateCartDisplay();

}

/* =====================================
   PRODUCT ADD BUTTON EVENTS
===================================== */

productGrid.addEventListener("click", function(event) {

    const addButton = event.target.closest(".add-cart-button");

    if (!addButton) return;

    const productId = Number(addButton.dataset.id);

    addToCart(productId);

});

/* =====================================
   CART QUANTITY AND REMOVE EVENTS
===================================== */

document.getElementById("cartBody").addEventListener(
    "click",
    function(event) {

        const quantityButton = event.target.closest(".quantity-button");

        if (quantityButton) {

            const productId = Number(quantityButton.dataset.id);

            const delta =
                quantityButton.dataset.action === "increase" ? 1 : -1;

            changeQuantity(productId, delta);

            return;
        }

        const removeButton = event.target.closest(".remove-cart-item");

        if (removeButton) {

            const productId = Number(removeButton.dataset.id);

            removeItem(productId);

        }

    }
);

/* =====================================
   INITIALIZE CART
===================================== */

updateCartDisplay();

// CHECKOUT PREVIEW

const checkoutButton = document.getElementById("checkoutButton");
const checkoutOverlay = document.getElementById("checkoutOverlay");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutDelivery = document.getElementById("checkoutDelivery");
const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutContent = document.getElementById("checkoutContent");
const checkoutSuccess = document.getElementById("checkoutSuccess");
const confirmDemoOrder = document.getElementById("confirmDemoOrder");
const finishCheckout = document.getElementById("finishCheckout");

function openCheckout() {
    if (cart.length === 0) {
        return;
    }

    let subtotal = cart.reduce((total, item) => {
        const product = products.find(p => p.id === item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);

    const deliveryFee = subtotal >= 2000 ? 0 : 50;
    const grandTotal = subtotal + deliveryFee;

    checkoutItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) {
            return "";
        }

        return `
            <div class="checkout-item">
                <div class="checkout-item-info">
                    <h4>${product.name}</h4>
                    <p>₹${product.price.toLocaleString("en-IN")} × ${item.quantity}</p>
                </div>
                <span class="checkout-item-price">
                    ${formatPrice(product.price * item.quantity)}
                </span>
            </div>
        `;
    }).join("");

    checkoutSubtotal.textContent = formatPrice(subtotal);
    checkoutDelivery.textContent =
        deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee);
    checkoutTotal.textContent = formatPrice(grandTotal);

    checkoutContent.hidden = false;
    checkoutSuccess.hidden = true;

    checkoutOverlay.classList.add("active");
}

function closeCheckoutModal() {
    checkoutOverlay.classList.remove("active");
}

checkoutButton.addEventListener("click", openCheckout);

closeCheckout.addEventListener("click", closeCheckoutModal);

checkoutOverlay.addEventListener("click", function (event) {
    if (event.target === checkoutOverlay) {
        closeCheckoutModal();
    }
});

confirmDemoOrder.addEventListener("click", function () {
    if (cart.length === 0) {
        closeCheckoutModal();
        return;
    }

    cart.length = 0;

    saveCart();
    updateCartDisplay();

    checkoutContent.hidden = true;
    checkoutSuccess.hidden = false;
});

finishCheckout.addEventListener("click", function () {
    closeCheckoutModal();
});
