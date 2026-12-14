// Toggles the 'active' class on #nav-menu when the mobile menu button is clicked via onclick
function toggleMenu() {
    // Finds the navigation menu element using its ID in the webpage
    const navMenuEl = document.getElementById("nav-menu");
    // Checks element exists before toggling class
    if (navMenuEl) {
        // Toggles 'active' class on the navigation menu
        navMenuEl.classList.toggle("active");
    }
}

// Reads the selected jumper string from sessionStorage
const rawItem = sessionStorage.getItem("clicked");
// Finds the empty HTML container where product details will appear.
const itemContainer = document.getElementById("itemsMain");
// Finds the browser title element so it can be changed dynamically.
const pageTitle = document.getElementById("title");

// Creates a variable to hold the selected product's information.
let currentItemParts = null;

// Checks whether rawItem is empty or missing.
if (!rawItem) {
    // If no product was selected, change the browser tab title.
    if (pageTitle) {
        pageTitle.textContent = "Student Shop | No Item Selected";
    }
    // Checks whether the item display container exists.
    if (itemContainer) {
        // Displays a message explaining that no item was selected.
        // innerHTML inserts HTML elements into the container.
        itemContainer.innerHTML =
            "<div class='empty-item'>" +
                "<h2>No item selected</h2>" +
                "<p>Please choose a jumper from the catalogue first.</p>" +
                "<a href='products.html' class='back-btn'>Browse Jumpers</a>" +
            "</div>";
    }
} else {
    // Splits the comma-separated string from sessionStorage into an array
    const itemData = rawItem.split(",");
    // Reads the product name from array position 0.
    const itemName = itemData[0] || "Legacy Jumper";
    // Reads the product colour from array position 1.
    const itemColor = itemData[1] || "";
    // Reads the product description from array position 2.
    const itemDesc = itemData[2] || "";
    // Reads the product price from array position 3.
    const itemPrice = itemData[3] || "£7.99";
    // Reads the product image location from array position 4.
    const itemPic = itemData[4] || "";
    // Reads the product stock status from array position 5.
    const itemStock = itemData[5] || "good-stock";

    // Saves all six product details in one array.
    // This allows addItemToCart() to access them later.
    currentItemParts = [itemName, itemColor, itemDesc, itemPrice, itemPic, itemStock];

    // Updates the browser tab title using the selected product's name.
    if (pageTitle) {
        // textContent changes the text inside the title element.
        pageTitle.textContent = itemName + (itemColor ? " (" + itemColor + ")" : "") + " | Student Shop";
    }

    // Checks if item is out of stock
    const isOut = itemStock === "out-of-stock";
    // If isOut is true, disabledAttr becomes " disabled".
    // Otherwise, it becomes an empty string.
    const disabledAttr = isOut ? " disabled" : "";
    // Changes the button text according to stock availability
    const btnText = isOut ? "Out of Stock" : "Add to Cart";

    // Renders single jumper details and quantity input into #itemsMain
    if (itemContainer) {
        // Dynamically creates the individual product details page.
        itemContainer.innerHTML =
            "<div class='item-detail-card'>" +
                "<div class='item-image-box'>" +
                    // Displays the selected jumper image.
                    "<img class='item-detail-img' src='" + itemPic + "' alt='" + itemName + " - " + itemColor + "'>" +
                "</div>" +
                "<div class='item-info-box'>" +
                    // Displays the product name.
                    "<h2 class='item-title'>" + itemName + "</h2>" +
                    // Displays the product colour.
                    "<p class='item-color'><strong>Colour:</strong> " + itemColor + "</p>" +
                    "<p class='item-stock'><strong>Availability:</strong> " + itemStock + "</p>" +
                    "<p class='item-desc'>" + itemDesc + "</p>" +
                    "<p class='item-price'>" + itemPrice + "</p>" +
                    // Creates a label for the quantity input.
                    "<label for='itemQty'><strong>Quantity:</strong></label>" +
                    // Creates a number input for selecting quantity.
                    "<input type='number' id='itemQty' class='qty-input' min='1' value='1'" + disabledAttr + ">" +
                    // Creates the Add to Cart button.
                    "<button type='button' class='add-to-cart-btn' onclick='addItemToCart()'" + disabledAttr + ">" + btnText + "</button>" +
                "</div>" +
            "</div>";
    }
}

// Adds the selected quantity of the jumper to localStorage without stacking duplicate rows
function addItemToCart() {
    // Checks whether product information exists.
    // Also checks whether the product is out of stock.
    if (!currentItemParts || currentItemParts[5] === "out-of-stock") {
        alert("This item is currently unavailable.");
        return;
    }

    // Finds the quantity input field by id
    const qtyEl = document.getElementById("itemQty");
    // Reads the quantity entered by the visitor.
    // parseInt converts the value into an integer.
    // If the input element does not exist, the default is 1.
    const qtyToAdd = qtyEl ? parseInt(qtyEl.value, 10) : 1;

    // Checks whether the entered quantity is valid.
    // isNaN checks if the value is not a number.
    // A quantity below 1 is also rejected.
    if (isNaN(qtyToAdd) || qtyToAdd < 1) {
        alert("Please enter a quantity of at least 1.");
        return;
    }

    // Creates a unique storage key using the jumper name and colour.
    const key = "jumper_" + currentItemParts[0] + "_" + currentItemParts[1];
    // Checks whether this jumper already exists in localStorage.
    const existingValue = localStorage.getItem(key);

    // Checks whether the product already exists in the cart.
    if (existingValue) {
        // Converts the existing stored string into an array.
        const parts = existingValue.split(",");
        // Reads the existing quantity from position 5.
        const currentQty = parseInt(parts[5], 10) || 1;
        // Adds the newly selected quantity to the existing quantity.
        parts[5] = String(currentQty + qtyToAdd);
        // Saves the updated product record.
        localStorage.setItem(key, parts.join(","));
    } else {
        // If the product is not already in the cart, it creates a new product record.
        const newRecord = [
            currentItemParts[0],
            currentItemParts[1],
            currentItemParts[2],
            currentItemParts[3],
            currentItemParts[4],
            String(qtyToAdd)
        ];
        // localStorage.setItem saves the product in browser storage. 
        localStorage.setItem(key, newRecord.join(","));
    }

    // Alerts the user that the jumper was added
    alert("Added " + qtyToAdd + " x " + currentItemParts[0] + " (" + currentItemParts[1] + ") to cart.");
}
