# T-KHEDR

A Vite + React + React Router shop front-end, styled entirely with
**Bootstrap 5 classes**. The exact original palette (red `#b7392c`, cream
`#f3e9da`, Anton/Inter/IBM Plex Mono fonts) is preserved by remapping
Bootstrap's own CSS variables in `src/theme.css` — so `btn-primary`,
`bg-primary`, `text-primary`, etc. all render in the original colors
automatically, everywhere, with no per-element overrides.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Structure

```
src/
  App.jsx              # routes + shared cart/wishlist/user state
  main.jsx             # app entry point
  theme.css            # Bootstrap variable overrides + the handful of
                        # things Bootstrap has no utility for (each rule
                        # commented with the component it belongs to)
  components/
    Navbar.jsx
    ProductCard.jsx
  pages/
    Landing.jsx         -> "/"
    Home.jsx              -> "/shop"
    ProductDetails.jsx     -> "/product/:id"
    Cart.jsx                 -> "/cart"
    Login.jsx                  -> "/login"
```

Product data comes live from the Fake Store API (https://fakestoreapi.com).
Cart, wishlist, and the logged-in user are kept in React state and persisted
to `localStorage`.

`index.html` loads Bootstrap 5 (CSS + JS bundle) via CDN, and the Anton /
Inter / IBM Plex Mono fonts via Google Fonts.
