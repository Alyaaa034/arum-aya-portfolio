window.PROJECTS = [
  {
    id: 'ecommerce-microservices',
    num: '01',
    group: 'ongoing',
    status: 'On Going',
    title: 'Belanja.Kita | E-Commerce Microservices',
    subtitle: 'Studi kasus toko online end-to-end: saya merancang storefront dan membangun empat microservice, API Gateway, serta alur checkout selama satu semester.',
    categoryLabel: 'Backend / Web',
    categories: ['backend', 'web'],
    theme: 'graphite',
    summary: 'Implementasi e-commerce individual dengan empat microservice, API Gateway, storefront React, dan checkout lintas layanan.',
    description: 'Proyek akademik individual selama satu semester yang mencakup perancangan arsitektur, implementasi Product, Cart, Review, dan Order Service, API Gateway, storefront React, pengujian, serta dokumentasi. Layanan berkomunikasi melalui REST API dan dijalankan bersama database masing-masing menggunakan Docker Compose.',
    tech: ['Node.js 22', 'Express 5', 'Laravel 13', 'PHP 8.4', 'Python 3.12', 'Flask 3.1', 'React', 'Vite', 'MySQL 8.4', 'PostgreSQL 16', 'MongoDB 7', 'Docker Compose'],
    overview: [
        'Saya mengembangkan proyek ini secara mandiri sebagai studi kasus e-commerce selama satu semester. Cakupannya meliputi perancangan batas layanan, implementasi backend dan storefront, integrasi, pengujian, serta dokumentasi.',
        'Empat layanan (Product, Cart, Review, dan Order) memiliki tanggung jawab serta penyimpanan data terpisah. Storefront React mengaksesnya melalui API Gateway; Docker Compose menyatukan layanan dan database untuk pengembangan lokal.',
        'Fokus utama adalah checkout lintas layanan. Order Service memvalidasi isi keranjang, produk, dan stok, menyimpan snapshot item sebagai transaksi, lalu menangani pembayaran simulasi dengan pengurangan stok atomik. Payment gateway eksternal belum termasuk cakupan.'
    ],
    background: {
        intro: 'Membangun toko online sebagai sistem terdistribusi menuntut lebih dari memisahkan kode menjadi beberapa service. Saya perlu menjaga kepemilikan data, menyelaraskan proses checkout lintas API, dan tetap memberi pengguna alur belanja yang konsisten.',
        cardLabel: 'TANTANGAN',
        cards: [
          { title: 'Batas domain yang jelas', desc: 'Memisahkan katalog, keranjang, ulasan, dan pesanan agar tiap service memiliki tanggung jawab yang terukur.' },
          { title: 'Kepemilikan data', desc: 'Menjaga setiap service mengakses datanya sendiri; kebutuhan lintas domain dipenuhi melalui kontrak REST API.' },
          { title: 'Checkout lintas layanan', desc: 'Menggabungkan data keranjang, harga, dan stok tanpa akses langsung ke database service lain.' },
          { title: 'Pengalaman belanja end-to-end', desc: 'Merancang storefront dan alur katalog, detail produk, keranjang, checkout, hingga riwayat pesanan.' },
          { title: 'Konsistensi saat gagal', desc: 'Memvalidasi input dan stok, memberi batas waktu request, serta membedakan error bisnis dari kegagalan layanan.' }
        ]
    },
    roles: {
        intro: 'Saya menangani proyek dari perancangan hingga verifikasi, dengan fokus pada arsitektur layanan, alur transaksi, dan pengalaman storefront.',
      items: [
          { title: 'Arsitektur Sistem', desc: 'Menentukan batas Product, Cart, Review, dan Order Service, kontrak komunikasi, serta kepemilikan database.' },
          { title: 'UI/UX Storefront', desc: 'Merancang struktur dan hierarki informasi untuk katalog, detail produk, keranjang, checkout, dan riwayat pesanan.' },
          { title: 'Backend Microservices', desc: 'Mengimplementasikan empat layanan domain dengan stack yang sesuai kebutuhan penyimpanan dan prosesnya.' },
          { title: 'Gateway & Frontend', desc: 'Membangun API Gateway sebagai jalur akses storefront dan mengimplementasikan UI dengan React dan Vite.' },
          { title: 'Integrasi & Pengujian', desc: 'Memverifikasi checkout lintas layanan, mengorkestrasi aplikasi lokal dengan Docker Compose, dan menyiapkan pengujian otomatis untuk tiga service.' },
          { title: 'Dokumentasi', desc: 'Menulis dokumentasi arsitektur, endpoint, konfigurasi, cara menjalankan sistem, skenario pengujian, dan batasan yang diketahui.' }
      ]
    },
    featureGroups: [
      {
        id: 'product-service',
        label: 'Katalog & Produk',
          summary: 'Jelajah produk dan pengelolaan katalog',
        screenshots: [
          'assets/projects/e-commerce%20belanjakita/jelajah-publik.png',
          'assets/projects/e-commerce%20belanjakita/customer/jelajah.png',
          'assets/projects/e-commerce%20belanjakita/customer/detail-produk.png',
          'assets/projects/e-commerce%20belanjakita/admin/beranda.png',
          'assets/projects/e-commerce%20belanjakita/admin/detail%20barang.png',
          'assets/projects/e-commerce%20belanjakita/admin/tambah=barang.png',
          'assets/projects/e-commerce%20belanjakita/admin/edit-barang.png',
          'assets/projects/e-commerce%20belanjakita/admin/hapus-produk1.png',
          'assets/projects/e-commerce%20belanjakita/admin/hapus-produk2.png'
        ],
        items: [
            { name: 'Katalog Produk', desc: 'Mendukung operasi tambah, baca, ubah, dan hapus untuk informasi produk, harga, serta stok.' },
            { name: 'Validasi Gambar', desc: 'Memvalidasi gambar produk berbasis Base64 dan membatasi format ke PNG, JPEG, atau GIF.' },
            { name: 'Stok Atomik', desc: 'Mengurangi stok secara atomik agar permintaan bersamaan tidak membuat jumlah stok menjadi negatif.' }
        ]
      },
      {
          id: 'cart-service',
          label: 'Keranjang Belanja',
          summary: 'Pengelolaan item dan ringkasan keranjang',
        screenshots: [
          'assets/projects/e-commerce%20belanjakita/customer/keranjang.png',
          'assets/projects/e-commerce%20belanjakita/admin/keranjang.png'
        ],
        items: [
            { name: 'Kelola Item Keranjang', desc: 'Menyediakan operasi untuk melihat keranjang serta menambah, mengubah jumlah, dan menghapus item.' },
            { name: 'Pembersihan Setelah Checkout', desc: 'Mengosongkan keranjang setelah pesanan berhasil disimpan.' },
            { name: 'Penyimpanan Persisten', desc: 'Menyimpan data keranjang di PostgreSQL melalui Cart Service berbasis Laravel.' }
          ]
        },
        {
          id: 'review-service',
          label: 'Review Service',
          summary: 'Ulasan dan ringkasan rating produk',
          items: [
              { name: 'Siklus Ulasan', desc: 'Mendukung pembuatan, pembacaan, pembaruan, dan penghapusan ulasan produk.' },
              { name: 'Agregasi Rating', desc: 'Menyediakan nilai rating dan jumlah ulasan untuk ditampilkan bersama data katalog.' },
              { name: 'Penyimpanan Ulasan', desc: 'Mengelola dokumen ulasan menggunakan Review Service berbasis Flask dan MongoDB.' }
        ]
      },
      {
        id: 'order-service',
        label: 'Checkout & Pesanan',
        summary: 'Pembayaran simulasi dan riwayat transaksi',
        screenshots: [
        'assets/projects/e-commerce%20belanjakita/customer/pembayaran.png',
        'assets/projects/e-commerce%20belanjakita/customer/pesanan.png',
        'assets/projects/e-commerce%20belanjakita/admin/pembayaran.png',
        'assets/projects/e-commerce%20belanjakita/admin/pesanan.png'
        ],
        items: [
            { name: 'Orkestrasi Checkout', desc: 'Mengambil keranjang, memvalidasi produk dan stok melalui API, lalu menghitung total sebelum membuat pesanan.' },
            { name: 'Snapshot Item Pesanan', desc: 'Menyimpan nama dan harga produk saat checkout agar catatan transaksi tidak bergantung pada perubahan katalog berikutnya.' },
            { name: 'Riwayat & Detail', desc: 'Menyediakan daftar pesanan dengan filter status serta endpoint untuk melihat rincian transaksi.' },
            { name: 'Pembayaran Simulasi', desc: 'Mengubah status PENDING menjadi PAID setelah stok berhasil dikurangi secara atomik. Integrasi payment gateway belum termasuk cakupan.' }
        ]
      },
      {
        id: 'gateway-storefront',
          label: 'Storefront & Akses',
          summary: 'Antarmuka toko dan akses akun',
        screenshots: [
          'assets/projects/e-commerce%20belanjakita/login.png'
        ],
        items: [
            { name: 'Routing API Terpusat', desc: 'Meneruskan request dari storefront ke Product, Cart, Review, dan Order Service.' },
            { name: 'Katalog Teragregasi', desc: 'Menggabungkan informasi produk dengan rating dan jumlah ulasan dari Review Service.' },
            { name: 'Storefront React', desc: 'Menyediakan perjalanan belanja dari katalog dan detail produk hingga keranjang, checkout, dan riwayat pesanan.' },
            { name: 'Batas Autentikasi', desc: 'UI menyediakan halaman login dan proteksi rute, tetapi autentikasi serta otorisasi backend belum diterapkan.' }
        ]
      },
      {
        id: 'deployment-testing',
        label: 'Deployment & Pengujian',
          summary: 'Orkestrasi lokal dan verifikasi fitur',
        items: [
            { name: 'Orkestrasi Container', desc: 'Docker Compose mengatur service aplikasi dan database untuk pengembangan lokal.' },
            { name: 'Pengujian Otomatis', desc: 'Repository memuat pengujian untuk API Gateway, Product Service, dan Order Service.' },
            { name: 'Pemeriksaan Layanan', desc: 'Endpoint health check tersedia untuk memeriksa kesiapan service.' }
        ]
      },
      {
          id: 'pengembangan-lanjutan',
          label: 'Pengembangan Lanjutan',
          summary: 'Cakupan yang masih perlu diselesaikan',
        items: [
            { name: 'Autentikasi & Otorisasi Backend', desc: 'Materi P11 belum diterapkan pada service backend; proteksi yang ada saat ini berada di sisi UI.' },
            { name: 'Resilience Pattern', desc: 'Materi P12 masih perlu dilanjutkan dengan pola seperti retry dan circuit breaker; timeout dasar sudah dikonfigurasi.' },
            { name: 'Observability', desc: 'Materi P13 telah memiliki health check dan log dasar, sedangkan metrik dan tracing terpusat belum tersedia.' },
            { name: 'Komunikasi Asinkron', desc: 'Materi P14 mengenai message broker dan pemrosesan berbasis event belum diimplementasikan.' },
            { name: 'Penyelesaian Alur Transaksi', desc: 'Payment gateway sungguhan dan pembatalan pesanan berada di luar implementasi saat ini.' }
        ]
      }
    ],
    technicalHighlights: {
      intro: 'Beberapa keputusan teknis berpusat pada konsistensi transaksi, kepemilikan data, dan perilaku sistem ketika service yang dibutuhkan tidak tersedia.',
      points: [
        {
            title: 'Checkout lintas layanan',
            desc: 'Order Service menjadi pengatur alur checkout. Ia mengambil keranjang dari Cart Service, memeriksa produk dan stok melalui Product Service, lalu menyimpan pesanan beserta snapshot item dalam transaksi database.',
            tableHeaders: ['Tahap', 'Perilaku sistem'],
            tableRows: [
              ['Validasi', 'Memeriksa payload, keranjang tidak kosong, produk tersedia, dan stok mencukupi.'],
              ['Pembuatan pesanan', 'Menghitung total dan menyimpan orders serta order_items sebagai satu transaksi.'],
              ['Pembersihan keranjang', 'Mengosongkan keranjang setelah pesanan tersimpan; kegagalan dicatat tanpa menghapus pesanan.']
            ]
        },
        {
            title: 'Pembayaran simulasi & stok atomik',
            desc: 'Pembayaran belum memakai provider eksternal. Saat status pesanan masih PENDING, Order Service meminta Product Service mengurangi stok. Operasi stok dilakukan secara atomik agar permintaan bersamaan tidak membuat stok negatif.',
            tableHeaders: ['Kondisi', 'Hasil'],
            tableRows: [
              ['Stok mencukupi', 'Pesanan berubah menjadi PAID dan stok produk berkurang.'],
              ['Stok tidak mencukupi', 'Permintaan ditolak dengan konflik; stok tidak dikurangi dan status tetap PENDING.'],
              ['Pesanan bukan PENDING', 'Pembayaran ulang ditolak untuk mencegah pemrosesan ganda.']
            ]
        },
        {
            title: 'API Gateway sebagai pintu masuk',
            desc: 'Gateway meneruskan request ke Product, Cart, Review, dan Order Service, menyediakan health check serta CORS, dan mengagregasi katalog dengan ringkasan rating dari Review Service.'
        },
        {
            title: 'Kontrak error antarlayanan',
            desc: 'Order Service membedakan error validasi, konflik bisnis, service yang tidak tersedia, dan kegagalan tak terduga. Klien HTTP antarlayanan memiliki timeout yang dikonfigurasi; resilience lanjutan seperti retry dan circuit breaker belum diterapkan.'
        }
      ]
    },
    architecture: {
      title: 'Arsitektur Sistem',
      intro: 'Storefront berkomunikasi melalui API Gateway, sementara tiap domain service memiliki penyimpanan sendiri. Orkestrasi lokal dikelola dengan Docker Compose; alur antarservice saat ini menggunakan REST API yang bersifat sinkron.',
      layers: [
        { layer: 'Storefront', content: 'React + Vite', responsibility: 'Menyediakan katalog, detail produk, keranjang, checkout, login UI, dan riwayat pesanan.' },
        { layer: 'API Gateway', content: 'Node.js + Express', responsibility: 'Merutekan request, menangani CORS dan health check, serta mengagregasi katalog dengan rating.' },
        { layer: 'Domain Services', content: 'Product · Cart · Review · Order', responsibility: 'Menjalankan aturan domain masing-masing dan berkomunikasi melalui kontrak REST API.' },
        { layer: 'Penyimpanan & Orkestrasi', content: 'MySQL · PostgreSQL · MongoDB · Docker Compose', responsibility: 'Memisahkan data per service dan menjalankan aplikasi beserta database untuk pengembangan lokal.' }
      ]
    },
    valueTitle: 'Hasil & Dampak Teknis',
    valueProps: [
      'Menghubungkan empat domain service ke alur belanja yang dapat ditelusuri dari katalog hingga riwayat pesanan.',
      'Menjaga batas kepemilikan data dengan komunikasi REST melalui API Gateway, bukan akses langsung antardatabase.',
      'Menerapkan snapshot item pesanan dan pengurangan stok atomik pada alur pembayaran simulasi.',
      'Menjalankan aplikasi dan tiga jenis database dalam lingkungan pengembangan lokal berbasis Docker Compose.',
      'Menyediakan pengujian otomatis pada tiga service serta dokumentasi arsitektur, API, setup lokal, dan batasan sistem.'
    ],
    stats: [
      { label: 'Domain microservice', value: '4' },
      { label: 'Komponen utama', value: '6' },
      { label: 'Jenis database', value: '3' },
      { label: 'Service dengan pengujian otomatis', value: '3' }
    ],
    reflection: [
      'Mengerjakan sistem ini sendiri melatih saya melihat hubungan antara desain API, konsistensi transaksi, dan pengalaman pengguna. Checkout menjadi bagian paling menantang karena satu keputusan harus tetap selaras di Cart, Product, dan Order Service.',
      'Proyek ini merupakan studi kasus akademik, bukan sistem produksi. Autentikasi backend, retry/circuit breaker, observability terpusat, komunikasi asinkron, dan payment gateway masih menjadi pekerjaan lanjutan yang terdokumentasi.'
    ],
    timelineIntro: 'Linimasa ini merangkum materi dan evaluasi dari 16 pertemuan yang menjadi acuan proyek. Penanda status menunjukkan bagian yang terlihat pada repository saat ini; P8 dan P16 merupakan evaluasi perkuliahan, bukan fitur aplikasi.',
    timeline: [
        { meeting: 'P01', title: 'Fondasi Microservices & Persiapan Proyek', state: 'implemented', status: 'Fondasi tersedia', focus: 'Pengenalan monolith dan microservices, penyiapan Git, Docker, serta tooling pengembangan.' },
        { meeting: 'P02', title: 'Product Service', state: 'implemented', status: 'Terimplementasi', focus: 'Membangun endpoint CRUD katalog, harga, gambar produk, dan stok.' },
        { meeting: 'P03', title: 'Cart Service', state: 'implemented', status: 'Terimplementasi', focus: 'Mengembangkan API keranjang berbasis Laravel dengan penyimpanan PostgreSQL.' },
        { meeting: 'P04', title: 'Review Service', state: 'implemented', status: 'Terimplementasi', focus: 'Mengembangkan layanan ulasan dan rating berbasis Flask serta MongoDB.' },
        { meeting: 'P05', title: 'Komunikasi Antarservice & Orkestrasi', state: 'implemented', status: 'Terimplementasi', focus: 'Menghubungkan layanan melalui REST API dan menjalankan komponen menggunakan Docker Compose.' },
        { meeting: 'P06', title: 'Storefront React', state: 'implemented', status: 'Terimplementasi', focus: 'Membangun halaman katalog, detail produk, keranjang, checkout, login, dan riwayat pesanan.' },
        { meeting: 'P07', title: 'Error Handling & Review Sistem', state: 'implemented', status: 'Dasar tersedia', focus: 'Menyiapkan konfigurasi layanan, validasi, format error, timeout, dan pengujian dasar sebelum evaluasi tengah semester.' },
        { meeting: 'P08', title: 'Ujian Tengah Semester', state: 'academic', status: 'Evaluasi kuliah', focus: 'Milestone praktik untuk membangun alur e-commerce dan mengintegrasikan frontend dalam batas waktu.' },
        { meeting: 'P09', title: 'Konsep API Gateway', state: 'implemented', status: 'Terimplementasi', focus: 'Mempelajari kebutuhan jalur akses terpusat dibandingkan pemanggilan langsung ke tiap service.' },
        { meeting: 'P10', title: 'Implementasi API Gateway', state: 'implemented', status: 'Terimplementasi', focus: 'Menerapkan routing, CORS, health check, agregasi katalog, dan akses storefront melalui gateway.' },
        { meeting: 'P11', title: 'Autentikasi & Otorisasi', state: 'partial', status: 'Sebagian', focus: 'UI memiliki halaman login dan proteksi rute, tetapi autentikasi serta otorisasi backend belum diterapkan.' },
        { meeting: 'P12', title: 'Resilience Pattern', state: 'partial', status: 'Sebagian', focus: 'Timeout dan penanganan kegagalan dasar tersedia; retry dan circuit breaker belum diterapkan.' },
        { meeting: 'P13', title: 'Observability', state: 'partial', status: 'Sebagian', focus: 'Health check dan log dasar tersedia; metrik serta tracing terpusat masih menjadi pekerjaan lanjutan.' },
        { meeting: 'P14', title: 'Komunikasi Asinkron', state: 'planned', status: 'Belum dimulai', focus: 'Message broker dan komunikasi berbasis event belum menjadi bagian implementasi repository.' },
        { meeting: 'P15', title: 'Studi Kasus & Finalisasi Proyek', state: 'in-progress', status: 'Berjalan', focus: 'Melanjutkan integrasi menyeluruh, pengujian akhir, perapian dokumentasi, dan persiapan presentasi.' },
        { meeting: 'P16', title: 'Ujian Akhir Semester', state: 'academic', status: 'Evaluasi kuliah', focus: 'Milestone akademik untuk demo dan presentasi proyek akhir.' }
    ],
    repo: 'https://github.com/Alyaaa034/enterprise',
    preview: 'assets/projects/e-commerce%20belanjakita/jelajah-publik.png',
    galleryMode: 'feature-screenshots',
    gallery: [
      { src: 'assets/projects/e-commerce%20belanjakita/jelajah-publik.png', title: 'Jelajah Publik', caption: 'Halaman katalog publik menampilkan pilihan produk, filter kategori, rating, harga, dan stok.', role: 'Publik' },
      { src: 'assets/projects/e-commerce%20belanjakita/customer/jelajah.png', title: 'Jelajah Produk', caption: 'Customer menelusuri katalog dan menyaring produk yang tersedia.', role: 'Customer' },
      { src: 'assets/projects/e-commerce%20belanjakita/customer/detail-produk.png', title: 'Detail Produk', caption: 'Informasi produk, harga, stok, ulasan, dan rekomendasi sebelum ditambahkan ke keranjang.', role: 'Customer' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/beranda.png', title: 'Beranda Admin', caption: 'Admin mengakses katalog dan tindakan pengelolaan produk dari storefront.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/detail%20barang.png', title: 'Detail Barang Admin', caption: 'Detail produk dengan kontrol pengelolaan untuk admin.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/tambah=barang.png', title: 'Tambah Barang', caption: 'Form admin untuk menambahkan produk beserta harga, stok, deskripsi, dan gambar.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/edit-barang.png', title: 'Edit Barang', caption: 'Form untuk memperbarui informasi produk dan stok yang sudah tersimpan.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/hapus-produk1.png', title: 'Konfirmasi Hapus Produk', caption: 'Langkah pertama konfirmasi sebelum admin menghapus produk.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/hapus-produk2.png', title: 'Konfirmasi Penghapusan', caption: 'Konfirmasi akhir penghapusan permanen produk.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/customer/keranjang.png', title: 'Keranjang Customer', caption: 'Ringkasan item terpilih, jumlah, subtotal, dan akses untuk melanjutkan pembayaran.', role: 'Customer' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/keranjang.png', title: 'Keranjang Admin', caption: 'Tampilan keranjang saat admin menggunakan alur belanja.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/customer/pembayaran.png', title: 'Pembayaran Customer', caption: 'Ringkasan pesanan dan pembayaran simulasi sebelum transaksi diselesaikan.', role: 'Customer' },
      { src: 'assets/projects/e-commerce%20belanjakita/customer/pesanan.png', title: 'Riwayat Pesanan Customer', caption: 'Daftar transaksi customer beserta status pembayaran dan detail item.', role: 'Customer' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/pembayaran.png', title: 'Pembayaran Admin', caption: 'Ringkasan transaksi dan status pembayaran simulasi.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/admin/pesanan.png', title: 'Riwayat Pesanan Admin', caption: 'Daftar pesanan yang dapat ditinjau melalui akun admin.', role: 'Admin' },
      { src: 'assets/projects/e-commerce%20belanjakita/login.png', title: 'Login Belanja.Kita', caption: 'Halaman masuk untuk membuka akses akun customer maupun admin.', role: 'Akun' }
    ]
  },
  {
    id: 'mobile-ordering-app',
    num: '02',
    group: 'ongoing',
    title: 'Lapak Jajanan',
    subtitle: 'Platform pemesanan hybrid dengan tiga aktor: Pelanggan, Admin, dan Owner; web QR untuk pemesanan dan aplikasi Flutter untuk operasional.',
    categoryLabel: 'Hybrid / Web & Mobile',
    categories: ['web', 'mobile'],
    status: 'On Going',
    theme: 'pink',
    summary: 'Sistem pemesanan hybrid dengan tiga aktor: Pelanggan, Admin (termasuk fungsi kasir), dan Owner. Pelanggan memesan melalui web QR; Admin dan Owner menggunakan aplikasi Flutter.',
    description: 'Lapak Jajanan adalah proyek PBL berbentuk monorepo yang menggabungkan web pelanggan berbasis React, TypeScript, dan Vite; aplikasi operasional Flutter; serta Supabase dan PostgreSQL untuk backend.',
    tech: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Zustand', 'Flutter', 'Dart', 'Riverpod', 'Supabase', 'PostgreSQL', 'Supabase Realtime', 'Geolocation API'],
    overview: [
      'Sistem memiliki tiga aktor: Pelanggan, Admin, dan Owner. Pelanggan memesan melalui QR dari website; Admin mengelola data, pesanan, fungsi kasir, dan penugasan ojek; Owner membaca laporan berbentuk grafik untuk memahami kondisi operasional dan membantu pengambilan keputusan.',
      'Sistem terdiri dari web pelanggan dan aplikasi Flutter untuk operasional, dengan Supabase sebagai backend. Integrasi dan pengujian masih berjalan; rincian fitur di bawah menggambarkan cakupan yang dikerjakan serta rencana tahap berikutnya.'
    ],
    background: {
      intro: 'Lapak Jajanan beroperasi di dua lokasi, yaitu Lokasi Utama dan Pasar Kuliner, dengan pesanan online serta pembelian langsung. Sebagai proyek Project-Based Learning (PBL), kami membangun sistem dari awal berdasarkan kebutuhan operasional mitra. Empat masalah berikut menjadi dasar pengembangannya:',
      cardLabel: 'MASALAH',
      cards: [
        { title: 'Pemesanan online dan walk-in', desc: 'Pelanggan membutuhkan pemesanan mandiri lewat QR untuk Delivery atau Pickup, sementara pembeli yang datang langsung tetap perlu dilayani cepat melalui kasir.' },
        { title: 'Menu, topping, dan stok', desc: 'Variasi menu dan topping perlu tercatat dengan benar, sementara perubahan ketersediaan stok harus segera terlihat oleh Admin dan pelanggan.' },
        { title: 'Pengantaran oleh ojek langganan', desc: 'Pesanan Delivery memerlukan titik GPS dan ongkir yang jelas, serta koordinasi Admin dengan ojek langganan melalui WhatsApp tanpa bergantung pada layanan logistik pihak ketiga.' },
        { title: 'Pemantauan usaha di dua lokasi', desc: 'Owner membutuhkan ringkasan penjualan, transaksi, performa operasional, dan biaya pengantaran untuk mengevaluasi Lokasi Utama maupun Pasar Kuliner.' }
      ]
    },
    featureGroups: [
      {
        id: 'web-pelanggan',
        label: 'Web Pelanggan',
        summary: 'Pemesanan QR, katalog, dan checkout',
        items: [
          { name: 'Lokasi dari QR', desc: 'Membaca konteks lokasi gerai dari parameter QR.' },
          { name: 'Katalog menu', desc: 'Memuat menu dan topping secara realtime, dengan pencarian, filter kategori, dan pengurutan.' },
          { name: 'Kustomisasi topping', desc: 'Memilih topping tambahan dan memperbarui harga item.' },
          { name: 'Keranjang', desc: 'Menambah, mengubah jumlah, dan menghapus item; isi keranjang disimpan di localStorage.' },
          { name: 'Ringkasan checkout', desc: 'Menghitung subtotal dan PB1, lalu memilih Delivery atau Pickup.' },
          { name: 'GPS untuk Delivery', desc: 'Meminta lokasi pelanggan dan menangani izin yang diberikan, ditolak, atau gagal didapatkan.' },
          { name: 'Kode & pelacakan pesanan', desc: 'Cakupan alur mencakup penyimpanan pesanan dan detail item, pembuatan kode pesanan, serta pelacakan pesanan.' }
        ]
      },
      {
        id: 'admin-master-lokasi',
        label: 'Admin & Lokasi',
        summary: 'Master data dan operasional gerai',
        items: [
          { name: 'Master menu', desc: 'Slicing UI katalog, kategori, topping, dan status ketersediaan menu.' },
          { name: 'Lokasi operasional', desc: 'Pengelolaan Lokasi Utama dan Pasar Kuliner, jam operasional, serta status buka atau tutup.' },
          { name: 'Informasi lokasi', desc: 'Menampilkan koordinat gerai dan pratinjau area cakupan.' },
          { name: 'Tampilan responsif', desc: 'Menyusun halaman Admin agar dapat digunakan di desktop maupun perangkat mobile.' }
        ]
      },
      {
        id: 'owner-laporan',
        label: 'Owner & Laporan',
        summary: 'Grafik laporan untuk dukung keputusan',
        items: [
          { name: 'Laporan Owner', desc: 'Fitur utama untuk aktor Owner: menyajikan laporan dalam bentuk grafik agar tren dan kondisi operasional lebih mudah dipahami sebagai bahan pengambilan keputusan.' }
        ]
      },
      {
        id: 'penugasan-ojek',
        label: 'Penugasan Ojek',
        summary: 'Pengantaran melalui WhatsApp dan Maps',
        items: [
          { name: 'Pilih ojek tersedia', desc: 'Alur Admin untuk memilih ojek online/langganan yang berstatus online dan tidak sedang sibuk.' },
          { name: 'Pesan WhatsApp', desc: 'Menyiapkan deep link wa.me dengan informasi pelanggan, alamat atau patokan, rincian pesanan, dan ongkos kirim.' },
          { name: 'Tautan Google Maps', desc: 'Menyertakan koordinat dan tautan Maps pelanggan pada pesan pengantaran.' }
        ]
      },
      {
        id: 'teknologi-tools',
        label: 'Teknologi & Tools',
        summary: 'Stack dan perangkat pengembangan',
        items: [
          { name: 'Frontend Web Pelanggan', desc: 'React 19, TypeScript, Vite, React Router, Zustand, HTML5, CSS3, DOM API, dan Browser Geolocation API.' },
          { name: 'Aplikasi Admin & Owner', desc: 'Flutter dan Dart untuk Admin (termasuk fungsi POS/kasir) dan Owner, yang berfokus pada fitur laporan; menggunakan Material UI, GoRouter, Flutter Riverpod, Intl, URL Launcher, Shared Preferences, dan Image Picker.' },
          { name: 'Backend & Database', desc: 'Supabase, PostgreSQL, Supabase JS/Flutter, Supabase Realtime, Row Level Security, dan SQL.' },
          { name: 'Integrasi', desc: 'WhatsApp Deep Link wa.me, Google Maps URL, dan Browser Clipboard API.' },
          { name: 'Pengembangan & Pengujian', desc: 'Git, GitHub, VS Code, PowerShell, npm, Oxlint, TypeScript Compiler, Flutter Analyze, dan Flutter Test.' },
          { name: 'Desain & Dokumentasi', desc: 'Draw.io/UML untuk diagram, Markdown, Microsoft Word untuk laporan PBL, serta mockup UI dan screenshot aplikasi.' }
        ]
      },
      {
        id: 'rencana-lanjutan',
        label: 'Rencana Lanjutan',
        summary: 'Tahapan pengembangan berikutnya',
        items: [
          { name: 'Integrasi backend penuh', desc: 'Melanjutkan integrasi Supabase dan sinkronisasi status pesanan secara realtime.' },
          { name: 'Pembayaran & struk', desc: 'Integrasi pembayaran QRIS masih menjadi rencana. Pengembangan juga mencakup struk otomatis WhatsApp melalui Edge Function WA API dan tampilan struk pelanggan.' },
          { name: 'Pengujian terpadu', desc: 'Uji end-to-end dan perbaikan bug mencakup jalur Admin: menu/stok, lokasi, POS, serta ojek wa.me.' },
          { name: 'Status pekerjaan', desc: 'Pengembangan struk otomatis WhatsApp dan pengujian jalur Admin masih berjalan.' }
        ]
      }
    ],
    actorViews: [
      {
        id: 'pelanggan',
        label: 'Pelanggan',
        context: 'WEB QR',
        summary: 'Jelajahi menu, pilih topping, susun keranjang, lalu checkout dengan opsi Delivery atau Pickup.',
        flow: ['Pindai QR', 'Pilih menu & topping', 'Checkout & lokasi'],
        featureGroupIds: ['web-pelanggan']
      },
      {
        id: 'admin',
        label: 'Admin',
        context: 'OPERASIONAL',
        summary: 'Kelola data dan lokasi gerai, tangani pesanan serta fungsi kasir, lalu koordinasikan pengantaran.',
        flow: ['Kelola master & lokasi', 'Tangani pesanan/kasir', 'Tugaskan ojek'],
        featureGroupIds: ['admin-master-lokasi', 'penugasan-ojek']
      },
      {
        id: 'owner',
        label: 'Owner',
        context: 'LAPORAN',
        summary: 'Tinjau laporan berbentuk grafik untuk memahami kondisi operasional dan membantu pengambilan keputusan.',
        flow: ['Buka laporan', 'Tinjau grafik', 'Tentukan langkah'],
        featureGroupIds: ['owner-laporan']
      }
    ],
    roles: {
      intro: 'Kontribusi saya mencakup perancangan alur, slicing UI Admin, logika web pelanggan, penugasan ojek, struk otomatis WhatsApp, serta uji end-to-end dan perbaikan bug jalur Admin.',
      items: [
        { title: 'Activity Diagram', desc: 'Memetakan alur pelanggan dan Admin: pemilihan lokasi, menu dan topping, checkout, perubahan status, penugasan ojek, hingga pesanan selesai.' },
        { title: 'Slicing UI Admin: Master & Lokasi', desc: 'Mengerjakan antarmuka pengelolaan menu, kategori, topping, lokasi gerai, jam operasional, status gerai, dan pratinjau area.' },
        { title: 'Logika Web Pelanggan', desc: 'Mengerjakan pemuatan menu dan topping realtime, pencarian/filter, kustomisasi topping, keranjang, checkout, serta GPS untuk Delivery.' },
        { title: 'Penugasan Ojek', desc: 'Mengerjakan alur pemilihan ojek online/langganan yang tersedia dan pesan wa.me berisi detail pesanan serta tautan Google Maps.' },
        { title: 'Struk Otomatis WhatsApp', desc: 'Mengerjakan Edge Function untuk integrasi WA API dan tampilan struk bagi pelanggan.' },
        { title: 'Uji End-to-End & Bug Fixing Jalur Admin', desc: 'Menguji dan memperbaiki alur Admin untuk menu/stok, lokasi, POS, serta penugasan ojek melalui wa.me.' }
      ]
    },
    technicalHighlights: {
      intro: 'Beberapa bagian teknis berfokus pada menjaga konsistensi pesanan dan memudahkan koordinasi pengantaran.',
      points: [
        {
          title: 'Keranjang dan perhitungan pesanan',
          desc: 'Item dan topping dapat dikustomisasi; jumlah serta isi keranjang dapat diubah, sementara subtotal dan PB1 dihitung untuk ringkasan checkout. Keranjang disimpan di localStorage.'
        },
        {
          title: 'Lokasi GPS untuk Delivery',
          desc: 'Alur pengantaran meminta lokasi pelanggan melalui browser dan menangani kondisi izin diberikan, ditolak, maupun lokasi gagal diperoleh.'
        },
        {
          title: 'Dispatch melalui WhatsApp',
          desc: 'Admin memilih ojek yang tersedia, kemudian alur menyiapkan pesan wa.me berisi detail pelanggan dan pesanan, ongkos kirim, serta tautan Google Maps.'
        }
      ]
    },
    architecture: {
      intro: 'Monorepo memisahkan pengalaman pelanggan dari aplikasi operasional, sementara Supabase menjadi backend bersama. Integrasi penuh dan pengujian end-to-end masih menjadi pekerjaan lanjutan.',
      layers: [
        { layer: 'Web pelanggan', content: 'React, TypeScript, Vite', responsibility: 'Katalog QR, kustomisasi menu, keranjang, checkout, dan alur GPS Delivery' },
        { layer: 'Aplikasi operasional', content: 'Flutter', responsibility: 'Admin: master, lokasi, kasir, pesanan, dan pengantaran. Owner: laporan visual berbentuk grafik untuk memantau operasional dan mendukung pengambilan keputusan.' },
        { layer: 'Backend & integrasi', content: 'Supabase, PostgreSQL, Realtime, wa.me, Google Maps', responsibility: 'Data pesanan, pembaruan katalog, dan koordinasi pengiriman' }
      ]
    },
    valueProps: [
      'Menghubungkan tiga aktor (Pelanggan, Admin, dan Owner) dalam satu sistem pemesanan hybrid.',
      'Mendukung pemesanan QR pelanggan serta fungsi operasional Admin, termasuk transaksi kasir dan pengelolaan pesanan.',
      'Menyajikan laporan operasional dalam grafik agar Owner lebih mudah memahami kondisi dan menggunakannya sebagai bahan pengambilan keputusan.',
      'Mendukung koordinasi Delivery melalui WhatsApp dan Maps.'
    ],
    reflection: [
      'Dari proyek ini saya belajar bahwa pengalaman pemesanan yang baik bergantung pada alur yang saling terhubung. Pilihan menu dan topping, keranjang, checkout, lokasi Delivery, hingga proses Admin perlu dirancang sebagai satu perjalanan, bukan fitur yang berdiri sendiri. Activity diagram membantu menyamakan pemahaman alur untuk Pelanggan, Admin, dan Owner.',
      'Proyek masih dalam tahap pengembangan, jadi tampilan dan alur perlu dilanjutkan dengan integrasi serta pengujian menyeluruh. Saya juga melihat laporan grafik untuk Owner sebagai bagian penting: informasi operasional perlu disajikan dengan jelas agar dapat membantu pengambilan keputusan, bukan sekadar menjadi kumpulan data.'
    ],
    repo: 'https://github.com/muhammadsyaiful2601/lapak-jajanan',
    preview: 'assets/projects/lapak-jajanan/owner/dashboard_eksekutif.png',
    gallery: [
      { src: 'assets/projects/lapak-jajanan/Pelanggan/katalog_menu.png', title: 'Katalog Menu', caption: 'Pelanggan menjelajahi daftar menu dan kategori yang tersedia.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/Pelanggan/detail_menu.png', title: 'Detail Menu', caption: 'Informasi menu dan pilihan kustomisasi sebelum ditambahkan ke keranjang.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/Pelanggan/keranjang_belanja.png', title: 'Keranjang Belanja', caption: 'Ringkasan item pesanan sebelum pelanggan melanjutkan checkout.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/Pelanggan/checkout_pembayaran_delivery.png', title: 'Checkout Delivery', caption: 'Alur checkout untuk pesanan Delivery dan detail pengantaran.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/Pelanggan/checkout_pembayaran_pickup.png', title: 'Checkout Pickup', caption: 'Alur checkout dengan pilihan pengambilan pesanan langsung.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/Pelanggan/konfirmasi_pelacakan.png', title: 'Konfirmasi & Pelacakan', caption: 'Konfirmasi pesanan dan informasi untuk memantau prosesnya.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/Pelanggan/riwayat_pesanan_sekarang.png', title: 'Pesanan Berlangsung', caption: 'Daftar pesanan yang sedang diproses pelanggan.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/Pelanggan/riwayat_pesanan_selesai.png', title: 'Riwayat Pesanan Selesai', caption: 'Daftar pesanan pelanggan yang telah selesai.', role: 'Pelanggan' },
      { src: 'assets/projects/lapak-jajanan/admin/dashboard.png', title: 'Dashboard Admin', caption: 'Ringkasan aktivitas operasional untuk Admin.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/katalog_menu.png', title: 'Katalog Menu Admin', caption: 'Pengelolaan daftar menu dan ketersediaan produk.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/kategori_menu.png', title: 'Kategori Menu', caption: 'Pengelolaan kategori yang digunakan pada katalog.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/lokasi%26oprasional.png', title: 'Lokasi & Operasional', caption: 'Pengaturan lokasi gerai dan informasi operasional.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/pesanan_pelanggan.png', title: 'Pesanan Pelanggan', caption: 'Pemantauan dan pengelolaan pesanan yang masuk.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/kasir_pos1.png', title: 'Kasir POS: Transaksi', caption: 'Tampilan awal alur transaksi kasir.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/kasir_pos2.png', title: 'Kasir POS: Rincian', caption: 'Tampilan lanjutan untuk menyusun rincian transaksi.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/kasir_pos3.png', title: 'Kasir POS: Pembayaran', caption: 'Tampilan pembayaran dalam alur kasir POS.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/riwayat_kasir_pos.png', title: 'Riwayat Kasir POS', caption: 'Daftar transaksi yang tercatat melalui kasir.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/admin/riwayat_transaksi.png', title: 'Riwayat Transaksi', caption: 'Riwayat transaksi untuk kebutuhan operasional gerai.', role: 'Admin' },
      { src: 'assets/projects/lapak-jajanan/owner/dashboard.png', title: 'Dashboard Owner', caption: 'Ringkasan visual kondisi operasional untuk Owner.', role: 'Owner' },
      { src: 'assets/projects/lapak-jajanan/owner/analisa_menu_terlaris.png', title: 'Analisa Menu Terlaris', caption: 'Analisa menu yang paling banyak dipesan.', role: 'Owner' },
      { src: 'assets/projects/lapak-jajanan/owner/laporan_penjualan.png', title: 'Laporan Penjualan', caption: 'Visualisasi laporan penjualan untuk membantu memahami tren.', role: 'Owner' },
      { src: 'assets/projects/lapak-jajanan/owner/laporan_transaksi.png', title: 'Laporan Transaksi', caption: 'Ringkasan laporan transaksi operasional.', role: 'Owner' },
      { src: 'assets/projects/lapak-jajanan/owner/laporan_jenis_pengambilan.png', title: 'Laporan Jenis Pengambilan', caption: 'Perbandingan pesanan berdasarkan jenis pengambilan.', role: 'Owner' },
      { src: 'assets/projects/lapak-jajanan/owner/laporan_metode_pembayaran.png', title: 'Laporan Metode Pembayaran', caption: 'Ringkasan metode pembayaran yang digunakan pelanggan.', role: 'Owner' }
    ]
  },
  {
    id: 'sig-pemetaan-sekolah',
    num: '03',
    group: 'completed',
    title: 'Sistem Informasi Geografis Pemetaan Sekolah',
    subtitle: 'Aplikasi pemetaan dan direktori sekolah TK/SD/SMP berbasis peta interaktif dengan studi kasus Kabupaten Tanah Datar, Sumatera Barat.',
    categoryLabel: 'GIS / Web',
    categories: ['gis', 'web'],
    status: 'Proyek Akademik: Fungsional, Selesai',
    theme: 'silver',
    summary: 'Sistem informasi geografis untuk pemetaan sekolah berbasis web menggunakan CodeIgniter, Leaflet, dan MySQL.',
    description: 'GIS Sekolah memetakan sekolah TK, SD, dan SMP di Kabupaten Tanah Datar ke dalam peta interaktif. Data sekolah yang dihimpun dari sumber resmi dapat dicari, disaring, dan dilihat profilnya dari satu tempat, tanpa perlu akun.',
    tech: ['CodeIgniter', 'Vite', 'Tailwind', 'Leaflet', 'GeoJSON', 'Shield', 'MySQL'],
    overview: [
      'GIS Sekolah memetakan sekolah TK, SD, dan SMP di Kabupaten Tanah Datar ke dalam peta interaktif. Data sekolah yang dihimpun dari sumber resmi dapat dicari, disaring, dan dilihat profilnya dari satu tempat, tanpa perlu akun.',
      'Di balik halaman publik ada panel admin dan operator sekolah untuk mengelola data.',
      'Beberapa aspek penting sistem ini mencakup validasi koordinat terhadap batas wilayah, import data massal yang aman diulang, dan pembatasan hak akses berdasarkan peran.'
    ],
    background: {
      intro: 'Proyek ini dikembangkan sebagai tugas Project-Based Learning dengan studi kasus Kabupaten Tanah Datar. Cakupan awalnya tiga kecamatan, lalu diperluas hingga 14 kecamatan. Data sekolah dihimpun dari sumber resmi, dan batas wilayah memakai berkas GeoJSON.',
      problems: [
        { title: 'Informasi tidak terpusat', desc: 'Data sekolah tersebar di banyak berkas, tanpa satu sumber yang bisa dipakai bersama.' },
        { title: 'Sulit diakses publik', desc: 'Masyarakat harus datang atau bertanya langsung untuk mengetahui lokasi dan profil sekolah.' },
        { title: 'Tidak ada konteks spasial', desc: 'Tabel tidak menunjukkan sekolah mana yang berdekatan atau wilayah mana yang belum terpetakan.' },
        { title: 'Pengelolaan manual', desc: 'Setiap pembaruan menuntut entri ulang dan rawan duplikasi, sementara operator hanya boleh mengubah sekolahnya sendiri.' }
      ]
    },
    roles: {
      intro: 'Dalam proyek ini, kontribusi saya berfokus pada perancangan, penyusunan laporan, dan pengujian Black Box.',
      items: [
        { title: 'Perancangan Sistem', desc: 'Membantu merancang kebutuhan, alur penggunaan, dan fitur sistem sebelum implementasi.' },
        { title: 'Laporan & Dokumentasi', desc: 'Menyusun dan merapikan laporan proyek serta mendokumentasikan proses dan hasil kerja tim.' },
        { title: 'Pengujian Black Box', desc: 'Menguji fungsi aplikasi berdasarkan skenario dari sudut pandang pengguna, tanpa meninjau kode program.' },
        { title: 'Pencatatan Hasil Uji', desc: 'Membandingkan hasil aktual dengan hasil yang diharapkan, lalu mencatat status dan bukti pengujian.' },
        { title: 'Kolaborasi Tim', desc: 'Menyampaikan temuan pengujian kepada tim agar dapat ditindaklanjuti.' }
      ]
    },
    featureGroups: [
      {
        id: 'publik',
        label: 'Publik',
        items: [
          { name: 'Beranda', desc: 'Pengantar singkat, delapan sekolah terbaru, dan pertanyaan umum' },
          { name: 'Peta Interaktif', desc: 'Seluruh sekolah dalam satu peta, dengan pengelompokan penanda, filter jenjang, pencarian instan, jendela informasi, tampilan terang atau satelit, dan batas kecamatan' },
          { name: 'Rute ke Sekolah', desc: 'Petunjuk arah dari lokasi pengguna ke sekolah tujuan' },
          { name: 'Lokasi Saya', desc: 'Geolokasi perangkat dengan caching 24 jam agar tidak meminta izin berulang' },
          { name: 'Pencarian & Filter', desc: 'Filter jenjang, status, dan akreditasi, pengurutan, serta paginasi tanpa memuat ulang halaman' },
          { name: 'Detail Sekolah', desc: 'Profil, kontak, visi-misi, statistik siswa dan guru, peta lokasi, serta tiga sekolah terdekat dengan perhitungan jarak' }
        ]
      },
      {
        id: 'admin',
        label: 'Admin / Operator Dinas',
        items: [
          { name: 'Dashboard', desc: 'Total sekolah, siswa, persentase negeri, sebaran akreditasi, dan peta sebaran' },
          { name: 'Kelola Sekolah', desc: 'Form lengkap dengan peta pemilih koordinat dan deteksi kecamatan otomatis' },
          { name: 'Import Data', desc: 'Unggah massal berbasis NPSN, laporan per baris, dan pembuatan akun operator otomatis' },
          { name: 'Manajemen Pengguna', desc: 'Kelola akun, pencarian, filter peran, dan reset kata sandi' },
          { name: 'Manajemen Wilayah', desc: 'Menghubungkan kecamatan dengan berkas batas wilayah dan warna penanda' },
          { name: 'Jenis Fasilitas', desc: 'Data induk fasilitas beserta ikon, dipakai lintas form sekolah' }
        ]
      },
      {
        id: 'operator',
        label: 'Operator Sekolah',
        items: [
          { name: 'Dashboard Mandiri', desc: 'Status kelengkapan profil dan peringatan untuk data yang belum lengkap' },
          { name: 'Profil Sekolah', desc: 'Hanya dapat mengubah sekolah miliknya, ditegakkan di level data' }
        ]
      }
    ],
    actorViews: [
      {
        id: 'publik',
        label: 'Publik',
        context: 'AKSES PUBLIK',
        summary: 'Jelajahi peta sekolah, cari berdasarkan jenjang dan wilayah, lalu buka profil sekolah tanpa perlu akun.',
        flow: ['Jelajahi beranda', 'Cari sekolah', 'Lihat peta & profil'],
        featureGroupIds: ['publik']
      },
      {
        id: 'admin',
        label: 'Admin / Operator Dinas',
        context: 'PENGELOLAAN DATA',
        summary: 'Pantau sebaran sekolah dan kelola data, wilayah, pengguna, serta impor data sekolah.',
        flow: ['Pantau dashboard', 'Kelola data sekolah', 'Atur wilayah & pengguna'],
        featureGroupIds: ['admin']
      },
      {
        id: 'operator',
        label: 'Operator Sekolah',
        context: 'PROFIL SEKOLAH',
        summary: 'Periksa kelengkapan data dan perbarui profil sekolah yang menjadi tanggung jawabnya.',
        flow: ['Periksa dashboard', 'Lengkapi profil', 'Perbarui lokasi & kontak'],
        featureGroupIds: ['operator']
      }
    ],
    technicalHighlights: {
      intro: 'Bagian ini berisi keputusan yang tidak terlihat di layar, tetapi menentukan apakah data bisa dipercaya.',
      points: [
        {
          title: '1. Koordinat diperiksa ulang di server',
          desc: 'Validasi di browser bisa dilewati dengan mematikan JavaScript. Karena itu server memeriksa ulang setiap titik terhadap batas kecamatan berformat GeoJSON, memakai perpotongan garis yang menangani wilayah berbentuk polygon tunggal maupun terpisah. Hasilnya, tidak ada sekolah tersimpan di luar wilayah kecamatannya.'
        },
        {
          title: '2. Import data yang aman diulang',
          desc: 'Import bukan sekadar membaca berkas lalu menyimpannya. Setiap baris melewati validasi dan keputusan yang sama. Satu baris bermasalah tidak menghentikan proses, dan unggah berkas yang sama dua kali tidak menghasilkan duplikat. Laporan akhir mencantumkan jumlah data yang ditambahkan, diperbarui, dan dilewati, beserta kesalahan per nomor baris.',
          tableHeaders: ['Kondisi baris', 'Yang terjadi'],
          tableRows: [
            ['Nama sekolah kosong', 'Dilewati'],
            ['Koordinat tidak valid atau di luar rentang', 'Dilewati, alasan dicatat'],
            ['Kecamatan tidak dikenal', 'Dilewati, alasan dicatat'],
            ['NPSN sudah terdaftar', 'Data diperbarui, identitas dan tautan lama dipertahankan'],
            ['NPSN baru', 'Data ditambahkan, akun operator dibuat otomatis'],
            ['Kesalahan tak terduga', 'Dicatat, proses lanjut ke baris berikutnya']
          ]
        },
        {
          title: '3. Otorisasi berlapis',
          desc: 'Shield menangani keamanan sesi, sementara alur login mengarahkan pengguna sesuai peran. Penegakan terjadi di tiga tempat, yaitu filter rute, matriks izin, dan kepemilikan data pada akun. Menyembunyikan menu tidak cukup. Permintaan langsung ke alamat yang tidak berhak tetap ditolak.',
          tableHeaders: ['Peran', 'Cakupan'],
          tableRows: [
            ['Super Admin', 'Akses penuh, termasuk manajemen wilayah'],
            ['Operator Dinas', 'Seluruh sekolah dan akun operator sekolah'],
            ['Operator Sekolah', 'Hanya profil sekolah miliknya']
          ]
        }
      ]
    },
    architecture: {
      intro: 'Aplikasi dibagi menjadi tiga lapisan. Permintaan melewati pemeriksaan akses, validasi masukan, dan pengambilan data, lalu dikirim sebagai halaman utuh atau data ringkas untuk memperbarui peta dan daftar tanpa memuat ulang halaman. Pemuatan aset juga menyesuaikan lingkungan secara otomatis, sehingga tidak ada alamat yang perlu diubah saat dipasang di server.',
      layers: [
        { layer: 'Tampilan', content: 'Halaman publik, panel admin, panel operator', responsibility: 'Menyajikan data dan menangani interaksi peta' },
        { layer: 'Aplikasi', content: 'Rute, pemeriksa akses, pengendali fitur, model', responsibility: 'Memvalidasi masukan dan menegakkan aturan bisnis' },
        { layer: 'Data', content: 'Basis data relasional dan berkas batas wilayah', responsibility: 'Menjaga konsistensi dan konteks geografis' }
      ]
    },
    valueProps: [
      'Satu sumber data untuk sekolah TK/SD/SMP di Kabupaten Tanah Datar, menggantikan berkas yang tersebar.',
      'Akses publik tanpa akun, sehingga lokasi dan profil sekolah mudah dijangkau.',
      'Pengelolaan terdesentralisasi tetapi terkendali, karena operator hanya menyentuh datanya sendiri.',
      'Fondasi untuk analitik lanjutan, karena struktur data dan lapisan geospasial sudah siap.'
    ],
    stats: [
      { label: 'Wilayah terpetakan', value: '14 kecamatan + 1 kabupaten' },
      { label: 'Berkas batas wilayah', value: '15' },
      { label: 'Peran pengguna', value: '3' },
      { label: 'Tabel data', value: '7' }
    ],
    reflection: [
      'Nilai sebuah aplikasi tidak terletak pada banyaknya fitur, melainkan pada seberapa jauh ia bisa dipercaya. Peta yang indah tidak berarti apa-apa jika satu titik berada di kecamatan yang salah. Form yang lengkap tidak berguna jika import data diam-diam membuat duplikat. Sistem peran tidak ada artinya jika kepemilikan data hanya dijaga oleh tampilan.',
      'Melalui perancangan, penyusunan laporan, dan pengujian Black Box, saya belajar pentingnya memeriksa fitur berdasarkan kebutuhan pengguna, mencatat hasil secara terstruktur, dan menyampaikan temuan dengan jelas kepada tim.'
    ],
    repo: null,
    preview: 'assets/projects/gis/peta.jpg',
    gallery: [
      { src: 'assets/projects/gis/beranda_pengunjung.jpg', title: 'Beranda GIS Sekolah', caption: 'Halaman publik dengan pengantar, daftar sekolah terbaru, dan pertanyaan umum.', role: 'Publik' },
      { src: 'assets/projects/gis/peta.jpg', title: 'Peta Interaktif', caption: 'Peta sekolah dengan batas wilayah, filter jenjang, daftar sekolah, dan statistik.', role: 'Publik' },
      { src: 'assets/projects/gis/cari_sekolah.jpg', title: 'Pencarian Sekolah', caption: 'Direktori sekolah dengan filter jenjang, status, akreditasi, serta pencarian.', role: 'Publik' },
      { src: 'assets/projects/gis/detail_sekolah.jpg', title: 'Detail Sekolah', caption: 'Profil sekolah, informasi akademik, lokasi, dan sekolah terdekat.', role: 'Publik' },
      { src: 'assets/projects/gis/dashboard_super_admin.jpg', title: 'Dashboard Admin', caption: 'Ringkasan jumlah sekolah, status akreditasi, dan peta persebaran.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/data_sekolah.jpg', title: 'Data Sekolah', caption: 'Daftar sekolah dengan pencarian, filter, dan aksi pengelolaan data.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/tambah_data_sekolah.jpg', title: 'Form Data Sekolah', caption: 'Form pengelolaan profil sekolah dan penentuan titik lokasi pada peta.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/import_csv.jpg', title: 'Import Data Sekolah', caption: 'Unggah data sekolah secara massal melalui berkas CSV.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/manajemen_pengguna.jpg', title: 'Manajemen Pengguna', caption: 'Pengelolaan akun dan peran pengguna sistem.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/tambah_pengguna.jpg', title: 'Tambah Pengguna', caption: 'Form untuk menambahkan akun pengguna baru.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/wilayah.jpg', title: 'Manajemen Wilayah', caption: 'Pengelolaan wilayah kecamatan dan batas area pada peta.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/pengaturan_aku_super_admin.jpg', title: 'Pengaturan Akun Admin', caption: 'Pengaturan akun untuk peran Super Admin.', role: 'Admin / Operator Dinas' },
      { src: 'assets/projects/gis/dashboard_operator_sekolah.jpg', title: 'Dashboard Operator', caption: 'Status kelengkapan profil dan tindakan cepat untuk operator sekolah.', role: 'Operator Sekolah' },
      { src: 'assets/projects/gis/profile sekolah.jpg', title: 'Profil Sekolah', caption: 'Form untuk memperbarui identitas, informasi akademik, kontak, dan lokasi sekolah.', role: 'Operator Sekolah' },
      { src: 'assets/projects/gis/pengaturan_akun_operator.jpg', title: 'Pengaturan Akun Operator', caption: 'Pengaturan akun untuk operator sekolah.', role: 'Operator Sekolah' }
    ]
  },
  {
    id: 'mini-library-management',
    num: '04',
    group: 'completed',
    title: 'Mini Library Management',
    subtitle: 'Proyek kelompok UAS Pemrograman Web Framework: aplikasi perpustakaan berbasis Laravel yang diselesaikan dalam satu minggu setelah tema dipilih secara acak.',
    categoryLabel: 'Web / Backend',
    categories: ['web', 'backend'],
    status: 'Proyek Akademik: Selesai',
    theme: 'graphite',
    summary: 'Aplikasi perpustakaan berbasis Laravel dengan katalog buku dan alur peminjaman untuk anggota serta admin.',
    description: 'Mini Library Management dikembangkan sebagai proyek tim untuk UAS Pemrograman Web Framework. Kontribusi saya mencakup antarmuka dan backend peminjaman buku serta halaman utama publik.',
    tech: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Blade', 'Bootstrap 5', 'Vite', 'Open Library API'],
    overview: [
      'Proyek ini merupakan Ujian Akhir Semester mata kuliah Pemrograman Web Framework. Tim mendapat tema Mini Library melalui pemilihan acak dari tiga opsi dan menyelesaikan aplikasi dalam satu minggu.',
      'Aplikasi menyediakan katalog buku serta alur peminjaman: anggota mengajukan dan memantau pinjaman, sementara admin memproses persetujuan, penolakan, dan pengembalian.',
      'Tanggung jawab saya adalah mengembangkan antarmuka dan backend modul peminjaman, termasuk perubahan status dan stok buku, serta membuat halaman utama publik.'
    ],
    background: {
      intro: 'Proyek ini mengangkat kendala umum dalam pengelolaan perpustakaan sederhana: pencarian koleksi dan pencatatan transaksi yang masih dilakukan terpisah dapat memperlambat layanan serta menyulitkan pemantauan pinjaman.',
      problems: [
        { title: 'Pencarian koleksi memakan waktu', desc: 'Jika informasi buku tidak tersusun dalam katalog yang dapat dicari, anggota harus memeriksa koleksi satu per satu untuk menemukan judul atau mengetahui ketersediaannya.' },
        { title: 'Pengajuan pinjaman sulit ditindaklanjuti', desc: 'Tanpa pencatatan status yang teratur, admin perlu memeriksa ulang pengajuan untuk membedakan permintaan yang menunggu, disetujui, atau ditolak.' },
        { title: 'Informasi stok berisiko tidak akurat', desc: 'Peminjaman dan pengembalian yang tidak dicatat secara konsisten dapat membuat jumlah buku pada catatan berbeda dari stok yang tersedia.' },
        { title: 'Tenggat dan riwayat sulit dipantau', desc: 'Anggota perlu mengetahui status dan batas pengembalian bukunya, sementara admin membutuhkan riwayat transaksi untuk menelusuri proses pinjaman.' }
      ]
    },
    roles: {
      intro: 'Kontribusi saya berfokus pada modul peminjaman, mulai dari antarmuka hingga backend, serta halaman utama publik.',
      items: [
        { title: 'Antarmuka Modul Peminjaman', desc: 'Menyusun halaman daftar pinjaman aktif, riwayat, dan detail transaksi, termasuk informasi tanggal, status, serta aksi sesuai hak akses pengguna.' },
        { title: 'Backend Modul Peminjaman', desc: 'Mengimplementasikan pengajuan dan pemrosesan pinjaman, pemeriksaan stok, perubahan status, serta pencatatan pengembalian.' },
        { title: 'Halaman Utama Publik', desc: 'Membuat halaman pengenalan layanan yang memuat manfaat, contoh koleksi, serta tautan untuk masuk dan mendaftar.' }
      ]
    },
    featureGroups: [
      {
        id: 'modul-peminjaman',
        label: 'Peminjaman Buku',
        summary: 'Pengajuan, persetujuan, dan pemantauan pinjaman',
        items: [
          { name: 'Pengajuan Pinjaman', desc: 'Anggota yang telah masuk dapat mengajukan pinjaman dari halaman buku. Pengajuan tidak dapat dibuat jika stok kosong.' },
          { name: 'Persetujuan Admin', desc: 'Admin dapat menyetujui atau menolak pengajuan yang masih menunggu.' },
          { name: 'Status & Tenggat Pengembalian', desc: 'Pinjaman memiliki empat status: menunggu, disetujui, ditolak, dan dikembalikan. Tenggat pengembalian ditetapkan tujuh hari setelah pengajuan.' },
          { name: 'Pengembalian & Pembaruan Stok', desc: 'Stok berkurang saat pinjaman disetujui dan bertambah kembali setelah buku dikembalikan.' },
          { name: 'Pinjaman Aktif & Riwayat', desc: 'Anggota dapat melihat pinjaman miliknya. Admin dapat mencari transaksi berdasarkan judul buku atau nama peminjam.' }
        ]
      },
      {
        id: 'landing-page',
        label: 'Halaman Utama',
        summary: 'Pengenalan layanan dan akses ke aplikasi',
        items: [
          { name: 'Pengenalan Layanan', desc: 'Memperkenalkan perpustakaan dan memberikan akses untuk masuk atau membuat akun.' },
          { name: 'Manfaat Aplikasi', desc: 'Menjelaskan kemudahan menemukan buku, mengajukan pinjaman, dan memantau status.' },
          { name: 'Pratinjau Koleksi', desc: 'Menampilkan beberapa contoh buku sebagai gambaran katalog perpustakaan.' },
          { name: 'Tampilan Responsif', desc: 'Menyusun halaman agar nyaman digunakan melalui desktop maupun perangkat seluler.' }
        ]
      },
      {
        id: 'localization',
        label: 'Dukungan Bahasa',
        summary: 'Antarmuka tersedia dalam Bahasa Indonesia dan Bahasa Inggris.',
        items: [
          { name: 'Pilihan Bahasa', desc: 'Antarmuka tersedia dalam Bahasa Indonesia dan Bahasa Inggris, dengan terjemahan untuk alur anggota maupun admin, mulai dari katalog dan pengelolaan buku hingga peminjaman. Laravel menerapkan bahasa yang dipilih secara konsisten di setiap halaman dan mempertahankan preferensi pengguna saat berpindah halaman.' }
        ]
      },
      {
        id: 'katalog-admin',
        label: 'Fitur Pendukung Tim',
        summary: 'Fitur pendukung aplikasi yang dikembangkan tim',
        items: [
          { name: 'Pencarian Buku', desc: 'Katalog dapat ditelusuri berdasarkan judul, penulis, kategori, atau ISBN.' },
          { name: 'Pengelolaan Data Buku', desc: 'Admin dapat menambahkan, memperbarui, dan menghapus data buku.' },
          { name: 'Pencarian Metadata Buku', desc: 'Admin dapat mencari informasi buku berdasarkan ISBN atau judul melalui Open Library.' },
          { name: 'Akun & Hak Akses', desc: 'Sistem autentikasi membedakan akses anggota dan admin.' }
        ]
      }
    ],
    technicalHighlights: {
      intro: 'Backend peminjaman memisahkan pengajuan anggota, keputusan admin, dan pembaruan stok buku.',
      points: [
        {
          title: 'Status pinjaman dan ketersediaan buku',
          desc: 'Setiap pengajuan dimulai dengan status menunggu. Setelah admin menyetujui pinjaman, stok buku berkurang; stok bertambah kembali saat buku dikembalikan.'
        },
        {
          title: 'Pemisahan logika melalui Service Layer',
          desc: 'LoanController mengatur permintaan dan tampilan, sementara LoanService menangani aturan pengajuan, persetujuan, penolakan, dan pengembalian.'
        },
        {
          title: 'Akses sesuai peran pengguna',
          desc: 'Anggota hanya melihat transaksi miliknya. Admin dapat mencari pinjaman berdasarkan judul buku atau nama peminjam serta memproses pengajuan.'
        }
      ]
    },
    architecture: {
      intro: 'Aplikasi menggunakan pola MVC Laravel dengan pemisahan antara tampilan, logika aplikasi, dan penyimpanan data.',
      layers: [
        { layer: 'Antarmuka', content: 'Blade, Bootstrap 5, CSS, Vite', responsibility: 'Menampilkan halaman utama, katalog, dan modul peminjaman.' },
        { layer: 'Logika Aplikasi', content: 'Laravel 12, Controllers, Middleware, LoanService', responsibility: 'Mengatur autentikasi, hak akses, pencarian, dan alur peminjaman.' },
        { layer: 'Data & Integrasi', content: 'MySQL, Eloquent, migrations, Open Library', responsibility: 'Menyimpan data buku, pengguna, dan pinjaman serta mencari metadata buku.' }
      ]
    },
    reflection: [
      'Pengerjaan dengan tenggat satu minggu melatih saya memprioritaskan kebutuhan utama dan menyelaraskan antarmuka dengan aturan backend.',
      'Saya menerapkan pemisahan logika peminjaman ke dalam service agar perubahan status, persetujuan admin, dan pembaruan stok tetap mengikuti alur yang konsisten.'
    ],
    repo: 'https://github.com/dzaki09-code/Perpustakaan_mini',
    actorViews: [
      {
        id: 'publik',
        label: 'Publik',
        context: 'HALAMAN UTAMA',
        summary: 'Kenali layanan perpustakaan dan lihat pilihan buku sebelum masuk atau mendaftar.',
        flow: ['Jelajahi halaman utama', 'Lihat koleksi', 'Masuk atau daftar'],
        featureGroupIds: ['landing-page']
      },
      {
        id: 'anggota',
        label: 'Anggota',
        context: 'KATALOG & PEMINJAMAN',
        summary: 'Cari buku, ajukan pinjaman, lalu pantau status dan riwayat peminjaman.',
        flow: ['Masuk ke akun', 'Cari dan ajukan pinjaman', 'Pantau status & riwayat'],
        featureGroupIds: ['modul-peminjaman']
      },
      {
        id: 'admin',
        label: 'Admin',
        context: 'PENGELOLAAN PERPUSTAKAAN',
        summary: 'Kelola buku dan pengguna, proses pengajuan, serta catat pengembalian.',
        flow: ['Tinjau dashboard', 'Kelola buku & pengguna', 'Proses pinjaman'],
        featureGroupIds: ['modul-peminjaman', 'katalog-admin']
      }
    ],
    preview: 'assets/projects/perpus-mini/landing-page.png',
    gallery: [
      { src: 'assets/projects/perpus-mini/landing-page.png', title: 'Halaman Utama Mini Library', caption: 'Halaman publik untuk memperkenalkan layanan dan koleksi perpustakaan.', role: 'Publik' },
      { src: 'assets/projects/perpus-mini/login.png', title: 'Login Anggota', caption: 'Halaman masuk untuk mengakses fitur anggota perpustakaan.', role: 'Anggota' },
      { src: 'assets/projects/perpus-mini/register.png', title: 'Pendaftaran Anggota', caption: 'Formulir pendaftaran akun anggota perpustakaan.', role: 'Anggota' },
      { src: 'assets/projects/perpus-mini/anggota-perpus/dashboard.png', title: 'Dashboard Anggota', caption: 'Ringkasan aktivitas anggota setelah masuk ke aplikasi.', role: 'Anggota' },
      { src: 'assets/projects/perpus-mini/anggota-perpus/daftar-buku.png', title: 'Katalog Buku Anggota', caption: 'Daftar buku yang dapat ditelusuri anggota.', role: 'Anggota' },
      { src: 'assets/projects/perpus-mini/anggota-perpus/peminjaman-saya.png', title: 'Pinjaman Saya', caption: 'Daftar pengajuan dan pinjaman milik anggota.', role: 'Anggota' },
      { src: 'assets/projects/perpus-mini/anggota-perpus/riwayat-pinjaman.png', title: 'Riwayat Pinjaman Anggota', caption: 'Riwayat transaksi peminjaman anggota.', role: 'Anggota' },
      { src: 'assets/projects/perpus-mini/anggota-perpus/profile.png', title: 'Profil Anggota', caption: 'Informasi profil akun anggota.', role: 'Anggota' },
      { src: 'assets/projects/perpus-mini/admin/dashboard.png', title: 'Dashboard Admin', caption: 'Ringkasan pengelolaan perpustakaan untuk admin.', role: 'Admin' },
      { src: 'assets/projects/perpus-mini/admin/daftar-buku.png', title: 'Pengelolaan Buku', caption: 'Daftar koleksi buku yang dapat dikelola admin.', role: 'Admin' },
      { src: 'assets/projects/perpus-mini/admin/tambah-buku.png', title: 'Tambah Buku', caption: 'Formulir untuk menambahkan koleksi buku.', role: 'Admin' },
      { src: 'assets/projects/perpus-mini/admin/daftar-pengguna.png', title: 'Daftar Pengguna', caption: 'Daftar akun pengguna perpustakaan yang dikelola admin.', role: 'Admin' },
      { src: 'assets/projects/perpus-mini/admin/peminjaman.png', title: 'Pengajuan Peminjaman', caption: 'Daftar pengajuan pinjaman yang menunggu penanganan admin.', role: 'Admin' },
      { src: 'assets/projects/perpus-mini/admin/detail-peminjaman.png', title: 'Detail Peminjaman', caption: 'Rincian transaksi peminjaman untuk ditinjau admin.', role: 'Admin' },
      { src: 'assets/projects/perpus-mini/admin/riwayat-peminjaman.png', title: 'Riwayat Peminjaman Admin', caption: 'Riwayat transaksi perpustakaan pada sisi admin.', role: 'Admin' },
      { src: 'assets/projects/perpus-mini/admin/profile.png', title: 'Profil Admin', caption: 'Informasi profil akun admin.', role: 'Admin' }
    ]
  },
  {
    id: 'umkm-finance-management',
    num: '05',
    group: 'completed',
    title: 'UMKM Finance Management',
    subtitle: 'Sistem Manajemen Keuangan UMKM untuk mata kuliah Web Dinamis menggunakan PHP, Bootstrap, dan database SQL (MySQL).',
    categoryLabel: 'Web',
    categories: ['web'],
    status: 'Proyek Akademik: Selesai',
    theme: 'silver',
    summary: 'Aplikasi pengelolaan keuangan UMKM berbasis PHP, Bootstrap, dan MySQL.',
    description: 'Sistem Manajemen Keuangan UMKM yang dikembangkan pada mata kuliah Web Dinamis menggunakan PHP native, framework tampilan Bootstrap, dan database relasional SQL (MySQL) untuk mengelola stok, kategori, pemasukan, pengeluaran, pengguna, dan laporan.',
    tech: ['PHP', 'Bootstrap', 'MySQL', 'SQL'],
    overview: [
      'UMKM Finance Management adalah aplikasi web dinamis yang dibangun untuk membantu pelaku UMKM mencatat serta memantau kondisi keuangan usaha secara terpusat.',
      'Aplikasi ini dikembangkan pada mata kuliah Web Dinamis dengan fokus utama pada pemrograman server-side menggunakan PHP, perancangan antarmuka responsif dengan Bootstrap, serta pengelolaan basis data relasional SQL (MySQL).',
      'Sistem menyediakan fitur lengkap mulai dari autentikasi berbasis peran (Admin & Owner), Dashboard ringkasan dengan grafik pemasukan vs pengeluaran, Master Data (Stok Barang, Kategori, User), Transaksi Pemasukan dan Pengeluaran, hingga Laporan Lengkap yang dapat dicetak atau diekspor ke format DOC.'
    ],
    background: {
      intro: 'Banyak pelaku UMKM masih mencatat transaksi penjualan, pembelian stok, dan biaya operasional secara manual sehingga menyulitkan pemantauan arus kas dan pembuatan laporan keuangan.',
      problems: [
        { title: 'Pencatatan transaksi terpisah', desc: 'Data pemasukan, pengeluaran, dan stok barang belum terhubung dalam satu basis data SQL.' },
        { title: 'Sulit memantau arus kas', desc: 'Pemilik usaha kesulitan melihat perbandingan pemasukan, pengeluaran, dan laba secara cepat.' },
        { title: 'Kontrol akses pengguna', desc: 'Diperlukan pemisahan hak akses antara peran Owner dan Admin dalam mengelola data.' },
        { title: 'Pembuatan laporan lambat', desc: 'Rekapitulasi laporan keuangan dan stok barang membutuhkan penyusunan ulang secara manual.' }
      ]
    },
    roles: {
      intro: 'Dalam proyek mata kuliah Web Dinamis ini, fokus utama pengerjaan saya meliputi pengembangan PHP, Bootstrap, dan database SQL.',
      items: [
        { title: 'Pengembangan PHP & Logika Server', desc: 'Mengimplementasikan proses CRUD, autentikasi sesi, filter data tanggal, dan modul transaksi pemasukan.' },
        { title: 'Antarmuka Bootstrap', desc: 'Menyusun tampilan dashboard, tabel data, form input, serta navigasi responsif menggunakan Bootstrap.' },
        { title: 'Perancangan Database SQL', desc: 'Merancang skema tabel relasional MySQL untuk user, kategori, stok barang, pemasukan, pengeluaran, dan profil toko.' },
        { title: 'Integrasi Laporan', desc: 'Menghubungkan ringkasan transaksi dan stok ke halaman Laporan Lengkap dengan fitur Cetak dan Export DOC.' }
      ]
    },
    featureGroups: [
      {
        id: 'dashboard-profil',
        label: 'Dashboard & Profil',
        screenshots: ['assets/projects/umkm/login.png', 'assets/projects/umkm/dashboard.jpg', 'assets/projects/umkm/profile.jpg'],
        items: [
          { name: 'Login UMKM', desc: 'Autentikasi pengguna dengan dukungan peran Admin dan Owner' },
          { name: 'Dashboard Keuangan', desc: 'Kartu ringkasan total transaksi, total barang, pemasukan, laba, grafik arus kas, dan transaksi terbaru' },
          { name: 'Profil Pribadi & Toko', desc: 'Pengelolaan informasi akun, ubah password, serta pengaturan identitas dan kontak toko' }
        ]
      },
      {
        id: 'master-data',
        label: 'Master Data',
        screenshots: ['assets/projects/umkm/stok.jpg', 'assets/projects/umkm/kategori.jpg', 'assets/projects/umkm/users.png'],
        items: [
          { name: 'Manajemen Stok Barang', desc: 'Pantau total barang, nilai stok, peringatan stok rendah, serta filter kategori dan rentang stok' },
          { name: 'Daftar Kategori', desc: 'Pengelolaan kategori biaya dan penjualan (Operasional, Bahan Baku, Penjualan) beserta aksi edit/hapus' },
          { name: 'Manajemen User', desc: 'Kelola akun pengguna dengan pembedaan role Owner dan Admin' }
        ]
      },
      {
        id: 'transaksi-laporan',
        label: 'Transaksi & Laporan',
        screenshots: ['assets/projects/umkm/pemasukan.jpg', 'assets/projects/umkm/pengeluaran.jpg', 'assets/projects/umkm/laporan.jpg'],
        items: [
          { name: 'Daftar Pemasukan', desc: 'Pencatatan dan pencarian transaksi pemasukan dengan filter rentang tanggal' },
          { name: 'Daftar Pengeluaran', desc: 'Pencatatan biaya pengeluaran berdasarkan jenis pengeluaran dan periode tanggal' },
          { name: 'Laporan Lengkap UMKM', desc: 'Rekap keuangan, pemasukan, pengeluaran, dan stok barang dilengkapi tombol Cetak Laporan & Export DOC' }
        ]
      }
    ],
    technicalHighlights: {
      intro: 'Keputusan teknis utama berfokus pada keterhubungan data antar tabel SQL dan kemudahan penyajian informasi di Bootstrap.',
      points: [
        {
          title: '1. Relasi Database SQL untuk Transaksi & Stok',
          desc: 'Data pemasukan, pengeluaran, kategori, stok barang, dan user disimpan pada database MySQL dengan relasi yang terstruktur sehingga ringkasan dashboard dan laporan dapat dihitung langsung dari query SQL.'
        },
        {
          title: '2. Pemisahan Peran & Modul Laporan',
          desc: 'Sistem mendukung peran Owner dan Admin serta menyediakan filter rentang tanggal pada halaman transaksi dan laporan lengkap.',
          tableHeaders: ['Modul', 'Fungsi Utama'],
          tableRows: [
            ['Master Data', 'Manajemen Stok Barang, Daftar Kategori, dan Manajemen User (Owner/Admin)'],
            ['Transaksi', 'Pencatatan Daftar Pemasukan dan Daftar Pengeluaran dengan filter tanggal'],
            ['Laporan Lengkap', 'Rekap Keuangan, Pemasukan, Pengeluaran, Stok Barang, Cetak & Export DOC']
          ]
        }
      ]
    },
    architecture: {
      intro: 'Aplikasi dibangun menggunakan arsitektur web dinamis berbasis server-side PHP dan MySQL.',
      layers: [
        { layer: 'Tampilan (Bootstrap)', content: 'Navbar, Kartu KPI, Grafik, Tabel & Form', responsibility: 'Menyajikan antarmuka dashboard, master data, transaksi, dan laporan secara responsif' },
        { layer: 'Aplikasi (PHP)', content: 'Autentikasi, Filter Tanggal, CRUD & Export', responsibility: 'Memproses logika bisnis, sesi login, dan perhitungan ringkasan keuangan' },
        { layer: 'Basis Data (SQL)', content: 'MySQL (User, Kategori, Barang, Transaksi)', responsibility: 'Menyimpan data operasional UMKM secara terpusat dan relasional' }
      ]
    },
    valueProps: [
      'Menyatukan pencatatan pemasukan, pengeluaran, stok barang, dan laporan keuangan UMKM dalam satu aplikasi web.',
      'Mempermudah pemantauan performa usaha lewat kartu KPI dan grafik pada halaman Dashboard.',
      'Menyediakan rekap laporan siap cetak dan ekspor DOC tanpa perlu menghitung ulang secara manual.'
    ],
    stats: [
      { label: 'Modul utama', value: '9' },
      { label: 'Peran pengguna', value: '2' },
      { label: 'Jenis laporan', value: '4' },
      { label: 'Stack inti', value: 'PHP + SQL' }
    ],
    reflection: [
      'Melalui proyek mata kuliah Web Dinamis ini, saya memperdalam cara menghubungkan logika backend PHP, antarmuka Bootstrap, dan query database SQL agar data transaksi, stok barang, dan laporan keuangan tetap sinkron.',
      'Pengalaman membangun alur CRUD, filter periode tanggal, dan manajemen peran memberi pemahaman kuat tentang bagaimana aplikasi web dinamis bekerja secara nyata untuk kebutuhan UMKM.'
    ],
    repo: 'https://github.com/Alyaaa034/UMKM-Finance',
    preview: 'assets/projects/umkm/dashboard.jpg',
    galleryMode: 'feature-screenshots',
    gallery: [
      { src: 'assets/projects/umkm/dashboard.jpg', title: 'Dashboard Keuangan UMKM', caption: 'Ringkasan profil toko, KPI transaksi, grafik arus kas, dan ringkasan keuangan.' },
      { src: 'assets/projects/umkm/login.png', title: 'Halaman Login UMKM', caption: 'Autentikasi masuk sistem dengan akun Admin dan Owner.' },
      { src: 'assets/projects/umkm/stok.jpg', title: 'Manajemen Stok Barang', caption: 'Monitoring jumlah barang, nilai stok, stok rendah, serta filter kategori.' },
      { src: 'assets/projects/umkm/kategori.jpg', title: 'Daftar Kategori', caption: 'Pengelolaan kategori Operasional, Bahan Baku, dan Penjualan.' },
      { src: 'assets/projects/umkm/pemasukan.jpg', title: 'Daftar Pemasukan', caption: 'Pencatatan pemasukan harian dengan filter rentang tanggal dan pencarian.' },
      { src: 'assets/projects/umkm/pengeluaran.jpg', title: 'Daftar Pengeluaran', caption: 'Pencatatan pengeluaran berdasarkan jenis pengeluaran dan periode.' },
      { src: 'assets/projects/umkm/laporan.jpg', title: 'Laporan Lengkap UMKM', caption: 'Rekap keuangan, pemasukan, pengeluaran, dan stok dengan Cetak & Export DOC.' },
      { src: 'assets/projects/umkm/users.png', title: 'Manajemen User', caption: 'Pengelolaan akun pengguna dengan pembedaan role Owner dan Admin.' },
      { src: 'assets/projects/umkm/profile.jpg', title: 'Halaman Profile', caption: 'Pengaturan profil pribadi, ubah password, dan profil toko.' }
    ]
  },
];
