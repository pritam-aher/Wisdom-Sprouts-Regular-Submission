# Form & Field

A responsive, frontend-only storefront built with HTML, CSS and vanilla JavaScript. The catalog contains 18 illustrated products across Electronics, Fashion, Accessories, and Home & Living.

## Run locally

1. Extract the project folder.
2. Open `index.html` in a modern browser.
3. Use Shop to browse, search, filter and sort products. Open a product for details or add it to the cart.
4. Checkout creates a local demo order using Cash on Delivery.

No installation, build step, server, or database is required. Browser storage behavior for local files varies by browser. If storage does not persist across pages, use the VS Code preview method below.

## Visual Studio Code

1. Open VS Code and choose **File > Open Folder**, selecting the Simple-Ecommerce folder.
2. Open `index.html` in the editor.
3. You can open the file directly in your browser. For a consistent local origin, optionally install a static preview extension such as Live Server, then use its **Open with Live Server** command. This serves the same static files without application backend processing.

## Demo accounts and administration

Register with a disposable demo password of at least six characters, then log in. The navigation provides logout. Guest checkout is also available.

Open **Admin demo** in the footer. The demo username is `admin` and password is `demo123`. The dashboard lets you add, edit and delete products and update order statuses.

All data is stored in the current browser's LocalStorage. Demo credentials are stored locally and are unsuitable for real accounts. Do not enter real passwords or sensitive personal information. Contact submissions are saved locally and are not sent. No actual payment or delivery takes place. Clearing site data removes the demo records.

## Project layout

- `index.html` — home and collections
- `products.html`, `product-details.html` — catalog and product details
- `register.html`, `login.html` — demo accounts
- `cart.html`, `checkout.html`, `confirmation.html`, `orders.html` — shopping and order history
- `contact.html`, `admin.html` — contact form and demo dashboard
- `css/` — shared, responsive, artwork and dashboard styles
- `js/` — catalog data and page functionality
- `images/` — local SVG product illustrations, banner and logo

## Important JavaScript functions

- `getProducts()` and `saveProducts()` load and persist the catalog.
- `grid()` and `card()` render reusable product cards.
- `catalog()` handles search, category filters and sorting.
- `addToCart()`, `cartLines()` and `totalLines()` manage quantities and totals.
- `registerPage()` and `loginPage()` implement the local account demo.
- `checkoutPage()` validates the form, records an order and updates stock.
- `ordersPage()` and `confirmationPage()` display saved orders.
- `dashboard()` manages products and order statuses.

## Storage and limitations

Keys use the `ff_` prefix. Orders are associated with the checkout email. Signed-in users see orders matching their email; guests see the orders stored in this browser. This is a single-browser demonstration without real identity verification, shared inventory or external messaging. Use the browser's site-data controls to reset the demo.

