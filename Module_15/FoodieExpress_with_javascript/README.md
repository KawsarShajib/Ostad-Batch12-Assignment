# 🍔 FoodieExpress — Modern & Responsive Food Delivery Landing Page

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![RemixIcon](https://img.shields.io/badge/RemixIcon-4.1.0-orange?style=for-the-badge)](https://remixicon.com/)
[![Swiper.js](https://img.shields.io/badge/Swiper.js-11-blue?style=for-the-badge)](https://swiperjs.com/)

A modern, highly engaging, and fully responsive food delivery landing page built for **FoodieExpress**. Developed using semantic **HTML5**, **Tailwind CSS utilities**, custom CSS animations, and modular vanilla **JavaScript**.

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Key Features & Bonus Challenges](#-key-features--bonus-challenges)
3. [Design System & Color Palette](#-design-system--color-palette)
4. [File & Directory Structure](#-file--directory-structure)
5. [Chronological Step-by-Step Building Guide](#-chronological-step-by-step-building-guide)
   - [Phase 1: Environment Setup & Tailwind Configuration](#phase-1-environment-setup--tailwind-configuration)
   - [Phase 2: Responsive Navigation Bar & Mobile Drawer](#phase-2-responsive-navigation-bar--mobile-drawer)
   - [Phase 3: High-Converting Hero Section](#phase-3-high-converting-hero-section)
   - [Phase 4: Food Categories Section (Bonus Challenge)](#phase-4-food-categories-section-bonus-challenge)
   - [Phase 5: Popular Dishes Grid with Discount Badges](#phase-5-popular-dishes-grid-with-discount-badges)
   - [Phase 6: "Why Choose Us?" Benefit Highlights](#phase-6-why-choose-us-benefit-highlights)
   - [Phase 7: Promotional Special Offer Banner with Coupon Code](#phase-7-promotional-special-offer-banner-with-coupon-code)
   - [Phase 8: Master Chef & Culinary Heritage Section](#phase-8-master-chef--culinary-heritage-section)
   - [Phase 9: Interactive Customer Reviews (Swiper Carousel)](#phase-9-interactive-customer-reviews-swiper-carousel)
   - [Phase 10: Real-Time "My Orders" Live Delivery Tracker](#phase-10-real-time-my-orders-live-delivery-tracker)
   - [Phase 11: Interactive Modals & Live Toast Notifications](#phase-11-interactive-modals--live-toast-notifications)
   - [Phase 12: Comprehensive Multi-Column Footer with Social Links](#phase-12-comprehensive-multi-column-footer-with-social-links)
6. [Tailwind CSS Layout Matrix (Flexbox & Grid)](#-tailwind-css-layout-matrix)
7. [Running the Project Locally](#-running-the-project-locally)
8. [License & Credits](#-license--credits)

---

## 🌟 Project Overview

**FoodieExpress** is an intuitive, appetizing landing page crafted for modern food lovers. It empowers visitors to browse gourmet dishes, discover food categories, claim promotional vouchers, track live orders, read verified testimonials, and seamlessly place food orders.

### Core Goals:

- **Tailwind CSS Practice**: Rigorous application of Tailwind CSS utility classes for sizing, typography, spacing, flexbox, CSS grid, and responsive breakpoints (`sm:`, `md:`, `lg:`, `xl:`).
- **Aesthetic Consistency**: Strict adherence to the signature warm orange and deep charcoal palette established in the original design.
- **Responsiveness**: Flawless visual flow across mobile smartphones, tablets, laptops, and ultra-wide desktop monitors.
- **Micro-Interactions**: Dynamic hover zoom states, floating dish animations, one-click coupon copying, live cart counter, and modal overlays.

---

## 🎯 Key Features & Bonus Challenges

| Feature Category             | Implementation Details                                                                                                                               |
| :--------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sticky Navbar**            | Fixed top navigation with glassmorphism, brand logo, all 9 required links, "Order Now" CTA, and interactive shopping bag with item counter.          |
| **Mobile Drawer Menu**       | Accessible off-canvas mobile menu with toggle animation, icon-assisted links, and mobile-friendly auth buttons.                                      |
| **Hero Section**             | Dual CTA buttons ("Explore Menu" linked to dishes & "Order Now"), floating delivery badges, customer rating counter, and animated hero platter.      |
| **Food Categories (Bonus)**  | 4 responsive category cards (**Pizza**, **Burger**, **Drinks**, **Desserts**) with real food photography, item count badges, and hover lift effects. |
| **Popular Dishes**           | Food cards featuring dish imagery, star ratings, descriptions, strike-through original prices, active prices, and "Order Now" triggers.              |
| **Discount Badges (Bonus)**  | Floating discount tags on cards (`20% OFF`, `HOT DEAL`, `CHEF'S PICK`, `15% OFF`).                                                                   |
| **Why Choose Us?**           | 3 core pillars (_Fast Delivery_, _Fresh Ingredients_, _Affordable Prices_) with color-coded icon boxes (`#62b15c`, `#ff3e67`, `#185adb`).            |
| **Special Offer Section**    | Eye-catching promo banner with a ticking countdown timer, one-click copyable coupon code (`FOODIE20`), and a "Claim Offer" action button.            |
| **Master Chef / About**      | Dedicated chef spotlight with background topping graphics, years of experience badge, and culinary quality checklist.                                |
| **Customer Reviews (Bonus)** | Interactive Swiper.js carousel showcasing multiple verified patrons with ratings, quotes, roles, and pagination dots.                                |
| **My Orders Tracker**        | Live order status card (`#FE-8492`) with 4-step progress visualizer (_Confirmed_ → _Cooking_ → _On The Way_ → _Delivered_) and driver contact card.  |
| **Modals & Toast**           | Interactive Sign In and Sign Up modal dialogs, plus an animated cart notification toast on ordering.                                                 |
| **Rich Footer**              | 5-column layout with brand mission, legal/product links, and **5 social media links** (Facebook, Instagram, Twitter/X, LinkedIn, YouTube).           |

---

## 🎨 Design System & Color Palette

The project employs a tailored color system embedded directly into the Tailwind configuration:

| Token Name        | Hex Code    | Tailwind Utility             | Semantic Purpose                                             |
| :---------------- | :---------- | :--------------------------- | :----------------------------------------------------------- |
| **Primary**       | `#fc7f09`   | `bg-primary`, `text-primary` | Main brand color, primary CTA buttons, active states, badges |
| **Primary Dark**  | `#db6e09`   | `hover:bg-primary-dark`      | Button hover states, active transitions                      |
| **Primary Light** | `#fffcfa`   | `bg-primary-light`           | Section alternating background, warm card accents            |
| **Text Dark**     | `#18181b`   | `text-textDark`              | Primary headings, brand text, card titles                    |
| **Text Light**    | `#6b7280`   | `text-textLight`             | Subheadings, body copy, descriptions, footer links           |
| **Success Green** | `#62b15c`   | `bg-[#62b15c]`               | Fast delivery badge, confirmed order step                    |
| **Accent Red**    | `#ff3e67`   | `bg-[#ff3e67]`               | Fresh ingredients icon badge, 20% discount tag               |
| **Accent Blue**   | `#185adb`   | `bg-[#185adb]`               | Affordable prices icon badge, feature links                  |
| **Font Family**   | `'Poppins'` | `font-poppins`               | Modern, clean geometric sans-serif typography                |

---

## 📁 File & Directory Structure

```text
FoodieExpress/
├── assets/                     # Media & photography assets
│   ├── category-burger.jpg     # Gourmet burger category image
│   ├── category-dessert.jpg    # Molten lava cake category image
│   ├── category-drinks.jpg     # Fruit cooler & mocktail category image
│   ├── category-pizza.jpg      # Artisan pepperoni pizza category image
│   ├── chef.png                # Master executive chef portrait
│   ├── client-1.jpg            # Afrin Tasnuva avatar
│   ├── client-2.jpg            # Koushik Ahmed avatar
│   ├── client-3.jpg            # Hasnain Khurshid avatar
│   ├── explore.png             # Special offer food graphic
│   ├── header.png              # Hero header culinary platter
│   ├── special-1.png           # Chicken Veg Curry dish
│   ├── special-2.png           # Chicken Veg Stir-Fry dish
│   ├── special-3.png           # Chicken Veg Pasta dish
│   └── topping.png             # Decorative background topping graphic
├── index.html                  # Main semantic HTML structure with Tailwind CSS
├── styles.css                  # Custom CSS variables, keyframe animations, swiper styles
├── main.js                     # Vanilla JavaScript application logic & interactivity
└── README.md                   # Chronological project building guide & documentation
```

---

## 🛠️ Chronological Step-by-Step Building Guide

Below is the complete chronological process undertaken to build the **FoodieExpress** web application from the ground up:

### Phase 1: Environment Setup & Tailwind Configuration

1. **HTML5 Shell Initialization**: Created `index.html` with proper viewport meta tags, semantic markup, and descriptive SEO meta descriptions.
2. **Third-Party CDN Integrations**:
   - Linked Google Font **Poppins** (weights 300, 400, 500, 600, 700, 800).
   - Linked **RemixIcon 4.1.0** for modern icons.
   - Linked **Swiper.js 11** for testimonial carousels.
3. **Tailwind CSS CDN & Custom Config**: Loaded Tailwind via CDN and injected a customized configuration extending colors (`primary: #fc7f09`, `textDark: #18181b`, `textLight: #6b7280`), custom box shadows, and the `poppins` font family.
4. **CSS Token Harmonization (`styles.css`)**: Defined CSS custom properties matching the design system, added keyframe animations (`floatSlow`, `pulseGlow`), and created smooth modal/toast transition states.

---

### Phase 2: Responsive Navigation Bar & Mobile Drawer

1. **Sticky Header Architecture**: Configured the `<header>` element with `sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-orange-100` to maintain header accessibility while scrolling.
2. **Logo Design**: Assembled the brand title `FoodieExpress` using a dynamic flexbox lockup with a styled food icon badge (`bg-primary text-white p-1.5 rounded-xl group-hover:rotate-12`).
3. **Desktop Navigation Links**: Included all 9 required navigation destinations:
   - `Home` (`#home`), `Menu` (`#popular`), `Category` (`#category`), `Popular` (`#popular`), `Special Offer` (`#special-offer`), `Why Us` (`#why-us`), `Clients` (`#client`), `My Orders` (`#my-orders`), `About` (`#about`), `Contact Us` (`#contact`).
4. **Action Buttons**:
   - Outlined **Sign In** button with hover fill transition.
   - Solid **Sign Up** button with vibrant orange background and hover shadow.
   - Quick **Order Now** CTA button with an electric flash icon.
   - Interactive **Shopping Cart** button with an absolute-positioned live badge counter.
5. **Mobile-Friendly Drawer (Bonus Challenge)**:
   - Built a hamburger toggle button for screens `< 1280px` (`xl:hidden`).
   - Crafted a smooth slide-down drawer (`id="mobile-nav"`) containing all 9 navigation links with icons, paired with prominent mobile Sign In, Sign Up, and Order Now buttons.
   - Scripted automatic drawer closure upon clicking any link in `main.js`.

---

### Phase 3: High-Converting Hero Section

1. **Layout Strategy**: Implemented a responsive 12-column grid (`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`).
2. **Hero Typography & Badge**:
   - Promotional pill badge: `"🚀 Free Delivery On Your First 3 Orders!"`.
   - Responsive `<h1>`: `"Delicious Food Delivered to Your Door."` styled with an SVG decorative curved underline.
   - Subtitle `<h3>`: `"Meet, Eat & Enjoy The True Taste."`.
3. **Interactive CTAs**:
   - `"Explore Menu"` button linked directly to the dishes section (`href="#popular"`).
   - Secondary `"Order Now"` button with hover elevation.
4. **Visual Floating Elements**:
   - Hero dish platter (`assets/header.png`) enhanced with custom CSS `@keyframes floatSlow`.
   - Floating badge 1: 30-min fast delivery indicator (`bg-green-500` icon).
   - Floating badge 2: 4.9-star quality rating indicator (`bg-primary` icon).
   - Customer avatar cluster featuring 15,000+ happy diners.

---

### Phase 4: Food Categories Section (Bonus Challenge)

1. **Asset Generation**: Generated 4 studio-quality commercial food images representing top delivery categories:
   - `assets/category-pizza.jpg` (Artisan Pepperoni Pizza)
   - `assets/category-burger.jpg` (Juicy Double Cheeseburger)
   - `assets/category-drinks.jpg` (Fresh Fruit Cooler Mojito)
   - `assets/category-dessert.jpg` (Warm Molten Chocolate Lava Cake)
2. **Responsive Grid**: Built a `grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6`.
3. **Card Ergonomics**:
   - Rounded corners (`rounded-3xl`), border outlines, and subtle card shadow.
   - Tag badges (`Hot`, `Popular`, `Fresh`, `Sweet`).
   - Image scale effect (`group-hover:scale-110 transition duration-500`).
   - Interactive "Explore" arrow link linking directly to the dishes menu.

---

### Phase 5: Popular Dishes Grid with Discount Badges

1. **Section Header**: Centered headline with a category pill `"Customer Favorites"`.
2. **Grid Construction**: 4 food cards displayed using `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8`.
3. **Card Content Structure**:
   - **Floating Discount Badges (Bonus Challenge)**:
     - Card 1 (Chicken Veg Curry): `20% OFF` (`bg-red-500`)
     - Card 2 (Chicken Veg Stir-Fry): `HOT DEAL` (`bg-primary`)
     - Card 3 (Chicken Veg Pasta): `CHEF'S PICK` (`bg-emerald-600`)
     - Card 4 (Cheese Supreme Burger): `15% OFF` (`bg-indigo-600`)
   - Centered dish image with drop-shadow effect (`drop-shadow-xl`).
   - 5-star rating icons with numeric score `(4.9)`.
   - Dish title and mouth-watering description.
   - Price footer showing original strike-through price alongside the discounted price.
   - **"Order Now" Button**: Styled with `btn-order-card` data attributes (`data-dish`, `data-price`) wired to JavaScript event listeners.

---

### Phase 6: "Why Choose Us?" Benefit Highlights

1. **Layout**: Responsive 3-column grid (`grid grid-cols-1 md:grid-cols-3 gap-8`).
2. **Three Core Pillars**:
   - **Fast Delivery**: Green icon box (`bg-[#62b15c]`), 30-min guarantee pill, GPS tracking description.
   - **Fresh Ingredients**: Pink icon box (`bg-[#ff3e67]`), 100% organic badge, local farm sourcing story.
   - **Affordable Prices**: Blue icon box (`bg-[#185adb]`), best value badge, zero hidden markup guarantee.
3. **Card Styling**: Rounded `3xl` cards with hover lift (`hover:-translate-y-2`) and "Learn More" links with animated arrow shifts.

---

### Phase 7: Promotional Special Offer Banner with Coupon Code

1. **Visual Container**: Large rounded banner (`rounded-[3rem]`) utilizing a warm orange gradient (`from-amber-500 via-orange-500 to-primary`) with subtle background topping graphics (`assets/topping.png`).
2. **Urgency Elements**:
   - Promotional heading: `"Get 20% Off Your First Order!"`.
   - Live countdown timer badge: `02h : 45m : 18s left` dynamically ticking down via `setInterval` in JavaScript.
3. **Interactive Coupon Code Box**:
   - Code `FOODIE20` in a mono-spaced badge.
   - Interactive **"Copy Code"** button providing immediate visual confirmation (`COPIED! 🎉`) with green badge feedback.
4. **Primary CTA**: `"Claim Offer"` button linked directly to the food cards.

---

### Phase 8: Master Chef & Culinary Heritage Section

1. **Two-Column Split Grid**: Chef portrait on the left (`assets/chef.png`), narrative on the right.
2. **Circular Graphic Backing**: Warm primary circle backdrop offset behind the chef image with an experience badge (`"25+ Years Culinary Mastery"`).
3. **Quality Checklist**: 3 structured bullet points with color-accented check icons detailing international chef standards.
4. **"Explore Story" Button**: Secondary narrative CTA leading visitors through FoodieExpress's history.

---

### Phase 9: Interactive Customer Reviews (Swiper Carousel)

1. **Carousel Shell**: Styled card container with the exact `border-2 border-primary/40` and soft orange shadow from the original theme.
2. **Client Slides**:
   - Afrin Tasnuva (Software Engineer, Gildan)
   - Koushik Ahmed (Captain at Air Astra)
   - Hasnain Khurshid (Event Planner & Host)
3. **Slide Structure**: Large quote mark icon, italicized testimonial text, 5 star rating icons, customer avatar with colored border, name, and professional title.
4. **Swiper Initialization**: Configured in `main.js` with continuous autoplay (`delay: 4000`), touch grab cursor, and clickable pagination pills.

---

### Phase 10: Real-Time "My Orders" Live Delivery Tracker

1. **Interactive Search Bar**: Input field pre-populated with active order `#FE-8492` allowing users to simulate tracking any order ID.
2. **Active Order Summary Card**: Displays order item breakdown (_Chicken Veg Curry + Garlic Naan_) and estimated arrival (_15-20 Mins_).
3. **4-Step Live Progress Tracker**:
   - Step 1: **Confirmed** (Done ✓ - Green badge)
   - Step 2: **Cooking** (Done ✓ - Green badge)
   - Step 3: **On The Way** (Active 🛵 - Pulsing orange badge)
   - Step 4: **Delivered** (Pending 🏠 - Neutral gray badge)
4. **Delivery Hero Card**: Profile card of the courier (_Tariqul Islam - 4.9⭐_) with a clickable direct call action.

---

### Phase 11: Interactive Modals & Live Toast Notifications

1. **Modal Overlays**:
   - **Sign In Modal**: Email & Password inputs, remember me checkbox, forgot password link, and transition to sign up.
   - **Sign Up Modal**: Name, Email, and Password inputs with promotional 20% discount reminder.
   - Built with backdrop blur (`backdrop-blur-sm`), click-outside-to-close handler, and `Escape` key listeners.
2. **Order Toast Notification**:
   - Fixed bottom-right toast (`id="order-toast"`).
   - Triggers when clicking any "Order Now" button on food cards.
   - Dynamically displays the dish name and price.
   - Automatically increments the cart counters in both desktop and mobile navigation bars.

---

### Phase 12: Comprehensive Multi-Column Footer with Social Links

1. **5-Column Grid Layout**:
   - **Col 1 (Spans 2 cols)**: Brand logo, mission description, and **5 social media links** (Facebook, Instagram, Twitter/X, LinkedIn, YouTube) with rounded square buttons and hover fill animations.
   - **Col 2**: Product links (_Menu, Specials, Meal Deals, Catering, Seasonal_).
   - **Col 3**: Information links (_About Us, Why Choose Us, Customer Reviews, Nutrition, Allergen Safety_).
   - **Col 4**: Company links (_Our Story, Careers, Terms, Privacy_) + physical address in Dhaka, Bangladesh.
2. **Copyright Bar**: Responsive bottom flex bar with copyright notice for _Shapnojatra Systems Ltd._ and secondary policy links.

---

## 📐 Tailwind CSS Layout Matrix

| Section            | Layout Type     | Mobile (`< 640px`)     | Tablet (`md: 768px`)   | Desktop (`lg: 1024px+`)         |
| :----------------- | :-------------- | :--------------------- | :--------------------- | :------------------------------ |
| **Navbar**         | Flexbox         | `flex justify-between` | `flex justify-between` | `flex items-center gap-4`       |
| **Hero**           | CSS Grid        | `grid-cols-1`          | `grid-cols-1`          | `grid-cols-12` (7 / 5 split)    |
| **Categories**     | CSS Grid        | `grid-cols-2`          | `grid-cols-2`          | `lg:grid-cols-4`                |
| **Popular Dishes** | CSS Grid        | `grid-cols-1`          | `sm:grid-cols-2`       | `lg:grid-cols-3 xl:grid-cols-4` |
| **Why Choose Us?** | CSS Grid        | `grid-cols-1`          | `md:grid-cols-3`       | `grid-cols-3`                   |
| **Special Offer**  | CSS Grid / Flex | `grid-cols-1`          | `grid-cols-1`          | `grid-cols-12` (7 / 5 split)    |
| **Chef / About**   | CSS Grid        | `grid-cols-1`          | `grid-cols-1`          | `grid-cols-12` (6 / 6 split)    |
| **Testimonials**   | Swiper Flex     | 1 Slide centered       | 1 Slide centered       | 1 Slide max-w-3xl               |
| **My Orders**      | CSS Grid / Flex | `grid-cols-4` steps    | `grid-cols-4` steps    | `grid-cols-4` steps             |
| **Footer**         | CSS Grid        | `grid-cols-1`          | `md:grid-cols-2`       | `lg:grid-cols-5`                |

---

## 🚀 Running the Project Locally

No node build step or complex package management is required since the project runs on native HTML5, modern vanilla JavaScript, and the **Tailwind CSS CDN**.

### Option A: Using Python (Recommended)

1. Open PowerShell or Terminal in the project root:
   ```bash
   cd "C:\Users\Kawsar Ahmed\Documents\FoodieExpress"
   ```
2. Start the lightweight local server:
   ```bash
   python -m http.server 8000
   ```
3. Open your favorite web browser and navigate to:
   ```text
   http://localhost:8000
   ```
   or
   ```bash
   python -m http.server 3000 --bind localhost
   ```
4. Open your browser and visit:
   ```bash
   http://localhost:3000
   ```

### Option B: VS Code Live Server

1. Open the `FoodieExpress` folder in VS Code.
2. Right-click on `index.html` and click **"Open with Live Server"**.

### Option C: Direct File Opening

Double-click `index.html` in your file explorer to open it directly in Chrome, Edge, Firefox, or Safari.

---

## 🚀 Installation of Node.js

1. Download Node.js installation file from : https://nodejs.org/en/download

2. After setup of the installation file, run following command in vs code editor :
   ```bash (if package.json is not existed)
   npm install tailwindcss @tailwindcss/cli
   ```
   or
   ```bash (if package.json is already existed)
   npm install
   ```

---

## 📄 License & Credits

- **Design & Concept**: FoodieExpress UI/UX developed for Shapnojatra Systems Ltd.
- **Typography**: [Poppins via Google Fonts](https://fonts.google.com/specimen/Poppins)
- **Icons**: [RemixIcon](https://remixicon.com/)
- **Slider Engine**: [Swiper.js](https://swiperjs.com/)
- **Scroll Effects**: [ScrollReveal.js](https://scrollrevealjs.org/)
- **Yash Pawar Scripter**: [
  Responsive Food Restaurant Website Using HTML CSS & JavaScript | How to Make Food Delivery Website](https://www.youtube.com/watch?v=B8kxSqnmclU&list=PLirMoGNBW5F0EoOUixqqLg3GL7TEgY6hw)

---

_Crafted with passion, fresh ingredients, and clean Tailwind CSS utilities with JavaScript._ ✨
