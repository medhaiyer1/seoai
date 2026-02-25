# Sweet Crumbs - Pastry Shop Website

A modern, minimalistic website for the Sweet Crumbs pastry shop brand. Features a soft pastel aesthetic, responsive design, and interactive elements including a shopping cart and contact forms.

## Features

- **Responsive Design** - Mobile-first, works on all screen sizes
- **Pastel Aesthetic** - Baby pink, lavender, cream, beige with brown hints
- **Interactive Cart** - Add items from menu, persist in localStorage, checkout on order page
- **Filterable Menu** - Browse by Cakes, Croissants, Tarts, Seasonal
- **Product Modal** - Click any menu item for full details
- **Toast Notifications** - Feedback when adding to cart or submitting forms
- **Newsletter Signup** - Email validation (frontend only)
- **Contact Form** - Validation for name, email, subject, message
- **SEO-Friendly** - Semantic HTML, meta tags, sitemap.xml
- **Product CRUD** - Admin page to Create, Read, Update, Delete menu items (localStorage)

## Structure

```
├── index.html          # Home
├── menu.html           # Menu with filtering
├── about.html          # Story and chef
├── order.html          # Cart and checkout
├── contact.html        # Contact form and info
├── admin.html          # Product CRUD (add/edit/delete menu items)
├── sitemap.xml         # SEO sitemap
├── css/
│   ├── variables.css   # Design tokens
│   ├── base.css        # Reset, typography
│   ├── components.css  # Shared components
│   ├── home.css        # Home page styles
│   ├── menu.css        # Menu page styles
│   ├── about.css       # About page styles
│   ├── order.css       # Order page styles
│   ├── contact.css     # Contact page styles
│   └── admin.css       # Admin page styles
├── js/
│   ├── main.js         # Nav, hamburger, smooth scroll
│   ├── home.js         # Carousel, newsletter, scroll reveal
│   ├── menu.js         # Filtering, modal, add-to-cart
│   ├── menu-data.js    # Product data
│   ├── cart.js         # Cart utilities (localStorage)
│   ├── order.js        # Cart display, checkout validation
│   ├── contact.js      # Contact form validation
│   └── admin.js        # Product CRUD (Create, Read, Update, Delete)
└── images/             # (Placeholder images via Unsplash)
```

## Running Locally

1. Open the project folder
2. Serve the files with a local server (e.g. `npx serve`, Live Server, or Python `python -m http.server`)
3. Or open `index.html` directly in a browser (some features may be limited without a server)

## Customization

- **Sitemap**: Update `https://yoursite.com` in `sitemap.xml` with your actual domain
- **Images**: Replace Unsplash URLs with your own pastry images
- **Menu**: Edit `js/menu-data.js` to add/remove products
- **Colors**: Adjust CSS variables in `css/variables.css` (baby pink, lavender, cream, beige, brown)
- **Currency**: All prices in INR (₹). Edit `js/menu-data.js` to change amounts.

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid)
- Vanilla JavaScript
- Google Fonts: Cormorant Garamond, DM Sans
