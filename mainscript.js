// Toggles the 'active' class on #nav-menu when the mobile menu button is clicked via onclick
function toggleMenu() {
    // Finds the navigation menu element using its ID in the webpage
    const navMenuEl = document.getElementById("nav-menu");
    // Checks that the element exists before toggling its class list
    if (navMenuEl) {
        // Uses classList.toggle to add 'active' if missing or remove it if present
        navMenuEl.classList.toggle("active");
    }
}

// Array of jumpers only: [0]name, [1]color, [2]description, [3]price, [4]image path, [5]stock status
const mainArr = [
    ["Legacy Jumper", "Red", "Perfect for those graduating this year. Get a bargain whilst we have the stock.", "£7.99", "resources_2026/images/jumpers/jumper1.jpg", "good-stock"],
    ["Legacy Jumper", "Green", "Limited stock. Grab these nostalgic items before they make their way onto eBay.", "£7.99", "resources_2026/images/jumpers/jumper2.jpg", "last-few"],
    ["Legacy Jumper", "Blue", "Sadly we are sold out of this legendary item. Keep an eye out for future stock.", "£7.99", "resources_2026/images/jumpers/jumper3.jpg", "out-of-stock"],
    ["Legacy Jumper", "Cyan", "Perfect for those graduating this year. Get a bargain whilst we have the stock.", "£7.99", "resources_2026/images/jumpers/jumper4.jpg", "good-stock"],
    ["Legacy Jumper", "Magenta", "Sadly we are sold out of this legendary item. Keep an eye out for future stock.", "£7.99", "resources_2026/images/jumpers/jumper5.jpg", "out-of-stock"],
    ["Legacy Jumper", "Yellow", "Limited stock. Grab these nostalgic items before they make their way onto eBay.", "£7.99", "resources_2026/images/jumpers/jumper6.jpg", "last-few"],
    ["Legacy Jumper", "Black", "Sadly we are sold out of this legendary item. Keep an eye out for future stock.", "£7.99", "resources_2026/images/jumpers/jumper7.jpg", "out-of-stock"],
    ["Legacy Jumper", "Grey", "Perfect for those graduating this year. Get a bargain whilst we have the stock.", "£7.99", "resources_2026/images/jumpers/jumper8.jpg", "good-stock"],
    ["Legacy Jumper", "Burgundy", "Limited stock. Grab these nostalgic items before they make their way onto eBay.", "£7.99", "resources_2026/images/jumpers/jumper9.jpg", "last-few"]
];

// Defines a function that displays products.
// filterChoice tells the function which stock category to display.
function productLoop(filterChoice) {
    // Finds the HTML container with the ID "Main".
    const mainContainer = document.getElementById("Main");
    // If the container does not exist, stop the function.
    if (!mainContainer) return;

    // Clears the previous product cards and this prevents old cards from remaining when a new filter is selected.
    mainContainer.innerHTML = "";
    // Defaults to showing all jumpers when no filter is passed
    const choice = filterChoice || "all";

    // Loops through each jumper item in mainArr by index i
    for (let i = 0; i < mainArr.length; i++) {
        // Gets the inner array for jumper i
        const item = mainArr[i];
        // Reads jumper name from index 0
        const itemName = item[0];
        // Reads jumper colour from index 1
        const itemColor = item[1];
        // Reads jumper description from index 2
        const itemDesc = item[2];
        // Reads jumper price from index 3
        const itemPrice = item[3];
        // Reads jumper image path from index 4
        const itemPic = item[4];
        // Reads jumper stock status from index 5
        const itemStock = item[5];

        // Checks if the item is currently in stock using an if/else-style boolean check
        const isInStock = (itemStock === "good-stock" || itemStock === "last-few");
        // Skips item if user selected in-stock only and this item is out of stock
        if (choice === "in-stock" && !isInStock) continue;
        // Skips item if user selected out-of-stock only and this item is not out of stock
        if (choice === "out-of-stock" && itemStock !== "out-of-stock") continue;

        // Conditional operator:
        // Adds the out-of-stock CSS class if the product is sold out.
        // Otherwise, adds nothing.
        const outClass = itemStock === "out-of-stock" ? " out-of-stock" : "";
        // Disables the Add to Cart button when the jumper is out of stock
        const disabledAttr = itemStock === "out-of-stock" ? " disabled" : "";
        // Changes the button text depending on availability.
        const addBtnLabel = itemStock === "out-of-stock" ? "Out of Stock" : "Add to Cart";

        // Dynamically creates a product card.
        // innerHTML inserts the generated HTML into the Main container.
        // The + operator joins different strings together.
        mainContainer.innerHTML +=
            // Main product wrapper.
            "<div class='product" + outClass + "'>" +
                // Inner product card.
                "<div class='card'>" +
                    // Displays the jumper image.
                    "<img class='arrPic' src='" + itemPic + "' alt='" + itemName + " - " + itemColor + "'>" +
                    // Displays product name and colour.
                    "<h3 class='arrName'>" + itemName + " - " + itemColor + "</h3>" +
                    // Displays product description.
                    "<p class='arrDesc'>" + itemDesc + "</p>" +

                    "<p class='arrPrice'>" + itemPrice + "</p>" +
                    "<p class='arrStock'>Stock: " + itemStock + "</p>" +
                    // Groups the two product buttons.
                    "<div class='card-actions'>" +
                        // View Item button.
                        // Sends the product's array index to openItemPage().
                        "<button type='button' class='detailsBtn' onclick='openItemPage(" + i + ")'>View Item</button>" +
                        // Add to Cart button.
                        // Sends the product index to AddtoCart().
                        // disabledAttr disables it if sold out.
                        "<button type='button' class='arrButton' onclick='AddtoCart(" + i + ")'" + disabledAttr + ">" + addBtnLabel + "</button>" +
                    "</div>" +
                "</div>" +
            "</div>";
    }
}

// Reads the #stock-filter dropdown value and re-renders matching jumpers
function filterJumpers() {
    // Finds the stock dropdown using its ID.
    const filterSelect = document.getElementById("stock-filter");
    // Reads the selected option value or defaults to 'all'
    const choice = filterSelect ? filterSelect.value : "all";
    // Calls productLoop() using the selected stock category.
    productLoop(choice);
}

// Stores the clicked jumper in sessionStorage and navigates to item.html
function openItemPage(index) {
    // Retrieves the selected jumper from mainArr.
    const selectedItem = mainArr[index];
    // Saves jumper details as a comma-separated string in sessionStorage
    sessionStorage.setItem("clicked", selectedItem.join(","));
    // Saves the item index in sessionStorage
    sessionStorage.setItem("itemid", String(index));
    // Redirects the browser to item.html
    window.location.href = "item.html";
}

// Adds a jumper to localStorage without stacking duplicate rows by grouping quantities
function AddtoCart(index) {
    // Gets the selected jumper from mainArr
    const selectedItem = mainArr[index];
    // Stops if item is missing or out of stock
    if (!selectedItem || selectedItem[5] === "out-of-stock") return;

    // Creates a unique key per jumper name and colour in localStorage
    const key = "jumper_" + selectedItem[0] + "_" + selectedItem[1];
    // Reads existing stored value for this jumper from localStorage
    const existingValue = localStorage.getItem(key);

    // If this jumper is already in localStorage, increment its quantity (index 5)
    if (existingValue) {
        // Converts the stored string into an array.
        const parts = existingValue.split(",");
        // Reads the existing quantity.
        const currentQty = parseInt(parts[5], 10) || 1;
        // Increases the quantity by one.
        parts[5] = String(currentQty + 1);
        // Saves updated string back to localStorage
        localStorage.setItem(key, parts.join(","));
    } else {
        // Otherwise builds a comma-separated record with quantity starting at 1
        const newRecord = [
            selectedItem[0],
            selectedItem[1],
            selectedItem[2],
            selectedItem[3],
            selectedItem[4],
            "1"
        ];
        // Saves the new record into localStorage
        localStorage.setItem(key, newRecord.join(","));
    }

    // Shows confirmation message using alert
    alert("Added " + selectedItem[0] + " (" + selectedItem[1] + ") to cart.");
}

// Runs productLoop on page load to display all jumpers initially
productLoop("all");
