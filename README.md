# RedStore Ecommerce Website
<img width="1920" height="1080" alt="973shots_so" src="https://github.com/user-attachments/assets/8b6ccb37-2654-4547-8a73-7638550dd25d" />

RedStore is a modern, responsive ecommerce storefront design built using standard web technologies. The project features clean layouts, fluid page transitions, interactive client-side functionality, and a premium visual aesthetic.

## Key Features

* **Sticky Navigation Header:** Built with a frosted-glass blur effect, dynamic hover underline animations, responsive mobile menu drawer, and active cart links.
* **Infinite Category Marquee:** A smooth, looping horizontal scrolling showcase of featured categories at the homepage, complete with edge-fade gradient overlays and pause-on-hover logic.
* **Interactive Product Catalog:** Fully functional client-side filtering system on the products page. Users can filter by categories (Apparel, Shoes, Accessories), brands (HRX, Nike, Puma, Adidas), price range, and rating.
* **Dynamic Sorting:** Allows users to sort products instantly by Price (Low to High, High to Low) and Rating.
* **Mock User Session Routing:** Simulates logins and registrations using local browser storage. The header dynamically updates with the active username and provides a Logout function.
* **Micro-Animations:** Fluid scaling, hover translations, glowing focused input fields, and tactile button actions that enhance user feedback.

## File Structure

* **index.html:** Homepage featuring the hero showcase, infinite categories marquee, and top products.
* **product.html:** Grid display of all items with the interactive sidebar filter.
* **product-details.html:** Detailed single product landing page with a responsive image gallery switcher.
* **cart.html:** Shopping cart details page with checkout items listing and total billing price card.
* **account.html:** User login and registration portal featuring a sliding form panel.
* **style.css:** Central stylesheet defining global variables, layout structure, typography, custom scroll behaviors, and responsive breakpoints.
* **main.js:** Isolated script file managing mobile menu actions, gallery updates, form animation states, catalog filtering, and session storage.

## Technologies Used

* **Structure:** HTML5
* **Styling:** CSS3 (Poppins and Outfit Google Fonts, Font Awesome icons)
* **Logic:** Vanilla ES6+ JavaScript

## How to Run

1. Clone or download the project directory.
2. Open index.html in any standard web browser.
3. No build step or local server is strictly required, although running through a local development server is recommended for testing session storage behaviors.
