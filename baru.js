// ========== 🗂️ APLIKASI INVESTASI ASET - script.js ==========
// 🎯 Single Page Application (SPA) untuk platform investasi digital
// 📝 Fitur: Splash screen, filter produk, form investasi, struk digital, toast notification
// 👨‍💻 Disusun untuk pembelajaran web development step-by-step

// ========== 🌍 VARIABEL GLOBAL ==========
// Menyimpan data produk yang dipilih user agar bisa diakses lintas fungsi
let produkDipilih = { nama: '', harga: 0 };


// ========== 🚀 SPLASH SCREEN LOGIC ==========
// Dieksekusi otomatis setelah seluruh halaman selesai dimuat
window.onload = function() {
    let progress = 0;
    const bar = document.getElementById('barFill');

    const interval = setInterval(function() {
        progress += 1; // Naik 2% setiap 100ms → 5 detik total animasi
        bar.style.width = progress + '%';

        if (progress >= 100) {
            clearInterval(interval); // Hentikan animasi agar tidak memory leak

            // Jeda 300ms sebelum fade out (efek "napas" visual)
            setTimeout(function() {
                document.getElementById('splash').style.opacity = '0';

                // Tunggu 500ms (durasi CSS transition) sebelum sembunyikan elemen
                setTimeout(function() {
                    document.getElementById('splash').classList.add('hidden');
                    document.getElementById('landing').classList.remove('hidden');
                }, 500);
            }, 300);
        }
    }, 100); // Eksekusi tiap 100ms
};


// ========== 🏠 FUNGSI: MASUK KE APLIKASI ==========
// Dipanggil saat user klik tombol "Masuk ke Dashboard"
function masukAplikasi() {
    document.getElementById('landing').classList.add('hidden');
    document.getElementById('aplikasi').classList.remove('hidden');
    tampilkanSemua(); // Tampilkan semua produk sebagai default
}


// ========== 📱 MENU SIDEBAR ==========
// Buka menu sidebar (dipanggil dari tombol hamburger ☰)
function bukaMenu() {
    document.getElementById('menu').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Tutup menu sidebar (dipanggil dari tombol X atau klik overlay)
function tutupMenu() {
    document.getElementById('menu').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}


// ========== 🔍 FUNGSI: FILTER PRODUK ==========
// Parameter: kategori (string), element (tombol yang diklik)
function filterProduk(kategori, element) {
    
    // ✨ STEP 1: Reset highlight menu
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');

    // ✨ STEP 2: Update judul halaman berdasarkan kategori
    const judulMap = {
        'semua': '✨ Semua Aset',
        'kendaraan': '🚗 Kendaraan',
        'properti': '🏠 Properti',
        'emas': '💎 barang fisik',
        'koleksi': '🍷 Koleksi',
        'produktif': '🏭 Bisnis Produktif'
    };
    document.getElementById('judulHalaman').textContent = judulMap[kategori];

    // ✨ STEP 3: Filter kartu produk
    const cards = document.querySelectorAll('.card');
    let jumlah = 0;

    cards.forEach(card => {
        if (kategori === 'semua' || card.dataset.kategori === kategori) {
            card.style.display = 'block';
            jumlah++;
        } else {
            card.style.display = 'none';
        }
    });

    // ✨ STEP 4: Update counter produk
    document.getElementById('jumlahProduk').textContent = jumlah + ' produk';

    // ✨ STEP 5: Auto-tutup menu di mobile (layar < 768px)
    if (window.innerWidth < 768) {
        tutupMenu();
    }
}

// Fungsi helper: reset ke kondisi awal (semua produk tampil)
function tampilkanSemua() {
    const semuaMenu = document.querySelector('.menu-item:first-child');
    filterProduk('semua', semuaMenu);
}


// ========== 📝 FORM INVESTASI: MODAL HANDLING ==========
// Buka modal form investasi
function bukaForm(namaProduk, harga) {
    produkDipilih = { nama: namaProduk, harga: harga };
    document.getElementById('modalForm').classList.remove('hidden');
    document.querySelector('#modalForm form').reset();
}

// Tutup modal form investasi
function tutupForm() {
    document.getElementById('modalForm').classList.add('hidden');
}

// Submit form investasi
function kirimData(event) {
    event.preventDefault(); // Cegah reload halaman

    // ✨ STEP 1: Ambil nilai input form
    const data = {
        nama: document.getElementById('nama').value,
        telepon: document.getElementById('telepon').value,
        email: document.getElementById('email').value,
        alamat: document.getElementById('alamat').value
    };

    // ✨ STEP 2: Validasi input wajib
    if (!data.nama || !data.telepon || !data.email) {
        tampilkanToast('⚠️ Mohon lengkapi semua data!');
        return;
    }

    // ✨ STEP 3: Proses sukses
    tutupForm();
    tampilkanStruk(data);
}


// ========== 🧾 FUNGSI: TAMPILKAN STRUK DIGITAL ==========
function tampilkanStruk(data) {
    
    // 🎫 Generate nomor transaksi unik
    const noTransaksi = 'MS-' + Date.now().toString(36).toUpperCase();

    // 📅 Format tanggal & waktu Indonesia
    const tanggal = new Date().toLocaleString('id-ID', {
        dateStyle: 'full',
        timeStyle: 'short'
    });

    // 🧾 Isi data ke elemen struk
    document.getElementById('strukNo').textContent = noTransaksi;
    document.getElementById('strukTanggal').textContent = tanggal;
    document.getElementById('strukNama').textContent = data.nama;
    document.getElementById('strukTelepon').textContent = data.telepon;
    document.getElementById('strukEmail').textContent = data.email;
    document.getElementById('strukProduk').textContent = produkDipilih.nama;

    // 🏷️ Deteksi kategori produk berdasarkan kata kunci
    let kategori = 'Lainnya';
    if (produkDipilih.nama.includes('Mercedes') || produkDipilih.nama.includes('Lamborghini')) {
        kategori = 'Kendaraan';
    } else if (produkDipilih.nama.includes('Villa') || produkDipilih.nama.includes('Penthouse')) {
        kategori = 'Properti';
    } else if (produkDipilih.nama.includes('Gold')) {
        kategori = 'Emas';
    } else if (produkDipilih.nama.includes('Rolex') || produkDipilih.nama.includes('Diamond')) {
        kategori = 'Koleksi';
    } else if (produkDipilih.nama.includes('Solar')) {
        kategori = 'Bisnis Produktif';
    }
    document.getElementById('strukKategori').textContent = kategori;

    // 💰 Format harga ke Rupiah
    const formatRupiah = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(produkDipilih.harga);
    document.getElementById('strukTotal').textContent = formatRupiah;

    // 🪟 Tampilkan modal struk
    document.getElementById('modalStruk').classList.remove('hidden');
    tampilkanToast('✅ Investasi berhasil!');
}

// Tutup modal struk
function tutupStruk() {
    document.getElementById('modalStruk').classList.add('hidden');
}


// ========== 🔔 FUNGSI: TOAST NOTIFICATION ==========
function tampilkanToast(pesan) {
    const toast = document.getElementById('toast');
    toast.textContent = pesan;
    toast.classList.add('show');
    
    setTimeout(function() {
        toast.classList.remove('show');
    }, 3000); // Hilang setelah 3 detik
}


// ========== 🎁 FUNGSI UTILITAS (BONUS) ==========

// Format angka ke Rupiah (reusable)
function formatToRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(angka);
}

// Validasi email sederhana dengan regex
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Generate ID unik dengan prefix custom
function generateUniqueId(prefix = 'ID') {
    return prefix + '-' + Date.now().toString(36).toUpperCase();
}

// Debounce: optimasi event listener (search, resize, scroll)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 🎯 Export fungsi (opsional, jika menggunakan module system)
// export { formatToRupiah, isValidEmail, generateUniqueId, debounce };

// ========== 🏁 END OF FILE ==========
// ✅ Semua fungsi siap dipanggil dari HTML
// 💡 Tips debugging: gunakan console.log() di browser DevTools
// 🔐 Untuk produksi: tambahkan validasi backend & error handling yang lebih ketat