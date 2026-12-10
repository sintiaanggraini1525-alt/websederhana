

/* =====================================
   1. KONFIGURASI SUPABASE
===================================== */

const SUPABASE_URL =
    "https://kekqwgpjcfqvbqdvttxt.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_WcI5ZnDf4TZHA6gy0TP9MQ_dNeCfzcH";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


/* =====================================
   2. LOGIN DAN REGISTER
===================================== */

let authMode = "login";
let currentUser = null;

function openAuth(mode = "login") {
    authMode = mode;

    document.getElementById("auth-overlay")
        .classList.add("active");

    updateAuthForm();

    document.getElementById("auth-message").textContent = "";
}

function closeAuth(event) {
    if (event && event.target.id !== "auth-overlay") {
        return;
    }

    document.getElementById("auth-overlay")
        .classList.remove("active");
}

function switchAuthMode() {
    authMode = authMode === "login" ? "register" : "login";

    updateAuthForm();

    document.getElementById("auth-message").textContent = "";
}

function updateAuthForm() {
    const title = document.getElementById("auth-title");
    const description = document.getElementById("auth-description");
    const submitButton = document.getElementById("auth-submit-btn");
    const switchText = document.getElementById("auth-switch-text");
    const switchButton = document.getElementById("auth-switch-btn");
    const password = document.getElementById("auth-password");

    if (authMode === "login") {
        title.textContent = "Selamat Datang!";
        description.textContent = "Login untuk melanjutkan belanja.";
        submitButton.textContent = "Login";
        switchText.textContent = "Belum punya akun?";
        switchButton.textContent = "Daftar sekarang";
        password.autocomplete = "current-password";
    } else {
        title.textContent = "Buat Akun Baru";
        description.textContent = "Daftar untuk bergabung dengan Luna Bracelet.";
        submitButton.textContent = "Daftar Sekarang";
        switchText.textContent = "Sudah punya akun?";
        switchButton.textContent = "Login sekarang";
        password.autocomplete = "new-password";
    }
}

function showAuthMessage(message, success = false) {
    const element = document.getElementById("auth-message");

    element.textContent = message;
    element.style.color = success ? "#218838" : "#dc3545";
}

// Mengirim formulir
document.getElementById("auth-form").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const email = document.getElementById("auth-email")
            .value.trim();

        const password = document.getElementById("auth-password")
            .value;

        const submitButton =
            document.getElementById("auth-submit-btn");

        if (!email || !password) {
            showAuthMessage("Email dan password harus diisi.");
            return;
        }

        if (password.length < 6) {
            showAuthMessage("Password minimal 6 karakter.");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Memproses...";

        try {

            if (authMode === "register") {

                // REGISTER SUPABASE
                const { data, error } =
                    await supabaseClient.auth.signUp({
                        email: email,
                        password: password
                    });

                if (error) throw error;

                if (data.session) {
                    showAuthMessage(
                        "Pendaftaran berhasil! Selamat datang.",
                        true
                    );

                    setTimeout(() => {
                        closeAuth();
                    }, 1200);

                } else {
                    showAuthMessage(
                        "Pendaftaran berhasil. Periksa email untuk konfirmasi.",
                        true
                    );
                }

            } else {

                // LOGIN SUPABASE
                const { data, error } =
                    await supabaseClient.auth.signInWithPassword({
                        email: email,
                        password: password
                    });

                if (error) throw error;

                showAuthMessage(
                    "Login berhasil! Selamat berbelanja.",
                    true
                );

                setTimeout(() => {
                    closeAuth();
                }, 1000);
            }

        } catch (error) {

            showAuthMessage(error.message);

        } finally {

            submitButton.disabled = false;

            updateAuthForm();
        }
    }
);


/* =====================================
   3. STATUS LOGIN DAN LOGOUT
===================================== */

function updateAuthUI(user) {
    currentUser = user;

    const loginButton =
        document.getElementById("login-open-btn");

    const logoutButton =
        document.getElementById("logout-btn");

    const userEmail =
        document.getElementById("user-email");

    if (user) {

        loginButton.hidden = true;
        logoutButton.hidden = false;
        userEmail.hidden = false;

        userEmail.textContent = user.email;

    } else {

        loginButton.hidden = false;
        logoutButton.hidden = true;
        userEmail.hidden = true;

        userEmail.textContent = "";
    }
}

async function logout() {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert("Gagal logout: " + error.message);
        return;
    }

    updateAuthUI(null);

    alert("Kamu berhasil logout.");
}

async function initializeAuth() {

    const { data, error } =
        await supabaseClient.auth.getSession();

    if (error) {
        console.error("Gagal memeriksa sesi:", error.message);
        return;
    }

    updateAuthUI(data.session?.user || null);

    supabaseClient.auth.onAuthStateChange(
        (event, session) => {
            updateAuthUI(session?.user || null);
        }
    );
}


/* =====================================
   4. DATA PRODUK
===================================== */

const products = [
    {
        id: 1,
        name: "Gelang Pearl Elegance",
        category: "Gelang Mutiara",
        price: 45000,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
        description: "Gelang mutiara dengan desain elegan."
    },
    {
        id: 2,
        name: "Gelang Pink Beads",
        category: "Manik-manik",
        price: 25000,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500",
        description: "Gelang manik-manik warna pink."
    },
    {
        id: 3,
        name: "Gelang Gold Fashion",
        category: "Gelang Fashion",
        price: 65000,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500",
        description: "Gelang fashion dengan sentuhan emas."
    },
    {
        id: 4,
        name: "Gelang Couple Heart",
        category: "Gelang Couple",
        price: 55000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
        description: "Gelang pasangan dengan desain menarik."
    },
    {
        id: 5,
        name: "Gelang Crystal",
        category: "Gelang Fashion",
        price: 75000,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500",
        description: "Gelang kristal dengan tampilan mewah."
    },
    {
        id: 6,
        name: "Gelang Colorful",
        category: "Manik-manik",
        price: 20000,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500",
        description: "Gelang warna-warni yang ceria."
    },
    {
        id: 7,
        name: "Gelang White Pearl",
        category: "Gelang Mutiara",
        price: 50000,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500",
        description: "Gelang mutiara putih minimalis."
    },
    {
        id: 8,
        name: "Gelang Bestie",
        category: "Gelang Couple",
        price: 40000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
        description: "Gelang persahabatan untuk sahabat."
    }
];


/* =====================================
   5. KERANJANG
===================================== */

let cart = [];

try {

    const savedCart = JSON.parse(
        localStorage.getItem("lunaCart") || "[]"
    );

    if (Array.isArray(savedCart)) {

        cart = savedCart.filter(item =>
            products.some(p => p.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }

} catch (error) {

    cart = [];

}


/* =====================================
   6. FORMAT RUPIAH
===================================== */

function formatRupiah(number) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(number);

}


/* =====================================
   7. TAMPILKAN PRODUK
===================================== */

function renderProducts() {

    const container =
        document.getElementById("product-container");

    const search =
        document.getElementById("search-input")
        .value.toLowerCase();

    const category =
        document.getElementById("category-filter").value;

    const filtered = products.filter(product => {

        const matchName =
            product.name.toLowerCase().includes(search);

        const matchCategory =
            category === "Semua" ||
            product.category === category;

        return matchName && matchCategory;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {

        container.innerHTML =
            '<p class="no-product">Produk tidak ditemukan.</p>';

        return;
    }

    filtered.forEach(product => {

        container.innerHTML += `
            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <h4>${formatRupiah(product.price)}</h4>

                <button onclick="addToCart(${product.id})">
                    + Tambah ke Keranjang
                </button>

            </div>
        `;

    });

}


/* =====================================
   8. SIMPAN KERANJANG
===================================== */

function saveCart() {

    localStorage.setItem(
        "lunaCart",
        JSON.stringify(cart)
    );

}


/* =====================================
   9. TAMBAH PRODUK
===================================== */

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    updateCart();

    alert(product.name + " berhasil ditambahkan!");

}


/* =====================================
   10. UPDATE KERANJANG
===================================== */

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        const product =
            products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal =
            product.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div class="cart-item-info">

                    <h4>${product.name}</h4>

                    <p>${formatRupiah(product.price)}</p>

                    <div class="quantity">

                        <button onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                    </div>

                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Hapus
                </button>

            </div>
        `;

    });

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Keranjang masih kosong.</p>';

    }

    cartCount.textContent = count;
    cartTotal.textContent = formatRupiah(total);

    saveCart();

}


/* =====================================
   11. UBAH JUMLAH
===================================== */

function changeQuantity(id, amount) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(p => p.id !== id);

    }

    updateCart();

}


/* =====================================
   12. HAPUS PRODUK
===================================== */

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


/* =====================================
   13. KERANJANG
===================================== */

function toggleCart() {

    document.getElementById("cart-panel")
        .classList.toggle("active");

    document.getElementById("cart-overlay")
        .classList.toggle("active");

}


/* =====================================
   14. CHECKOUT WHATSAPP
===================================== */

function checkout() {

    if (cart.length === 0) {

        alert("Keranjang belanja masih kosong!");

        return;
    }

    let nama = prompt("Masukkan nama lengkap:");

    if (nama === null) return;

    nama = nama.trim();

    if (!nama) {

        alert("Nama harus diisi!");

        return;
    }

    let pesan =
        `Halo Luna Bracelet, saya ingin memesan:\n\n`;

    let total = 0;

    cart.forEach(item => {

        const product =
            products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal =
            product.price * item.quantity;

        pesan +=
            `${product.name}\n` +
            `Jumlah: ${item.quantity}\n` +
            `Harga: ${formatRupiah(subtotal)}\n\n`;

        total += subtotal;

    });

    pesan +=
        `Nama Pembeli: ${nama}\n` +
        `Total Pembelian: ${formatRupiah(total)}\n\n` +
        `Mohon informasi cara pembayaran dan pengiriman.`;

    // GANTI DENGAN NOMOR WHATSAPP TOKO
    const nomorWhatsApp = "6281234567890";

    const url =
        "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");

}


/* =====================================
   15. JALANKAN WEBSITE
===================================== */

renderProducts();

updateCart();

initializeAuth();
