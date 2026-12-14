# University of Lancashire Students' Union Shop

# CO1707 Web Technologies - Assignment 1 - Front-end Application

# This is a website for the Student Union Shop made with HTML, CSS, and plain JavaScript

# Name- Erina Mehjabeen

## Files

### index.html - Home Page
Displays the welcome message, local video (`resources_2026/video/video.mp4`), and embedded YouTube video, and shares the header and footer across the site.

**CSS:** Uses Flexbox and responsive layout rules in `stylesheet.css`, also includes a mobile hamburger menu.

**JavaScript:** Loads `mainscript.js` for the mobile menu toggle (`toggleMenu()`).

### products.html - Product Listing
Displays legacy jumpers dynamically by looping through `mainArr` in JavaScript, with stock status indicators and stock filtering.

**CSS:** Product cards in a responsive grid layout, with out-of-stock cards dimmed via opacity.

**JavaScript (`mainscript.js`):** Renders jumper cards, filters by stock status, saves selected item details to `sessionStorage` to open `item.html`, adds in-stock items to `localStorage`, and handles `toggleMenu()`.

### item.html - Product Details
Shows details for one selected jumper retrieved from `sessionStorage`, with a quantity input and add-to-cart action. Intentionally excluded from the main navigation bar.

**CSS:** Responsive detail card layout that adapts on smaller screens.

**JavaScript (`items.js`):** Reads selected item data from `sessionStorage`, updates the page title and content, adds items to the cart in `localStorage` without stacking duplicate rows, and handles `toggleMenu()`.

### cart.html - Shopping Cart
Displays cart items saved in `localStorage` with `+` / `-` quantity controls, item removal, cart clearing, discount code support, and a right-side summary panel.

**CSS:** Two-column layout with cart items and summary sidebar, stacking on smaller screens.

**JavaScript (`cart.js`):** Renders grouped cart items from `localStorage`, updates quantities, removes items, clears the cart, validates `SAVE10` (10% off), recalculates totals, and handles `toggleMenu()`.

### stylesheet.css
Single stylesheet shared across all pages for layout, colours, typography, buttons, and responsive styles with mobile breakpoints.

### mainscript.js, items.js, cart.js
Three JavaScript files handling page rendering, mobile menu toggling (`toggleMenu()`), `sessionStorage` and `localStorage` management, and cart/discount calculations.
