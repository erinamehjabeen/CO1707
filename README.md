# University of Lancashire Student Shop (CO1707 Assignment 1)

**Author:** Erina Mehjabeen  
**Module:** CO1707 Web Technologies (Level 4)  
**GitHub Repository:** https://github.com/erinamehjabeen/CO1707/

A simple responsive front end, written in HTML5, CSS3 and vanilla JS. There are no 3rd party libraries used. It displays 9 Legacy Jumpers at a reduced price. Users can filter by stock status, view more information about each jumper and add items to a cart.

### index.html 
This is the start page. It contains a short welcome message, a local video file and an iFrame for a YouTube clip. The top and bottom of every page are common, so a shared header and footer are included.

All styling is contained within `stylesheet.css` and makes extensive use of flexbox. A mobile menu has been added. 

On load, `mainscript.js` is called to set up the function `toggleMenu()` to show and hide the mobile menu.

### products.html 
All available Legacy Jumpers are displayed. This is achieved by iterating over the array `mainArr` defined in `mainscript.js`. Each product shows its current stock level, and users may choose to filter the display.

Styling: All products are displayed as cards within a flex container, which wraps as appropriate. Out of stock items have an `opacity` of 0.55.

When the page loads, `mainscript.js` creates the required number of product cards and populates them with data from `mainArr`. The user can then filter by stock status. If an item is chosen, relevant information is stored in `sessionStorage` so that it can be displayed on `item.html`. Any items currently in stock are also added to `localStorage`. The function `toggleMenu()` is also set up here.

### item.html 
This page displays the chosen item from `sessionStorage`. The user can specify a desired quantity and click "Add to Cart". It does not appear in the main navigation bar.

Styling: A single card, which breaks down into two columns on larger screens.

On load, `items.js` retrieves the data stored in `sessionStorage` and updates relevant areas of the page, including setting the document title. It will then add this item to the cart, stored in `localStorage`. As many units can be added as required, but they will not all appear as separate lines in the cart. `toggleMenu()` is also called.

### cart.html 
All items added to the cart (stored in `localStorage`) are listed. The user can increase and decrease quantities, remove individual items, empty the whole cart, enter a discount code and view a summary of their order.

Styling: A 2 column layout, with all items on the left and the summary on the right. On smaller screens these stack vertically. 

The contents of `localStorage` are iterated over and displayed as one or more groups of identical items. Quantity can be changed, items removed or the whole cart cleared. The code SAVE10 will apply a 10% discount. All relevant totals are updated accordingly. The function `toggleMenu()` is also called. 

### stylesheet.css 
Holds all common styling for all 4 pages. This includes general layout, most colours, fonts, buttons, and media queries.

### mainscript.js, items.js, cart.js 
Each contains various functions to populate pages with data, call `toggleMenu()`, read and write to `sessionStorage` and `localStorage` and calculate totals and discounts for the cart.

## Running the project 
Clone: `git clone https://github.com/erinamehjabeen/CO1707.git` 
Then either double click on `index.html` to open in a browser, or open the directory in VS Code and use the built-in Live Server.
To view changes made at each stage of development, go to the project page on GitHub.

## Some accessibility features 
A range of appropriate HTML5 landmark tags have been used throughout to allow screen readers and other aids to easily locate and move between different areas of a page.
Text is generally white (#FFFFFF) against a dark red (#BE1622) or dark blue (#34516C) background. Where it is necessary to indicate the level of stock remaining, the words Good Stock, Last Few and Out of Stock are used. In addition, out-of-stock items are shown with 0.55 opacity. So it is not just the colour used, but also the opacity, that indicates lack of stock.
All images have suitable alt attributes, all input fields have a corresponding label and the mobile menu button has `aria-expanded`. All elements can also be highlighted when focused, using `:focus-visible`.

## Validation & Unresolved Issues
- `index.html`, `products.html`, `item.html`, and `cart.html` were validated using the W3C Markup Validation Service (`https://validator.w3.org/`).
- `style.css` was validated using the W3C CSS Validation Service (`https://jigsaw.w3.org/css-validator/`).
- **Unresolved Errors:** None (all HTML and CSS validation checks passed with zero errors).

