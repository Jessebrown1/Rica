# Rica's Collections — Online Store

React + Vite + plain CSS storefront for **Rica's Collections** — *Bringing beauty to you and your home...*

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Editing content

| What | Where |
| --- | --- |
| Products (name, price, image, category, rating, sale price) | `src/data/products.js` |
| Phone, WhatsApp number, TikTok link, promo card text/images | `src/data/site.js` |
| Product photos | `public/images/products/` (replace a file with the same name, or add a new one and point `image` at it) |
| Colours, fonts, radii | `:root` tokens at the top of `src/styles/global.css` |

> Products and prices come from the Rica's Collections product photos (Desktop folder). Photos were cropped to remove the price captions.
> The TikTok link in `site.js` is a search placeholder — swap in the real profile URL.
> Categories with no products (e.g. Trendy Earrings, Stylish Bags, Jewellery) are hidden until you add items to them.

Product flags:
- `featured: true` → shows in the **New Deals** slider
- `popular: true` → shows first in **Popular Items**
- `priceNote` → small text after the price, e.g. `each` or `incl. 2 lights`
- `oldPrice` → optional; shows a –% sale badge
- "Great Value Deals" shows everything at or under `PROMOS.valueDeals.maxPrice` (GH₵100) in `site.js`
- `blend: true` → for photos on a plain white background, so the product melts into the coloured card

## Theme, menu & motion

- **Dark mode**: sun/moon button in the header (and a switch in the mobile menu). Follows the phone/computer setting on first visit, then remembers the visitor's choice. Colours for both themes are tokens in `src/styles/global.css`.
- **Mobile**: a bottom tab bar (Home · Shop · Saved · Cart · Menu) and a slide-in menu with categories, quick links and contact buttons.
- **Animations** live in `src/styles/motion.css` (scroll reveals, image fade-ins, hover light sweep, theme reveal). They switch off automatically for visitors who prefer reduced motion.

## Owner dashboard

Manage products, track orders and see best sellers at `/admin`. Setup and the free online database: see **[ADMIN.md](ADMIN.md)**.

## Ordering

There is no online payment. "Checkout via WhatsApp" builds a formatted order (items, quantities, prices, total) and opens `wa.me/233544698429`.

## Structure

```
src/
  components/   Header, SearchBar, CategoryNavigation, PromotionalSection,
                NewDealsCard, ValueDealsCard, FeaturedCollectionCard, PopularItems,
                ProductSection, ProductGrid, ProductCard, CartDrawer, WishlistDrawer,
                ProductModal, ShopInfoModal, Toast, Footer, …
  context/      StoreContext (cart + wishlist, persisted to localStorage)
  data/         products.js, site.js
  pages/        Home.jsx
  hooks/        useInView (scroll reveal)
  styles/       global.css, components.css, responsive.css, motion.css
  utils/        format.js, whatsapp.js
```
