// =================================================================
// --- FILE SCRIPT.JS HOÀN CHỈNH (ĐÃ TÍCH HỢP LOGIC LOGOUT VÀ NOTIFICATION MODAL & MINI CART) ---
// =================================================================

// --- Dữ liệu Mảng Sản Phẩm (Theme Moto) ---
// --- Dữ liệu Mảng Sản Phẩm (Đã cập nhật mô tả chính xác) ---
const danhSachMoi = [
    { id: 1, ten: "YAMAHA XMAX 300", gia: 140000000, hinhAnh: "images/xethethao-XMAX.webp", moTa: "Mẫu xe tay ga thể thao cao cấp với động cơ Blue Core 300cc mạnh mẽ, trang bị kiểm soát lực kéo TCS và cốp xe siêu rộng, mang lại sự tiện nghi tối đa cho những chuyến đi đường dài." },
    { id: 2, ten: "YZF-R15", gia: 70000000, hinhAnh: "images/YZF-R15.jpg", moTa: "Dòng sportbike phân khúc nhỏ hàng đầu với công nghệ van biến thiên VVA, bộ ly hợp chống trượt và thiết kế khí động học thừa hưởng từ siêu xe R1." },
    { id: 3, ten: "MT-03", gia: 130000000, hinhAnh: "images/MT-03.jpg", moTa: "Mẫu naked-bike phân khúc 300cc với kiểu dáng 'Dark Side of Japan' hung dữ, tư thế lái thoải mái và động cơ 2 xy-lanh linh hoạt trong phố thị." },
    { id: 4, ten: "YZF-R3", gia: 132000000, hinhAnh: "images/YZF-R3.jpg", moTa: "Siêu mô tô thể thao tầm trung với phuộc ngược KYB, động cơ 321cc bền bỉ, là lựa chọn hoàn hảo cho những ai mới bắt đầu đam mê tốc độ." },
    { id: 5, ten: "XS155R", gia: 77000000, hinhAnh: "images/XS155R.jpg", moTa: "Sự kết hợp hoàn hảo giữa nét cổ điển Retro và công nghệ hiện đại. Động cơ 155cc VVA mạnh mẽ ẩn trong thân hình mang phong cách Heritage phong trần." },
];

const danhSachBanChay = [
    { id: 10, ten: "YAMAHA XMAX 300", gia: 140000000, hinhAnh: "images/xethethao-XMAX.webp", moTa: "Xe tay ga đường trường bán chạy nhất của Yamaha, nổi tiếng với sự bền bỉ và khả năng vận hành êm ái trên mọi cung đường." },
    { id: 12, ten: "MT-03", gia: 130000000, hinhAnh: "images/MT-03.jpg", moTa: "Cỗ máy đường phố lý tưởng với mô-men xoắn ấn tượng, giúp bạn dễ dàng bứt tốc trong dòng giao đông đúc." },
    { id: 13, ten: "YZF-R3", gia: 132000000, hinhAnh: "images/YZF-R3.jpg", moTa: "Mẫu Sportbike huyền thoại cho những tay lái trẻ, cân bằng giữa hiệu năng đường đua và khả năng sử dụng hàng ngày." },
    { id: 14, ten: "XS155R", gia: 77000000, hinhAnh: "images/XS155R.jpg", moTa: "Chiếc xe phong cách nhất phân khúc 150cc, dễ dàng tùy biến (custom) theo sở thích cá nhân của người chơi xe." },
    { id: 15, ten: "TMAX", gia: 410000000, hinhAnh: "images/TMAX.jpg", moTa: "Ông vua của dòng xe tay ga (King of Scooters) với động cơ 560cc, màn hình TFT kết nối điện thoại và hiệu suất tương đương một chiếc xe phân khối lớn thực thụ." },
    { id: 16, ten: "TRACER-09", gia: 370000000, hinhAnh: "images/TRACER-09.jpg", moTa: "Mẫu Sport Touring đa năng sử dụng động cơ CP3 danh tiếng, trang bị hệ thống giảm xóc điện tử và kiểm soát hành trình cho những chuyến hành trình xuyên Việt." },
    { id: 17, ten: "MT-10-SP", gia: 560000000, hinhAnh: "images/MT-10-SP.jpg", moTa: "Đỉnh cao của dòng MT-Series với hệ thống treo Ohlins điện tử, động cơ crossplane từ R1 mang lại âm thanh cực kỳ phấn khích và sức mạnh bùng nổ." },
    { id: 18, ten: "MT-07", gia: 240000000, hinhAnh: "images/MT-07.jpg", moTa: "Chiếc naked-bike thuần khiết nhất với động cơ CP2 đặc trưng, trọng lượng siêu nhẹ mang lại cảm giác lái cực kỳ lanh lẹ và vui nhộn." },
    { id: 19, ten: "TENERE 700", gia: 370000000, hinhAnh: "images/TENERE-700.jpg", moTa: "Mẫu xe Adventure thực thụ dành cho những tín đồ Off-road, thiết kế tối giản, bền bỉ và khả năng chinh phục mọi địa hình khắc nghiệt nhất." }
];

const danhSachDeXuat = [
    { id: 70, ten: "TRACER-09", gia: 370000000, hinhAnh: "images/TRACER-09.jpg", moTa: "Trải nghiệm lái đường trường đỉnh cao với các chế độ lái linh hoạt và hệ thống hỗ trợ người lái tiên tiến nhất từ Yamaha." },
    { id: 80, ten: "TMAX", gia: 410000000, hinhAnh: "images/TMAX.jpg", moTa: "Đại diện cho sự sang trọng và tốc độ trong phân khúc Maxi-Scooter, khẳng định đẳng cấp của chủ sở hữu." },
    { id: 90, ten: "MT-10-SP", gia: 560000000, hinhAnh: "images/MT-10-SP.jpg", moTa: "Sự lựa chọn của những tay lái lão luyện tìm kiếm cảm giác lái cơ bắp, công nghệ tối tân và thiết kế khác biệt." }
];

// Gộp tất cả sản phẩm thành một mảng duy nhất để dễ tìm kiếm
const allProducts = [...danhSachMoi, ...danhSachBanChay, ...danhSachDeXuat];


// --- PHỤ LỤC 1.3: Logic Slider (Auto Slide) ---
const slides = [
    "images/Tet-01.png", 
    "images/Tet-02.png", 
    "images/Tet-03.png" 
]; 
let currentSlide = 0;
let slideInterval; // Khai báo biến interval

// Hàm chuyển slide tiếp theo
function nextSlide() {
    const bannerImg = document.getElementById('main-banner-img');
    if (!bannerImg) return;
    
    currentSlide = (currentSlide + 1) % slides.length;
    bannerImg.src = slides[currentSlide];
}

// Hàm thiết lập chế độ tự động trượt
function autoSlide() {
    // Đảm bảo chỉ chạy auto slide khi có slider trên trang
    if (document.getElementById('main-banner-img')) {
        // Thiết lập interval để tự động chuyển slide sau mỗi 4 giây
        slideInterval = setInterval(nextSlide, 1000); // Tăng thời gian lên 4 giây cho dễ xem
    }
}

function setupSlider() {
    const bannerImg = document.getElementById('main-banner-img');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');

    if (!bannerImg || !nextBtn || !prevBtn) return; 

    // Gán ảnh ban đầu
    bannerImg.src = slides[currentSlide];

    // Ngăn chặn auto slide khi người dùng tương tác
    const stopAutoSlide = () => clearInterval(slideInterval);
    const restartAutoSlide = () => { 
        clearInterval(slideInterval);
        autoSlide(); 
    };

    // Chức năng chuyển tiếp (Next) - Bổ sung dừng/chạy lại auto slide
    nextBtn.onclick = function() {
        stopAutoSlide(); // Dừng
        nextSlide();
        restartAutoSlide(); // Chạy lại
    };

    // Chức năng lùi lại (Previous) - Bổ sung dừng/chạy lại auto slide
    prevBtn.onclick = function() {
        stopAutoSlide(); // Dừng
        currentSlide = (currentSlide - 1 + slides.length) % slides.length; 
        bannerImg.src = slides[currentSlide];
        restartAutoSlide(); // Chạy lại
    };
    
    // Bắt đầu chế độ tự động trượt
    autoSlide();
}


// --- PHỤ LỤC 1.5: Render Sản Phẩm ---
// --- PHỤ LỤC 1.5: Render Sản Phẩm (Bản cập nhật có nút Tăng/Giảm)
//  ---
// Hàm tăng số lượng trên giao diện (chưa thêm vào giỏ)
function tangSoLuong(id) {
    const input = document.getElementById(`qty-${id}`);
    if (input) {
        input.value = parseInt(input.value) + 1;
    }
}

// Hàm giảm số lượng trên giao diện (tối thiểu là 1)
function giamSoLuong(id) {
    const input = document.getElementById(`qty-${id}`);
    if (input && parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}
function renderProducts(productArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return; 

    container.innerHTML = ''; 

    productArray.forEach(product => {
        const item = document.createElement('div');
        item.className = 'product-item';
        
        // Cấu trúc mới: Có nút - và + bao quanh ô input số 1
        // Tìm đoạn này trong renderProducts và sửa lại:
let actionHtml = `
    <div class="quantity-selector-main">
        <button class="qty-btn" onclick="giamSoLuong(${product.id})">-</button>
        <input type="number" id="qty-${product.id}" class="qty-input" value="1" min="1" readonly>
        <button class="qty-btn" onclick="tangSoLuong(${product.id})">+</button>
    </div>
    <button class="add-to-cart-btn" // Thêm true để nó "ghi đè" số lượng giống như trang chi tiết
onclick="processAddToCart(${product.id}, parseInt(document.getElementById('qty-${product.id}').value), true)">Thêm vào Giỏ</button>
`;
        
        item.innerHTML = `
            <a href="chitiet.html?id=${product.id}" class="product-link">
                <img src="${product.hinhAnh}" alt="${product.ten}">
                <h3>${product.ten}</h3>
                <p class="price">${product.gia.toLocaleString('vi-VN')} VNĐ</p>
            </a>
            ${actionHtml}
        `;
        container.appendChild(item);
    });
}

// =================================================================
// --- LOGIC GIỎ HÀNG (SỬ DỤNG TRÊN MỌI TRANG) ---
// =================================================================

function getCart() {
    const cart = localStorage.getItem('cart'); // Đổi từ animeStudioCart -> cart
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Tính tổng số lượng tất cả sản phẩm trong giỏ
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartBadge = document.getElementById('cart-count'); // ID của số màu đỏ trên icon giỏ hàng
    if (cartBadge) {
        cartBadge.innerText = totalItems;
        // Ẩn nếu bằng 0, hiện nếu > 0
        cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Gọi hàm này khi trang web vừa load xong
window.addEventListener('load', updateCartCount);

/**
 * HÀM THÊM GIỎ HÀNG ĐÃ ĐƯỢC CẬP NHẬT ĐỂ TỰ ĐỘNG MỞ MINI CART
 */
// Hàm trung gian để lấy số lượng từ ô input trước khi đưa vào giỏ hàng
function prepareAddToCart(productId, productName, productPrice, productImage) {
    const input = document.getElementById(`qty-${productId}`);
    // Lấy con số người dùng chọn trên giao diện
    const selectedQuantity = input ? parseInt(input.value) : 1;

    // Truyền con số này vào hàm addToCart
    addToCart(productId, productName, productPrice, productImage, selectedQuantity);
}

/**
 * HÀM THÊM GIỎ HÀNG (Đã cập nhật nhận số lượng tùy chỉnh)
 */
// Thay thế hoàn toàn nội dung hàm addToCart cũ bằng cách này
function addToCart(productId) {
    const qtyInput = document.getElementById(`qty-${productId}`) || document.getElementById('detail-qty');
    const quantity = qtyInput ? parseInt(qtyInput.value) : 1;
    
    // Nếu đang ở trang chi tiết, ép ghi đè (true), nếu ở trang chủ thì cộng dồn (false)
    const isDetailPage = document.getElementById('product-detail-section') !== null;
    
    processAddToCart(productId, quantity, isDetailPage);
}

// =================================================================
// --- HÀM RIÊNG CHO TRANG CART.HTML (ĐÃ TỐI ƯU GIAO DIỆN) ---
// =================================================================

function renderCart() {
    const cart = getCart();
    const container = document.getElementById('cart-display-area');
    const summary = document.getElementById('cart-summary');
    const cartTotalElement = document.getElementById('cart-total');
    const subtotalDisplay = document.getElementById('subtotal-display');
    let total = 0;

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 50px;">
                <p style="font-size: 1.2em; color: #555;">Giỏ hàng của bạn đang trống.</p>
                <a href="index.html" style="color: #b30000; font-weight: bold; text-decoration: none;">← Quay lại mua sắm</a>
            </div>`;
        if (summary) summary.style.display = 'none';
        return;
    }

    let htmlContent = '';
    cart.forEach(item => {
        const subtotal = item.gia * item.quantity;
        total += subtotal;

        htmlContent += `
            <div class="cart-item">
                <img src="${item.hinhAnh}" alt="${item.ten}">
                <div class="item-info">
                    <h3 style="color: #b30000; text-align: right; margin-bottom: 5px;">${item.ten}</h3>
                    <p style="text-align: right; margin-bottom: 10px;">Đơn giá: <br><strong style="color: #b30000;">${item.gia.toLocaleString('vi-VN')} VNĐ</strong></p>
                    
                    <div class="quantity-selector" style="display: flex; justify-content: flex-end; align-items: center; gap: 10px; margin: 15px 0;">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <input type="text" class="qty-input" value="${item.quantity}" readonly style="width: 40px; text-align: center; border: 1px solid #ddd; height: 30px;">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        
                        <button class="remove-btn" onclick="removeFromCart(${item.id})" 
                                style="margin-left: 15px; padding: 6px 15px; cursor: pointer; border: none; 
                                       background: #b30000; color: white; border-radius: 5px; font-weight: bold;
                                       transition: 0.3s; box-shadow: 0 2px 5px rgba(179,0,0,0.3);">
                            🗑 Xóa
                        </button>
                    </div>
                    
                    <p style="text-align: right;">Thành tiền: <br><strong style="color: #b30000; font-size: 1.2em;">${subtotal.toLocaleString('vi-VN')} VNĐ</strong></p>
                </div>
            </div>
        `;
    });

    container.innerHTML = htmlContent;
    if (summary) summary.style.display = 'block';
    if (cartTotalElement) cartTotalElement.textContent = total.toLocaleString('vi-VN') + ' VNĐ';
    if (subtotalDisplay) subtotalDisplay.textContent = total.toLocaleString('vi-VN') + ' VNĐ';
}

// Hàm cập nhật số lượng (giữ nguyên logic nhưng tối ưu render)
function updateCartQuantity(productId, newQty) {
    let cart = getCart();
    const itemIndex = cart.findIndex(i => i.id === productId);

    if (itemIndex > -1) {
        if (newQty <= 0) {
            cart.splice(itemIndex, 1); // Xóa nếu số lượng về 0
        } else {
            cart[itemIndex].quantity = newQty; // Gán thẳng số mới
        }
        saveCart(cart);
        updateCartCount();
        renderMiniCart();
        
        // Làm mới giao diện tùy trang
        if (document.getElementById('cart-display-area')) renderCart();
    }
}
// Hàm xóa sản phẩm khỏi giỏ hàng
function removeFromCart(productId) {
    // 1. Lấy giỏ hàng
    let cart = getCart();
    
    // 2. Lọc bỏ sản phẩm
    cart = cart.filter(item => item.id !== productId);
    
    // 3. Lưu lại
    saveCart(cart);
    
    // 4. Cập nhật giao diện ngay lập tức mà không hiện alert hay notification
    renderCart();      
    renderMiniCart();  
    updateCartCount(); 
    
    // Đã xóa dòng showSuccessNotification ở đây
}


// ==========================================================
// --- LOGIC GIỎ HÀNG MINI NỔI (FLOATING MINI CART) ---
// ==========================================================

function renderMiniCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('mini-cart-items-container');
    const totalElement = document.getElementById('mini-cart-total');
    let total = 0;

    if (!container || !totalElement) return;

    if (cart.length === 0) {
        container.innerHTML = '<p style="color:#666; text-align:center; padding:20px;">Giỏ hàng đang trống</p>';
        totalElement.textContent = '0 VNĐ';
        return;
    }

    let htmlContent = '';
    cart.forEach(item => {
        const gia = Number(item.gia) || 0;
        const sl = Number(item.quantity) || 0;
        const subtotal = gia * sl;
        total += subtotal;

        htmlContent += `
            <div class="mini-cart-item" style="display: flex; align-items: center; justify-content: space-between; padding: 10px; border-bottom: 1px solid #333; gap: 10px;">
                <div style="display: flex; align-items: center; gap: 10px; flex: 1;">
                    <img src="${item.hinhAnh}" alt="${item.ten}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;">
                    <div class="mini-cart-details">
                        <p style="font-weight:bold; margin:0; color: #fff; font-size: 0.9em;">${item.ten}</p>
                        <p style="margin:0; color: #ccc; font-size: 0.8em;">SL: ${sl} x <span class="mini-item-price-glow">${gia.toLocaleString('vi-VN')}đ</span></p>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" 
                        style="background: none; border: none; color: #ff4d4d; cursor: pointer; padding: 5px; transition: 0.3s;"
                        title="Xóa khỏi giỏ">
                    <i class="fas fa-trash-alt"></i> 
                </button>
            </div>
        `;
    });

    container.innerHTML = htmlContent;
    totalElement.textContent = total.toLocaleString('vi-VN') + ' VNĐ';
}

function toggleMiniCart(show = true) {
    // Đảm bảo ID này khớp chính xác với ID trong HTML
    const cartFloat = document.getElementById('mini-cart-float'); 
    if (cartFloat) {
        if (show) {
            cartFloat.classList.add('active'); // Class này làm giỏ hàng trượt ra
        } else {
            cartFloat.classList.remove('active'); // Class này làm giỏ hàng ẩn đi
        }
    }
}

// Hàm đóng riêng nếu bạn muốn dùng cho nút X
function closeMiniCart() {
    toggleMiniCart(false);
}


// ==========================================================
// --- LOGIC HIỂN THỊ THÔNG BÁO THÀNH CÔNG (SUCCESS NOTIFICATION) ---
// ==========================================================

/**
 * HIỂN THỊ HỘP THOẠI THÔNG BÁO THÀNH CÔNG GLOW (Sử dụng tiếng Việt)
 * @param {string} title - Tiêu đề thông báo (ví dụ: "Đăng ký thành công")
 * @param {string} message - Nội dung thông báo
 * @param {function} callback - Hàm sẽ chạy sau khi thông báo biến mất
 */
function showSuccessNotification(title, message, callback = null) {
    const modal = document.getElementById('notification-modal');
    const titleElement = document.getElementById('notification-title');
    const messageElement = document.getElementById('notification-message');
    const checkmark = modal ? modal.querySelector('.checkmark-circle') : null;

    if (!modal) {
        // Fallback về alert nếu không tìm thấy HTML (tiếng Việt)
        alert(`THÔNG BÁO: ${title}: ${message}`);
        if (callback) callback();
        return;
    }

    titleElement.textContent = title;
    messageElement.textContent = message;

    // Hiển thị modal và bắt đầu animation
    modal.classList.add('show');
    if (checkmark) checkmark.classList.add('animate');

    // Thiết lập hẹn giờ để modal biến mất sau 3 giây (tăng lên 3s cho dễ nhìn)
    setTimeout(() => {
        modal.classList.remove('show');
        if (checkmark) checkmark.classList.remove('animate');
        // Chạy hàm callback sau khi modal biến mất
        if (callback) {
            callback();
        }
    }, 1000); 
}


// ==========================================================
// --- LOGIC XỬ LÝ ĐĂNG KÝ, ĐĂNG NHẬP, VÀ QUẢN LÝ TÀI KHOẢN ---
// ==========================================================

/**
 * Đăng ký tài khoản (Lưu vào Local Storage)
 */
function registerUser() {
    const form = document.getElementById('register-form');
    if (!form) return false;
    
    const username = form.username.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirm_password.value;

    if (password !== confirmPassword) {
        // *** SỬ DỤNG ALERT VÌ ĐÂY LÀ LỖI DỮ LIỆU CẦN PHẢN HỒI NGAY ***
        alert("Lỗi: Mật khẩu và Xác nhận mật khẩu không khớp. Vui lòng thử lại.");
        return false;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.find(user => user.username === username)) {
        // *** SỬ DỤNG ALERT VÌ ĐÂY LÀ LỖI DỮ LIỆU CẦN PHẢN HỒI NGAY ***
        alert("Lỗi: Tên đăng nhập đã tồn tại. Vui lòng chọn tên khác.");
        return false;
    }

    const newUser = {
        username: username,
        email: email,
        password: password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Dùng Notification và Chuyển hướng
    showSuccessNotification(
        "Đăng Ký Thành Công", 
        "Tài khoản đã được tạo. Chuyển đến trang Đăng nhập...",
        () => {
            // Đợi 0.5s để đảm bảo modal đóng
            setTimeout(() => {
                window.location.href = 'dangnhap.html';
            }, 500);
        }
    );

    return false; // Ngăn chặn form submit mặc định
}


/**
 * Đăng nhập (Kiểm tra Local Storage)
 */
function loginUser() {
    const form = document.getElementById('login-form');
    if (!form) return false;

    const username = form.username.value.trim();
    const password = form.password.value;
    const rememberMeInput = document.getElementById('remember_me'); 
    const rememberMe = rememberMeInput ? rememberMeInput.checked : false;

    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        
        const session = {
    isLoggedIn: true,
    username: user.username,
    nameDisplay: user.username,
    avatar: "images/studio.png", // Đường dẫn ảnh đại diện mặc định
    balance: user.balance || 0,        // Số dư lấy từ user hoặc bằng 0
    totalDeposited: user.deposited || 0 // Tổng tiền đã nạp
};
        
        // Lưu phiên làm việc hiện tại
        sessionStorage.setItem('currentSession', JSON.stringify(session));
        
        // Xử lý Ghi nhớ
        if (rememberMe) {
            localStorage.setItem('currentUser', JSON.stringify(session));
        } else {
            localStorage.removeItem('currentUser'); 
        }

        // Dùng Notification và Chuyển hướng
        showSuccessNotification(
            "Đăng Nhập Thành Công", 
            "Chào mừng " + username + " quay trở lại.",
            () => {
                // Đợi 0.5s để đảm bảo modal đóng
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 500);
            }
        );

    } else {
        // *** SỬ DỤNG ALERT VÌ ĐÂY LÀ LỖI ĐĂNG NHẬP THẤT BẠI CẦN PHẢN HỒI NGAY ***
        alert("Lỗi: Tên đăng nhập hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.");
    }

    return false; // Ngăn chặn form submit mặc định
}

/**
 * Đăng xuất
 */
function logoutUser() {
    sessionStorage.removeItem('currentSession');
    localStorage.removeItem('currentUser'); // Xóa cả ghi nhớ để đăng xuất hoàn toàn
    
    // *** SỬ DỤNG MODAL THEO YÊU CẦU CUỐI CÙNG ***
    showSuccessNotification(
        "Đăng Xuất Thành Công!", 
        "Bạn đã đăng xuất. Cảm ơn bạn đã ghé thăm!",
        () => {
             // Đợi 0.5s để đảm bảo modal đóng
             setTimeout(() => {
                 window.location.href = 'index.html'; 
             }, 500); 
        }
    );

    updateHeaderAuthStatus();
    return false; // Ngăn chặn thẻ <a> chuyển hướng mặc định
}

/**
 * Cập nhật trạng thái Đăng nhập trên Header (dùng trên mọi trang có header)
 */
function updateHeaderAuthStatus() {
    const authLinksContainer = document.querySelector('.auth-links');
    if (!authLinksContainer) return;

    // Lấy thông tin phiên làm việc hiện tại
    let session = JSON.parse(sessionStorage.getItem('currentSession')) || JSON.parse(localStorage.getItem('currentUser'));

    let authContentHtml = '';

    if (session && session.isLoggedIn) {
        // TRƯỜNG HỢP 1: ĐÃ ĐĂNG NHẬP -> Hiện Avatar, Số dư và Menu thả xuống
        const balance = session.balance || 0;
        const avatar = session.avatar || 'https://cdn-icons-png.flaticon.com/512/149/149071.png';

        authContentHtml = `
            <div class="user-profile-header" id="auth-section">
                <img src="${avatar}" alt="User Avatar" class="user-avatar-mini">
                <div class="user-text-info">
                    <span class="user-welcome">Hi, ${session.username}</span>
                    <span class="user-balance">Số dư: <strong>${balance.toLocaleString('vi-VN')}đ</strong></span>
                </div>
                
                <div class="user-dropdown-menu">
                    <a href="#" class="menu-item" onclick="openProfile()">💰 Nạp tiền</a>
                    <a href="#" class="menu-item" onclick="openProfile()">👤 Trang cá nhân</a>
                    <a href="#" class="menu-item" onclick="return logoutUser()">🚪 Đăng xuất</a>
                </div>
            </div>
        `;
    } else {
        // TRƯỜNG HỢP 2: CHƯA ĐĂNG NHẬP -> Hiện lại nút Đăng Ký và Đăng Nhập
        authContentHtml = `
            <a href="dangky.html" class="auth-btn">Đăng Ký</a>
            <a href="dangnhap.html" class="auth-btn">Đăng Nhập</a>
        `;
    }

    authLinksContainer.innerHTML = authContentHtml;
}


// =================================================================
// --- HÀM RIÊNG CHO TRANG CHITIET.HTML ---
// =================================================================

function getProductDetails(productId) {
    // Chuyển ID sang số nguyên
    const id = parseInt(productId);
    // Tìm sản phẩm trong mảng tổng hợp (allProducts)
    return allProducts.find(product => product.id === id);
}

function renderDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id'); 

    const product = allProducts.find(p => p.id === parseInt(productId));
    const mainTitle = document.getElementById('product-name');
    const pageTitle = document.getElementById('page-title');
    const imgElement = document.getElementById('detail-image');
    const priceElement = document.getElementById('product-price');
    const descElement = document.getElementById('product-description');
    const addButton = document.getElementById('detail-add-to-cart-btn');

    if (product) {
        if (pageTitle) pageTitle.textContent = 'Chi Tiết: ' + product.ten + ' | MOTO STUDIO';
        if (mainTitle) mainTitle.textContent = product.ten;
        if (imgElement) imgElement.src = product.hinhAnh;
        if (priceElement) priceElement.textContent = product.gia.toLocaleString('vi-VN') + ' VNĐ';
        if (descElement) descElement.innerHTML = `<strong>Mô tả:</strong> ${product.moTa}`;
        
        if (addButton) {
    addButton.onclick = function() {
        addToCartFromDetail(); // Hàm này bạn đã viết có tham số 'true' để ghi đè
    };
}
    }
}

// =================================================================
// --- HÀM KHỞI TẠO CHÍNH (Chạy sau khi HTML tải xong) ---
// =================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cập nhật trạng thái Đăng nhập/Đăng ký trên Header (chạy trên mọi trang)
    updateHeaderAuthStatus(); 

    // 2. Chỉ chạy render sản phẩm nếu đang ở trang chủ (index.html)
    if (document.getElementById('danhSachMoi')) {
        renderProducts(danhSachMoi, 'danhSachMoi');
        renderProducts(danhSachBanChay, 'danhSachBanChay');
        renderProducts(danhSachDeXuat, 'danhSachDeXuat');
        setupSlider(); // Chạy setupSlider, hàm này đã bao gồm autoSlide()
    }
    
    // 3. Chỉ chạy render giỏ hàng nếu đang ở trang giỏ hàng (cart.html)
    if (document.getElementById('cart-display-area')) {
        renderCart();
    }
    
    // 4. Chỉ chạy render chi tiết nếu đang ở trang chi tiết (chitiet.html)
    if (document.getElementById('product-detail-section')) {
        renderDetailPage();
    }

    // 5. Logic Giỏ hàng Mini (Chỉ chạy trên trang chủ)
    if (document.getElementById('mini-cart-float')) {
        renderMiniCart();
        
        // Gán sự kiện cho nút đóng giỏ hàng mini
        const closeBtn = document.getElementById('close-mini-cart');
        if (closeBtn) {
            closeBtn.onclick = () => toggleMiniCart(false);
        }
    }
});
// --- LOGIC TÌM KIẾM SẢN PHẨM (Đặt ở cuối file script.js) ---
document.getElementById('product-search')?.addEventListener('input', function(e) {
    const keyword = e.target.value.toLowerCase().trim();
    
    // Lấy mảng tổng hợp đã khai báo ở đầu file
    const filteredProducts = allProducts.filter(p => 
        p.ten.toLowerCase().includes(keyword)
    );

    const danhSachMoiContainer = document.getElementById('danhSachMoi');
    if (danhSachMoiContainer) {
        // Render kết quả vào khu vực "Xe Mới Về"
        renderProducts(filteredProducts, 'danhSachMoi');
        
        const headerMoi = document.getElementById('xe-r15'); // ID tiêu đề "Xe Mới Về"
        const sections = ['danhSachBanChay', 'danhSachDeXuat']; // Các ID danh sách khác
        
        if (keyword !== '') {
            // Khi đang tìm kiếm: Đổi tiêu đề và ẩn các mục không liên quan
            if (headerMoi) headerMoi.textContent = `Kết quả tìm kiếm cho: "${keyword}"`;
            sections.forEach(id => {
                const el = document.getElementById(id);
                if (el && el.parentElement) el.parentElement.style.display = 'none';
            });
        } else {
            // Khi ô tìm kiếm trống: Hiện lại mọi thứ như ban đầu
            if (headerMoi) headerMoi.textContent = "Xe Mới Về";
            renderProducts(danhSachMoi, 'danhSachMoi'); // Trả lại danh sách gốc
            sections.forEach(id => {
                const el = document.getElementById(id);
                if (el && el.parentElement) el.parentElement.style.display = 'block';
            });
        }
    }
});
// Mở trang cá nhân
function openProfile() {
    let session = JSON.parse(sessionStorage.getItem('currentSession')) || JSON.parse(localStorage.getItem('currentUser'));
    if (!session) return;

    document.getElementById('profile-username').textContent = session.nameDisplay;
    document.getElementById('profile-balance').textContent = (session.balance || 0).toLocaleString('vi-VN') + ' VNĐ';
    document.getElementById('profile-modal').style.display = 'block';
    document.getElementById('profile-modal').classList.add('show');
}

// Đóng trang cá nhân
// Đóng trang cá nhân
function closeProfile() {
    const modal = document.getElementById('profile-modal');
    if (modal) {
        // 1. Loại bỏ class 'show' để chạy hiệu ứng mờ dần (nếu có)
        modal.classList.remove('show');
        
        // 2. Ẩn hẳn phần tử
        modal.style.display = 'none';
        
        console.log("Đã đóng modal trang cá nhân");
    } else {
        console.error("Không tìm thấy thẻ có ID là 'profile-modal'");
    }
}

// Xử lý nạp tiền
function handleDeposit() {
    const amount = parseInt(document.getElementById('deposit-amount').value);
    if (isNaN(amount) || amount <= 0) {
        alert("Vui lòng nhập số tiền hợp lệ!");
        return;
    }

    let session = JSON.parse(sessionStorage.getItem('currentSession')) || JSON.parse(localStorage.getItem('currentUser'));
    session.balance = (session.balance || 0) + amount;

    // Lưu lại vào session và local
    sessionStorage.setItem('currentSession', JSON.stringify(session));
    if (localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(session));
    }

    // Cập nhật dữ liệu trong mảng users (để lần sau đăng nhập vẫn còn tiền)
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let userIdx = users.findIndex(u => u.username === session.username);
    if (userIdx !== -1) {
        users[userIdx].balance = session.balance;
        localStorage.setItem('users', JSON.stringify(users));
    }

    showSuccessNotification("Thành Công", `Bạn đã nạp ${amount.toLocaleString()}đ vào tài khoản.`);
    closeProfile();
    updateHeaderAuthStatus(); // Cập nhật lại số dư trên Header
}
// --- HÀM BỔ TRỢ CHO TRANG CHI TIẾT (PHẦN CÒN THIẾU) ---

/**
 * 1. Hàm thay đổi số lượng tại ô input trang chi tiết
 */
function changeDetailQty(amount) {
    const input = document.getElementById('detail-qty');
    if (!input) return;
    let current = parseInt(input.value) || 1;
    if (current + amount >= 1) {
        input.value = current + amount;
    }
}

/**
 * 2. Hàm xử lý riêng khi nhấn nút "Thêm vào giỏ" ở trang chi tiết
 */
function addToCartFromDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    const qtyInput = document.getElementById('detail-qty');
    const quantity = qtyInput ? parseInt(qtyInput.value) : 1;

    if (productId) {
        // TRUYỀN THÊM THAM SỐ TRUE Ở CUỐI: Để nó gán thẳng số lượng, không cộng dồn
        processAddToCart(productId, quantity, true);
    }
}
/**
 * 3. Hàm xử lý logic thêm vào giỏ hàng dùng chung (Fix lỗi NaN và Cộng dồn)
 * Thay thế hoặc cập nhật hàm addToCart cũ bằng hàm này để tối ưu hơn
 */
function processAddToCart(productId, quantity = 1, isOverride = false) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let itemIdx = cart.findIndex(item => item.id === productId);

    if (itemIdx !== -1) {
        if (isOverride) {
            cart[itemIdx].quantity = quantity;
        } else {
            cart[itemIdx].quantity += quantity;
        }
    } else {
        cart.push({
            id: product.id,
            ten: product.ten,
            gia: Number(product.gia), 
            hinhAnh: product.hinhAnh,
            quantity: quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderMiniCart();
    toggleMiniCart(true); 

    // GỌI THÔNG BÁO Ở ĐÂY
    // Đảm bảo truyền đúng ID sản phẩm để lấy số lượng mới nhất sau khi xử lý
    const currentQty = cart.find(i => i.id === productId).quantity;
    showSuccessNotification("Thành Công", `Giỏ hàng hiện có ${currentQty} x ${product.ten}`);
}
// --- HÀM HIỂN THỊ THÔNG BÁO (NOTIFICATION MODAL) ---
// 1. Hàm hiển thị thông báo kiểu Glow (Đồng bộ trang chủ)
// ==========================================================
// --- HÀM THANH TOÁN CHUẨN (ĐÃ FIX LỖI ĐĂNG NHẬP & GIÁ TIỀN) ---
// ==========================================================
function processCheckout() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentSession')) || JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser || !currentUser.isLoggedIn) {
        showNotification('failure', 'Bạn chưa có tài khoản, hãy tạo tài khoản và đăng nhập để thanh toán');
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        showNotification('failure', 'Giỏ hàng của bạn đang trống!');
        return;
    }

    const totalBill = cart.reduce((sum, item) => sum + (Number(item.gia) * Number(item.quantity)), 0);

    if (currentUser.balance < totalBill) {
        showNotification('failure', `Số dư không đủ! Bạn cần thêm ${(totalBill - currentUser.balance).toLocaleString()} VNĐ nữa.`);
        return;
    }

    // XỬ LÝ TRỪ TIỀN
    currentUser.balance -= totalBill;

    let allUsers = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = allUsers.findIndex(u => u.username === currentUser.username);
    if (userIndex !== -1) {
        allUsers[userIndex].balance = currentUser.balance;
        localStorage.setItem('users', JSON.stringify(allUsers));
    }

    sessionStorage.setItem('currentSession', JSON.stringify(currentUser));
    if (localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }

    // Xóa giỏ hàng
    localStorage.removeItem('cart');
    updateCartCount(); // Cập nhật lại số hiển thị giỏ hàng trên header

    // HIỂN THỊ THÔNG BÁO VÀ QUAY VỀ TRANG CHỦ KHI NHẤN XÁC NHẬN
    showNotification('success', `Thanh toán thành công! Số dư còn lại: ${currentUser.balance.toLocaleString()} VNĐ`, true);
}

// Hàm hiển thị Notification chuẩn Style Glow của bạn
function showNotification(type, message) {
    const oldModal = document.getElementById('noti-modal');
    if (oldModal) oldModal.remove();

    // Dùng chung một tông màu đỏ đô cho cả 2 loại thông báo để đồng bộ style website xe
    const primaryColor = '#b30000'; 
    const isSuccess = (type === 'success');
    
    // logic chuyển trang: Nếu thành công thì về trang chủ, nếu không thì chỉ đóng modal
    const action = isSuccess 
        ? "window.location.href='index.html'" 
        : "document.getElementById('noti-modal').remove()";

    const modalHtml = `
        <div id="noti-modal" style="
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            backdrop-filter: blur(4px);
        ">
            <div style="
                background: white;
                padding: 40px;
                border-radius: 20px;
                text-align: center;
                box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                max-width: 450px;
                width: 90%;
                animation: scaleUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            ">
                <div style="
                    width: 85px; height: 85px;
                    background: ${primaryColor};
                    border-radius: 50%;
                    margin: 0 auto 25px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 25px rgba(179,0,0,0.5);
                ">
                    <span style="color: white; font-size: 45px; font-weight: bold;">
                        ${isSuccess ? '✓' : '✕'}
                    </span>
                </div>

                <h2 style="
                    color: ${primaryColor}; 
                    margin-bottom: 15px; 
                    font-family: 'Segoe UI', 'Arial Black', sans-serif; 
                    font-weight: 900; 
                    font-size: 30px;
                    text-transform: uppercase;
                    letter-spacing: -1px;
                    text-shadow: 0 0 15px rgba(179, 0, 0, 0.4);
                ">
                    ${isSuccess ? 'THÀNH CÔNG' : 'THẤT BẠI'}
                </h2>

                <p style="
                    color: #444; 
                    font-size: 17px; 
                    margin-bottom: 30px; 
                    line-height: 1.5; 
                    font-family: 'Segoe UI', sans-serif;
                    font-weight: 500;
                ">
                    ${message}
                </p>

                <button onclick="${action}" style="
                    background: ${primaryColor};
                    color: white;
                    border: none;
                    padding: 14px 60px;
                    border-radius: 40px;
                    font-weight: 800;
                    font-size: 16px;
                    cursor: pointer;
                    transition: 0.3s;
                    box-shadow: 0 6px 20px rgba(179,0,0,0.3);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                ">XÁC NHẬN</button>
            </div>
        </div>
        
        <style>
            @keyframes scaleUp {
                from { transform: scale(0.7); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        </style>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
}
// ==========================================================
// --- HIỆU ỨNG CÁNH HOA ĐỎ ĐÔ ĐỒNG BỘ GIAO DIỆN ---
// ==========================================================
function createRedFlowers() {
    const container = document.createElement('div');
    container.id = 'red-flower-container';
    Object.assign(container.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: '9999',
        overflow: 'hidden'
    });
    document.body.appendChild(container);

    const primaryRed = '#b30000'; // Màu đỏ đô chuẩn của website
    const totalFlowers = 35; // Số lượng cánh hoa vừa phải để không rối mắt

    for (let i = 0; i < totalFlowers; i++) {
        const flower = document.createElement('div');
        const size = Math.random() * 10 + 7 + 'px'; // Kích thước ngẫu nhiên
        
        Object.assign(flower.style, {
            position: 'absolute',
            width: size,
            height: size,
            backgroundColor: primaryRed,
            borderRadius: '50% 0 50% 50%', // Tạo dáng cánh hoa mềm mại
            opacity: Math.random() * 0.6 + 0.3, // Độ mờ khác nhau tạo chiều sâu
            top: '-20px',
            left: Math.random() * 100 + 'vw',
            // Tạo hiệu ứng đổ bóng nhẹ để cánh hoa nổi bật trên nền tối/sáng
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            animation: `redFall ${Math.random() * 7 + 5}s linear ${Math.random() * 5}s infinite`
        });

        container.appendChild(flower);
    }

    // CSS Animation xử lý rơi, xoay và lắc lư theo gió
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes redFall {
            0% {
                transform: translateY(0) translateX(0) rotate(0deg) rotateY(0deg);
            }
            25% {
                transform: translateY(25vh) translateX(20px) rotate(90deg) rotateX(180deg);
            }
            50% {
                transform: translateY(50vh) translateX(-20px) rotate(180deg) rotateY(180deg);
            }
            75% {
                transform: translateY(75vh) translateX(20px) rotate(270deg) rotateX(0deg);
            }
            100% {
                transform: translateY(100vh) translateX(0) rotate(360deg) rotateY(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}


