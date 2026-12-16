/* ==========================================================================
   BJO FURFACE: Vanilla JavaScript (Single Source of Truth & Interactions)
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "6287739113037";
  const SHOPEE_URL = "https://shopee.co.id/bjofurface";
  const I18N = {
    id: { lang: "id" },
    en: {
      "Langsung ke konten utama": "Skip to main content", "Handmade dari limbah kayu jati": "Handcrafted from reclaimed teak",
      "Sejak 2018, Kemiri Barat, Batang": "Since 2018 · Kemiri Barat, Batang", "Beranda": "Home", "Tentang": "About",
      "Tentang Kami": "About Us", "Produk": "Products", "Keunggulan": "Why BJO", "Galeri": "Gallery", "Kontak": "Contact",
      "Chat WhatsApp": "Chat on WhatsApp", "Tutup menu navigasi": "Close navigation menu", "Buka menu navigasi": "Open navigation menu",
      "KARYA PILIHAN": "FEATURED PIECES", "Satu motif, satu pemilik.": "One pattern, one owner.",
      "Lihat Katalog": "View Catalog", "Karya pilihan unggulan BJO Furface": "Featured pieces from BJO Furface",
      "Tutup popup karya pilihan": "Close featured pieces dialog",
      "Menu seluler": "Mobile menu", "Navigasi utama": "Main navigation", "Navigasi seluler": "Mobile navigation",
      "Kembali ke atas halaman": "Back to top", "Informasi singkat brand": "Brand highlights", "Beranda BJO Furface": "BJO Furface home",
      "Sorotan koleksi utama BJO Furface": "BJO Furface collection highlights", "Kontrol slide hero": "Hero slide controls", "Pilih slide": "Choose a slide",
      "Slide sebelumnya": "Previous slide", "Slide berikutnya": "Next slide", "Slide 1: Pemba Abstrack": "Slide 1: Pemba Abstrack",
      "Slide 2: Lucia Island New Natural": "Slide 2: Lucia Island New Natural", "Geser produk ke kiri": "Scroll products left",
      "Geser produk ke kanan": "Scroll products right", "Daftar produk pilihan": "Featured products", "Katalog Terverifikasi": "Verified Collection",
      "Pilihan Karya": "Featured Pieces", "Unggulan": "Featured", "Semua Karya": "All Pieces", "Semua": "All",
      "Tas Kayu": "Wooden Bags", "Jam Tangan": "Wristwatch", "Jam Dinding": "Wall Clock", "Jam & Jam Dinding": "Watches & Clocks", "Jam & Jam Dinding 3 Karya": "Watches & Clocks · 3 pieces",
      "category:Jam & Jam Dinding": "Watches & Clocks",
      "Peralatan Dapur": "Kitchenware", "Tas Kayu 2 Karya": "Wooden Bags · 2 pieces", "Peralatan Dapur 2 Karya": "Kitchenware · 2 pieces",
      "Koleksi BJO Furface": "The BJO Furface Collection", "Lihat detail": "View details", "Lihat seluruh katalog produk": "Explore the full collection",
      "Katalog Karya": "The Collection", "Koleksi Produk": "Our Collection", "Katalog Produk": "Product Collection",
      "Eksplorasi Kategori": "Explore by Category", "Berawal sejak 2018 di Desa Kemiri Barat, Batang, BJO Furface mengolah potongan limbah kayu jati menjadi karya fungsional yang membawa karakter serat alami berbeda untuk setiap pemiliknya.": "Founded in 2018 in Kemiri Barat, Batang, BJO Furface transforms reclaimed teak into functional pieces, each with a grain pattern as individual as its owner.",
      "Baca cerita lengkap kami": "Discover our story", "Filosofi Kriya": "Our Craft Philosophy", "Satu Potongan Kayu, Satu Karakter Utuh": "One Piece of Wood. One Distinctive Character.",
      "Setiap alur serat kayu jati dan aliran resin memiliki pola yang terbentuk secara alami selama pengerjaan manual oleh pengrajin lokal kami. Prinsip ini melahirkan identitas One Product For One Person pada setiap tas, jam, maupun perlengkapan saji yang dihasilkan.": "Every teak grain and resin flow develops its own pattern through the hands of our local artisans. This is the spirit behind One Product For One Person, found in every bag, timepiece, and serving piece we make.",
      "Pelajari Keunggulan": "Discover what sets us apart", "Di Balik Workshop": "Behind the Workshop", "Dari Limbah Jati Menjadi Karya": "From Teak Waste to One-of-a-Kind Craft",
      "Buka galeri dokumentasi": "Explore the gallery", "Seleksi bahan baku limbah kayu jati": "Selecting reclaimed teak", "Pemotongan & pembentukan pola dasar": "Cutting and shaping each piece",
      "Perakitan detail konstruksi produk": "Assembling each product", "Eksplorasi komposisi kayu & resin": "Exploring wood and resin", "Handmade": "Handcrafted",
      "Dikerjakan secara manual oleh pengrajin lokal di Subah, Batang.": "Made by hand by local artisans in Subah, Batang.", "Satu Produk Satu Motif": "One Product, One Pattern",
      "Alur serat jati dan resin tidak pernah berulang identik.": "No two teak grains and resin patterns are ever alike.", "Limbah Jati Berkelanjutan": "Giving Teak a Second Life",
      "Memanfaatkan potongan kayu jati menjadi kriya bernilai guna.": "Reclaimed teak offcuts become enduring, functional pieces.", "Sejak 2018": "Since 2018",
      "Didirikan oleh Bejo Prichatianto di Desa Kemiri Barat.": "Founded by Bejo Prichatianto in Kemiri Barat.", "Bantuan & Navigasi": "Explore BJO", "Official Store Shopee": "Official Shopee Store",
      "WhatsApp Admin": "WhatsApp Support", "Hak Cipta Dilindungi.": "All rights reserved.", "Katalog Resmi & Cerita Brand": "Official Collection & Brand Story",
      "Tentang BJO Furface": "About BJO Furface", "Menghidupkan Kembali Limbah Kayu Jati": "Giving Reclaimed Teak a New Life",
      "Didirikan pada tahun 2018 oleh Bejo Prichatianto di Desa Kemiri Barat, Kecamatan Subah, Kabupaten Batang, BJO Furface merancang tas kayu dan perlengkapan fungsional dari limbah kayu jati kawasan Alas Roban. Nama BJO berasal dari nama pemiliknya, Bejo, sedangkan Furface berasal dari kata furnitur dan face.": "Founded in 2018 by Bejo Prichatianto in Kemiri Barat, Subah, Batang, BJO Furface creates wooden bags and functional pieces from reclaimed teak sourced near Alas Roban. BJO comes from its owner’s name, Bejo; Furface combines the words “furniture” and “face.”",
      "Akar Kriya di Kemiri Barat": "Rooted in Kemiri Barat", "Tahun Berdiri": "Established", "Pendiri": "Founder", "Lokasi Workshop": "Workshop Location", "Material Utama": "Main Materials",
      "Komunitas": "Connect with Us", "Instagram @bjofurface": "Instagram @bjofurface", "Instagram @bjofurface_fashion (Fashion)": "Instagram @bjofurface_fashion (Fashion)",
      "Potongan limbah kayu jati dari kawasan Alas Roban menyimpan guratan serat, mata kayu, dan kontur alami yang tidak dapat direplikasi oleh mesin massal. Di workshop BJO Furface yang berlokasi di Desa Kemiri Barat, Subah, material tersebut dipilih dan diolah kembali menjadi ragam produk kriya seperti tas kayu, jam tangan, jam dinding, hingga peralatan saji dapur.": "Reclaimed teak from the Alas Roban area carries distinctive grain, knots, and natural contours that mass production cannot replicate. At the BJO Furface workshop in Kemiri Barat, Subah, these pieces are selected and shaped into wooden bags, watches, wall clocks, and serving pieces.",
      "Setiap perpaduan kayu jati dan resin menghasilkan pola visual yang berdiri sendiri untuk masing-masing unit yang selesai diproduksi.": "Each pairing of teak and resin creates a singular pattern for every finished piece.",
      "BJO Furface berawal dari limbah kayu jati di sekitar Alas Roban yang selama ini hanya dipakai sebagai kayu bakar. Limbah itu, terutama limbah akar, diolah kembali menjadi produk bernilai: karena setiap potongan kayu membawa guratan dan lekuk alami yang berbeda, tidak ada dua produk yang sama persis, sesuai dengan tagline BJO Furface, One Product For One Person.": "BJO Furface began with teak waste from around Alas Roban, material that had often been used only as firewood. The waste, especially root wood, is transformed into valued pieces. Every cut has its own natural grain and contours, so no two products are exactly alike, true to the BJO Furface tagline, One Product For One Person.",
      "Limbah kayu jati Alas Roban & resin": "Reclaimed Alas Roban teak and resin", "Alur Pengerjaan": "How It’s Made", "Garis Besar Proses Produksi": "Our Making Process",
      "Seleksi Bahan Baku": "Selecting the Wood", "Potong & Bentuk Pola": "Cutting and Shaping", "Rakit & Padu Resin": "Assembly and Resin Work", "Amplas & Finishing": "Sanding and Finishing",
      "Memilih potongan limbah kayu jati dengan karakter serat dan kepadatan yang sesuai untuk konstruksi produk.": "We select reclaimed teak pieces with the right grain and density for each design.",
      "Kayu dipotong sesuai ukuran pola tas, panel jam, maupun peralatan saji secara presisi di workshop.": "In the workshop, the wood is precisely cut to shape for bags, clock faces, and serving pieces.",
      "Komponen kayu dirakit bersama elemen resin dan perangkat pendukung hingga membentuk struktur utuh.": "Wood components are assembled with resin and fittings to form each finished piece.",
      "Permukaan diamplas bertahap dan dipoles hingga serat kayu jati serta kejernihan resin tampil optimal.": "Each surface is carefully sanded and polished to bring out the teak grain and the clarity of the resin.",
      "Tagline Resmi": "Our Signature", "Setiap karya membawa karakter motif yang hadir hanya satu kali untuk pemiliknya.": "Every piece carries a pattern that exists only once, made for its owner.", "Jelajahi Katalog Produk": "Explore the Collection",
      "Karakter Kriya": "The Character of Craft", "Keunggulan Karya": "What Sets Our Craft Apart", "Pilar Produksi": "Our Craft Principles", "Empat Pilar BJO Furface": "Four Principles of BJO Furface",
      "Nilai mendasar yang dijaga pada setiap tahapan pembuatan produk di workshop BJO Furface, Desa Kemiri Barat, Subah, Kabupaten Batang.": "The principles that guide every stage of making at the BJO Furface workshop in Kemiri Barat, Subah, Batang.",
      "Mengolah kembali potongan limbah kayu jati dari kawasan Alas Roban menjadi produk pakai dan dekoratif yang bernilai guna dalam jangka panjang.": "Reclaimed teak from the Alas Roban area is transformed into useful, decorative pieces made to be valued for years.",
      "Motif Tiap Produk Unik": "A Pattern All Its Own", "Arah serat alami kayu jati dan alur resin membentuk tampilan berbeda pada tiap unit, sejalan dengan prinsip One Product For One Person.": "The natural teak grain and resin flow make every piece distinct, true to our principle: One Product For One Person.",
      "Dibuat Manual oleh Pengrajin Lokal": "Made by Local Artisans", "Seluruh proses pemotongan, perakitan, pengamplasan, hingga finishing dikerjakan secara teliti di workshop Desa Kemiri Barat sejak 2018.": "Since 2018, every step, from cutting and assembly to sanding and finishing, has been carried out with care in our Kemiri Barat workshop.",
      "Layanan Custom Fleksibel": "Flexible Custom Orders", "Pemesanan custom ditangani langsung oleh pemilik. Warna tas dapat dipesan satuan tanpa minimal order, sedangkan bentuk atau model khusus mengikuti kuantitas tertentu.": "Custom orders are handled directly by the owner. Bag colors can be ordered one at a time with no minimum; custom shapes and styles require a minimum quantity.",
      "Perpaduan Serat Kayu & Resin": "Where Teak Grain Meets Resin", "Penggabungan material limbah kayu jati dengan elemen resin memungkinkan terciptanya kontras tekstur antara kehangatan serat kayu alami dan kejernihan lapisan resin pada peralatan saji, jam dinding, maupun jam tangan.": "Pairing reclaimed teak with resin brings together the warmth of natural wood grain and the clarity of resin across serving pieces, wall clocks, and watches.",
      "Lihat seluruh produk di katalog →": "View the full collection →", "Arsip Visual": "Visual Journal", "Galeri Karya & Workshop": "Pieces & Workshop",
      "Dokumentasi eksplorasi kayu jati dan resin, detail sudut produk, hingga suasana pengerjaan dan ruang pamer BJO Furface di Kemiri Barat. Klik foto mana saja untuk memperbesar.": "A closer look at teak and resin, product details, and daily life in the BJO Furface workshop and showroom in Kemiri Barat. Select any photo to enlarge it.",
      "Karya & Detail": "Pieces & Details", "Workshop & Showroom": "Workshop & Showroom", "Proses Produksi": "Making Process", "Filter kategori galeri": "Filter gallery by category",
      "Karya Peta Kepulauan Indonesia, Kayu Jati & Resin": "Indonesian Archipelago, Teak and Resin", "Lukisan Resin Ombak, Eksplorasi Kayu & Resin": "Resin Wave Art, Wood and Resin Study", "Close-up Tekstur Resin & Serat Jati": "Resin Texture and Teak Grain, Close-up",
      "Interior Workshop BJO Furface, Kemiri Barat": "Inside the BJO Furface Workshop, Kemiri Barat", "Display Showroom BJO Furface (1)": "BJO Furface Showroom Display (1)", "Display Showroom BJO Furface (2)": "BJO Furface Showroom Display (2)",
      "Penampan Island, Detail Sudut 2": "Penampan Island, Detail, Angle 2", "Penampan Island, Detail Sudut 3": "Penampan Island, Detail, Angle 3", "Penampan Island, Detail Sudut 4": "Penampan Island, Detail, Angle 4", "Penampan Island, Detail Sudut 5": "Penampan Island, Detail, Angle 5",
      "Wooden Watch (Silver), Detail Dial": "Wooden Watch (Silver), Dial Detail", "Wooden Watch (Silver), Detail Strap": "Wooden Watch (Silver), Strap Detail", "Wooden Watch (Silver), Detail Sudut 5": "Wooden Watch (Silver), Detail, Angle 5",
      "Proses Produksi, Bahan Baku Limbah Jati": "Making Process, Reclaimed Teak", "Proses Produksi, Pemotongan Kayu": "Making Process, Cutting the Wood", "Proses Produksi, Perakitan Komponen": "Making Process, Assembling the Components", "Proses Produksi, Poles & Finishing": "Making Process, Polishing and Finishing",
      "Perbesar foto Karya Peta Kepulauan Indonesia dari Kayu Jati dan Resin": "Enlarge photo of the teak and resin Indonesian Archipelago piece", "Perbesar foto Lukisan Resin Ombak pada Kayu Jati": "Enlarge photo of resin wave art on teak", "Perbesar foto Close-up Tekstur Resin dan Kayu Jati": "Enlarge close-up of resin texture and teak grain", "Perbesar foto Interior Workshop BJO Furface": "Enlarge photo of the BJO Furface workshop interior", "Perbesar foto Display Showroom BJO Furface": "Enlarge photo of the BJO Furface showroom", "Perbesar foto Sudut Display Showroom BJO Furface": "Enlarge photo of another BJO Furface showroom angle", "Perbesar foto Detail Penampan Island Tampak Samping": "Enlarge side detail of Penampan Island", "Perbesar foto Detail Penampan Island Tampak Atas": "Enlarge top detail of Penampan Island", "Perbesar foto Detail Pegangan dan Tepian Penampan Island": "Enlarge handle and edge detail of Penampan Island", "Perbesar foto Detail Finishing Penampan Island": "Enlarge Penampan Island finishing detail", "Perbesar foto Detail Dial Wooden Watch Silver": "Enlarge Wooden Watch Silver dial detail", "Perbesar foto Detail Strap Kayu Wooden Watch Silver": "Enlarge Wooden Watch Silver wooden strap detail", "Perbesar foto Tampilan Keseluruhan Wooden Watch Silver": "Enlarge full view of Wooden Watch Silver", "Perbesar foto Bahan Baku Limbah Kayu Jati": "Enlarge photo of reclaimed teak", "Perbesar foto Pemotongan Bahan Kayu Jati": "Enlarge photo of teak being cut", "Perbesar foto Perakitan Komponen Kerajinan": "Enlarge photo of craft components being assembled", "Perbesar foto Proses Poles Akhir Produk": "Enlarge photo of the final polishing process",
      "Tutup tampilan foto": "Close photo viewer", "Foto sebelumnya": "Previous photo", "Foto berikutnya": "Next photo", "Hubungi Kami": "Get in Touch", "Kontak & Workshop": "Contact & Workshop", "Informasi Resmi": "Contact Information", "Alamat Workshop": "Workshop Address", "Jam Operasional": "Opening Hours", "Kanal Resmi & Marketplace": "Official Channels & Marketplace", "Instagram Utama: @bjofurface": "Main Instagram: @bjofurface", "Instagram Fashion: @bjofurface_fashion": "Fashion Instagram: @bjofurface_fashion", "Chat Langsung via WhatsApp": "Chat with us on WhatsApp",
      "Senin–Sabtu: 08.00–16.00": "Monday–Saturday: 8:00 am–4:00 pm", "Minggu: Libur": "Sunday: Closed",
      "Kirim Pesan ke WhatsApp": "Message us on WhatsApp", "Nama Anda": "Your Name", "Pesan / Pertanyaan": "Message / Question", "Lanjutkan ke WhatsApp": "Continue to WhatsApp", "Masukkan nama Anda": "Enter your name",
      "Contoh: Halo, saya ingin menanyakan stok motif Pemba Abstrack atau Penampan Island ukuran M.": "Example: Hello, is the Pemba Abstrack pattern or the medium Penampan Island tray available?",
      "Terima kasih telah menghubungi BJO Furface. Silakan beritahu apa yang dapat kami bantu. 😊 Pesan Anda akan dilanjutkan ke WhatsApp.": "Thank you for contacting BJO Furface. Please tell us how we can help. 😊 Your message will continue in WhatsApp.",
      "Silakan hubungi admin BJO Furface untuk menanyakan ketersediaan motif kayu jati, detail ukuran produk, maupun kunjungan ke workshop kami di Batang.": "Contact the BJO Furface team to ask about teak patterns, product dimensions, or a visit to our workshop in Batang.",
      "BJO Furface / Batang, Indonesia": "BJO Furface / Batang, Indonesia", "Tak ada dua": "No two pieces", "yang serupa.": "are ever alike.",
      "Limbah jati, resin, dan tangan pengrajin lokal menjadi karya yang hanya punya satu pemilik.": "Reclaimed teak, resin, and local craftsmanship come together in a piece made for one owner.",
      "Jelajahi karya": "Explore the pieces", "Koleksi Karya Utama BJO Furface": "BJO Furface collection highlights",
      "Instagram Utama: @bjofurface": "Main Instagram: @bjofurface", "Instagram Fashion: @bjofurface_fashion": "Fashion Instagram: @bjofurface_fashion",
      "Official Store Shopee: shopee.co.id/bjofurface": "Official Shopee Store: shopee.co.id/bjofurface",
      "Foto produk": "Product photos", "Nama Anda": "Your Name", "Alamat Workshop": "Workshop Address", "Buka di Google Maps": "Open in Google Maps", "Kanal Resmi & Marketplace": "Official Channels & Marketplace",
      "Rangkaian produk kriya limbah kayu jati dan resin yang dikerjakan secara manual di Desa Kemiri Barat, Batang. Setiap unit membawa pola serat kayu yang berbeda.": "Handcrafted teak and resin pieces made in Kemiri Barat, Batang. Every piece carries a one-of-a-kind wood grain pattern.",
      "Filter berdasarkan kategori": "Filter by category", "Daftar dan filter produk": "Browse and filter products", "Urutkan:": "Sort by:", "Urutan Kurasi": "Curated order", "Harga: Terendah ke Tertinggi": "Price: Low to High", "Harga: Tertinggi ke Terendah": "Price: High to Low", "Nama: A – Z": "Name: A–Z",
      "Menampilkan 7 produk": "Showing 7 products", "Harga dan ketersediaan dapat berubah. Silakan konfirmasi melalui WhatsApp.": "Prices and availability may change. Please confirm via WhatsApp.", "Filter dan pengurutan memerlukan JavaScript. Semua produk tetap tercantum di atas.": "Filtering and sorting require JavaScript. All products are listed above.",
      "Bahan": "Materials", "Ukuran": "Dimensions", "Setiap karya memiliki alur serat dan komposisi resin yang khas. Konfirmasi harga dan ketersediaan melalui WhatsApp.": "Every piece has its own grain and resin composition. Please confirm price and availability via WhatsApp.", "Pesan via WhatsApp": "Order on WhatsApp", "Lihat di Shopee": "Shop on Shopee", "Tampilkan foto": "Show photo", "dari": "of",
      "Halo BJO Furface, saya ingin menanyakan karya pilihan.": "Hello BJO Furface, I’d like to ask about your featured pieces.",
      "Lihat eksplorasi di galeri": "Explore the gallery", "Mohon isi nama dan pesan Anda terlebih dahulu sebelum mengirim ke WhatsApp.": "Please enter your name and message before continuing to WhatsApp.",
      "Halo BJO Furface, saya ingin bertanya mengenai produk": "Hello BJO Furface, I’d like to ask about", "Halo BJO Furface, perkenalkan saya": "Hello BJO Furface, my name is",
      "Halo BJO Furface, saya ingin bertanya mengenai brand BJO Furface.": "Hello BJO Furface, I’d like to ask about the brand.", "Halo BJO Furface, saya ingin bertanya mengenai produk.": "Hello BJO Furface, I’d like to ask about your products.",
      "Halo BJO Furface, saya menghubungi dari website resmi.": "Hello BJO Furface, I’m contacting you from the official website.", "Halo BJO Furface, saya ingin bertanya tentang produk.": "Hello BJO Furface, I’d like to ask about your products.",
      "Halo BJO Furface, saya ingin bertanya mengenai katalog produk.": "Hello BJO Furface, I’d like to ask about the product collection.", "Halo BJO Furface, saya ingin bertanya mengenai koleksi produk.": "Hello BJO Furface, I’d like to ask about the collection.",
      "Halo BJO Furface, saya ingin bertanya mengenai karya di galeri.": "Hello BJO Furface, I’d like to ask about a piece in the gallery.", "Halo BJO Furface, saya ingin berkonsultasi mengenai produk.": "Hello BJO Furface, I’d like to discuss a product.",
      "Halo BJO Furface, saya ingin bertanya mengenai koleksi produk.": "Hello BJO Furface, I’d like to ask about the collection.", "Halo BJO Furface, saya ingin bertanya mengenai koleksi produk.": "Hello BJO Furface, I’d like to ask about the collection.",
      "product:Wooden Bags": "Wooden Bags", "product:Kitchenware": "Kitchenware", "product:Wall Clock": "Wall Clock", "product:Wristwatch": "Wristwatch", "badge:UNGGULAN": "FEATURED",
      "Pemba Abstrack.description": "A wooden bag celebrating individuality, harmonious imperfection, and freedom of expression through teak and resin. Made with reclaimed teak from the Alas Roban area, especially root wood, paired with resin; each piece has its own natural grain and contours, so no two are exactly alike.",
      "Lucia Island New Natural.description": "A wooden bag that pairs understated beauty with the character of natural grain and resin. Every arrangement of materials creates a different character. Made with reclaimed teak from the Alas Roban area, especially root wood, paired with resin; each piece has its own natural grain and contours, so no two are exactly alike.",
      "Telenan Island.description": "A kitchen essential where function meets artistry. Resin lines and teak grain create a distinctive composition in every piece. Made with reclaimed teak from the Alas Roban area, especially root wood, paired with resin; each piece has its own natural grain and contours, so no two are exactly alike.",
      "Penampan Island.description": "A serving tray combining practical use with a considered composition of resin and teak. Available in several sizes for different serving needs. Made with reclaimed teak from the Alas Roban area, especially root wood, paired with resin; each piece has its own natural grain and contours, so no two are exactly alike.",
      "Natural Island Wall Clock.description": "A functional wall clock shaped by the character of teak and resin. The grain, resin color, and time markers give every piece a distinctive look. Made with reclaimed teak from the Alas Roban area, especially root wood, paired with resin; each piece has its own natural grain and contours, so no two are exactly alike.",
      "Wooden Watch (Gold).description": "A wooden watch that brings natural grain to an everyday accessory. Gold-tone accents complement the teak and resin. Made with reclaimed teak from the Alas Roban area, especially root wood, paired with resin; each piece has its own natural grain and contours, so no two are exactly alike.",
      "Wooden Watch (Silver).description": "A wooden watch with resin and silver-tone accents. Natural materials and metal components come together in a functional accessory with a distinctive character. Made with reclaimed teak from the Alas Roban area, especially root wood, paired with resin; each piece has its own natural grain and contours, so no two are exactly alike.",
      "material:all": "Reclaimed Alas Roban teak and resin", "category:Tas Kayu": "Wooden Bags", "category:Peralatan Dapur": "Kitchenware", "category:Jam Dinding": "Wall Clock", "category:Jam Tangan": "Wristwatch",
      "BJO Furface: One Product For One Person | Kerajinan Limbah Kayu Jati": "BJO Furface: One Product For One Person | Reclaimed Teak Craft",
      "Tentang Kami | BJO Furface | Kriya Limbah Kayu Jati Batang": "About | BJO Furface | Reclaimed Teak Craft from Batang",
      "Katalog Produk | BJO Furface | Tas Kayu, Jam & Peralatan Dapur": "Products | BJO Furface | Wooden Bags, Watches & Kitchenware",
      "Keunggulan | BJO Furface | Kriya Limbah Kayu Jati": "Our Craft | BJO Furface | Reclaimed Teak",
      "Galeri | BJO Furface | Dokumentasi Karya, Workshop & Showroom": "Gallery | BJO Furface | Pieces, Workshop & Showroom",
      "Kontak & Lokasi | BJO Furface | Kemiri Barat, Subah, Batang": "Contact & Location | BJO Furface | Kemiri Barat, Subah, Batang",
      "Kisah BJO Furface sejak 2018 di Desa Kemiri Barat, Subah, Kabupaten Batang. Mengolah limbah kayu jati Alas Roban menjadi karya unik dengan prinsip One Product For One Person.": "Discover BJO Furface, founded in 2018 in Kemiri Barat, Batang. Reclaimed Alas Roban teak is shaped into one-of-a-kind pieces inspired by One Product For One Person.",
      "Katalog produk kriya limbah kayu jati dan resin BJO Furface. Tas kayu, jam tangan, jam dinding, dan peralatan dapur handmade dari Batang.": "Explore BJO Furface’s reclaimed teak and resin collection: handcrafted wooden bags, watches, wall clocks, and kitchenware from Batang.",
      "Galeri dokumentasi karya, workshop, dan showroom BJO Furface di Kemiri Barat, Batang.": "A visual journal of BJO Furface pieces, workshop, and showroom in Kemiri Barat, Batang.",
      "Hubungi BJO Furface melalui WhatsApp, Instagram, Shopee, atau kunjungi workshop kami di Desa Kemiri Barat, Kecamatan Subah, Kabupaten Batang.": "Contact BJO Furface on WhatsApp, Instagram, or Shopee, or visit our workshop in Kemiri Barat, Subah, Batang.",
      "Kriya BJO Furface dari limbah kayu jati Alas Roban: tas kayu handmade, jam, dan peralatan saji dengan karakter resin yang khas.": "BJO Furface crafts reclaimed Alas Roban teak into handcrafted wooden bags, timepieces, and serving pieces with distinctive resin details.",
      "BJO Furface adalah brand tas kayu dan kerajinan dari limbah kayu jati asal Desa Kemiri Barat, Subah, Kabupaten Batang sejak 2018. One Product For One Person.": "Since 2018, BJO Furface has crafted wooden bags and objects from reclaimed teak in Kemiri Barat, Batang. One Product For One Person.",
      "© 2026 BJO Furface. Hak Cipta Dilindungi.": "© 2026 BJO Furface. All rights reserved.",
      "Bahan baku potongan limbah kayu jati di workshop BJO Furface Desa Kemiri Barat": "Reclaimed teak offcuts at the BJO Furface workshop in Kemiri Barat",
      "Logo resmi BJO Furface lengkap dengan tagline One Product For One Person": "Official BJO Furface logo with the One Product For One Person tagline",
      "Logo tiga lingkaran BJO Furface": "BJO Furface three-circle mark", "Tas Pemba Abstrack dari kayu jati dan resin ungu": "Pemba Abstrack wooden bag in teak and purple resin",
      "Tas Lucia Island New Natural dari kayu jati": "Lucia Island New Natural wooden bag in teak", "Telenan Island dari kayu jati dan resin": "Telenan Island teak and resin board",
      "Penampan Island dari kayu jati dan resin biru": "Penampan Island teak and blue resin serving tray", "Natural Island Wall Clock dari kayu jati dan resin": "Natural Island Wall Clock in teak and resin",
      "Jam tangan kayu Wooden Watch varian Gold": "Wooden Watch in Gold", "Jam tangan kayu Wooden Watch varian Silver": "Wooden Watch in Silver",
      "Sorotan eksplorasi karya kayu jati dan resin": "A closer look at teak and resin craftsmanship", "Karya peta kepulauan Indonesia dari perpaduan limbah kayu jati dan resin buatan BJO Furface": "Indonesian Archipelago artwork made by BJO Furface from reclaimed teak and resin",
      "Foto produk": "Product photos", "Pilih foto produk": "Choose a product photo", "Foto produk sebelumnya": "Previous product photo", "Foto produk berikutnya": "Next product photo",
      "Detail motif resin dan serat kayu pada tas Pemba Abstrack": "Resin pattern and wood grain detail on the Pemba Abstrack bag",
      "Lucia Island New Natural tampak samping dengan rantai metal": "Lucia Island New Natural side view with metal chain",
      "Telenan Island tampak utuh dengan alur resin biru": "Full view of Telenan Island with blue resin detail",
      "Penampan Island dari sudut berbeda dengan detail kayu dan resin": "Penampan Island from another angle, showing its wood and resin detail",
      "Tampilkan foto": "Show photo", "Koleksi BJO Furface": "The BJO Furface Collection",
      "Kalimat dalam bahasa Indonesia": "Indonesian",
      "Bahan bakunya limbah kayu jati Alas Roban dan resin": "Made from reclaimed Alas Roban teak and resin", "Tampilkan foto 1 dari 5": "Show photo 1 of 5",
      "Sorotan eksplorasi karya kayu jati dan resin": "A closer look at teak and resin craftsmanship",
      "Karya peta kepulauan Indonesia dari perpaduan limbah kayu jati dan resin buatan BJO Furface": "Indonesian Archipelago artwork made by BJO Furface from reclaimed teak and resin",
      "Eksplorasi Kriya": "Craft Exploration", "Setiap alur serat kayu jati dan resin menghasilkan komposisi motif alami yang tidak identik satu sama lain.": "Every teak grain and resin flow creates a naturally distinct composition.",
      "Tampilkan foto 1 dari 4": "Show photo 1 of 4", "Tampilkan foto 2 dari 4": "Show photo 2 of 4", "Tampilkan foto 3 dari 4": "Show photo 3 of 4", "Tampilkan foto 4 dari 4": "Show photo 4 of 4",
      "Tampilkan foto 2 dari 5": "Show photo 2 of 5", "Tampilkan foto 3 dari 5": "Show photo 3 of 5", "Tampilkan foto 4 dari 5": "Show photo 4 of 5", "Tampilkan foto 5 dari 5": "Show photo 5 of 5",
      "★ 4.8 di Shopee": "★ 4.8 on Shopee", "Karya mulai Rp299.000.": "Pieces from Rp299,000.", "Motif hanya satu, tidak akan sama lagi.": "Only one of this pattern exists.",
      "Best Price, Best Product": "Best Price, Best Product", "BJO dalam Angka": "BJO in Numbers",
      "2018": "2018", "±60": "±60", "2": "2", "±25": "±25", "800–1.000": "800–1,000",
      "Sejak": "Since", "Gerai": "Outlets", "Negara ekspor: Singapura & Turki": "Export countries: Singapore & Turkey", "Tim": "Team members", "Tas per bulan": "Bags per month",
      "Cara Memesan": "How to Order", "Pilih produk di katalog.": "Choose a product in the catalog.",
      "Klik “Pesan via WhatsApp” atau buka Shopee.": "Tap “Order via WhatsApp” or open Shopee.",
      "Konfirmasi pesanan dengan admin.": "Confirm your order with the admin.",
      "Pertanyaan yang Sering Diajukan": "Frequently Asked Questions",
      "Apakah tiap produk benar-benar berbeda?": "Is every product truly different?",
      "Ya. Motif serat kayu jati dan resinnya tidak pernah berulang identik, sesuai tagline One Product For One Person.": "Yes. The teak wood grain and resin pattern never repeat identically, in line with the One Product For One Person tagline.",
      "Apakah bisa pesan custom?": "Can I order a custom product?",
      "Bisa, minimal sekitar 20 pcs. Detailnya dikonfirmasi lewat WhatsApp.": "Yes, with a minimum of around 20 pieces. Details are confirmed via WhatsApp.",
      "Terbuat dari apa?": "What is it made of?", "Limbah kayu jati Alas Roban dan resin.": "Teak wood waste from Alas Roban and resin.",
      "Di mana bisa membeli?": "Where can I buy?", "Lihat dulu di Instagram @bjofurface, lalu lanjut ke WhatsApp atau Shopee.": "Start on Instagram @bjofurface, then continue via WhatsApp or Shopee.",
      "Bagikan": "Share", "Bagikan produk {product}: {url}": "Share {product}: {url}"
    }
  };
  Object.keys(I18N.en).forEach((key) => { I18N.id[key] = key; });
  Object.assign(I18N.id, {
    "category:Tas Kayu": "Tas Kayu", "category:Peralatan Dapur": "Peralatan Dapur", "category:Jam Dinding": "Jam Dinding", "category:Jam Tangan": "Jam Tangan", "category:Jam & Jam Dinding": "Jam & Jam Dinding",
    "Pemba Abstrack.description": "Tas kayu yang merayakan keunikan, ketidaksempurnaan yang harmonis, dan kebebasan berekspresi melalui perpaduan kayu jati dan resin. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
    "Lucia Island New Natural.description": "Tas kayu yang memadukan keindahan sederhana dengan keunikan serat alami dan resin. Setiap susunan material membentuk karakter yang berbeda. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
    "Telenan Island.description": "Perpaduan fungsi dan seni dalam satu peralatan dapur. Garis resin dan serat kayu jati membentuk komposisi yang khas pada setiap karya. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
    "Penampan Island.description": "Penampan saji yang memadukan fungsi dengan komposisi resin dan kayu jati. Tersedia dalam beberapa ukuran untuk kebutuhan penyajian yang berbeda. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
    "Natural Island Wall Clock.description": "Jam dinding fungsional dengan karakter kayu jati dan resin. Bentuk serat, warna resin, dan penanda waktu memberi tiap karya tampilan yang khas. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
    "Wooden Watch (Gold).description": "Jam tangan kayu yang membawa karakter serat alami ke dalam aksesori sehari-hari. Aksen warna gold melengkapi perpaduan kayu jati dan resin. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
    "Wooden Watch (Silver).description": "Jam tangan kayu dengan resin dan aksen silver. Perpaduan bahan alami dan komponen metal menghadirkan aksesori fungsional dengan karakter khas. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
    "material:all": "Limbah kayu jati Alas Roban dan resin"
  });
  let currentLanguage = "id";
  const translatedTextKeys = new WeakMap();

  function translation(key) {
    return I18N[currentLanguage][key] || key;
  }

  function setLanguage(language) {
    currentLanguage = language === "en" ? "en" : "id";
    document.documentElement.lang = currentLanguage;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.id === "catalog-status") continue;
      const rawText = node.nodeValue;
      const key = translatedTextKeys.get(node) || node.parentElement?.dataset.i18n || rawText.trim().replace(/\s+/g, " ");
      if (!key || !I18N.en[key]) continue;
      translatedTextKeys.set(node, key);
      if (node.parentElement.childNodes.length === 1) node.parentElement.dataset.i18n = key;
      const leading = rawText.match(/^\s*/)?.[0] || "";
      const trailing = rawText.match(/\s*$/)?.[0] || "";
      node.nodeValue = `${leading}${currentLanguage === "en" ? I18N.en[key] : key}${trailing}`;
    }
    document.querySelectorAll("[aria-label], [placeholder], img[alt], title, option").forEach((el) => {
      ["aria-label", "placeholder", "alt"].forEach((attr) => {
        const storageKey = `i18n${attr.replace(/(^|-)([a-z])/g, (_, _dash, letter) => letter.toUpperCase())}`;
        const key = el.dataset[storageKey] || el.getAttribute(attr);
        if (key && I18N.en[key]) { el.dataset[storageKey] = key; el.setAttribute(attr, translation(key)); }
      });
    });
    document.querySelectorAll(".language-switch").forEach((button) => {
      button.textContent = currentLanguage === "en" ? "EN  /  ID" : "ID  /  EN";
      button.setAttribute("aria-label", currentLanguage === "en" ? "Switch to Indonesian" : "Switch to English");
    });
    document.querySelectorAll(".announcement-text").forEach((el) => {
      const key = el.dataset.i18n || el.textContent.trim();
      if (I18N.en[key]) el.textContent = currentLanguage === "en" ? I18N.en[key] : key;
    });
    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((el) => {
      const key = el.dataset.i18n || el.textContent.trim();
      if (I18N.en[key]) { el.dataset.i18n = key; el.textContent = currentLanguage === "en" ? I18N.en[key] : key; }
    });
    document.querySelectorAll("[data-category-filter]").forEach((el) => {
      const category = el.dataset.i18nCategory || el.dataset.categoryFilter;
      el.dataset.i18nCategory = category;
      const key = category === "Semua" ? "Semua" : `category:${category}`;
      el.textContent = translation(key);
    });
    document.querySelectorAll(".product-badge").forEach((el) => {
      if (el.textContent.trim() === "Unggulan" || el.textContent.trim() === "Featured") el.textContent = currentLanguage === "en" ? "Featured" : "Unggulan";
    });
    document.querySelectorAll(".product-detail-dialog").forEach((dialog) => {
      const productId = dialog.dataset.productId;
      const product = PRODUCTS.find((item) => item.id === productId);
      if (!product) return;
      dialog.querySelector("#product-detail-category").textContent = translation(`category:${product.category}`);
      dialog.querySelector("#product-detail-description").textContent = translation(`${product.name}.description`);
      dialog.querySelector("#product-detail-material").textContent = translation("material:all");
      dialog.querySelector(".product-detail-note").textContent = translation("Setiap karya memiliki alur serat dan komposisi resin yang khas. Konfirmasi harga dan ketersediaan melalui WhatsApp.");
    });
    const titleKey = document.documentElement.dataset.i18nTitle || document.title;
    if (I18N.en[titleKey]) { document.documentElement.dataset.i18nTitle = titleKey; document.title = translation(titleKey); }
    document.querySelectorAll("meta[name='description']").forEach((el) => {
      const key = el.dataset.i18n || el.content;
      if (I18N.en[key]) { el.dataset.i18n = key; el.content = translation(key); }
    });
    document.querySelectorAll("a[href*='wa.me']").forEach((el) => {
      const url = new URL(el.href);
      const source = el.dataset.i18nWhatsapp || url.searchParams.get("text");
      if (source && I18N.en[source]) {
        el.dataset.i18nWhatsapp = source;
        url.searchParams.set("text", translation(source));
        el.href = url.toString();
      }
    });
    localStorage.setItem("bjo-language", currentLanguage);
    window.dispatchEvent(new CustomEvent("bjo:languagechange", { detail: { language: currentLanguage } }));
  }

  function initLanguageSwitch() {
    const headerActions = document.querySelector(".header-actions");
    const drawerFooter = document.querySelector(".mobile-drawer-footer");
    [headerActions, drawerFooter].forEach((container) => {
      if (!container || container.querySelector(".language-switch")) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "language-switch" + (container === headerActions ? " language-switch-header" : " language-switch-drawer");
      button.addEventListener("click", () => {
        setLanguage(currentLanguage === "id" ? "en" : "id");
        button.blur();
      });
      if (container === headerActions) {
        container.insertBefore(button, container.querySelector(".nav-toggle"));
      } else {
        container.appendChild(button);
      }
    });
    setLanguage(localStorage.getItem("bjo-language") || "id");
  }

  /* HARGA SEMENTARA DARI KKI, KONFIRMASI ADMIN */
  const PRODUCTS = [
    {
      id: "pemba-abstrack",
      name: "Pemba Abstrack",
      category: "Tas Kayu",
      filterGroup: "Tas Kayu",
      price: 2399000,
      priceFormatted: "Rp2.399.000",
      image: "assets/img/pemba-abstrack.jpg",
      alt: "Tas kayu Pemba Abstrack karya BJO Furface berbahan limbah kayu jati dengan motif abstrak alami",
      hoverImage: "assets/img/pemba-abstrack-2.jpeg",
      hoverAlt: "Detail motif resin dan serat kayu pada tas Pemba Abstrack",
      gallery: [
        { src: "assets/img/pemba-abstrack.jpg", alt: "Tas Pemba Abstrack tampak depan dengan resin ungu dan serat jati" },
        { src: "assets/img/pemba-abstrack-2.jpeg", alt: "Detail resin ungu dan emblem pada tas Pemba Abstrack" },
        { src: "assets/img/pemba-abstrack-3.jpeg", alt: "Detail pegangan kayu pada tas Pemba Abstrack" },
        { src: "assets/img/pemba-abstrack-4.jpeg", alt: "Tampak bagian dalam dan label tas Pemba Abstrack" },
        { src: "assets/img/pemba-abstrack-5.jpeg", alt: "Detail pengunci dan pegangan tas Pemba Abstrack" }
      ],
      description: "Tas kayu yang merayakan keunikan, ketidaksempurnaan yang harmonis, dan kebebasan berekspresi melalui perpaduan kayu jati dan resin. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
      material: "Limbah kayu jati Alas Roban dan resin",
      dimensions: "20 × 10",
      featured: true,
      badge: "UNGGULAN"
    },
    {
      id: "lucia-island-new-natural",
      name: "Lucia Island New Natural",
      category: "Tas Kayu",
      filterGroup: "Tas Kayu",
      price: 2399000,
      priceFormatted: "Rp2.399.000",
      image: "assets/img/lucia-island-new-natural.jpg",
      alt: "Tas kayu Lucia Island New Natural karya BJO Furface dengan tampilan serat alami kayu jati",
      hoverImage: "assets/img/lucia-island-new-natural-4.jpeg",
      hoverAlt: "Lucia Island New Natural tampak samping dengan rantai metal",
      gallery: [
        { src: "assets/img/lucia-island-new-natural.jpg", alt: "Tas Lucia Island New Natural tampak depan" },
        { src: "assets/img/lucia-island-new-natural-2.jpeg", alt: "Detail serat kayu pada bagian depan tas Lucia Island" },
        { src: "assets/img/lucia-island-new-natural-3.jpeg", alt: "Detail lapisan bagian dalam tas Lucia Island" },
        { src: "assets/img/lucia-island-new-natural-4.jpeg", alt: "Tas Lucia Island dengan rantai metal tampak utuh" },
        { src: "assets/img/lucia-island-new-natural-5.jpeg", alt: "Tampak samping tas Lucia Island dan label BJO Furface" }
      ],
      description: "Tas kayu yang memadukan keindahan sederhana dengan keunikan serat alami dan resin. Setiap susunan material membentuk karakter yang berbeda. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
      material: "Limbah kayu jati Alas Roban dan resin",
      dimensions: "20 × 10",
      featured: true,
      badge: "UNGGULAN"
    },
    {
      id: "telenan-island",
      name: "Telenan Island",
      category: "Peralatan Dapur",
      filterGroup: "Peralatan Dapur",
      price: 299000,
      priceFormatted: "Rp299.000",
      image: "assets/img/telenan-island.jpg",
      alt: "Telenan Island BJO Furface berbahan kayu jati dan resin untuk peralatan dapur",
      hoverImage: "assets/img/telenan-island-4.jpeg",
      hoverAlt: "Telenan Island tampak utuh dengan alur resin biru",
      gallery: [
        { src: "assets/img/telenan-island.jpg", alt: "Telenan Island tampak depan dari kayu jati dan resin" },
        { src: "assets/img/telenan-island-2.jpeg", alt: "Detail ujung telenan Island dan alur resin biru" },
        { src: "assets/img/telenan-island-3.jpeg", alt: "Detail pegangan telenan Island" },
        { src: "assets/img/telenan-island-4.jpeg", alt: "Telenan Island tampak utuh dengan pola kayu dan resin" }
      ],
      description: "Perpaduan fungsi dan seni dalam satu peralatan dapur. Garis resin dan serat kayu jati membentuk komposisi yang khas pada setiap karya. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
      material: "Limbah kayu jati Alas Roban dan resin",
      dimensions: "30 × 19",
      featured: false,
      badge: null
    },
    {
      id: "penampan-island",
      name: "Penampan Island",
      category: "Peralatan Dapur",
      filterGroup: "Peralatan Dapur",
      price: 599000,
      priceFormatted: "Rp599.000",
      image: "assets/img/penampan-island-1.jpg",
      alt: "Penampan Island BJO Furface berbahan limbah kayu jati dan resin dengan motif kepulauan",
      hoverImage: "assets/img/penampan-island-2.jpg",
      hoverAlt: "Penampan Island dari sudut berbeda dengan detail kayu dan resin",
      gallery: [
        { src: "assets/img/penampan-island-1.jpg", alt: "Penampan Island tampak atas dengan resin biru dan kayu jati" },
        { src: "assets/img/penampan-island-2.jpg", alt: "Penampan Island dari sudut berbeda" },
        { src: "assets/img/penampan-island-3.jpg", alt: "Detail komposisi resin biru pada Penampan Island" },
        { src: "assets/img/penampan-island-4.jpg", alt: "Detail sisi dan konstruksi Penampan Island" },
        { src: "assets/img/penampan-island-5.jpg", alt: "Tampak sisi Penampan Island dengan detail resin" }
      ],
      description: "Penampan saji yang memadukan fungsi dengan komposisi resin dan kayu jati. Tersedia dalam beberapa ukuran untuk kebutuhan penyajian yang berbeda. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
      material: "Limbah kayu jati Alas Roban dan resin",
      dimensions: "S 32,5 x 20 x 5,5 cm / M 37 x 23 x 5,5 cm / L 48,5 x 26 x 5,5 cm",
      featured: false,
      badge: null
    },
    {
      id: "natural-island-wall-clock",
      name: "Natural Island Wall Clock",
      category: "Jam Dinding",
      filterGroup: "Jam & Jam Dinding",
      price: 499000,
      priceFormatted: "Rp499.000",
      image: "assets/img/natural-island-wall-clock.jpg",
      alt: "Natural Island Wall Clock jam dinding kayu jati dan resin karya BJO Furface",
      hoverImage: "assets/img/natural-island-wall-clock-3.jpeg",
      hoverAlt: "Detail dial Natural Island Wall Clock dari kayu dan resin",
      gallery: [
        { src: "assets/img/natural-island-wall-clock.jpg", alt: "Natural Island Wall Clock tampak depan" },
        { src: "assets/img/natural-island-wall-clock-2.jpeg", alt: "Jam dinding BJO Furface tampak penuh" },
        { src: "assets/img/natural-island-wall-clock-3.jpeg", alt: "Detail jarum dan serat kayu pada jam dinding" },
        { src: "assets/img/natural-island-wall-clock-4.jpeg", alt: "Close-up perpaduan resin dan kayu pada dial jam" }
      ],
      description: "Jam dinding fungsional dengan karakter kayu jati dan resin. Bentuk serat, warna resin, dan penanda waktu memberi tiap karya tampilan yang khas. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
      material: "Limbah kayu jati Alas Roban dan resin",
      dimensions: "30 × 30; pilihan diameter 20, 25, dan 30 cm",
      featured: false,
      badge: null
    },
    {
      id: "wooden-watch-gold",
      name: "Wooden Watch (Gold)",
      category: "Jam Tangan",
      filterGroup: "Jam & Jam Dinding",
      price: 999000,
      priceFormatted: "Rp999.000",
      image: "assets/img/wooden-watch-gold.jpg",
      alt: "Jam tangan kayu Wooden Watch varian Gold berbahan limbah kayu jati dan resin",
      hoverImage: "assets/img/wooden-watch-gold-3.jpeg",
      hoverAlt: "Wooden Watch Gold bersama kotak penyimpanannya",
      gallery: [
        { src: "assets/img/wooden-watch-gold.jpg", alt: "Wooden Watch Gold tampak depan" },
        { src: "assets/img/wooden-watch-gold-2.jpeg", alt: "Wooden Watch Gold tampak utuh" },
        { src: "assets/img/wooden-watch-gold-3.jpeg", alt: "Wooden Watch Gold dengan kotak penyimpanan" },
        { src: "assets/img/wooden-watch-gold-4.jpeg", alt: "Detail dial dan strap Wooden Watch Gold" },
        { src: "assets/img/wooden-watch-gold-5.jpeg", alt: "Detail kayu dan pengunci Wooden Watch Gold" }
      ],
      description: "Jam tangan kayu yang membawa karakter serat alami ke dalam aksesori sehari-hari. Aksen warna gold melengkapi perpaduan kayu jati dan resin. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
      material: "Limbah kayu jati Alas Roban dan resin",
      dimensions: "4,2 × 4,2",
      featured: false,
      badge: null
    },
    {
      id: "wooden-watch-silver",
      name: "Wooden Watch (Silver)",
      category: "Jam Tangan",
      filterGroup: "Jam & Jam Dinding",
      price: 999000,
      priceFormatted: "Rp999.000",
      image: "assets/img/wooden-watch-silver-1.jpg",
      alt: "Jam tangan kayu Wooden Watch varian Silver tampak depan berbahan limbah kayu jati dan resin",
      hoverImage: "assets/img/wooden-watch-silver-2.jpg",
      hoverAlt: "Jam tangan kayu Wooden Watch varian Silver sudut kedua menampilkan detail strap kayu",
      gallery: [
        { src: "assets/img/wooden-watch-silver-1.jpg", alt: "Wooden Watch Silver tampak depan" },
        { src: "assets/img/wooden-watch-silver-2.jpg", alt: "Wooden Watch Silver dari sudut berbeda" },
        { src: "assets/img/wooden-watch-silver-3.jpg", alt: "Detail dial Wooden Watch Silver" },
        { src: "assets/img/wooden-watch-silver-4.jpg", alt: "Detail strap kayu Wooden Watch Silver" },
        { src: "assets/img/wooden-watch-silver-5.jpg", alt: "Detail pengunci dan konstruksi Wooden Watch Silver" }
      ],
      description: "Jam tangan kayu dengan resin dan aksen silver. Perpaduan bahan alami dan komponen metal menghadirkan aksesori fungsional dengan karakter khas. Bahan bakunya limbah kayu jati dari kawasan Alas Roban, terutama limbah akar, yang dipadukan dengan resin; guratan alaminya berbeda di setiap potongan, jadi tidak ada dua produk yang sama persis.",
      material: "Limbah kayu jati Alas Roban dan resin",
      dimensions: "4,2 × 4,2",
      featured: false,
      badge: null
    }
  ];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function buildWhatsAppProductUrl(product) {
    const text = currentLanguage === "en"
      ? `Hello BJO Furface, I’d like to ask about ${product.name} (${product.priceFormatted}).`
      : `Halo BJO Furface, saya ingin bertanya mengenai produk ${product.name} (${product.priceFormatted}).`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  function createProductCardElement(product) {
    const article = document.createElement("article");
    article.className = "product-card reveal" + (product.hoverImage ? " has-hover-img" : "");
    article.dataset.featured = String(Boolean(product.featured));

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "product-card-trigger";
    trigger.dataset.productDetail = product.id;
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-label", `${translation("Lihat detail")} ${product.name}`);

    const media = document.createElement("div");
    media.className = "product-media";

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-badge";
      badge.textContent = currentLanguage === "en" ? "FEATURED" : product.badge;
      media.appendChild(badge);
    }

    const primaryImg = document.createElement("img");
    primaryImg.src = product.image;
    primaryImg.alt = product.alt;
    primaryImg.className = "product-img product-img-primary";
    primaryImg.loading = "lazy";
    media.appendChild(primaryImg);

    if (product.hoverImage) {
      const hoverImg = document.createElement("img");
      hoverImg.src = product.hoverImage;
      hoverImg.alt = product.hoverAlt || product.alt;
      hoverImg.className = "product-img product-img-hover";
      hoverImg.loading = "lazy";
      media.appendChild(hoverImg);
    }

    const oneOfOnePin = document.createElement("span");
    oneOfOnePin.className = "product-one-of-one-pin";
    const pinImage = document.createElement("img");
    pinImage.src = "assets/img/pin-1-of-1.png";
    pinImage.alt = "1 of 1";
    pinImage.className = "product-one-of-one-pin__image";
    oneOfOnePin.appendChild(pinImage);
    media.appendChild(oneOfOnePin);

    trigger.appendChild(media);

    const info = document.createElement("div");
    info.className = "product-info";

    const cat = document.createElement("span");
    cat.className = "product-category-label";
    cat.textContent = translation(`category:${product.category}`);
    info.appendChild(cat);

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.name;
    info.appendChild(title);

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = product.priceFormatted;
    info.appendChild(price);

    const oneOfOneNote = document.createElement("p");
    oneOfOneNote.className = "product-one-of-one-note";
    oneOfOneNote.dataset.i18n = "Motif hanya satu, tidak akan sama lagi.";
    oneOfOneNote.textContent = translation(oneOfOneNote.dataset.i18n);
    info.appendChild(oneOfOneNote);

    const openCue = document.createElement("span");
    openCue.className = "product-card-cue";
    openCue.textContent = translation("Lihat detail");
    info.appendChild(openCue);

    trigger.appendChild(info);
    article.appendChild(trigger);
    return article;
  }

  /* 1. Announcement Bar Rotation */
  function initAnnouncementBar() {
    const items = document.querySelectorAll("[data-announcement]");
    if (items.length <= 1 || prefersReducedMotion) return;

    let current = 0;
    setInterval(() => {
      items[current].classList.remove("is-active");
      current = (current + 1) % items.length;
      items[current].classList.add("is-active");
    }, 4000);
  }

  /* 2. Header Scroll Behavior & Mobile Drawer */
  function initHeaderAndDrawer() {
    const header = document.getElementById("site-header");
    const backToTop = document.getElementById("back-to-top");
    const pageFile = window.location.pathname.split("/").pop() || "index.html";
    const resinVariantByPage = {
      "index.html": "4",
      "tentang.html": "blue",
      "produk.html": "5",
      "keunggulan.html": "3",
      "galeri.html": "6",
      "kontak.html": "7"
    };
    const resinAssetsByVariant = {
      blue: ["assets/img/resin-accent-top.png", "assets/img/resin-accent-bottom.png"],
      "3": ["assets/img/resin-accent-top-3.png", "assets/img/resin-accent-bottom-3.png"],
      "4": ["assets/img/resin-accent-top-4.png", "assets/img/resin-accent-bottom-4.png"],
      "5": ["assets/img/resin-accent-top-5.png", "assets/img/resin-accent-bottom-5.png"],
      "6": ["assets/img/resin-accent-top-6.png", "assets/img/resin-accent-bottom-6.png"],
      "7": ["assets/img/resin-accent-top-7.png", "assets/img/resin-accent-bottom-7.png"]
    };
    const resinArt = document.createElement("div");
    resinArt.className = "resin-scroll-art";
    resinArt.dataset.variant = resinVariantByPage[pageFile] || "blue";
    resinArt.setAttribute("aria-hidden", "true");
    ["top-right", "bottom-left"].forEach((corner) => {
      const shape = document.createElement("span");
      shape.className = `resin-scroll-art__shape resin-scroll-art__shape--${corner}`;
      resinArt.appendChild(shape);
    });
    document.body.appendChild(resinArt);

    Promise.all(resinAssetsByVariant[resinArt.dataset.variant].map((source) => {
      const image = new Image();
      image.fetchPriority = "high";
      image.src = source;
      return typeof image.decode === "function"
        ? image.decode().catch(() => undefined)
        : new Promise((resolve) => {
          if (image.complete) resolve();
          else {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          }
        });
    })).then(() => resinArt.classList.add("is-ready"));

    let previousY = window.scrollY;
    let activeResinDirection = 0;
    let directionProgress = 0;
    let resinFramePending = false;
    let resinTopGlowPlayed = false;
    let resinBottomGlowPlayed = false;

    function updateResinDirection() {
      resinFramePending = false;
      const y = window.scrollY;
      const delta = y - previousY;
      if (window.matchMedia("(max-width: 640px)").matches) {
        previousY = y;
        if (!delta) return;

        const direction = Math.sign(delta);
        if (direction === activeResinDirection) {
          directionProgress = 0;
          return;
        }

        directionProgress += delta;
        if (Math.abs(directionProgress) < 24) return;

        activeResinDirection = directionProgress > 0 ? 1 : -1;
        directionProgress = 0;
        resinArt.classList.toggle("is-scroll-down", activeResinDirection > 0);
        resinArt.classList.toggle("is-scroll-up", activeResinDirection < 0);

        if (activeResinDirection > 0 && !resinTopGlowPlayed) {
          resinArt.classList.add("is-glow-top");
          resinTopGlowPlayed = true;
        } else if (activeResinDirection < 0 && !resinBottomGlowPlayed) {
          resinArt.classList.add("is-glow-bottom");
          resinBottomGlowPlayed = true;
        }
        return;
      }

      if (Math.abs(delta) < 3) return;
      previousY = y;

      if (y < 12) {
        resinArt.classList.remove("is-scroll-down", "is-scroll-up");
        return;
      }

      resinArt.classList.toggle("is-scroll-down", delta > 0);
      resinArt.classList.toggle("is-scroll-up", delta < 0);

      if (delta > 0 && !resinTopGlowPlayed) {
        resinArt.classList.add("is-glow-top");
        resinTopGlowPlayed = true;
      } else if (delta < 0 && !resinBottomGlowPlayed) {
        resinArt.classList.add("is-glow-bottom");
        resinBottomGlowPlayed = true;
      }
    }

    function handleScroll() {
      const y = window.scrollY;
      if (header && header.classList.contains("is-transparent")) {
        if (y > 40) {
          header.classList.add("is-scrolled");
        } else {
          header.classList.remove("is-scrolled");
        }
      }
      if (backToTop) {
        if (y > 420) {
          backToTop.classList.add("is-visible");
        } else {
          backToTop.classList.remove("is-visible");
        }
      }
      if (!resinFramePending) {
        resinFramePending = true;
        requestAnimationFrame(updateResinDirection);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");

    if (!toggle || !drawer || !backdrop) return;

    function openDrawer() {
      toggle.setAttribute("aria-expanded", "true");
      drawer.setAttribute("aria-hidden", "false");
      drawer.classList.add("is-open");
      backdrop.hidden = false;
      requestAnimationFrame(() => backdrop.classList.add("is-open"));
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      toggle.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      setTimeout(() => {
        backdrop.hidden = true;
      }, 300);
      toggle.focus();
    }

    toggle.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* 3. Hero Carousel (Beranda) */
  function initHeroCarousel() {
    const slides = document.querySelectorAll("[data-hero-slide]");
    const dots = document.querySelectorAll("[data-hero-dot]");
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");

    if (slides.length === 0) return;

    let currentIndex = 0;
    let timer = null;

    function goToSlide(index) {
      const nextIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === nextIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach((dot, i) => {
        const active = i === nextIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
      currentIndex = nextIndex;
    }

    function startAutoplay() {
      if (prefersReducedMotion) return;
      stopAutoplay();
      timer = setInterval(() => goToSlide(currentIndex + 1), 5500);
    }

    function stopAutoplay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
        startAutoplay();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-hero-dot"));
        goToSlide(idx);
        startAutoplay();
      });
    });

    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      heroSection.addEventListener("mouseenter", stopAutoplay);
      heroSection.addEventListener("mouseleave", startAutoplay);
      heroSection.addEventListener("focusin", stopAutoplay);
      heroSection.addEventListener("focusout", startAutoplay);
    }

    startAutoplay();
  }

  /* 4. Beranda Featured Carousel + Tabs */
  function initFeaturedSection() {
    const track = document.getElementById("featured-track");
    if (!track) return;

    const tabs = document.querySelectorAll("[data-featured-tab]");
    const prevBtn = document.getElementById("featured-prev");
    const nextBtn = document.getElementById("featured-next");

    const orderedProducts = [
      ...PRODUCTS.filter((p) => p.featured),
      ...PRODUCTS.filter((p) => !p.featured)
    ];

    track.innerHTML = "";
    orderedProducts.forEach((product) => {
      track.appendChild(createProductCardElement(product));
    });
    track.querySelectorAll("img").forEach((image) => {
      image.draggable = false;
    });

    let snapRestoreTimer = null;
    let isProgrammaticScroll = false;
    let programmaticTimer = null;
    let activePointerId = null;
    let gestureStartX = 0;
    let gestureStartY = 0;
    let gestureStartScrollLeft = 0;
    let gestureAxis = null;
    let suppressCardClickUntil = 0;

    function resetFeaturedPointer() {
      activePointerId = null;
      gestureAxis = null;
      track.classList.remove("is-dragging");
    }

    track.addEventListener("pointerdown", (event) => {
      const useNativeTabletScroll = event.pointerType !== "mouse"
        && window.matchMedia("(min-width: 641px) and (pointer: coarse)").matches;
      if (useNativeTabletScroll) return;
      if (activePointerId !== null || (event.pointerType === "mouse" && event.button !== 0)) return;
      activePointerId = event.pointerId;
      gestureStartX = event.clientX;
      gestureStartY = event.clientY;
      gestureStartScrollLeft = track.scrollLeft;
      gestureAxis = null;
    });

    window.addEventListener("pointermove", (event) => {
      if (event.pointerId !== activePointerId) return;
      const deltaX = event.clientX - gestureStartX;
      const deltaY = event.clientY - gestureStartY;

      if (!gestureAxis && Math.max(Math.abs(deltaX), Math.abs(deltaY)) > 8) {
        gestureAxis = Math.abs(deltaX) > Math.abs(deltaY) ? "horizontal" : "vertical";
        if (gestureAxis === "horizontal") track.classList.add("is-dragging");
        else resetFeaturedPointer();
      }

      if (gestureAxis === "horizontal") {
        track.scrollLeft = gestureStartScrollLeft - deltaX;
      }
    }, { passive: true });

    window.addEventListener("pointerup", (event) => {
      if (event.pointerId !== activePointerId) return;
      if (gestureAxis === "horizontal") suppressCardClickUntil = Date.now() + 120;
      resetFeaturedPointer();
    });

    window.addEventListener("pointercancel", resetFeaturedPointer);

    track.addEventListener("click", (event) => {
      if (Date.now() < suppressCardClickUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    track.addEventListener("dragstart", (event) => event.preventDefault());

    function setActiveTabUI(mode) {
      tabs.forEach((tab) => {
        const isMatch = tab.getAttribute("data-featured-tab") === mode;
        tab.classList.toggle("is-active", isMatch);
        tab.setAttribute("aria-selected", String(isMatch));
      });
    }

    function scrollTrackTo(targetLeft) {
      if (prefersReducedMotion) {
        track.scrollLeft = targetLeft;
        return;
      }
      isProgrammaticScroll = true;
      track.style.scrollSnapType = "none";
      track.scrollTo({ left: targetLeft, behavior: "smooth" });

      clearTimeout(snapRestoreTimer);
      snapRestoreTimer = setTimeout(() => {
        track.style.scrollSnapType = "";
      }, 520);

      clearTimeout(programmaticTimer);
      programmaticTimer = setTimeout(() => {
        isProgrammaticScroll = false;
      }, 550);
    }

    function getNonFeaturedOffset() {
      const firstCard = track.firstElementChild;
      const firstNonFeatured = track.querySelector('[data-featured="false"]');
      if (!firstCard || !firstNonFeatured) return 0;
      return Math.max(0, firstNonFeatured.offsetLeft - firstCard.offsetLeft);
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.getAttribute("data-featured-tab");
        setActiveTabUI(mode);

        if (mode === "unggulan") {
          scrollTrackTo(0);
        } else {
          scrollTrackTo(getNonFeaturedOffset());
        }
      });
    });

    track.addEventListener("scroll", () => {
      if (isProgrammaticScroll) return;
      const threshold = getNonFeaturedOffset() * 0.6;
      if (threshold > 0 && track.scrollLeft >= threshold) {
        setActiveTabUI("semua");
      } else {
        setActiveTabUI("unggulan");
      }
    }, { passive: true });

    function getStepWidth() {
      const firstCard = track.firstElementChild;
      return firstCard ? firstCard.getBoundingClientRect().width + 28 : 340;
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -getStepWidth(), behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: getStepWidth(), behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    setActiveTabUI("unggulan");
  }

  /* 5. Produk Page Filter, Sort & Editorial Map Tile */
  function initProductCatalogPage() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    const filterBtns = document.querySelectorAll("[data-category-filter]");
    const sortSelect = document.getElementById("sort-select");
    const statusEl = document.getElementById("catalog-status");

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("kategori");
    const validCategories = ["Semua", "Tas Kayu", "Jam & Jam Dinding", "Peralatan Dapur"];

    let activeCategory = validCategories.includes(initialCat) ? initialCat : "Semua";
    let activeSort = "default";

    function syncFilterButtons() {
      filterBtns.forEach((btn) => {
        const match = btn.getAttribute("data-category-filter") === activeCategory;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", String(match));
      });
    }

    function createEditorialTile() {
      const tile = document.createElement("aside");
      tile.className = "editorial-grid-tile";
      tile.setAttribute("aria-label", translation("Sorotan eksplorasi karya kayu jati dan resin"));

      const media = document.createElement("div");
      media.className = "editorial-tile-media";
      const img = document.createElement("img");
      img.src = "assets/img/105609566.jpg";
      img.alt = translation("Karya peta kepulauan Indonesia dari perpaduan limbah kayu jati dan resin buatan BJO Furface");
      img.loading = "lazy";
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "editorial-tile-body";

      const eyebrow = document.createElement("span");
      eyebrow.className = "eyebrow-accent";
      eyebrow.textContent = translation("Eksplorasi Kriya");

      const heading = document.createElement("h2");
      heading.className = "editorial-tile-title";
      heading.textContent = "One Product For One Person";

      const desc = document.createElement("p");
      desc.className = "editorial-tile-desc";
      desc.textContent = translation("Setiap alur serat kayu jati dan resin menghasilkan komposisi motif alami yang tidak identik satu sama lain.");

      const link = document.createElement("a");
      link.href = "galeri.html";
      link.className = "text-link";
      link.textContent = translation("Lihat eksplorasi di galeri");

      body.appendChild(eyebrow);
      body.appendChild(heading);
      body.appendChild(desc);
      body.appendChild(link);

      tile.appendChild(media);
      tile.appendChild(body);
      return tile;
    }

    function renderCatalog() {
      let filtered = activeCategory === "Semua"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.filterGroup === activeCategory);

      if (activeSort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (activeSort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
      } else if (activeSort === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name, "id"));
      }

      grid.innerHTML = "";
      filtered.forEach((product) => {
        const card = createProductCardElement(product);
        card.classList.add("is-revealed");
        grid.appendChild(card);
      });

      if (filtered.length > 0) {
        grid.appendChild(createEditorialTile());
      }

      if (statusEl) {
        statusEl.textContent = currentLanguage === "en"
          ? `Showing ${filtered.length} products (${activeCategory === "Semua" ? translation("Semua") : translation(`category:${activeCategory}`)})`
          : `Menampilkan ${filtered.length} produk (${activeCategory})`;
      }
    }

    window.addEventListener("bjo:languagechange", renderCatalog);

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category-filter");
        syncFilterButtons();
        renderCatalog();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        activeSort = sortSelect.value;
        renderCatalog();
      });
    }

    syncFilterButtons();
    renderCatalog();
  }

  /* 6. Product detail dialog shared by home cards and the full catalog. */
  function initProductDetails() {
    const dialog = document.createElement("dialog");
    dialog.className = "product-detail-dialog";
    dialog.dataset.productId = "";
    dialog.id = "product-detail-dialog";
    dialog.setAttribute("aria-labelledby", "product-detail-title");
    dialog.innerHTML = `
      <div class="product-detail-shell">
        <button class="product-detail-close" type="button" data-detail-close aria-label="Tutup detail produk">×</button>
        <section class="product-detail-gallery" aria-label="Foto produk">
          <div class="product-detail-main-image">
            <img id="product-detail-image" src="" alt="">
            <button class="product-detail-arrow product-detail-prev" type="button" data-detail-prev aria-label="Foto sebelumnya"></button>
            <button class="product-detail-arrow product-detail-next" type="button" data-detail-next aria-label="Foto berikutnya"></button>
            <span class="product-detail-photo-count" id="product-detail-photo-count" aria-live="polite"></span>
          </div>
          <div class="product-detail-thumbnails" id="product-detail-thumbnails" aria-label="Pilih foto produk"></div>
        </section>
        <section class="product-detail-content">
          <span class="eyebrow-accent" id="product-detail-category"></span>
          <h2 id="product-detail-title"></h2>
          <p class="product-detail-price" id="product-detail-price"></p>
          <p class="product-detail-description" id="product-detail-description"></p>
          <dl class="product-detail-specs">
            <div><dt>Bahan</dt><dd id="product-detail-material"></dd></div>
            <div><dt>Ukuran</dt><dd id="product-detail-dimensions"></dd></div>
          </dl>
          <p class="product-detail-note">Setiap karya memiliki alur serat dan komposisi resin yang khas. Konfirmasi harga dan ketersediaan melalui WhatsApp.</p>
          <div class="product-detail-actions">
            <a class="btn btn-dark" id="product-detail-whatsapp" href="#" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>
            <a class="btn btn-detail-secondary" id="product-detail-shopee" href="#" target="_blank" rel="noopener noreferrer">Lihat di Shopee</a>
            <button class="product-detail-share" type="button" data-detail-share data-i18n="Bagikan">Bagikan</button>
          </div>
        </section>
      </div>`;
    document.body.appendChild(dialog);
    setLanguage(currentLanguage);

    const mainImage = dialog.querySelector("#product-detail-image");
    const photoCount = dialog.querySelector("#product-detail-photo-count");
    const thumbnails = dialog.querySelector("#product-detail-thumbnails");
    let activeProduct = null;
    let activePhotoIndex = 0;
    let lastTrigger = null;
    let pageScrollY = 0;

    function showPhoto(index) {
      if (!activeProduct || !activeProduct.gallery?.length) return;
      const photos = activeProduct.gallery;
      activePhotoIndex = (index + photos.length) % photos.length;
      const photo = photos[activePhotoIndex];
      mainImage.src = photo.src;
      mainImage.alt = photo.alt;
      photoCount.textContent = `${activePhotoIndex + 1} / ${photos.length}`;
      thumbnails.querySelectorAll("button").forEach((button, photoIndex) => {
        const selected = photoIndex === activePhotoIndex;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }

    function openProduct(product, trigger) {
      activeProduct = product;
      activePhotoIndex = 0;
      lastTrigger = trigger;
      pageScrollY = window.scrollY;
      dialog.dataset.productId = product.id;
      dialog.querySelector("#product-detail-category").textContent = translation(`category:${product.category}`);
      dialog.querySelector("#product-detail-title").textContent = product.name;
      dialog.querySelector("#product-detail-price").textContent = product.priceFormatted;
      dialog.querySelector("#product-detail-description").textContent = translation(`${product.name}.description`);
      dialog.querySelector("#product-detail-material").textContent = translation("material:all");
      dialog.querySelector("#product-detail-dimensions").textContent = product.dimensions;
      dialog.querySelector("#product-detail-whatsapp").href = buildWhatsAppProductUrl(product);
      dialog.querySelector("#product-detail-shopee").href = SHOPEE_URL;

      thumbnails.replaceChildren();
      product.gallery.forEach((photo, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-detail-thumb";
        button.setAttribute("aria-label", `${currentLanguage === "en" ? "Show photo" : "Tampilkan foto"} ${index + 1} ${currentLanguage === "en" ? "of" : "dari"} ${product.gallery.length}`);
        button.setAttribute("aria-pressed", String(index === 0));
        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = "";
        image.loading = "lazy";
        button.appendChild(image);
        button.addEventListener("click", () => showPhoto(index));
        thumbnails.appendChild(button);
      });

      showPhoto(0);
      document.documentElement.classList.add("product-detail-open");
      dialog.showModal();
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-product-detail]");
      if (!trigger) return;
      const product = PRODUCTS.find((item) => item.id === trigger.dataset.productDetail);
      if (product) {
        const returnTrigger = trigger.closest(".featured-piece-item")
          ? Array.from(document.querySelectorAll(".product-card-trigger")).find((card) => card.dataset.productDetail === product.id) || trigger
          : trigger;
        openProduct(product, returnTrigger);
      }
    });

    dialog.querySelector("[data-detail-close]").addEventListener("click", () => dialog.close());
    dialog.querySelector("[data-detail-prev]").addEventListener("click", () => showPhoto(activePhotoIndex - 1));
    dialog.querySelector("[data-detail-next]").addEventListener("click", () => showPhoto(activePhotoIndex + 1));
    dialog.querySelector("[data-detail-share]").addEventListener("click", async () => {
      if (!activeProduct) return;
      const shareUrl = window.location.href;
      if (typeof navigator.share === "function") {
        try {
          await navigator.share({ title: activeProduct.name, text: activeProduct.name, url: shareUrl });
        } catch (error) {
          if (error.name !== "AbortError") console.warn("Product sharing was unavailable.", error);
        }
        return;
      }

      const message = translation("Bagikan produk {product}: {url}")
        .replace("{product}", activeProduct.name)
        .replace("{url}", shareUrl);
      const whatsappUrl = new URL(buildWhatsAppProductUrl(activeProduct));
      whatsappUrl.searchParams.set("text", message);
      window.open(whatsappUrl.toString(), "_blank", "noopener,noreferrer");
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.documentElement.classList.remove("product-detail-open");
      if (lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
      document.documentElement.scrollTop = pageScrollY;
      activeProduct = null;
    });
  }

  /* 7. Session-only featured pieces popup for the homepage. */
  function initFeaturedPiecesPopup() {
    const dialog = document.getElementById("featured-piece-dialog");
    if (!dialog) return;

    const storageKey = "bjo-featured-pieces-shown";
    try {
      if (sessionStorage.getItem(storageKey) === "true") return;
    } catch (_error) {
      // Keep the popup usable when browser storage is unavailable.
    }

    const productList = dialog.querySelector("[data-featured-popup-products]");
    const closeButton = dialog.querySelector("[data-featured-dialog-close]");
    const whatsappLink = dialog.querySelector("[data-featured-whatsapp]");
    if (!productList || !closeButton || !whatsappLink) return;

    PRODUCTS.filter((product) => product.badge === "UNGGULAN").forEach((product) => {
      const item = document.createElement("article");
      item.className = "featured-piece-item";
      item.dataset.productDetail = product.id;
      item.tabIndex = 0;
      item.setAttribute("role", "button");
      item.addEventListener("click", () => dialog.close());
      item.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        item.click();
      });

      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.name;
      image.loading = "lazy";
      item.appendChild(image);

      const details = document.createElement("div");
      details.className = "featured-piece-item__details";

      const name = document.createElement("h3");
      name.textContent = product.name;
      details.appendChild(name);

      const price = document.createElement("p");
      price.className = "featured-piece-item__price";
      price.textContent = product.priceFormatted;
      details.appendChild(price);

      const note = document.createElement("p");
      note.className = "featured-piece-item__note";
      note.dataset.i18n = "Motif hanya satu, tidak akan sama lagi.";
      note.textContent = translation(note.dataset.i18n);
      details.appendChild(note);

      item.appendChild(details);
      productList.appendChild(item);
    });

    function updateWhatsAppLink() {
      const message = translation("Halo BJO Furface, saya ingin menanyakan karya pilihan.");
      whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }
    updateWhatsAppLink();
    window.addEventListener("bjo:languagechange", updateWhatsAppLink);

    function hasBlockingOverlay() {
      const productDialog = document.getElementById("product-detail-dialog");
      const drawer = document.getElementById("mobile-drawer");
      return Boolean(productDialog?.open || drawer?.classList.contains("is-open"));
    }

    let previousFocus = null;
    function openWhenAvailable() {
      if (hasBlockingOverlay()) {
        window.setTimeout(openWhenAvailable, 350);
        return;
      }

      previousFocus = document.activeElement;
      try {
        sessionStorage.setItem(storageKey, "true");
      } catch (_error) {
        // The popup still stays single-use for this page lifetime.
      }
      dialog.showModal();
      closeButton.focus();
    }

    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (!document.getElementById("product-detail-dialog")?.open && previousFocus?.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    });

    window.setTimeout(openWhenAvailable, 700);
  }

  /* 7. Galeri Filter & Keyboard-Accessible Lightbox */
  function initGalleryAndLightbox() {
    const galleryGrid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("lightbox");
    if (!galleryGrid || !lightbox) return;

    const filterBtns = document.querySelectorAll("[data-gallery-filter]");
    const items = Array.from(galleryGrid.querySelectorAll(".gallery-item"));
    const triggers = Array.from(galleryGrid.querySelectorAll(".gallery-trigger"));

    const lbImg = document.getElementById("lightbox-img");
    const lbCaption = document.getElementById("lightbox-caption");
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbBackdrop = lightbox.querySelector("[data-lightbox-close]");

    let activeIndex = 0;
    let lastFocusedTrigger = null;
    const preloadedLightboxImages = new Map();

    function getVisibleTriggers() {
      return triggers.filter((btn) => !btn.closest(".gallery-item").classList.contains("is-hidden"));
    }

    function updateLightbox(visibleList, index) {
      const targetBtn = visibleList[index];
      if (!targetBtn) return;
      const img = targetBtn.querySelector("img");
      const caption = targetBtn.closest(".gallery-item").querySelector(".gallery-caption");

      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = caption ? caption.textContent : img.alt;
      activeIndex = index;
    }

    function preloadLightboxNeighbors(visibleList, index) {
      if (visibleList.length < 2) return;

      [-1, 1].forEach((offset) => {
        const neighborIndex = (index + offset + visibleList.length) % visibleList.length;
        const neighborImage = visibleList[neighborIndex].querySelector("img");
        const source = neighborImage?.currentSrc || neighborImage?.src;
        if (!source || preloadedLightboxImages.has(source)) return;

        const preload = new Image();
        preload.decoding = "async";
        preload.src = source;
        preloadedLightboxImages.set(source, preload);
      });
    }

    function openLightbox(triggerBtn) {
      const visibleList = getVisibleTriggers();
      const idx = visibleList.indexOf(triggerBtn);
      if (idx === -1) return;

      lastFocusedTrigger = triggerBtn;
      updateLightbox(visibleList, idx);
      preloadLightboxNeighbors(visibleList, idx);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    }

    function stepLightbox(delta) {
      const visibleList = getVisibleTriggers();
      if (visibleList.length === 0) return;
      const nextIdx = (activeIndex + delta + visibleList.length) % visibleList.length;
      updateLightbox(visibleList, nextIdx);
      preloadLightboxNeighbors(visibleList, nextIdx);
    }

    triggers.forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(btn));
    });

    lbClose.addEventListener("click", closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => stepLightbox(-1));
    lbNext.addEventListener("click", () => stepLightbox(1));

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);

      if (e.key === "Tab") {
        const controls = [lbClose, lbPrev, lbNext].filter(Boolean);
        const firstControl = controls[0];
        const lastControl = controls[controls.length - 1];

        if (e.shiftKey && document.activeElement === firstControl) {
          e.preventDefault();
          lastControl.focus();
        } else if (!e.shiftKey && document.activeElement === lastControl) {
          e.preventDefault();
          firstControl.focus();
        } else if (!lightbox.contains(document.activeElement)) {
          e.preventDefault();
          firstControl.focus();
        }
      }
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-gallery-filter");
        filterBtns.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle("is-active", isMatch);
          b.setAttribute("aria-pressed", String(isMatch));
        });

        items.forEach((item) => {
          const cat = item.getAttribute("data-gallery-category");
          const show = selected === "Semua" || cat === selected;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* 7. Kontak Form -> Pre-filled WhatsApp */
  function initContactForm() {
    const form = document.getElementById("whatsapp-contact-form");
    if (!form) return;

    const nameInput = document.getElementById("sender-name");
    const msgInput = document.getElementById("sender-message");
    const errorEl = document.getElementById("form-error");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const message = msgInput.value.trim();

      if (!name || !message) {
        errorEl.textContent = "Mohon isi nama dan pesan Anda terlebih dahulu sebelum mengirim ke WhatsApp.";
        errorEl.hidden = false;
        if (!name) nameInput.focus();
        else msgInput.focus();
        return;
      }

      errorEl.hidden = true;
      const fullMessage = currentLanguage === "en"
        ? `Hello BJO Furface, my name is ${name}.\n\n${message}`
        : `Halo BJO Furface, perkenalkan saya ${name}.\n\n${message}`;
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* 8. IntersectionObserver Scroll Reveal (Once, Subtle) */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (elements.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const revealGroups = new Map();
    elements.forEach((element) => {
      const group = element.parentElement;
      const groupItems = revealGroups.get(group) || [];
      groupItems.push(element);
      revealGroups.set(group, groupItems);
    });

    revealGroups.forEach((groupItems) => {
      groupItems.forEach((element, index) => {
        element.style.setProperty("--reveal-delay", `${Math.min(index * 75, 360)}ms`);
      });
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageSwitch();
    initAnnouncementBar();
    initHeaderAndDrawer();
    initHeroCarousel();
    initFeaturedSection();
    initProductCatalogPage();
    initProductDetails();
    initFeaturedPiecesPopup();
    initGalleryAndLightbox();
    initContactForm();
    initScrollReveal();
  });
})();
