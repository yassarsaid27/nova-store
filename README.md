# Nova Store

Nova is an Arabic online store: browse products, search, filter and sort, favorites, shopping cart, and an account page. Fully right-to-left, responsive, and saved in the browser with LocalStorage.

## Run
    npm install
    npm run dev       # development
    npm run build     # production build in dist/
    npm run preview   # preview the build

## Structure
- src/data/products.js: products, categories, money formatter
- src/context/StoreContext.jsx: cart, favorites, toast state (LocalStorage keys nova-cart, nova-wishes)
- src/components/: Navbar, SearchPanel, ProductCard, CartSidebar, PageNav, Toast
- src/pages/: Home, ProductPage, Favorites, Account, Login
- src/styles/: CSS files
