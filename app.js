// Luxe Commerce — Core Application JavaScript Logic
// Handles routing, local storage state management, dynamic categories, Pincodes, SuperCoins, Buy Now, and package tracking timelines.
// Incorporates an auto-playing hero banner carousel and deep micro-filtering matching Amazon/Flipkart/Myntra specs.

class LuxeCommerceApp {
  constructor() {
    // 1. Curated Products Database (Priced in Indian Rupees ₹)
    // Tagged with precise Category, Sub-Category, and Brand for multi-level filtering
    this.products = [
      // --- MOBILES ---
      {
        id: 'iphone_15_promax',
        name: 'Apple iPhone 15 Pro Max (256GB)',
        brand: 'Apple',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 159900.00,
        rating: 4.9,
        reviewsCount: 340,
        image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500',
        badge: 'Best Seller',
        description: 'Aerospace-grade titanium design. Powered by the A17 Pro chip. Advanced 48MP main camera with 5x telephoto zoom, USB-C connector, and customizable Action Button.',
        specs: { 'Brand': 'Apple', 'Chassis': 'Grade 5 Titanium', 'Chipset': 'A17 Pro', 'Camera': '48MP + 12MP + 12MP', 'Storage': '256GB' }
      },
      {
        id: 'galaxy_s24_ultra',
        name: 'Samsung Galaxy S24 Ultra (5G)',
        brand: 'Samsung',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 129900.00,
        rating: 4.9,
        reviewsCount: 280,
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
        badge: 'AI Flagship',
        description: 'Built with titanium and integrated S-Pen stylus. Featuring Galaxy AI tools (Circle to Search, Live Translate, Photo Assist) and a massive 200MP camera system.',
        specs: { 'Brand': 'Samsung', 'Processor': 'Snapdragon 8 Gen 3', 'Camera': '200MP Main + AI Assist', 'Stylus': 'Embedded S-Pen', 'Battery': '5000 mAh' }
      },
      {
        id: 'oneplus_12',
        name: 'OnePlus 12 (5G, 16GB RAM)',
        brand: 'OnePlus',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 64900.00,
        rating: 4.8,
        reviewsCount: 155,
        image: 'https://images.unsplash.com/photo-1565849906461-0e25eb5f7e63?w=500',
        badge: 'Flagship',
        description: 'Smooth Beyond Belief. Snapdragon 8 Gen 3, 4th Gen Hasselblad Camera for Mobile, 100W SUPERVOOC charging, and 2K Oriental AMOLED display.',
        specs: { 'Brand': 'OnePlus', 'Charging': '100W Wired / 50W Wireless', 'Processor': 'Snapdragon 8 Gen 3', 'Camera': 'Hasselblad 50MP Triple' }
      },
      {
        id: 'nothing_phone_2',
        name: 'Nothing Phone (2) 5G',
        brand: 'Nothing',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 44999.00,
        rating: 4.7,
        reviewsCount: 94,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500',
        badge: 'Glyph Interface',
        description: 'Featuring the unique Glyph Interface LED back panel. Snapdragon 8+ Gen 1, 50MP dual rear cameras, and Nothing OS 2.0 with gorgeous widgets.',
        specs: { 'Brand': 'Nothing', 'Processor': 'Snapdragon 8+ Gen 1', 'Main Camera': '50MP Dual', 'OS': 'Nothing OS 2.0' }
      },
      {
        id: 'redmi_note_13',
        name: 'Redmi Note 13 Pro+ 5G',
        brand: 'Redmi',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 31900.00,
        rating: 4.6,
        reviewsCount: 420,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500',
        badge: 'Value King',
        description: 'Premium curved AMOLED display, 200MP camera with OIS, IP68 water resistance, and incredibly fast 120W HyperCharge (100% in 19 mins).',
        specs: { 'Brand': 'Redmi', 'Camera': '200MP Triple Camera', 'Charging': '120W Wired', 'Screen': '1.5K 120Hz Curved AMOLED' }
      },
      {
        id: 'oppo_reno_11',
        name: 'Oppo Reno 11 Pro 5G',
        brand: 'Oppo',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 37999.00,
        rating: 4.5,
        reviewsCount: 110,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
        badge: 'Portrait Pro',
        description: 'Ultra-clear Portrait Camera system. 32MP Telephoto Portrait lens, 80W SUPERVOOC flash charge, and sleek premium 3D curved body design.',
        specs: { 'Brand': 'Oppo', 'Processor': 'MediaTek Dimensity 8200', 'Front Camera': '32MP Selfie', 'Battery': '4600 mAh' }
      },
      {
        id: 'vivo_v30_pro',
        name: 'Vivo V30 Pro 5G',
        brand: 'Vivo',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 41999.00,
        rating: 4.6,
        reviewsCount: 88,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
        badge: 'ZEISS Optics',
        description: 'Co-engineered with ZEISS optics. Aura Light Portrait feature, 50MP ZEISS group selfie camera, and extremely slim 7.45mm visual body profile.',
        specs: { 'Brand': 'Vivo', 'Lens': 'ZEISS professional lenses', 'Main Camera': '50MP Triple', 'Thickness': '7.45 mm' }
      },
      {
        id: 'realme_gt_5g',
        name: 'Realme GT 5G',
        brand: 'Realme',
        category: 'Mobiles',
        subCategory: 'Smartphone',
        price: 28999.00,
        rating: 4.4,
        reviewsCount: 65,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500',
        badge: 'Speedster',
        description: 'Dual-tone vegan leather design. Snapdragon 888, 120Hz Super AMOLED panel, 65W SuperDart charge, and stainless steel vapor cooling.',
        specs: { 'Brand': 'Realme', 'Processor': 'Snapdragon 888', 'Refresh Rate': '120Hz', 'Charging': '65W SuperDart' }
      },

      // --- LAPTOPS ---
      {
        id: 'macbook_pro_16',
        name: 'Apple MacBook Pro 16" (M3 Max)',
        brand: 'Apple',
        category: 'Laptops',
        subCategory: 'Laptop',
        price: 249900.00,
        rating: 4.9,
        reviewsCount: 142,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
        badge: 'Best Pro',
        description: 'Professional powerhouse. Powered by the M3 Max chip with a 16-core CPU and 40-core GPU. Liquid Retina XDR display, up to 128GB unified memory.',
        specs: { 'Brand': 'Apple', 'Display': '16.2" Liquid Retina XDR', 'Processor': 'M3 Max', 'Memory': '48GB', 'Storage': '1TB SSD' }
      },
      {
        id: 'macbook_air_13',
        name: 'Apple MacBook Air 13" (M3)',
        brand: 'Apple',
        category: 'Laptops',
        subCategory: 'Laptop',
        price: 114900.00,
        rating: 4.8,
        reviewsCount: 210,
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500',
        badge: 'Air Thin',
        description: 'Strikingly thin and fast. Powered by the next-generation M3 chip. Offers fanless, silent performance, up to 18 hours of battery life.',
        specs: { 'Brand': 'Apple', 'Display': '13.6" Liquid Retina', 'Processor': 'M3', 'Memory': '8GB', 'Storage': '256GB SSD' }
      },
      {
        id: 'dell_xps_15',
        name: 'Dell XPS 15 OLED Laptop',
        brand: 'Dell',
        category: 'Laptops',
        subCategory: 'Laptop',
        price: 189900.00,
        rating: 4.7,
        reviewsCount: 88,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500',
        badge: 'Premium Screen',
        description: 'Immersive 15.6-inch 3.5K OLED touch display. Powered by 13th Gen Intel Core i7, NVIDIA GeForce RTX 4060 graphics, and masterfully crafted aluminum.',
        specs: { 'Brand': 'Dell', 'Display': '15.6" OLED Touch', 'Processor': 'Intel Core i7-13700H', 'Graphics': 'NVIDIA RTX 4060' }
      },
      {
        id: 'hp_spectre_x360',
        name: 'HP Spectre x360 Convertible',
        brand: 'HP',
        category: 'Laptops',
        subCategory: 'Laptop',
        price: 149900.00,
        rating: 4.8,
        reviewsCount: 74,
        image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
        badge: 'Convertible',
        description: 'High-end 2-in-1 touchscreen laptop. Intel Evo Core i7, OLED display, active stylus pen, and premium gem-cut chassis.',
        specs: { 'Brand': 'HP', 'Display': '14" OLED Touch', 'Processor': 'Intel Core i7-1355U', 'Storage': '1TB NVMe SSD' }
      },
      {
        id: 'lenovo_thinkpad_x1',
        name: 'Lenovo ThinkPad X1 Carbon Gen 11',
        brand: 'Lenovo',
        category: 'Laptops',
        subCategory: 'Laptop',
        price: 199900.00,
        rating: 4.9,
        reviewsCount: 95,
        image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=500',
        badge: 'Business King',
        description: 'The legendary business notebook. Engineered with aerospace-grade carbon fiber. MIL-SPEC durability and iconic Red TrackPoint.',
        specs: { 'Brand': 'Lenovo', 'Weight': '1.12 kg', 'Processor': 'Intel Core i7-1360P', 'Memory': '32GB LPDDR5' }
      },
      {
        id: 'asus_rog_zephyrus',
        name: 'ASUS ROG Zephyrus G14 Gaming Laptop',
        brand: 'ASUS',
        category: 'Laptops',
        subCategory: 'Laptop',
        price: 139900.00,
        rating: 4.8,
        reviewsCount: 84,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
        badge: 'Gaming Power',
        description: 'Power meets portability. Features an AMD Ryzen 9 processor, NVIDIA GeForce RTX 4070 GPU, and ROG Nebula display.',
        specs: { 'Brand': 'ASUS ROG', 'Display': '14" 165Hz QHD+', 'Processor': 'AMD Ryzen 9 7940HS', 'Graphics': 'NVIDIA RTX 4070' }
      },
      {
        id: 'samsung_galaxy_book',
        name: 'Samsung Galaxy Book4 Ultra',
        brand: 'Samsung',
        category: 'Laptops',
        subCategory: 'Laptop',
        price: 219900.00,
        rating: 4.9,
        reviewsCount: 36,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
        badge: 'AMOLED Screen',
        description: 'Ultra-thin creator laptop with an Intel Core Ultra 9 processor, NVIDIA RTX 4070, and a 16-inch 3K Dynamic AMOLED 2X touch display.',
        specs: { 'Brand': 'Samsung', 'Display': '16" 3K AMOLED', 'Processor': 'Intel Core Ultra 9', 'Graphics': 'NVIDIA RTX 4070' }
      },

      // --- MEN'S DRESSES ---
      {
        id: 'mens_linen_shirt',
        name: 'Premium Italian Linen Shirt',
        brand: 'Luxe Threads',
        category: "Men's Dresses",
        subCategory: 'Shirts',
        price: 2499.00,
        rating: 4.5,
        reviewsCount: 78,
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500',
        badge: 'Breathable',
        description: 'Woven from 100% pure organic flax linen. Relaxed spread collar, mother-of-pearl buttons. Ideal for warm weather.',
        specs: { 'Material': '100% Flax Linen', 'Fit': 'Relaxed Fit', 'Care': 'Machine wash cold' }
      },
      {
        id: 'mens_polo_tshirt',
        name: 'Pima Cotton Knit Polo Tee',
        brand: 'Luxe Threads',
        category: "Men's Dresses",
        subCategory: 'T-Shirts',
        price: 1199.00,
        rating: 4.4,
        reviewsCount: 94,
        image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500',
        badge: 'Daily Comfort',
        description: 'Crafted from Peruvian Pima cotton. Extremely soft knit, solid color collar, flat-lock stitches, and brushed copper side logo.',
        specs: { 'Material': '100% Pima Cotton', 'Style': 'Polo collar', 'Fit': 'Regular Fit' }
      },
      {
        id: 'mens_chinos',
        name: 'Slim Fit Cotton Chinos Pants',
        brand: 'Luxe Threads',
        category: "Men's Dresses",
        subCategory: 'Pants',
        price: 1899.00,
        rating: 4.4,
        reviewsCount: 122,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500',
        badge: 'Essential',
        description: 'Tailored stretch-cotton pants. Flat-front styling, rear button-through welt pockets. Extremely durable.',
        specs: { 'Material': '98% Cotton, 2% Elastane', 'Cut': 'Slim Fit', 'Style': 'Flat-front Chinos' }
      },

      // --- WOMEN'S DRESSES ---
      {
        id: 'womens_midi_dress',
        name: 'Floral Print Georgette Midi Dress',
        brand: 'Aura Label',
        category: "Women's Dresses",
        subCategory: 'Dresses',
        price: 2299.00,
        rating: 4.6,
        reviewsCount: 92,
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500',
        badge: 'Floral Core',
        description: 'Wrap-neck midi georgette dress with smocked cuffs, elastic waist, and vintage floral print patterns.',
        specs: { 'Material': 'Georgette Silk Blend', 'Length': 'Midi Length', 'Pattern': 'Vintage Floral' }
      },
      {
        id: 'aunties_kanjeevaram',
        name: 'Kanjeevaram Silk Saree',
        brand: 'Heritage Weaves',
        category: "Women's Dresses",
        subCategory: 'Sarees',
        price: 12999.00,
        rating: 4.9,
        reviewsCount: 110,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500',
        badge: 'Zari Border',
        description: 'Mulberry silk saree with gold-plated copper zari. Features authentic temple borders and elegant pallu motifs.',
        specs: { 'Material': 'Pure Mulberry Silk', 'Zari': 'Gold-plated Copper wire', 'Origin': 'Kanchipuram, Tamil Nadu' }
      },
      {
        id: 'aunties_salwar',
        name: 'Embroidered Salwar Suit Set',
        brand: 'Varanasi Weaves',
        category: "Women's Dresses",
        subCategory: 'Suits',
        price: 3899.00,
        rating: 4.7,
        reviewsCount: 65,
        image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500',
        badge: 'Traditional',
        description: 'Embroidered cotton-georgette suit. Detailed with lucknowi chikankari work and a light chiffon dupatta.',
        specs: { 'Material': 'Combed Cotton Salwar & Chiffon Dupatta', 'Work': 'Lucknowi Chikankari' }
      },
      {
        id: 'aunties_kurti',
        name: 'Printed Indigo Cotton Kurti',
        brand: 'Aura Label',
        category: "Women's Dresses",
        subCategory: 'Kurtis',
        price: 1499.00,
        rating: 4.5,
        reviewsCount: 88,
        image: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=500',
        badge: 'Comfort Fit',
        description: 'Soft organic indigo cotton A-line kurti with side pockets and hand-block block print motifs.',
        specs: { 'Material': '100% Organic Indigo Cotton', 'Print': 'Hand block prints', 'Style': 'A-line Kurti' }
      },

      // --- GADGETS (Watches & Audio) ---
      {
        id: 'apple_watch_9',
        name: 'Apple Watch Series 9 GPS (45mm)',
        brand: 'Apple',
        category: 'Gadgets',
        subCategory: 'Watches',
        price: 41900.00,
        rating: 4.9,
        reviewsCount: 160,
        image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500',
        badge: 'Smart Watch',
        description: 'Features the S9 SiP chip, double tap gesture, bright Retina display, and advanced health tracking metrics.',
        specs: { 'Brand': 'Apple', 'Case Size': '45mm Aluminum', 'Connectivity': 'GPS Only', 'Battery': '18 Hours' }
      },
      {
        id: 'galaxy_watch_6',
        name: 'Samsung Galaxy Watch 6 LTE (44mm)',
        brand: 'Samsung',
        category: 'Gadgets',
        subCategory: 'Watches',
        price: 29900.00,
        rating: 4.7,
        reviewsCount: 84,
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500',
        badge: 'Android Smart',
        description: 'LTE standalone watch. Personalized sleep coaching, ECG, body composition monitor, and circular bezel styling.',
        specs: { 'Brand': 'Samsung', 'Case Size': '44mm Armor Aluminum', 'Connectivity': 'LTE + GPS', 'Battery': '40 Hours' }
      },
      {
        id: 'boat_wave_sigma',
        name: 'boAt Wave Sigma Smartwatch',
        brand: 'boAt',
        category: 'Gadgets',
        subCategory: 'Watches',
        price: 1899.00,
        rating: 4.2,
        reviewsCount: 410,
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500',
        badge: 'Budget Smart',
        description: 'Bluetooth calling smartwatch with large 2.01-inch HD display, 700+ active sports modes, IP67 dust/water resistance.',
        specs: { 'Brand': 'boAt', 'Display': '2.01" HD Display', 'Battery': 'Up to 5 Days', 'Calling': 'Bluetooth Calling' }
      },
      {
        id: 'sony_xm5_headphones',
        name: 'Sony WH-1000XM5 ANC Headphones',
        brand: 'Sony',
        category: 'Gadgets',
        subCategory: 'Audio',
        price: 29990.00,
        rating: 4.8,
        reviewsCount: 310,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        badge: 'Best ANC',
        description: 'Active Noise Cancelation wireless headphones, 8-mic array, High-Resolution Audio, 30-hour battery.',
        specs: { 'Brand': 'Sony', 'Battery': '30 Hours', 'Bluetooth': 'v5.2 LDAC', 'Microphones': '8 built-in' }
      },
      {
        id: 'boat_airdopes_141',
        name: 'boAt Airdopes 141 ANC Earbuds',
        brand: 'boAt',
        category: 'Gadgets',
        subCategory: 'Audio',
        price: 1299.00,
        rating: 4.3,
        reviewsCount: 780,
        image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500',
        badge: 'Super Bass',
        description: 'Truly wireless earbuds with up to 32dB active noise cancellation. 40 hours total playback time, Beast Mode low latency.',
        specs: { 'Brand': 'boAt', 'Playback': 'Up to 40 Hours', 'ANC': 'Up to 32dB Noise Cancellation' }
      },

      // --- CHAINS ---
      {
        id: 'silver_curb_chain',
        name: 'Sterling Silver Curb Chain',
        brand: 'Luxe Jewelry',
        category: 'Chains',
        subCategory: 'Chains',
        price: 2499.00,
        rating: 4.6,
        reviewsCount: 52,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
        badge: '925 Silver',
        description: 'Fine sterling silver curb neck chain. Sleek flat link profile with secure lobster claw clasp. Polished finish.',
        specs: { 'Material': '925 Sterling Silver', 'Chain Type': 'Curb Link', 'Length': '22 inches', 'Clasp': 'Lobster Claw' }
      },
      {
        id: 'gold_link_chain',
        name: '24K Gold Plated Curb Link Chain',
        brand: 'Luxe Jewelry',
        category: 'Chains',
        subCategory: 'Chains',
        price: 4999.00,
        rating: 4.8,
        reviewsCount: 30,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
        badge: 'Gold Plated',
        description: 'Luxury gold-plated curb link chain designed with solid heavy links, hand-finished polish, and architectural lock clasp.',
        specs: { 'Material': '24K Gold Plated Copper', 'Chain Type': 'Solid Curb', 'Length': '24 inches' }
      },
      {
        id: 'copper_rope_chain',
        name: 'Artisanal Copper Rope Chain',
        brand: 'Heritage Weaves',
        category: 'Chains',
        subCategory: 'Chains',
        price: 1899.00,
        rating: 4.5,
        reviewsCount: 22,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
        badge: 'Hand Crafted',
        description: 'Textured pure copper rope chain. Offers a warm metallic finish that develops a natural rustic character over time.',
        specs: { 'Material': '100% Solid Copper', 'Chain Type': 'Rope Twist', 'Length': '20 inches' }
      },

      // --- KIDS WEAR ---
      {
        id: 'kids_onesies',
        name: 'Organic Cotton Onesies (3 Pack)',
        brand: 'Little Luxe',
        category: 'Kids Wear',
        subCategory: 'Onesies',
        price: 1299.00,
        rating: 4.7,
        reviewsCount: 110,
        image: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?w=500',
        badge: 'Soft Cotton',
        description: 'Bodysuits made from soft organic cotton. envelope necks and snap closures for quick changing.',
        specs: { 'Material': '100% Organic Cotton', 'Count': '3 Pack', 'Ages': '0-12 Months' }
      },
      {
        id: 'kids_dungarees',
        name: 'Toddler Denim Dungaree Set',
        brand: 'Little Luxe',
        category: 'Kids Wear',
        subCategory: 'Dungarees',
        price: 1899.00,
        rating: 4.6,
        reviewsCount: 45,
        image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500',
        badge: 'Playful',
        description: 'Durable denim dungarees paired with a cotton striped crewneck shirt. Adjustable metallic shoulder sliders.',
        specs: { 'Material': 'Cotton Denim & Jersey', 'Set': 'Dungaree + Tee' }
      },

      // --- ADULT FASHION ---
      {
        id: 'unisex_hoodie',
        name: 'Heavyweight Cotton Hoodie',
        brand: 'Luxe Basics',
        category: 'Adult Fashion',
        subCategory: 'Hoodies',
        price: 3499.00,
        rating: 4.8,
        reviewsCount: 220,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
        badge: 'Oversized',
        description: 'Premium 450gsm heavyweight French Terry hoodie. Double lined hood without drawcords.',
        specs: { 'Material': '100% French Terry Cotton', 'Weight': '450 gsm', 'Fit': 'Oversized Unisex' }
      },
      {
        id: 'unisex_joggers',
        name: 'Classic Fleece Joggers Pants',
        brand: 'Luxe Basics',
        category: 'Adult Fashion',
        subCategory: 'Joggers',
        price: 1899.00,
        rating: 4.6,
        reviewsCount: 145,
        image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500',
        badge: 'Comfy Sweatpants',
        description: 'Organic cotton joggers with fleece linings. Elastic drawcord waist, side zip pockets.',
        specs: { 'Material': '80% Cotton, 20% Fleece', 'Pockets': '2 Side Zip' }
      },
      {
        id: 'unisex_sneakers',
        name: 'Canvas Minimalist Sneakers',
        brand: 'Footprints',
        category: 'Adult Fashion',
        subCategory: 'Sneakers',
        price: 2499.00,
        rating: 4.4,
        reviewsCount: 88,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
        badge: 'Canvas Shoes',
        description: 'Low-top canvas sneakers featuring organic cotton uppers, vulcanized rubber soles, and flat laces.',
        specs: { 'Material': 'Organic Cotton Upper', 'Sole': 'Rubber Sole', 'Profile': 'Low-top Unisex' }
      },

      // --- UNCLE'S TRADITIONAL ---
      {
        id: 'uncles_kurta',
        name: 'Classic Handloom Cotton Kurta',
        brand: 'Varanasi Weaves',
        category: "Uncle's Traditional",
        subCategory: 'Kurta',
        price: 1899.00,
        rating: 4.7,
        reviewsCount: 65,
        image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500',
        badge: 'Formal Kurta',
        description: 'Handwoven lightweight cotton kurta with textured lines, mandarin collar, and wooden buttons.',
        specs: { 'Material': '100% Handloom Cotton', 'Length': 'Knee Length', 'Collar': 'Mandarin collar' }
      },
      {
        id: 'uncles_nehru_jacket',
        name: 'Pure Tussar Silk Nehru Jacket',
        brand: 'Heritage Weaves',
        category: "Uncle's Traditional",
        subCategory: 'Nehru Jacket',
        price: 3499.00,
        rating: 4.8,
        reviewsCount: 52,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
        badge: 'Festive Vest',
        description: 'Jacket spun from raw Tussar silk in a rich copper-teak shade. Structured chest pocket detailing.',
        specs: { 'Material': 'Raw Tussar Silk', 'Pockets': '3 Outer pockets' }
      },

      // --- AUNTIE'S TRADITIONAL ---
      {
        id: 'aunties_kanjeevaram_traditional',
        name: 'Classic Banarasi Silk Saree',
        brand: 'Heritage Weaves',
        category: "Auntie's Traditional",
        subCategory: 'Saree',
        price: 9999.00,
        rating: 4.8,
        reviewsCount: 52,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500',
        badge: 'Banarasi Brocade',
        description: 'Intricately woven Banarasi silk saree featuring heavy floral brocades and dynamic copper-gold motifs.',
        specs: { 'Material': 'Pure Banarasi Silk', 'Origin': 'Varanasi, UP', 'Work': 'Gold Brocade Zari' }
      },
      {
        id: 'aunties_pashmina_traditional',
        name: 'Premium Kashmiri Pashmina Shawl',
        brand: 'Kashmir Looms',
        category: "Auntie's Traditional",
        subCategory: 'Shawl',
        price: 8999.00,
        rating: 4.9,
        reviewsCount: 42,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
        badge: 'Hand Spun',
        description: 'Pure Kashmir Pashmina wool shawl, featuring intricate hand-embroidered floral border borders.',
        specs: { 'Material': '100% Pashmina Wool', 'Weave': 'Handloom' }
      },

      // --- LUXE SIGNATURE HOMEWARE ---
      {
        id: 'porcelain_vase',
        name: 'Porcelain Amphora Vase',
        brand: 'Aethelgard',
        category: 'Porcelain & Copper Homeware',
        subCategory: 'Vases',
        price: 9999.00,
        rating: 4.8,
        reviewsCount: 34,
        image: 'assets/porcelain_vase.png',
        badge: 'Handcrafted',
        description: 'Minimalist ceramic amphora vase with a soft matte chalk-white finish that creates architectural shadows.',
        specs: { 'Material': 'Stone Porcelain', 'Height': '32 cm', 'Origin': 'Stoke-on-Trent, UK' }
      },
      {
        id: 'copper_lamp',
        name: 'Brushed Copper Desk Lamp',
        brand: 'Hesperia Studio',
        category: 'Porcelain & Copper Homeware',
        subCategory: 'Lamps',
        price: 14400.00,
        rating: 4.9,
        reviewsCount: 18,
        image: 'assets/copper_lamp.png',
        badge: 'Signature',
        description: 'Sleek desk lamp crafted from heavy brushed copper. Casts a warm filament ambient glow downlight.',
        specs: { 'Material': 'Solid Brushed Copper', 'Height': '45 cm' }
      },
      {
        id: 'tea_kettle',
        name: 'Brushed Copper Kettle',
        brand: 'København Co.',
        category: 'Porcelain & Copper Homeware',
        subCategory: 'Kettles',
        price: 7600.00,
        rating: 4.8,
        reviewsCount: 41,
        image: 'assets/tea_kettle.png',
        badge: 'Gooseneck',
        description: 'Gooseneck pour-over kettle engineered from brushed copper with a minimalist counterbalanced handle.',
        specs: { 'Capacity': '1.2 Litres', 'Material': 'Double-walled copper' }
      }
    ];

    // Load Local States
    this.cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
    this.wishlist = JSON.parse(localStorage.getItem('luxe_wishlist')) || [];
    this.orders = JSON.parse(localStorage.getItem('luxe_orders')) || this.getMockOrderHistory();
    this.user = JSON.parse(localStorage.getItem('luxe_user')) || null;
    this.pincode = localStorage.getItem('luxe_pincode') || '';
    this.superCoins = parseInt(localStorage.getItem('luxe_supercoins')) || 100;
    this.settings = JSON.parse(localStorage.getItem('luxe_settings')) || {
      address: { name: '', street: '', city: '', state: '', zip: '' },
      newsletter: true,
      savePayment: false
    };
    
    this.appliedDiscount = 0;
    this.appliedPromoCode = '';
    this.activeCategoryFilter = '';

    // Active Slide Index for Carousel
    this.currentSlideIndex = 0;
    this.carouselTimer = null;
  }

  getMockOrderHistory() {
    return [
      {
        orderId: 'LX-89024',
        date: '2026-06-12',
        total: 13039.00,
        status: 'Delivered',
        address: 'Rohan Sharma, Flat 405, Heights Residency, Mumbai, MH - 400001',
        items: [
          { id: 'porcelain_vase', name: 'Porcelain Amphora Vase', price: 9999.00, qty: 1 },
          { id: 'linen_journal', name: 'Linen Archival Journal', price: 3040.00, qty: 1 }
        ]
      }
    ];
  }

  formatRupees(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRouting());
    
    // Set UI elements
    this.updateHeaderPincodeDisplay();
    this.renderDynamicCategories();
    this.renderRecommendedGrid();
    this.updateBadges();
    this.updateUserHeaderButton();
    this.initFormPrefills();

    // Start auto-playing carousel slider loop
    this.startCarouselLoop();

    this.handleRouting();
  }

  // --- AUTOMATIC AUTO-PLAYING HERO BANNER CAROUSEL ---
  startCarouselLoop() {
    // Clear any existing timers
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
    }
    
    // Cycle every 4 seconds
    this.carouselTimer = setInterval(() => {
      let nextIndex = this.currentSlideIndex + 1;
      if (nextIndex >= 4) {
        nextIndex = 0;
      }
      this.setCarouselSlide(nextIndex);
    }, 4000);
  }

  setCarouselSlide(index) {
    this.currentSlideIndex = index;
    
    // Update active slide class
    const slides = document.querySelectorAll('#homepage-carousel .carousel-slide');
    const dots = document.querySelectorAll('#homepage-carousel .carousel-dot');
    
    if (slides.length > 0 && dots.length > 0) {
      slides.forEach(slide => {
        const slideIdx = parseInt(slide.getAttribute('data-slide-index'));
        if (slideIdx === index) {
          slide.classList.add('active');
        } else {
          slide.classList.remove('active');
        }
      });

      dots.forEach((dot, dotIdx) => {
        if (dotIdx === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }
  }

  // --- DYNAMIC MULTI-LEVEL FILTER SIDEBAR ---
  renderDynamicCategories() {
    // 1. Gather unique classifications from database
    const categories = [...new Set(this.products.map(p => p.category))];
    const subCategories = [...new Set(this.products.map(p => p.subCategory))];
    const brands = [...new Set(this.products.map(p => p.brand))];
    
    // 2. Render homepage categories row
    const homepageStrip = document.getElementById('dynamic-categories-row');
    if (homepageStrip) {
      homepageStrip.innerHTML = categories.map(cat => {
        let iconName = 'grid';
        if (cat === "Men's Dresses") iconName = 'user';
        else if (cat === "Women's Dresses") iconName = 'user-check';
        else if (cat === 'Kids Wear') iconName = 'baby';
        else if (cat === 'Adult Fashion') iconName = 'shirt';
        else if (cat === "Uncle's Traditional") iconName = 'users';
        else if (cat === "Auntie's Traditional") iconName = 'flower2';
        else if (cat === 'Laptops') iconName = 'laptop';
        else if (cat === 'Mobiles') iconName = 'smartphone';
        else if (cat === 'Gadgets') iconName = 'clock';
        else if (cat === 'Chains') iconName = 'link';
        else if (cat === 'Porcelain & Copper Homeware') iconName = 'home';

        return `
          <div class="category-card" onclick="app.setCategoryFilter('${cat}')">
            <div class="category-icon"><i data-lucide="${iconName}"></i></div>
            <div class="category-title">${cat}</div>
          </div>
        `;
      }).join('') + `
        <div class="category-card" onclick="app.setCategoryFilter('')">
          <div class="category-icon"><i data-lucide="layout-grid"></i></div>
          <div class="category-title">View All</div>
        </div>
      `;
    }

    // 3. Render Shop Filter Sidebar Groups
    const sidebarFilters = document.getElementById('shop-category-filters');
    if (sidebarFilters) {
      // Group 1: Primary Categories
      let html = `<h4 class="filter-sub-title" style="margin-top:0; border-top:none; padding-top:0;">Main Category</h4>`;
      categories.forEach(cat => {
        const count = this.products.filter(p => p.category === cat).length;
        const isChecked = this.activeCategoryFilter === cat ? 'checked' : '';
        html += `
          <label class="filter-label">
            <input type="checkbox" name="category" value="${cat}" onchange="app.applyFilters()" ${isChecked}>
            ${cat} <span style="font-size:0.75rem; color:var(--color-secondary);">(${count})</span>
          </label>
        `;
      });

      // Group 2: Sub-Categories (Shirts, Pants, Watches, Sarees)
      html += `<h4 class="filter-sub-title">Sub-Type</h4>`;
      subCategories.forEach(sub => {
        const count = this.products.filter(p => p.subCategory === sub).length;
        html += `
          <label class="filter-label">
            <input type="checkbox" name="subCategory" value="${sub}" onchange="app.applyFilters()">
            ${sub} <span style="font-size:0.75rem; color:var(--color-secondary);">(${count})</span>
          </label>
        `;
      });

      // Group 3: Branded Filters (Oppo, Nothing, Dell, Apple, etc.)
      html += `<h4 class="filter-sub-title">Brand</h4>`;
      brands.forEach(brand => {
        const count = this.products.filter(p => p.brand === brand).length;
        html += `
          <label class="filter-label">
            <input type="checkbox" name="brand" value="${brand}" onchange="app.applyFilters()">
            ${brand} <span style="font-size:0.75rem; color:var(--color-secondary);">(${count})</span>
          </label>
        `;
      });

      sidebarFilters.innerHTML = html;
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  handleRouting() {
    const hash = window.location.hash || '#home';
    let viewId = 'home';
    let paramId = null;

    if (hash.startsWith('#shop')) {
      viewId = 'shop';
    } else if (hash.startsWith('#product')) {
      viewId = 'product';
      const parts = hash.split('?id=');
      if (parts.length > 1) {
        paramId = parts[1];
      }
    } else if (hash.startsWith('#cart')) {
      viewId = 'cart';
    } else if (hash.startsWith('#wishlist')) {
      viewId = 'wishlist';
    } else if (hash.startsWith('#account')) {
      viewId = 'account';
    } else if (hash.startsWith('#settings')) {
      viewId = 'settings';
    } else if (hash.startsWith('#login')) {
      viewId = 'login';
    }

    document.querySelectorAll('.view-section').forEach(section => {
      section.classList.remove('active');
    });

    const targetSection = document.getElementById(`${viewId}-view`);
    if (targetSection) {
      targetSection.classList.add('active');
      window.scrollTo(0, 0);
    }

    // Restart slider loop if homepage active, otherwise stop to conserve battery
    if (viewId === 'home') {
      this.startCarouselLoop();
    } else {
      clearInterval(this.carouselTimer);
    }

    if (viewId === 'shop') {
      this.renderShopGrid();
    } else if (viewId === 'product' && paramId) {
      this.renderProductDetail(paramId);
    } else if (viewId === 'cart') {
      this.renderCart();
    } else if (viewId === 'wishlist') {
      this.renderWishlist();
    } else if (viewId === 'account') {
      if (!this.user) {
        this.navigateTo('login');
        this.showToast('Please sign in to view your orders.');
        return;
      }
      this.renderOrders();
      this.setAccountTab('orders');
    } else if (viewId === 'settings') {
      this.renderSettings();
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  navigateTo(view, id = null) {
    if (id) {
      window.location.hash = `#${view}?id=${id}`;
    } else {
      window.location.hash = `#${view}`;
    }
  }

  // --- LOCAL STORAGE STATE MODIFIERS ---
  saveCart() {
    localStorage.setItem('luxe_cart', JSON.stringify(this.cart));
    this.updateBadges();
  }

  saveWishlist() {
    localStorage.setItem('luxe_wishlist', JSON.stringify(this.wishlist));
    this.updateBadges();
  }

  saveOrders() {
    localStorage.setItem('luxe_orders', JSON.stringify(this.orders));
  }

  saveUser() {
    localStorage.setItem('luxe_user', JSON.stringify(this.user));
    this.updateUserHeaderButton();
  }

  saveSettingsState() {
    localStorage.setItem('luxe_settings', JSON.stringify(this.settings));
  }

  saveSuperCoinsState() {
    localStorage.setItem('luxe_supercoins', this.superCoins.toString());
    const scDisplay = document.getElementById('user-supercoins-val');
    if (scDisplay) {
      scDisplay.textContent = this.superCoins;
    }
  }

  updateBadges() {
    const cartBadge = document.getElementById('cart-badge');
    const totalCartQty = this.cart.reduce((acc, item) => acc + item.qty, 0);
    if (cartBadge) {
      if (totalCartQty > 0) {
        cartBadge.textContent = totalCartQty;
        cartBadge.style.display = 'flex';
      } else {
        cartBadge.style.display = 'none';
      }
    }

    const wishlistBadge = document.getElementById('wishlist-badge');
    if (wishlistBadge) {
      if (this.wishlist.length > 0) {
        wishlistBadge.textContent = this.wishlist.length;
        wishlistBadge.style.display = 'flex';
      } else {
        wishlistBadge.style.display = 'none';
      }
    }
  }

  updateUserHeaderButton() {
    const userBtn = document.getElementById('user-menu-btn');
    if (userBtn) {
      if (this.user) {
        userBtn.style.color = 'var(--color-tertiary)';
        userBtn.title = `Logged in as ${this.user.name}`;
      } else {
        userBtn.style.color = 'var(--color-primary)';
        userBtn.title = 'Account';
      }
    }
  }

  // --- RENDER COMPONENT HELPERS ---
  createProductCardHTML(p) {
    const isWishlisted = this.wishlist.includes(p.id);
    const hash = window.location.hash || '#home';
    const isWishlistView = hash.startsWith('#wishlist');

    const actionButtonHTML = isWishlistView 
      ? `<button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.65rem;" onclick="event.stopPropagation(); app.moveWishlistItemToCart('${p.id}')">Move to Cart</button>`
      : `<button class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.65rem;" onclick="event.stopPropagation(); app.addToCart('${p.id}', 1)">Add</button>`;

    return `
      <div class="product-card">
        <div class="product-img-wrapper" onclick="app.navigateTo('product', '${p.id}')">
          ${p.badge ? `<span class="product-card-badge">${p.badge}</span>` : ''}
          <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy">
        </div>
        <button class="wishlist-toggle-btn ${isWishlisted ? 'active' : ''}" 
                onclick="event.stopPropagation(); app.toggleWishlist('${p.id}')" 
                title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}">
          <i data-lucide="heart" style="${isWishlisted ? 'fill: #c94a4a; stroke: #c94a4a;' : ''}"></i>
        </button>
        <div class="product-card-content" onclick="app.navigateTo('product', '${p.id}')">
          <span class="product-brand">${p.brand}</span>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-rating">
            <span class="stars">★</span> 
            <span>${p.rating} (${p.reviewsCount} reviews)</span>
          </div>
          <div class="product-footer">
            <span class="product-price">${this.formatRupees(p.price)}</span>
            ${actionButtonHTML}
          </div>
        </div>
      </div>
    `;
  }

  renderRecommendedGrid() {
    const grid = document.getElementById('recommended-grid');
    if (!grid) return;
    
    // Choose 3 products for recommendation
    const recommended = this.products.slice(0, 3);
    grid.innerHTML = recommended.map(p => this.createProductCardHTML(p)).join('');
  }

  setCategoryFilter(category) {
    this.activeCategoryFilter = category;
    this.navigateTo('shop');
    
    // Sync checkboxes
    setTimeout(() => {
      document.querySelectorAll('input[name="category"]').forEach(cb => {
        cb.checked = (cb.value === category);
      });
      this.applyFilters();
    }, 50);
  }

  // Shop View Multilevel combined filtering logic (Amazon/Myntra intersections)
  applyFilters() {
    const grid = document.getElementById('shop-grid');
    if (!grid) return;

    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const selectedSubCategories = Array.from(document.querySelectorAll('input[name="subCategory"]:checked')).map(cb => cb.value);
    const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value);
    const selectedPrices = Array.from(document.querySelectorAll('input[name="price"]:checked')).map(cb => cb.value);
    const sortBy = document.getElementById('sort-selector').value;

    let filtered = [...this.products];

    // 1. Search Query
    const searchVal = document.getElementById('global-search').value.toLowerCase().trim();
    if (searchVal !== '') {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchVal) || 
        p.brand.toLowerCase().includes(searchVal) || 
        p.description.toLowerCase().includes(searchVal) || 
        p.category.toLowerCase().includes(searchVal) || 
        p.subCategory.toLowerCase().includes(searchVal)
      );
    }

    // 2. Primary Category Checkboxes Match
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    // 3. Sub-Category Checkboxes Match
    if (selectedSubCategories.length > 0) {
      filtered = filtered.filter(p => selectedSubCategories.includes(p.subCategory));
    }

    // 4. Brand Checkboxes Match (Dell, Oppo, Nothing, Samsung, Apple, etc.)
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(p => selectedBrands.includes(p.brand));
    }

    // 5. Price Ranges
    if (selectedPrices.length > 0) {
      filtered = filtered.filter(p => {
        return selectedPrices.some(range => {
          if (range === '0-1000') return p.price <= 1000;
          if (range === '1000-5000') return p.price > 1000 && p.price <= 5000;
          if (range === '5000-20000') return p.price > 5000 && p.price <= 20000;
          if (range === '20000+') return p.price > 20000;
          return false;
        });
      });
    }

    // 6. Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    document.getElementById('shop-results-count').textContent = `${filtered.length} item${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length > 0) {
      grid.innerHTML = filtered.map(p => this.createProductCardHTML(p)).join('');
    } else {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: var(--spacing-xl) 0;">
          <i data-lucide="search-code" style="width: 48px; height: 48px; color: var(--color-secondary); margin-bottom: var(--spacing-md);"></i>
          <h3>No matches found</h3>
          <p style="color: var(--color-secondary);">Adjust your filters or query and try again.</p>
        </div>
      `;
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  renderShopGrid() {
    this.applyFilters();
  }

  handleSearch(event) {
    if (event.key === 'Enter') {
      this.triggerSearch();
    }
  }

  triggerSearch() {
    this.navigateTo('shop');
    setTimeout(() => {
      this.applyFilters();
    }, 50);
  }

  // --- PINCODE LOCATION DIALOGS ---
  openPincodeModal() {
    document.getElementById('pincode-modal').classList.add('active');
  }

  closePincodeModal() {
    document.getElementById('pincode-modal').classList.remove('active');
  }

  savePincodeFromModal() {
    const input = document.getElementById('modal-pincode-input').value.trim();
    if (/^[0-9]{6}$/.test(input)) {
      this.pincode = input;
      localStorage.setItem('luxe_pincode', input);
      this.updateHeaderPincodeDisplay();
      this.closePincodeModal();
      
      const coZip = document.getElementById('co-zip');
      if (coZip) coZip.value = input;
      
      this.showToast(`Delivery location set to Pincode: ${input}`);
      
      if (window.location.hash.startsWith('#product')) {
        const parts = window.location.hash.split('?id=');
        if (parts.length > 1) {
          this.renderProductDetail(parts[1]);
        }
      }
    } else {
      alert("Please enter a valid 6-digit Indian Pincode.");
    }
  }

  updateHeaderPincodeDisplay() {
    const display = document.getElementById('header-pincode-display');
    if (display) {
      display.textContent = this.pincode ? `India - ${this.pincode}` : 'Select Location';
    }
  }

  checkDetailPincode() {
    const pin = document.getElementById('detail-pincode-input').value.trim();
    const statusText = document.getElementById('detail-pincode-status');

    if (/^[0-9]{6}$/.test(pin)) {
      this.pincode = pin;
      localStorage.setItem('luxe_pincode', pin);
      this.updateHeaderPincodeDisplay();

      let days = 5;
      if (pin.startsWith('4')) days = 2; // West Express
      else if (pin.startsWith('5') || pin.startsWith('6')) days = 3; // South
      else if (pin.startsWith('1') || pin.startsWith('2')) days = 4; // North

      statusText.innerHTML = `<span style="color: green;"><i data-lucide="check" style="width:14px;height:14px;vertical-align:text-bottom;"></i> Delivery available in ${days} days (Free shipping eligible)</span>`;
      
      if (window.lucide) {
        window.lucide.createIcons();
      }
    } else {
      statusText.innerHTML = `<span style="color: #c94a4a;">Invalid Pincode. Enter a valid 6-digit pin code.</span>`;
    }
  }

  // --- PRODUCT DETAIL SCREEN ---
  renderProductDetail(productId) {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    const p = this.products.find(item => item.id === productId);
    if (!p) {
      container.innerHTML = `<h3>Product not found</h3>`;
      return;
    }

    const isWishlisted = this.wishlist.includes(p.id);

    let specsHTML = '';
    for (const [key, value] of Object.entries(p.specs)) {
      specsHTML += `
        <div class="spec-name">${key}</div>
        <div>${value}</div>
      `;
    }

    const bankOffersHTML = `
      <div class="bank-offers-box">
        <div class="bank-offers-title">
          <i data-lucide="tag" style="width: 14px; height: 14px;"></i> Available Bank Offers
        </div>
        <div class="bank-offer-item">
          <i data-lucide="info" style="width: 12px; height: 12px;"></i>
          <span><strong>Bank Offer:</strong> Get 10% Instant Discount on HDFC Bank Credit Cards on orders above ₹5,000.</span>
        </div>
        <div class="bank-offer-item">
          <i data-lucide="info" style="width: 12px; height: 12px;"></i>
          <span><strong>EMI Offer:</strong> No Cost EMI available on major credit cards. Installments start at ₹1,250/month.</span>
        </div>
        <div class="bank-offer-item">
          <i data-lucide="info" style="width: 12px; height: 12px;"></i>
          <span><strong>Flipkart SuperCoins:</strong> Earn 50 SuperCoins on placing this order!</span>
        </div>
      </div>
    `;

    const pinCheckHTML = `
      <div class="pincode-check-container">
        <span class="pincode-check-title">Delivery &amp; Services Check</span>
        <div class="pincode-input-row">
          <input type="text" id="detail-pincode-input" class="pincode-input" placeholder="Enter Pincode" maxlength="6" value="${this.pincode}">
          <button class="btn btn-secondary" style="padding: 8px 16px; font-size: 0.7rem;" onclick="app.checkDetailPincode()">Check</button>
        </div>
        <div class="pincode-check-status" id="detail-pincode-status">
          ${this.pincode ? `<span style="color: green;">Delivery eligible for Pin: ${this.pincode}</span>` : '<span style="color: var(--color-secondary);">Enter pin to verify delivery timelines.</span>'}
        </div>
      </div>
    `;

    container.innerHTML = `
      <div class="detail-gallery">
        <div class="detail-main-img-wrapper">
          <img src="${p.image}" id="main-product-detail-img" class="detail-main-img" alt="${p.name}">
        </div>
        <div class="detail-thumbs-strip">
          <img src="${p.image}" class="detail-thumb active" onclick="app.changeDetailThumb(this, '${p.image}')">
          <img src="${p.image}" class="detail-thumb" onclick="app.changeDetailThumb(this, '${p.image}')" style="filter: brightness(0.9) contrast(1.1);">
          <img src="${p.image}" class="detail-thumb" onclick="app.changeDetailThumb(this, '${p.image}')" style="filter: sepia(0.2) contrast(0.95);">
        </div>
      </div>
      <div class="detail-info">
        <span class="detail-brand">${p.brand}</span>
        <h1 class="detail-title">${p.name}</h1>
        
        <div class="detail-meta">
          <div class="product-rating" style="margin-bottom: 0;">
            <span class="stars">★</span> 
            <span style="font-weight: 500;">${p.rating}</span>
            <span>(${p.reviewsCount} reviews)</span>
          </div>
          <span>&bull;</span>
          <span style="color: var(--color-tertiary); font-weight: 500;">In Stock</span>
        </div>

        <div class="detail-price">${this.formatRupees(p.price)}</div>

        ${bankOffersHTML}
        ${pinCheckHTML}
        
        <p class="detail-desc">${p.description}</p>
        
        <div class="detail-specs">
          ${specsHTML}
        </div>

        <div style="margin-top: 15px; margin-bottom: 25px;">
          <label style="font-size: 0.72rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.15em; display: block; margin-bottom: 8px;">Quantity</label>
          <div class="cart-item-qty" style="width: fit-content;">
            <button class="qty-btn" onclick="app.adjustDetailQty(-1)">-</button>
            <span class="qty-val" id="detail-qty-val">1</span>
            <button class="qty-btn" onclick="app.adjustDetailQty(1)">+</button>
          </div>
        </div>

        <div class="detail-actions">
          <button class="btn btn-add-to-cart" onclick="app.addDetailToCart('${p.id}')">Add to Cart</button>
          <button class="btn btn-buy-now" onclick="app.buyNow('${p.id}')">Buy Now</button>
        </div>
      </div>
    `;

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  changeDetailThumb(thumbEl, imgSrc) {
    document.querySelectorAll('.detail-thumb').forEach(el => el.classList.remove('active'));
    thumbEl.classList.add('active');
    
    const mainImg = document.getElementById('main-product-detail-img');
    mainImg.src = imgSrc;
    mainImg.style.filter = thumbEl.style.filter;
  }

  adjustDetailQty(delta) {
    const qtySpan = document.getElementById('detail-qty-val');
    let qty = parseInt(qtySpan.textContent) + delta;
    if (qty < 1) qty = 1;
    qtySpan.textContent = qty;
  }

  addDetailToCart(productId) {
    const qty = parseInt(document.getElementById('detail-qty-val').textContent);
    this.addToCart(productId, qty);
  }

  buyNow(productId) {
    const qty = parseInt(document.getElementById('detail-qty-val')?.textContent || 1);
    
    const existing = this.cart.find(item => item.productId === productId);
    if (!existing) {
      this.cart.push({ productId, qty });
    } else {
      existing.qty = qty;
    }
    this.saveCart();

    this.navigateTo('cart');
    this.showToast('Proceeding directly to instant checkout.');

    setTimeout(() => {
      const form = document.getElementById('checkout-form');
      if (form) form.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  }

  // --- WISHLIST ---
  renderWishlist() {
    const grid = document.getElementById('wishlist-grid');
    const emptyMsg = document.getElementById('wishlist-empty-message');
    if (!grid) return;

    if (this.wishlist.length === 0) {
      grid.innerHTML = '';
      emptyMsg.style.display = 'block';
    } else {
      emptyMsg.style.display = 'none';
      const items = this.products.filter(p => this.wishlist.includes(p.id));
      grid.innerHTML = items.map(p => this.createProductCardHTML(p)).join('');
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  moveWishlistItemToCart(productId) {
    const idx = this.wishlist.indexOf(productId);
    if (idx > -1) {
      this.wishlist.splice(idx, 1);
      this.saveWishlist();
    }
    this.addToCart(productId, 1);
    this.renderWishlist();
  }

  // --- CART ---
  renderCart() {
    const itemsList = document.getElementById('cart-items-list');
    const emptyMsg = document.getElementById('cart-empty-message');
    const contentLayout = document.getElementById('cart-content-layout');

    if (!itemsList) return;

    if (this.cart.length === 0) {
      contentLayout.style.display = 'none';
      emptyMsg.style.display = 'block';
      return;
    }

    emptyMsg.style.display = 'none';
    contentLayout.style.display = 'grid';

    itemsList.innerHTML = this.cart.map(item => {
      const p = this.products.find(prod => prod.id === item.productId);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" class="cart-item-img">
          <div class="cart-item-details">
            <h3 class="cart-item-name" onclick="app.navigateTo('product', '${p.id}')" style="cursor:pointer;">${p.name}</h3>
            <span class="cart-item-price">${this.formatRupees(p.price)}</span>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="app.updateCartQty('${p.id}', -1)">-</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" onclick="app.updateCartQty('${p.id}', 1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="app.removeFromCart('${p.id}')" title="Delete Item">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      `;
    }).join('');

    this.calculateCartTotals();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  calculateCartTotals() {
    let subtotal = 0;
    this.cart.forEach(item => {
      const p = this.products.find(prod => prod.id === item.productId);
      if (p) {
        subtotal += p.price * item.qty;
      }
    });

    const tax = subtotal * 0.08;
    const shipping = 0; 
    
    let discountVal = 0;
    if (this.appliedDiscount > 0) {
      discountVal = subtotal * (this.appliedDiscount / 100);
    }

    const total = subtotal + tax + shipping - discountVal;

    document.getElementById('summary-subtotal').textContent = this.formatRupees(subtotal);
    document.getElementById('summary-tax').textContent = this.formatRupees(tax);
    document.getElementById('summary-total').textContent = this.formatRupees(total);
  }

  applyPromo() {
    const code = document.getElementById('promo-code').value.toUpperCase().trim();
    const appliedText = document.getElementById('promo-applied-text');

    if (code === 'LUXE10') {
      this.appliedDiscount = 10;
      this.appliedPromoCode = 'LUXE10';
      appliedText.textContent = 'LUXE10 (10% Discount Applied)';
      appliedText.style.display = 'block';
      this.showToast('Promo code applied: 10% off');
    } else if (code === 'COPPER') {
      this.appliedDiscount = 15;
      this.appliedPromoCode = 'COPPER';
      appliedText.textContent = 'COPPER (15% Discount Applied)';
      appliedText.style.display = 'block';
      this.showToast('Promo code applied: 15% off');
    } else {
      this.appliedDiscount = 0;
      this.appliedPromoCode = '';
      appliedText.style.display = 'none';
      this.showToast('Invalid promo code');
    }

    this.calculateCartTotals();
  }

  addToCart(productId, qty) {
    const existing = this.cart.find(item => item.productId === productId);
    const p = this.products.find(prod => prod.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({ productId, qty });
    }
    this.saveCart();
    this.showToast(`Added ${qty}x ${p.name} to cart.`);
  }

  updateCartQty(productId, delta) {
    const existing = this.cart.find(item => item.productId === productId);
    if (existing) {
      existing.qty += delta;
      if (existing.qty < 1) {
        this.removeFromCart(productId);
        return;
      }
      this.saveCart();
      this.renderCart();
    }
  }

  removeFromCart(productId) {
    const p = this.products.find(prod => prod.id === productId);
    this.cart = this.cart.filter(item => item.productId !== productId);
    this.saveCart();
    this.renderCart();
    this.showToast(`Removed ${p.name} from cart.`);
  }

  toggleWishlist(productId) {
    const idx = this.wishlist.indexOf(productId);
    const p = this.products.find(prod => prod.id === productId);
    if (idx > -1) {
      this.wishlist.splice(idx, 1);
      this.showToast(`Removed ${p.name} from wishlist.`);
    } else {
      this.wishlist.push(productId);
      this.showToast(`Saved ${p.name} to wishlist.`);
    }
    this.saveWishlist();

    const hash = window.location.hash || '#home';
    if (hash.startsWith('#wishlist')) {
      this.renderWishlist();
    } else if (hash.startsWith('#shop')) {
      this.renderShopGrid();
    } else if (hash.startsWith('#product')) {
      this.renderProductDetail(productId);
    }
  }

  placeOrder(event) {
    event.preventDefault();

    if (!this.user) {
      this.navigateTo('login');
      this.showToast('Please sign in to complete your checkout.');
      return;
    }

    const orderId = `LX-${Math.floor(10000 + Math.random() * 90000)}`;
    const date = new Date().toISOString().split('T')[0];
    
    const name = document.getElementById('co-name').value;
    const address = document.getElementById('co-address').value;
    const city = document.getElementById('co-city').value;
    const zip = document.getElementById('co-zip').value;
    const fullAddress = `${name}, ${address}, ${city} - ${zip}`;

    const items = this.cart.map(cartItem => {
      const p = this.products.find(prod => prod.id === cartItem.productId);
      return {
        id: cartItem.productId,
        name: p.name,
        price: p.price,
        qty: cartItem.qty
      };
    });

    const totalStr = document.getElementById('summary-total').textContent;
    const total = parseFloat(totalStr.replace(/[^\d]/g, ''));

    const newOrder = {
      orderId,
      date,
      total,
      status: 'Placed', 
      address: fullAddress,
      items
    };

    this.orders.unshift(newOrder);
    this.saveOrders();

    this.superCoins += 50;
    this.saveSuperCoinsState();

    this.cart = [];
    this.saveCart();
    this.appliedDiscount = 0;
    this.appliedPromoCode = '';
    
    document.getElementById('checkout-form').reset();
    
    this.showToast(`Order Placed! Placed status active. Earned 50 SuperCoins!`);
    this.navigateTo('account');
  }

  // --- ACCOUNT & ORDERS ---
  renderOrders() {
    const list = document.getElementById('orders-list');
    if (!list) return;

    if (this.orders.length === 0) {
      list.innerHTML = `
        <div style="text-align: center; padding: var(--spacing-lg) 0;">
          <p style="color: var(--color-secondary);">You have placed no orders yet.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = this.orders.map(order => {
      const itemsListHTML = order.items.map(item => `
        <div class="order-item-row">
          <span>${item.name} (x${item.qty})</span>
          <span>${this.formatRupees(item.price * item.qty)}</span>
        </div>
      `).join('');

      const isPlaced = order.status === 'Placed';
      const isShipped = order.status === 'Shipped';
      const isOut = order.status === 'Out for Delivery';
      const isDelivered = order.status === 'Delivered';

      const trackingTimelineHTML = `
        <div class="tracking-timeline-container">
          <span class="tracking-timeline-title">Visual Tracking Timeline</span>
          <div class="tracking-timeline status-${order.status.toLowerCase().replace(/ /g, '-')}">
            <div class="tracking-step active completed">
              <div class="tracking-step-dot"></div>
              <span>Ordered</span>
            </div>
            <div class="tracking-step ${isShipped || isOut || isDelivered ? 'active completed' : ''}">
              <div class="tracking-step-dot"></div>
              <span>Shipped</span>
            </div>
            <div class="tracking-step ${isOut || isDelivered ? 'active completed' : ''}">
              <div class="tracking-step-dot"></div>
              <span>Out for Delivery</span>
            </div>
            <div class="tracking-step ${isDelivered ? 'active completed' : ''}">
              <div class="tracking-step-dot"></div>
              <span>Delivered</span>
            </div>
          </div>
        </div>
      `;

      return `
        <div class="order-card">
          <div class="order-header">
            <div>
              <strong>Order ID:</strong> ${order.orderId}<br>
              <strong>Date:</strong> ${order.date}
            </div>
            <div style="text-align: right;">
              <span class="order-badge">${order.status}</span><br>
              <strong>Total:</strong> ${this.formatRupees(order.total)}
            </div>
          </div>
          <div class="order-items-list">
            ${itemsListHTML}
          </div>
          
          ${trackingTimelineHTML}

          <div style="font-size: 0.8rem; color: var(--color-secondary); margin-top: var(--spacing-sm); border-top: 1px dashed rgba(127,119,112,0.1); padding-top: 6px;">
            <strong>Shipping to:</strong> ${order.address}
          </div>
        </div>
      `;
    }).join('');
  }

  setAccountTab(tab) {
    const tabOrders = document.getElementById('tab-orders');
    const tabProfile = document.getElementById('tab-profile');
    const panelOrders = document.getElementById('account-orders-panel');
    const panelProfile = document.getElementById('account-profile-panel');

    if (tab === 'orders') {
      tabOrders.classList.add('active');
      tabProfile.classList.remove('active');
      panelOrders.style.display = 'block';
      panelProfile.style.display = 'none';
      this.renderOrders();
    } else {
      tabProfile.classList.add('active');
      tabOrders.classList.remove('active');
      panelProfile.style.display = 'block';
      panelOrders.style.display = 'none';
      
      document.getElementById('profile-name-input').value = this.user.name;
      document.getElementById('profile-email-input').value = this.user.email;
      document.getElementById('profile-phone-input').value = this.user.phone || '';
    }
  }

  updateProfile(event) {
    event.preventDefault();
    if (!this.user) return;

    this.user.name = document.getElementById('profile-name-input').value;
    this.user.phone = document.getElementById('profile-phone-input').value;
    this.saveUser();

    document.getElementById('profile-name').textContent = this.user.name;
    document.getElementById('profile-avatar').textContent = this.user.name.charAt(0).toUpperCase();

    this.showToast('Profile updated successfully.');
  }

  handleAccountNav() {
    if (this.user) {
      this.navigateTo('account');
    } else {
      this.navigateTo('login');
    }
  }

  // --- SETTINGS ---
  renderSettings() {
    document.getElementById('sett-name').value = this.settings.address.name || '';
    document.getElementById('sett-address').value = this.settings.address.street || '';
    document.getElementById('sett-city').value = this.settings.address.city || '';
    document.getElementById('sett-state').value = this.settings.address.state || '';
    document.getElementById('sett-zip').value = this.settings.address.zip || '';

    document.getElementById('sett-promo-emails').checked = this.settings.newsletter;
    document.getElementById('sett-secure-checkout').checked = this.settings.savePayment;
  }

  saveDefaultAddress(event) {
    event.preventDefault();
    const pin = document.getElementById('sett-zip').value;
    if (pin && !/^[0-9]{6}$/.test(pin)) {
      alert("Pincode must be exactly 6 digits.");
      return;
    }

    this.settings.address = {
      name: document.getElementById('sett-name').value,
      street: document.getElementById('sett-address').value,
      city: document.getElementById('sett-city').value,
      state: document.getElementById('sett-state').value,
      zip: pin
    };
    this.saveSettingsState();

    if (pin) {
      this.pincode = pin;
      localStorage.setItem('luxe_pincode', pin);
      this.updateHeaderPincodeDisplay();
    }

    this.showToast('Default shipping address saved.');
    this.initFormPrefills();
  }

  savePreferences() {
    this.settings.newsletter = document.getElementById('sett-promo-emails').checked;
    this.settings.savePayment = document.getElementById('sett-secure-checkout').checked;
    this.saveSettingsState();
    this.showToast('Preferences updated.');
  }

  clearAppData() {
    if (confirm('Are you sure you want to delete all local carts, wishlists, order histories, and settings? This resets the application.')) {
      localStorage.clear();
      window.location.hash = '#home';
      window.location.reload();
    }
  }

  initFormPrefills() {
    const coName = document.getElementById('co-name');
    const coAddress = document.getElementById('co-address');
    const coCity = document.getElementById('co-city');
    const coZip = document.getElementById('co-zip');

    if (coName && this.settings.address.name) {
      coName.value = this.settings.address.name;
      coAddress.value = this.settings.address.street;
      coCity.value = this.settings.address.city;
      coZip.value = this.settings.address.zip;
    }
  }

  // --- AUTHENTICATION ---
  toggleAuthPanel(showSignUp) {
    const loginPanel = document.getElementById('login-panel');
    const signupPanel = document.getElementById('signup-panel');
    
    if (showSignUp) {
      loginPanel.style.display = 'none';
      signupPanel.style.display = 'block';
    } else {
      loginPanel.style.display = 'block';
      signupPanel.style.display = 'none';
    }
  }

  loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('li-email').value;
    const name = email.split('@')[0];
    
    this.user = {
      email,
      name: name.charAt(0).toUpperCase() + name.slice(1),
      phone: ''
    };
    
    this.saveUser();
    this.initFormPrefills();

    const profName = document.getElementById('profile-name');
    const profEmail = document.getElementById('profile-email');
    const profAvatar = document.getElementById('profile-avatar');
    
    if (profName) {
      profName.textContent = this.user.name;
      profEmail.textContent = this.user.email;
      profAvatar.textContent = this.user.name.charAt(0).toUpperCase();
    }

    this.saveSuperCoinsState();

    this.showToast(`Logged in successfully as ${this.user.name}`);
    this.navigateTo('account');
  }

  registerUser(event) {
    event.preventDefault();
    const email = document.getElementById('su-email').value;
    const name = document.getElementById('su-name').value;

    this.user = {
      email,
      name,
      phone: ''
    };
    this.saveUser();
    this.initFormPrefills();
    this.saveSuperCoinsState();

    this.showToast(`Account created. Logged in as ${this.user.name}`);
    this.navigateTo('account');
  }

  logout() {
    this.user = null;
    this.saveUser();
    this.showToast('Logged out of session.');
    this.navigateTo('home');
  }

  // --- NOTIFICATION TOAST ---
  showToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) {
      existing.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <i class="toast-success-icon" data-lucide="check-circle-2"></i>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);

    if (window.lucide) {
      window.lucide.createIcons();
    }

    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease-out forwards';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

// Global App instantiation
const app = new LuxeCommerceApp();
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
