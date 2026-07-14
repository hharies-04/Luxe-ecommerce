# Luxe Commerce — DTC Luxury E-Commerce Platform

A premium, high-fidelity Direct-to-Consumer (DTC) luxury e-commerce web application featuring a sophisticated product catalog, multi-level Myntra-style sidebar filters, location pincode verification, a Flipkart-style SuperCoins loyalty rewards system, and an auto-playing hero carousel banner.

Built entirely using a modern, lightweight single-page application (SPA) architecture with vanilla HTML5, CSS3, and JavaScript logic.

---

## ✨ Features & Architecture

### 1. Auto-Playing Hero Carousel
* An auto-playing slideshow on the homepage cycling through high-quality Unsplash lifestyle images (Studio Workspace, Ceramics/Furniture, Smartphones, and Workstations) every 4 seconds.
* Clean fade-in transitions powered by CSS opacity keyframes and manual jump indicators.

### 2. Micro-Categorization & Brand Filtering
* A rich database of **60+ products** mapped to their respective brands and classifications.
* **Mobiles:** Divided by brands including Apple, Samsung, OnePlus, Nothing, Oppo, Vivo, and Realme.
* **Laptops:** Grouped by Apple, Dell, HP, Lenovo, ASUS, Samsung, and Acer.
* **Men's & Women's Wear:** Micro-sorted into **Shirts**, **Pants**, **T-Shirts**, **Sarees**, **Salwar Suits**, **Kurtis**, and **Midi Dresses**.
* **Gadgets:** Dedicated categories for **Smartwatches** and **Audio/ANC Earbuds**.
* **Chains:** Premium metal chains section featuring sterling silver, 24K gold-plated, and hand-crafted copper.
* **Combined Intersection Filtering:** Selecting multiple checkboxes (e.g. `Mobiles` + `Nothing`) performs logical filtering instantly.

### 3. Integrated Indian Rupees (₹) Locale
* All product prices, cart subtotals, GST calculations, and payment summaries are formatted according to the Indian numbering system (`en-IN` locale, e.g. `₹2,49,900`).

### 4. Amazon-Style Pincode Delivery Widget
* A location-based widget enabling customers to verify delivery timelines by entering a 6-digit Indian Pincode.
* Simulates shipping speeds based on regional pincode routing (e.g., 2-day express for `400001` pincodes).

### 5. Flipkart-Style SuperCoins Loyalty
* Incorporates a gamified loyalty points system.
* Users start with 100 SuperCoins and earn 50 SuperCoins with each checkout, updating their profile card in real-time.

### 6. Side-by-Side Instant Checkout ("Buy Now")
* Dynamic action buttons under product details:
  * **Add to Cart:** Appends items and updates quantities inside the global cart state.
  * **Buy Now:** Directs the customer straight to the billing form, bypassing the standard cart view for a faster checkout path.

---

## 📂 Project Structure

* `index.html` — The main layout shell featuring all viewport sections (Home, Shop, Product Details, Cart, Wishlist, Account, Settings, Login) swapping dynamically via hash routing.
* `styles.css` — Custom design system stylesheet utilizing curated aesthetic HSL tokens, glassmorphism headers, order tracking timelines, and smooth fading animations.
* `app.js` — The core logic class holding state persistence (`localStorage`), product configurations, and search match algorithms.
* `README.md` — Project overview and setup guide.

---

## 🚀 Quick Start & Local Preview

To host this project locally:

1. Open your terminal in the project directory.
2. Launch a local HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to:
   [http://localhost:8000](http://localhost:8000)

---

## 💳 Promo Codes for Testing

Test the checkout system with the following promo codes:
* `LUXE10` — Applies a **10% discount** on your cart subtotal.
* `COPPER` — Applies a **15% discount** on your cart subtotal.
