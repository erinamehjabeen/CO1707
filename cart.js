// Toggles the 'active' class on #nav-menu when the mobile menu button is clicked via onclick
function toggleMenu() {
    // Finds the navigation menu element using its ID in the webpage
    const navMenuEl = document.getElementById("nav-menu");
    // Checks if element exists before toggling class
    if (navMenuEl) {
        navMenuEl.classList.toggle("active");
    }
}

//  Finds the empty HTML container where cart items will appear
const cartContainer = document.getElementById("CartItems");
// Finds #cartSubtotal element in the summary box
const cartSubtotalEl = document.getElementById("cartSubtotal");
// Finds #cartDiscount element in the summary box
const cartDiscountEl = document.getElementById("cartDiscount");
// Finds #cartTotal element in the summary box
const cartTotalEl = document.getElementById("cartTotal");
// Finds the input field where the customer enters a discount code
const discountInputEl = document.getElementById("discount-code");
// Finds the paragraph where discount success or error messages appear
const discountMsgEl = document.getElementById("discount-message");

// Stores active discount percentage (0 = no discount, 0.10 = 10% off)
let discountRate = 0;

// Helper function that converts a price string like "£7.99" into a number
function parsePrice(priceStr) {
    // String() converts the supplied value into a string.
    // replace() removes everything except numbers and decimal points.
    // The regular expression /[^0-9.]/g identifies unwanted characters.
    // parseFloat() converts the cleaned string into a decimal number.
    const val = parseFloat(String(priceStr).replace(/[^0-9.]/g, ""));
    // Returns 0 if result is not a number
    return isNaN(val) ? 0 : val;
}

// Reads cart items from localStorage, renders each item once with +/- buttons, and updates totals
function renderCart() {
    // Stops safely if #CartItems does not exist
    if (!cartContainer) return;

    // Clears existing cart HTML before rendering
    cartContainer.innerHTML = "";
    // Creates a variable to calculate the total price of all items.
    let subtotal = 0;
    // Counts how many valid products are in the cart.
    let itemCount = 0;

    // localStorage stores information in the browser.
    // localStorage.length tells us how many stored keys exist.
    // This loop checks each stored key one by one.
    for (let i = 0; i < localStorage.length; i++) {
        // Gets the name of the storage key at position i.
        const key = localStorage.key(i);
        // Only processes keys beginning with "jumper_".
        if (!key || key.indexOf("jumper_") !== 0) {
            continue;
        }
        // Gets the value stored under the current key.
        const value = localStorage.getItem(key);
        // Skips empty or invalid entries without commas
        if (!value || !value.includes(",")) {
            continue;
        }

        // Splits the stored comma-separated string into an array.
        // Each piece of information gets its own array position.
        const parts = value.split(",");
        // Checks that the record contains at least six fields.
        if (parts.length < 6) {
            continue;
        }

        // Reads the jumper name from array position 0.
        const itemName = parts[0] || "Legacy Jumper";
        // Reads the jumper colour from position 1.
        const itemColor = parts[1] || "";
        // Reads the price from position 3.
        const itemPriceStr = parts[3] || "£7.99";
        // Reads the image location from position 4.
        const itemPic = parts[4] || "";
        // Reads the quantity from position 5.
        // parseInt converts the quantity string into an integer.
        // If conversion fails or the result is zero, it defaults to 1.
        const qty = parseInt(parts[5], 10) || 1;

        // Converts the price string into a number.
        const unitPrice = parsePrice(itemPriceStr);
        // Calculates the total for this particular product.
        const rowTotal = unitPrice * qty;
        // Adds this product's total to the overall subtotal.
        subtotal += rowTotal;
        // Increments item count
        itemCount++;

        // Encodes key safely for passing into inline onclick handlers
        const safeKey = encodeURIComponent(key);

        // Adds a product row to the shopping cart with buttons to change its quantity or remove it
        cartContainer.innerHTML +=
            "<div class='cart-item'>" +
            // Displays the product image and alternative text.
                "<img class='cart-item-img' src='" + itemPic + "' alt='" + itemName + " - " + itemColor + "'>" +
                "<div class='cart-item-details'>" +
                    // Displays the product name and colour.
                    "<h3 class='cart-item-title'>" + itemName + (itemColor ? " (" + itemColor + ")" : "") + "</h3>" +
                    // Displays the price of one item.
                    "<p class='cart-item-unit'>" + itemPriceStr + " each</p>" +
                    // Displays the total price for this cart row.
                    "<p class='cart-item-price'>Row Total: £" + rowTotal.toFixed(2) + "</p>" +
                "</div>" +
                // Creates the quantity control section.
                "<div class='qty-controls'>" +
                    "<button type='button' class='qty-btn' onclick=\"changeQuantity('" + safeKey + "', -1)\">-</button>" +
                    "<span class='qty-count'>" + qty + "</span>" +
                    "<button type='button' class='qty-btn' onclick=\"changeQuantity('" + safeKey + "', 1)\">+</button>" +
                "</div>" +
                "<button type='button' class='remove-item-btn' onclick=\"removeCartItem('" + safeKey + "')\">Remove</button>" +
            "</div>";
    }

    // Checks whether any valid products were found.
    if (itemCount === 0) {
         // If the cart is empty, displays a message and a shopping link.
        cartContainer.innerHTML =
            "<div class='empty-cart'>" +
                "<p>Your shopping cart is currently empty.</p>" +
                "<a href='products.html' class='back-btn'>Continue Shopping</a>" +
            "</div>";
    }

    // Updates subtotal, discount, and total in the right-side summary box
    updateTotals(subtotal);
}

// Increments or decrements an item's quantity in localStorage (removes item if quantity reaches 0)
function changeQuantity(encodedKey, delta) {
    // Decodes the encoded key back into its original form.
    const key = decodeURIComponent(encodedKey);
    // Reads current stored value
    const value = localStorage.getItem(key);
    // If the product does not exist, stop the function.
    if (!value) return;

    // Splits stored string and updates quantity at index 5
    const parts = value.split(",");
    // Reads the current quantity and converts it into an integer.
    const currentQty = parseInt(parts[5], 10) || 1;
    // Calculates the new quantity by adding delta.
    const nextQty = currentQty + delta;

    // Removes item from localStorage if quantity drops below 1
    if (nextQty <= 0) {
        localStorage.removeItem(key);
    } else {
        // Otherwise, updates the quantity at array position 5.
        parts[5] = String(nextQty);
        localStorage.setItem(key, parts.join(","));
    }

    // Updates the shopping cart to display the latest changes and recalculates the total price.
    renderCart();
}

// Removes a single item from localStorage and re-renders the cart
function removeCartItem(encodedKey) {
    // Decodes key and removes item from localStorage
    const key = decodeURIComponent(encodedKey);
    localStorage.removeItem(key);
    // Refreshes the cart display.
    renderCart();
}

// Checks the discount code input and applies SAVE10 (10% off) when Apply is clicked via onclick
function applyDiscount() {
    // Checks whether the discount input exists.
    if (!discountInputEl) return;
    // Reads the customer's input.
    // trim() removes extra spaces at the beginning and end.
    // toUpperCase() converts the code to capital letters.
    const code = discountInputEl.value.trim().toUpperCase();

    // Checks whether the entered code is exactly SAVE10.
    if (code === "SAVE10") {
        discountRate = 0.10;
        if (discountMsgEl) {
            discountMsgEl.textContent = "10% discount applied!";
            discountMsgEl.style.color = "#15803d";
        }
    } else {
        // Invalid code means no discount.
        discountRate = 0;
        if (discountMsgEl) {
            discountMsgEl.textContent = "Invalid code. Try SAVE10.";
            discountMsgEl.style.color = "#C81E3A";
        }
    }

    // Refreshes the cart so the discount is included in the calculation.
    renderCart();
}

// Updates Subtotal, Discount, and Final Total text in the right-side summary panel
function updateTotals(subtotal) {
    // Calculates the actual discount amount from subtotal and discountRate
    const discountAmount = subtotal * discountRate;
    // Subtracts discount from subtotal to get final total
    const finalTotal = subtotal - discountAmount;

    // Checks if the subtotal element exists.
    if (cartSubtotalEl) {
        // Updates the displayed subtotal.
        // toFixed(2) keeps two decimal places.
        cartSubtotalEl.textContent = "£" + subtotal.toFixed(2);
    }
    // Updates the displayed discount formatted to 2 decimal places
    if (cartDiscountEl) {
        cartDiscountEl.textContent = "-£" + discountAmount.toFixed(2);
    }
    // Updates final total text formatted to 2 decimal places
    if (cartTotalEl) {
        cartTotalEl.textContent = "Total: £" + finalTotal.toFixed(2);
    }
}

// Removes all jumper items from localStorage and resets the discount code
function clearCart() {
    // Creates an empty array to collect all jumper storage keys.
    const keysToRemove = [];
    // Goes through every key in localStorage.
    for (let i = 0; i < localStorage.length; i++) {
        // Gets the current key.
        const key = localStorage.key(i);
        // Only collects keys belonging to jumper products.
        if (key && key.indexOf("jumper_") === 0) {
            // push() adds the key to the array.
            keysToRemove.push(key);
        }
    }

    // Loops through collected keys and removes each from localStorage
    for (let i = 0; i < keysToRemove.length; i++) {
        localStorage.removeItem(keysToRemove[i]);
    }

    // Resets discount rate and input/message fields
    discountRate = 0;
    if (discountInputEl) {
        discountInputEl.value = "";
    }
    if (discountMsgEl) {
        discountMsgEl.textContent = "";
    }

    // Updates the webpage to show an empty cart and zero totals.
    renderCart();
}

// Runs renderCart on page load
renderCart();
