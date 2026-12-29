var cart = [];
// Giỏ hàng được lưu lại để không bị mất khi chuyển trang
try { cart = JSON.parse(localStorage.getItem("toyzoon_cart")) || []; } catch (e) {}
var currentDetailId = null;

function makePlaceholder(text, color) {
  var svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect width="100%" height="100%" fill="' + color + '"/>' +
    '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
    'font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#ffffff">' +
    text +
    "</text></svg>";
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

var products = [
  { id: 1, name: "HG 1/144 RX-78-2 Gundam (Revive)", brand: "Bandai", category: "gunpla", price: 320000, oldPrice: 380000, badge: "Bán chạy", img: makePlaceholder("HG RX-78-2", "#1e293b"), desc: "Kit lắp ráp kinh điển dễ vào khớp, biên độ cử động tốt cho người mới build Gunpla.", specs: ["Tỉ lệ: 1/144 (HG)", "Xuất xứ: Nhật Bản", "Yêu cầu: Lắp ráp không cần keo"] },
  { id: 2, name: "RG 1/144 Gundam Unicorn", brand: "Bandai", category: "gunpla", price: 890000, oldPrice: 980000, badge: "Hot", img: makePlaceholder("RG UNICORN", "#be123c"), desc: "Tái hiện cơ chế biến hình Destroy Mode chi tiết, phù hợp trưng bày tủ kính.", specs: ["Tỉ lệ: 1/144 (RG)", "Phụ kiện: Beam Magnum, Shield", "Khuyến nghị: 15+"] },
  { id: 3, name: "MG 1/100 Barbatos Gundam", brand: "Bandai", category: "gunpla", price: 1180000, oldPrice: 1350000, badge: "-13%", img: makePlaceholder("MG BARBATOS", "#334155"), desc: "Khung xương cơ khí rõ ràng, đi kèm Mace và kiếm Katana, dễ tạo dáng hành động.", specs: ["Tỉ lệ: 1/100 (MG)", "Hãng: Bandai", "Khuyến nghị: 15+"] },
  { id: 4, name: "SNAA 1/144 Iron Sickie Kay", brand: "SNAA", category: "third-party", price: 420000, oldPrice: 490000, badge: "Mới về", img: makePlaceholder("SNAA 1/144", "#0f766e"), desc: "Thiết kế góc cạnh hiện đại, nhiều runner chi tiết sắc nét trong tầm giá dễ tiếp cận.", specs: ["Tỉ lệ: 1/144", "Hãng: SNAA", "Phụ kiện: Vũ khí + bệ đỡ"] },
  { id: 5, name: "Motor Nuclear Bai Qi (Alloy Frame)", brand: "Motor Nuclear", category: "third-party", price: 1650000, oldPrice: 1850000, badge: "Cao cấp", img: makePlaceholder("BAI QI 1/72", "#4338ca"), desc: "Trang bị khung hợp kim chắc chắn, trọng lượng đầm tay, khớp giữ dáng nặng tốt.", specs: ["Tỉ lệ: 1/72", "Hãng: Motor Nuclear", "Chất liệu: Nhựa ABS + Hợp kim"] },
  { id: 6, name: "Action Figure 1/12 Cyber Ninja", brand: "ToyZoon Select", category: "figure", price: 1250000, oldPrice: 1450000, badge: "1/12 Scale", img: makePlaceholder("FIGURE 1/12", "#7c2d12"), desc: "Phù hợp ghép diorama hoặc chụp cùng mô hình 1/12, nhiều bàn tay thay thế.", specs: ["Tỉ lệ: 1/12", "Khớp: Đa điểm", "Phụ kiện: Hiệu ứng + vũ khí"] },
  { id: 7, name: "Action Figure 1/12 Kamen Knight", brand: "ToyZoon Select", category: "figure", price: 1580000, oldPrice: 1750000, badge: "Giới hạn", img: makePlaceholder("KNIGHT 1/12", "#1d4ed8"), desc: "Phiên bản sưu tầm phong cách giáp chiến binh, sơn phủ bóng mờ đều màu.", specs: ["Tỉ lệ: 1/12", "Tình trạng: Hàng mới", "Đóng gói: Hộp màu + mút chống sốc"] },
  { id: 8, name: "Kìm cắt mô hình 1 lưỡi chuyên dụng", brand: "ToyZoon Tools", category: "tool", price: 195000, oldPrice: 250000, badge: "Khuyên dùng", img: makePlaceholder("KIM CAT MODEL", "#3f6212"), desc: "Lưỡi mỏng hỗ trợ cắt sát runner, giảm sẹo trắng khi làm sạch nub cho Gunpla.", specs: ["Loại: Kìm 1 lưỡi", "Tay cầm: Chống trượt", "Ứng dụng: HG / RG / MG"] },
  { id: 9, name: "Bút kẻ lằn Panel Line Accent Black", brand: "Tamiya", category: "tool", price: 115000, oldPrice: 135000, badge: "Sẵn hàng", img: makePlaceholder("PANEL LINE", "#18181b"), desc: "Dung dịch kẻ lằn chảy tự nhiên theo rãnh giáp, giúp mô hình có chiều sâu nhanh chóng.", specs: ["Màu: Đen (Black)", "Dùng kèm: Tăm bông / cọ mảnh", "Lưu ý: Tránh để đọng trên nhựa giòn"] }
];

// Ảnh sản phẩm: chép ảnh vào images/sp1.jpg ... images/sp9.jpg (số là id sản phẩm).
// Sản phẩm chưa có ảnh sẽ tự hiện ô màu như cũ.
products.forEach(function (p) {
  p.placeholder = p.img;
  p.img = "images/sp" + p.id + ".jpg";
});

function formatVND(num) {
  return num.toLocaleString("vi-VN") + "₫";
}

function findProductById(id) {
  return products.find(function (p) { return p.id === id; }) || null;
}

// Bỏ dấu tiếng Việt để gõ "kim" vẫn tìm được "Kìm"
function boDau(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

function getFilteredProducts() {
  var searchEl = document.getElementById("searchInput");
  var sortEl = document.getElementById("sortSelect");
  var searchTerm = searchEl ? boDau(searchEl.value.trim()) : "";
  var categoryEl = document.querySelector('input[name="category"]:checked');
  var priceEl = document.querySelector('input[name="price"]:checked');
  var category = categoryEl ? categoryEl.value : "all";
  var priceRange = priceEl ? priceEl.value : "all";
  var sortType = sortEl ? sortEl.value : "default";

  var list = products.filter(function (p) {
    var matchSearch = boDau(p.name).indexOf(searchTerm) !== -1 || boDau(p.brand).indexOf(searchTerm) !== -1;
    var matchCat = category === "all" || p.category === category;
    var matchPrice = true;
    if (priceRange === "under500") matchPrice = p.price < 500000;
    else if (priceRange === "500to1500") matchPrice = p.price >= 500000 && p.price <= 1500000;
    else if (priceRange === "over1500") matchPrice = p.price > 1500000;
    return matchSearch && matchCat && matchPrice;
  });

  if (sortType === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
  if (sortType === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
  if (sortType === "name-asc") list.sort(function (a, b) { return a.name.localeCompare(b.name); });

  return list;
}

function renderProducts() {
  var grid = document.getElementById("productGrid");
  var countEl = document.getElementById("productCount");
  if (!grid) return;

  var list = getFilteredProducts();
  if (countEl) countEl.textContent = list.length;

  if (list.length === 0) {
    grid.innerHTML = '<div class="info-panel" style="width:100%;text-align:center;">Không tìm thấy sản phẩm phù hợp.</div>';
    return;
  }

  grid.innerHTML = list.map(productCardHTML).join("");
}

function productCardHTML(p) {
    return (
      '<div class="product-card">' +
        '<div class="product-thumb" onclick="openProductDetail(' + p.id + ')">' +
          '<span class="badge">' + p.badge + '</span>' +
          '<img src="' + p.img + '" alt="' + p.name + '" onerror="this.onerror=null;this.src=findProductById(' + p.id + ').placeholder">' +
        '</div>' +
        '<div class="product-info">' +
          '<div class="product-brand">' + p.brand + '</div>' +
          '<div class="product-title" onclick="openProductDetail(' + p.id + ')">' + p.name + '</div>' +
          '<div class="product-price">' +
            '<span class="price-current">' + formatVND(p.price) + '</span>' +
            '<span class="price-old">' + formatVND(p.oldPrice) + '</span>' +
          '</div>' +
          '<div class="card-actions">' +
            '<button type="button" class="detail-btn" onclick="openProductDetail(' + p.id + ')">Chi tiết</button>' +
            '<button type="button" class="add-cart-btn" onclick="confirmAddToCart(' + p.id + ', 1)">Thêm vào giỏ</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
}

function renderFeatured() {
  var grid = document.getElementById("featuredGrid");
  if (!grid) return;
  // Đổi các số id này để chọn sản phẩm nổi bật khác
  grid.innerHTML = [1, 2, 5].map(findProductById).map(productCardHTML).join("");
}

function openProductDetail(id) {
  window.location.href = "chi-tiet.html?id=" + id;
}

function renderProductDetail() {
  if (!document.getElementById("sec-detail")) return;
  var id = Number(new URLSearchParams(window.location.search).get("id"));
  var p = findProductById(id);
  if (!p) { window.location.replace("san-pham.html"); return; }

  currentDetailId = p.id;
  document.getElementById("detailImg").onerror = function () { this.onerror = null; this.src = p.placeholder; };
  document.getElementById("detailImg").src = p.img;
  document.getElementById("detailImg").alt = p.name;
  document.getElementById("detailBrand").textContent = p.brand;
  document.getElementById("detailName").textContent = p.name;
  document.getElementById("detailPrice").textContent = formatVND(p.price);
  document.getElementById("detailOldPrice").textContent = formatVND(p.oldPrice);
  document.getElementById("detailDesc").textContent = p.desc || "";
  document.getElementById("detailQty").value = 1;
  document.getElementById("detailSpecs").innerHTML = (p.specs || []).map(function (s) {
    return "<li>" + s + "</li>";
  }).join("");

  var bc = document.getElementById("breadcrumbCurrent");
  if (bc) bc.textContent = p.name;
}

// Chưa đăng nhập thì hiện popup yêu cầu đăng nhập và trả về false
function requireLogin() {
  try {
    var session = JSON.parse(sessionStorage.getItem("toyzoon_session"));
    if (session && session.name) return true;
  } catch (e) {}

  var box = document.createElement("dialog");
  box.className = "confirm-box";
  box.innerHTML =
    '<h3>Bạn chưa đăng nhập</h3>' +
    '<p>Vui lòng đăng nhập để thêm vào giỏ và mua hàng.</p>' +
    '<form method="dialog">' +
      '<button value="cancel" class="detail-btn">Để sau</button>' +
      '<button value="ok" class="add-cart-btn">Đăng nhập</button>' +
    '</form>';
  box.addEventListener("close", function () {
    var ok = box.returnValue === "ok";
    box.remove();
    if (!ok) return;
    // Nhớ trang đang xem để quay lại sau khi đăng nhập
    var page = window.location.pathname.split("/").pop() + window.location.search;
    window.location.href = "tai-khoan.html?next=" + encodeURIComponent(page);
  });
  document.body.appendChild(box);
  box.showModal();
  return false;
}

// Popup xác nhận trước khi thêm vào giỏ
function confirmAddToCart(id, qty, onDone) {
  var p = findProductById(id);
  if (!p || !requireLogin()) return;

  var box = document.createElement("dialog");
  box.className = "confirm-box";
  box.innerHTML =
    '<h3>Xác nhận thêm vào giỏ hàng</h3>' +
    '<div class="confirm-product">' +
      '<img src="' + p.img + '" alt="' + p.name + '" onerror="this.onerror=null;this.src=findProductById(' + p.id + ').placeholder">' +
      '<div><strong>' + p.name + '</strong><span>' + p.brand + '</span><b>' + formatVND(p.price) + '</b></div>' +
    '</div>' +
    '<div class="confirm-qty">' +
      '<button type="button" class="qty-btn" data-step="-1" aria-label="Giảm số lượng">-</button>' +
      '<strong></strong>' +
      '<button type="button" class="qty-btn" data-step="1" aria-label="Tăng số lượng">+</button>' +
    '</div>' +
    '<p>Thành tiền: <strong class="confirm-total"></strong></p>' +
    '<form method="dialog">' +
      '<button value="cancel" class="detail-btn">Hủy</button>' +
      '<button value="ok" class="add-cart-btn">Xác nhận</button>' +
    '</form>';

  // Cập nhật số lượng và thành tiền (từ 1 đến 20)
  function setQty(value) {
    qty = Math.min(20, Math.max(1, value));
    box.querySelector(".confirm-qty strong").textContent = qty;
    box.querySelector(".confirm-total").textContent = formatVND(p.price * qty);
  }
  box.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setQty(qty + Number(btn.getAttribute("data-step")));
    });
  });
  setQty(qty);

  box.addEventListener("close", function () {
    var ok = box.returnValue === "ok";
    box.remove();
    if (!ok) return;
    addToCartWithQty(id, qty);
    if (onDone) onDone();
  });

  document.body.appendChild(box);
  box.showModal();
}

function addToCartWithQty(id, qty) {
  var product = findProductById(id);
  if (!product) return;
  var amount = qty && qty > 0 ? qty : 1;

  var existing = cart.find(function (item) { return item.id === id; });
  if (existing) existing.qty = Math.min(20, existing.qty + amount);
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: Math.min(20, amount) });

  updateCartUI();
}


function changeQty(id, delta) {
  var item = cart.find(function (x) { return x.id === id; });
  if (!item) return;
  item.qty = Math.min(20, item.qty + delta);
  if (item.qty <= 0) removeFromCart(id);
  else updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(function (item) { return item.id !== id; });
  updateCartUI();
}

function updateCartUI() {
  try { localStorage.setItem("toyzoon_cart", JSON.stringify(cart)); } catch (e) {}

  var totalQty = 0;
  var totalPrice = 0;
  cart.forEach(function (item) {
    totalQty += item.qty;
    totalPrice += item.price * item.qty;
  });

  var countEl = document.getElementById("cartCount");
  var totalEl = document.getElementById("cartTotal");
  var itemsEl = document.getElementById("cartItems");
  if (countEl) countEl.textContent = totalQty;
  if (totalEl) totalEl.textContent = formatVND(totalPrice);
  if (!itemsEl) return;

  var free = totalPrice >= 500000;
  document.getElementById("cartQty").textContent = totalQty;
  document.getElementById("cartShip").textContent = free ? "Miễn phí" : "Chưa được miễn phí";
  document.getElementById("cartShipNote").textContent = free
    ? "Đơn hàng đã được miễn phí vận chuyển."
    : "Mua thêm " + formatVND(500000 - totalPrice) + " để được miễn phí vận chuyển.";
  document.getElementById("cartShipBar").style.width = Math.min(100, totalPrice / 5000) + "%";
  document.getElementById("checkoutBtn").disabled = cart.length === 0;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="empty-cart"><span>🛒</span><p>Giỏ hàng của bạn đang trống.</p><a href="san-pham.html" class="hero-btn">Xem sản phẩm</a></div>';
    return;
  }

  itemsEl.innerHTML = cart.map(function (item) {
    var p = findProductById(item.id);
    if (!p) return "";
    return (
      '<div class="cart-item">' +
        '<a href="chi-tiet.html?id=' + p.id + '" class="cart-thumb">' +
          '<img src="' + p.img + '" alt="' + p.name + '" onerror="this.onerror=null;this.src=findProductById(' + p.id + ').placeholder">' +
        '</a>' +
        '<div class="cart-info">' +
          '<div class="cart-item-name">' + item.name + '</div>' +
          '<div class="cart-item-brand">' + p.brand + ' · ' + formatVND(item.price) + '</div>' +
        '</div>' +
        '<div class="cart-controls">' +
          '<button type="button" class="qty-btn" onclick="changeQty(' + item.id + ', -1)">-</button>' +
          '<span>' + item.qty + '</span>' +
          '<button type="button" class="qty-btn" onclick="changeQty(' + item.id + ', 1)">+</button>' +
        '</div>' +
        '<div class="cart-item-price">' + formatVND(item.price * item.qty) + '</div>' +
        '<button type="button" class="remove-btn" onclick="removeFromCart(' + item.id + ')">Xóa</button>' +
      '</div>'
    );
  }).join("");
}

function syncAuthHeader() {
  var link = document.getElementById("authHeaderLink");
  var logoutBtn = document.getElementById("logoutBtn");
  var sessionUser = null;
  try { sessionUser = JSON.parse(sessionStorage.getItem("toyzoon_session")); } catch (e) {}

  if (link) {
    link.textContent = sessionUser && sessionUser.name ? "Xin chào, " + sessionUser.name : "Đăng nhập / Đăng ký";
  }
  if (link) link.href = sessionUser && sessionUser.name ? "ho-so.html" : "tai-khoan.html";
  if (logoutBtn) {
    logoutBtn.style.display = sessionUser && sessionUser.name ? "inline-block" : "none";
  }
}

function renderProfile() {
  if (!document.getElementById("profileBox")) return;
  var session = null;
  try { session = JSON.parse(sessionStorage.getItem("toyzoon_session")); } catch (e) {}
  // Chưa đăng nhập thì chuyển về trang đăng nhập
  if (!session || !session.name) { window.location.replace("tai-khoan.html"); return; }

  var info = {};
  try { info = JSON.parse(localStorage.getItem("user_" + session.name)) || {}; } catch (e) {}
  var set = function (id, value) {
    document.getElementById(id).textContent = value || "Chưa cập nhật";
  };
  set("pfAvatar", session.name.charAt(0).toUpperCase());
  set("pfName", session.name);
  set("pfUser", session.name);
  document.getElementById("pfCart").innerHTML = cart.map(function (item) {
    var p = findProductById(item.id);
    if (!p) return "";
    return '<a href="chi-tiet.html?id=' + p.id + '"><img src="' + p.img + '" alt="' + p.name + '"><span>' + p.name + '</span><b>x' + item.qty + '</b></a>';
  }).join("") || '<p>Chưa có sản phẩm nào trong giỏ.</p>';
  set("pfPhone", info.phone);
  set("pfEmail", info.email);
  set("pfBirthday", info.birthday && info.birthday.split("-").reverse().join("/"));

  document.getElementById("pfLogoutBtn").addEventListener("click", function () {
    sessionStorage.removeItem("toyzoon_session");
    window.location.href = "tai-khoan.html";
  });
}

function kiemTraNgayHopLe(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  var p = dateStr.split("-");
  var y = parseInt(p[0], 10);
  var m = parseInt(p[1], 10);
  var d = parseInt(p[2], 10);
  var dt = new Date(y, m - 1, d);
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d && dt <= today;
}

function setAuthMsg(id, msg, loai) {
  var box = document.getElementById(id);
  if (!box) return;
  box.textContent = msg;
  box.className = "thongbao " + loai;
}

function switchAuthTab(mode) {
  var loginPanel = document.getElementById("authLoginPanel");
  var regPanel = document.getElementById("authRegisterPanel");
  var tabLogin = document.getElementById("tabLoginBtn");
  var tabReg = document.getElementById("tabRegisterBtn");
  var isLogin = mode !== "register";

  if (loginPanel) loginPanel.classList.toggle("hidden", !isLogin);
  if (regPanel) regPanel.classList.toggle("hidden", isLogin);
  if (tabLogin) tabLogin.classList.toggle("active", isLogin);
  if (tabReg) tabReg.classList.toggle("active", !isLogin);
}

document.addEventListener("DOMContentLoaded", function () {
  var query = new URLSearchParams(window.location.search).get("q");
  if (query) document.getElementById("searchInput").value = query;

  // Chọn sẵn bộ lọc theo đường link từ menu sổ xuống
  var params = new URLSearchParams(window.location.search);
  [["cat", "category"], ["price", "price"]].forEach(function (pair) {
    var value = params.get(pair[0]);
    document.querySelectorAll('input[name="' + pair[1] + '"]').forEach(function (input) {
      if (input.value === value) input.checked = true;
    });
  });

  // Nút mũi tên để mở menu trên điện thoại
  var navToggle = document.querySelector(".nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.parentNode.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", function (e) {
      if (!navToggle.parentNode.contains(e.target)) {
        navToggle.parentNode.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  renderFeatured();
  renderProducts();
  renderProductDetail();
  updateCartUI();
  syncAuthHeader();
  renderProfile();

  var searchInput = document.getElementById("searchInput");
  var searchBtn = document.getElementById("searchBtn");
  var sortSelect = document.getElementById("sortSelect");
  // Trang có danh sách thì lọc tại chỗ, trang khác thì chuyển sang trang sản phẩm
  function timKiem() {
    if (document.getElementById("productGrid")) renderProducts();
    else window.location.href = "san-pham.html?q=" + encodeURIComponent(searchInput.value.trim());
  }
  if (searchInput) {
    searchInput.addEventListener("input", renderProducts);
    searchInput.addEventListener("keydown", function (e) { if (e.key === "Enter") timKiem(); });
  }
  if (searchBtn) searchBtn.addEventListener("click", timKiem);
  if (sortSelect) sortSelect.addEventListener("change", renderProducts);

  document.querySelectorAll('input[name="category"], input[name="price"]').forEach(function (input) {
    input.addEventListener("change", renderProducts);
  });

  document.querySelectorAll(".tag-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var allCat = document.querySelector('input[name="category"][value="all"]');
      if (allCat) allCat.checked = true;
      if (searchInput) searchInput.value = this.getAttribute("data-search");
      if (this.getAttribute("data-search") === "Kìm") {
        document.querySelector('input[name="category"][value="tool"]').checked = true;
        searchInput.value = "";
      }
      renderProducts();
    });
  });

  var resetBtn = document.getElementById("resetFilterBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (searchInput) searchInput.value = "";
      var allCat = document.querySelector('input[name="category"][value="all"]');
      var allPrice = document.querySelector('input[name="price"][value="all"]');
      if (allCat) allCat.checked = true;
      if (allPrice) allPrice.checked = true;
      if (sortSelect) sortSelect.value = "default";
      renderProducts();
    });
  }

  // Khi bấm nút Quay lại của trình duyệt, đọc lại giỏ hàng mới nhất
  window.addEventListener("pageshow", function () {
    try { cart = JSON.parse(localStorage.getItem("toyzoon_cart")) || []; } catch (e) {}
    updateCartUI();
  });

  var detailAddCartBtn = document.getElementById("detailAddCartBtn");
  if (detailAddCartBtn) {
    detailAddCartBtn.addEventListener("click", function () {
      var qty = parseInt(document.getElementById("detailQty").value, 10) || 1;
      confirmAddToCart(currentDetailId, qty, function () {
        window.location.href = "gio-hang.html";
      });
    });
  }

  var checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (cart.length === 0) return alert("Giỏ hàng đang trống!");
      if (!requireLogin()) return;
      alert("Cảm ơn bạn đã đặt hàng tại ToyZoon! Đơn hàng đã được ghi nhận.");
      cart = [];
      updateCartUI();
    });
  }

  var tabLoginBtn = document.getElementById("tabLoginBtn");
  var tabRegisterBtn = document.getElementById("tabRegisterBtn");
  var goRegisterBtn = document.getElementById("goRegisterBtn");
  var goLoginBtn = document.getElementById("goLoginBtn");
  if (tabLoginBtn) tabLoginBtn.addEventListener("click", function () { switchAuthTab("login"); });
  if (tabRegisterBtn) tabRegisterBtn.addEventListener("click", function () { switchAuthTab("register"); });
  if (goRegisterBtn) goRegisterBtn.addEventListener("click", function () { switchAuthTab("register"); });
  if (goLoginBtn) goLoginBtn.addEventListener("click", function () { switchAuthTab("login"); });

  var regForm = document.getElementById("registerForm");
  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var username = val("regUsername");
      var phone = val("regPhone");
      var email = val("regEmail");
      var birthday = val("regBirthday");
      var password = (document.getElementById("regPassword") || {}).value || "";
      var password2 = (document.getElementById("regPassword2") || {}).value || "";

      if (!username || !phone || !email || !birthday || !password || !password2)
        return setAuthMsg("regMsg", "Vui lòng nhập đầy đủ thông tin", "error");
      if (!/^[a-zA-Z0-9_]{4,20}$/.test(username))
        return setAuthMsg("regMsg", "Tài khoản gồm 4-20 ký tự chữ, số hoặc _", "error");
      if (!/^0\d{9,10}$/.test(phone))
        return setAuthMsg("regMsg", "Điện thoại phải là kiểu số (10-11 số, bắt đầu bằng 0)", "error");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
        return setAuthMsg("regMsg", "Email chưa đúng định dạng (ví dụ: ten@gmail.com)", "error");
      if (!kiemTraNgayHopLe(birthday))
        return setAuthMsg("regMsg", "Ngày sinh không hợp lệ hoặc lớn hơn ngày hiện tại", "error");
      if (password.length < 6)
        return setAuthMsg("regMsg", "Mật khẩu phải có ít nhất 6 ký tự", "error");
      if (password !== password2)
        return setAuthMsg("regMsg", "Mật khẩu xác nhận không đúng", "error");
      if (username.toLowerCase() === "admin" || localStorage.getItem("user_" + username) !== null)
        return setAuthMsg("regMsg", "Tài khoản đã tồn tại", "error");

      localStorage.setItem("user_" + username, JSON.stringify({
        password: password, phone: phone, email: email, birthday: birthday
      }));
      setAuthMsg("regMsg", "Đăng ký thành công! Bạn có thể đăng nhập ngay.", "success");
      switchAuthTab("login");
      var loginUserInput = document.getElementById("loginUsername");
      if (loginUserInput) loginUserInput.value = username;
    });
  }

  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var username = (document.getElementById("loginUsername") || {}).value || "";
      var password = (document.getElementById("loginPassword") || {}).value || "";
      username = username.trim();

      if (!username || !password)
        return setAuthMsg("loginMsg", "Vui lòng nhập đầy đủ thông tin", "error");

      var raw = localStorage.getItem("user_" + username);
      var savedPassword = null;
      if (raw !== null) {
        try {
          var parsed = JSON.parse(raw);
          savedPassword = parsed && typeof parsed === "object" ? parsed.password : raw;
        } catch (err) {
          savedPassword = raw;
        }
      }

      if ((username === "admin" && password === "123456") || (savedPassword !== null && savedPassword === password)) {
        sessionStorage.setItem("toyzoon_session", JSON.stringify({ name: username }));
        syncAuthHeader();
        setAuthMsg("loginMsg", "Đăng nhập thành công", "success");
        var next = new URLSearchParams(window.location.search).get("next");
        // Chỉ chấp nhận tên trang trong website
        if (!/^[a-z-]+\.html(\?[\w=&%.-]*)?$/.test(next || "")) next = "index.html";
        setTimeout(function () { window.location.href = next; }, 800);
      } else {
        setAuthMsg("loginMsg", "Đăng nhập không thành công", "error");
      }
    });
  }

  var logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      sessionStorage.removeItem("toyzoon_session");
      syncAuthHeader();
      if (document.getElementById("profileBox")) window.location.href = "tai-khoan.html";
    });
  }

  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("contactName").value || "").trim();
      var text = (document.getElementById("contactMsg").value || "").trim();
      var status = document.getElementById("contactStatus");
      var phone = document.getElementById("contactPhone").value.trim();
      var email = document.getElementById("contactEmail").value.trim();
      if (name && text && !phone && !email) {
        status.className = "form-msg msg-error"; status.textContent = "Vui lòng nhập số điện thoại hoặc email để shop phản hồi.";
        return;
      }
      if (!name || !text) {
        if (status) { status.className = "form-msg msg-error"; status.textContent = "Vui lòng nhập tên và nội dung liên hệ."; }
        return;
      }
      if (status) { status.className = "form-msg msg-ok"; status.textContent = "Đã gửi liên hệ của " + name + "!"; }
      e.target.reset();
    });
  }
});
