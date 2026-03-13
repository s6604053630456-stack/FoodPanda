// --- 1. ระบบจัดการเปลี่ยนภาษา (Dictionary) ---
let currentLang = 'th'; 

const translations = {
    th: {
        nav_menu: "MENU", nav_dash: "DASHBOARD", nav_member: "MEMBER",
        header_title: "Super Performance Insight", header_sub: "Food and more, delivery",
        lbl_city: "เลือกพื้นที่วิเคราะห์:", opt_all_city: "ทุกเมือง (Overall)",
        lbl_rest: "เลือกร้านอาหาร:", opt_all_rest: "ทุกร้าน (All Restaurants)",
        kpi_rev: "ยอดขายรวม (Gross Revenue)", kpi_rev_sub: "● ข้อมูลอัปเดตล่าสุด",
        kpi_ord: "จำนวนคำสั่งซื้อ (Total Orders)", kpi_ord_sub: "ออเดอร์ทั้งหมดในระบบ",
        kpi_rat: "คะแนนรีวิวเฉลี่ย (Rating)",
        chart_rev: "เปรียบเทียบยอดขายรายเมือง (Revenue Comparison)",
        chart_pay: "ช่องทางการชำระเงิน", chart_del: "สถานะการจัดส่ง",
        chart_cat: "ยอดขายแยกตามหมวดหมู่", chart_age: "สัดส่วนลูกค้าตามช่วงวัย",
        top_menu: "เมนูยอดนิยม 5 อันดับแรก (ตามยอดขาย)",
        menu_title: "Menu Insights", menu_sub: "การวิเคราะห์ข้อมูลเชิงลึกของเมนูอาหาร (Market Basket Analysis)",
        menu_gallery: "ข้อมูลยอดขายรายเมนู (คลิกที่ชื่อเพื่อดูรายละเอียด)",
        menu_combo: "Top 3 Combo ยอดฮิต (สั่งคู่กันบ่อยที่สุด)",
        member_title: "Team Members", member_sub: "รายชื่อสมาชิกผู้วิเคราะห์ข้อมูล (Data Analysts)",
        modal_close: "ปิด", info: "Information",
        search_placeholder: "ค้นหาเมนู...", no_results: "ไม่พบเมนูที่ค้นหา",
        
        lbl_rev_rs: "ยอดขาย (Rs.)", lbl_qty_person: "จำนวน (คน)",
        pay_cash: "เงินสด (Cash)", pay_card: "บัตร (Card)", pay_wallet: "กระเป๋าเงิน (Wallet)",
        del_success: "สำเร็จ (Delivered)", del_delay: "ล่าช้า (Delayed)", del_cancel: "ยกเลิก (Cancelled)",
        age_teen: "วัยรุ่น (Teenager)", age_adult: "วัยทำงาน (Adult)", age_senior: "ผู้สูงอายุ (Senior)",
        cat_labels: ['Italian', 'Dessert', 'Fast Food', 'Continental', 'Chinese'],
        action_lbl: "💡 Action:",
        action_1: "จัดโปรโมชัน Value Meal คู่กันเพื่อดันยอดบิล",
        action_2: "ทำเซ็ตสุดคุ้ม สำหรับลูกค้ากลุ่มครอบครัว",
        action_3: "แนะนำเป็นเซ็ตอาหารกลางวัน คุ้มราคา",
        desc_rev: "ยอดขาย:", desc_ord: "จำนวน:", desc_ord_unit: "ออเดอร์",
        desc_price: "ราคา:", desc_price_unit: "ชิ้น", desc_rat: "เรตติ้ง:",
        pasta_desc: "ยอดขายรวมสูงสุดของร้าน", 
        sandwich_desc: "เมนูยอดฮิตช่วงเช้า", 
        pizza_desc: "เหมาะสำหรับทานเป็นครอบครัว", 
        fries_desc: "ของทานเล่นสั่งคู่กันบ่อยสุด", 
        burger_desc: "เมนูยอดฮิตมื้อดึก",
        mem_1: "อาฑิตญาภรณ์ สินเกต", mem_2: "ภิรตา ดำรงรัตน์", mem_3: "ปรัชญา ปิงยศ", mem_4: "ปวีณ์นุช มัชวงค์", mem_5: "ณัฐภรณ์ วิชางาม", mem_6: "ศุภวิทย์ แดงสกล",
        footer_text: "© อาฑิตญาภรณ์ สินเกต, ภิรตา ดำรงรัตน์, ปรัชญา ปิงยศ, ปวีณ์นุช มัชวงค์, ณัฐภรณ์ วิชางาม, ศุภวิทย์ แดงสกล 2026"
    },
    en: {
        nav_menu: "MENU", nav_dash: "DASHBOARD", nav_member: "MEMBER",
        header_title: "Super Performance Insight", header_sub: "Food and more, delivery",
        lbl_city: "Select Area:", opt_all_city: "All Cities (Overall)",
        lbl_rest: "Select Restaurant:", opt_all_rest: "All Restaurants",
        kpi_rev: "Gross Revenue", kpi_rev_sub: "● Latest updated data",
        kpi_ord: "Total Orders", kpi_ord_sub: "All orders in system",
        kpi_rat: "Average Rating",
        chart_rev: "Revenue Comparison by City",
        chart_pay: "Payment Methods", chart_del: "Delivery Status",
        chart_cat: "Revenue by Category", chart_age: "Customer Age Proportion",
        top_menu: "Top 5 Popular Menus (by Revenue)",
        menu_title: "Menu Insights", menu_sub: "Market Basket Analysis",
        menu_gallery: "Menu Sales Data (Click name for details)",
        menu_combo: "Top 3 Popular Combos (Frequently ordered together)",
        member_title: "Team Members", member_sub: "List of Data Analysts",
        modal_close: "Close", info: "Information",
        search_placeholder: "Search menu...", no_results: "No menus found",
        
        lbl_rev_rs: "Revenue (Rs.)", lbl_qty_person: "Volume (People)",
        pay_cash: "Cash", pay_card: "Card", pay_wallet: "Wallet",
        del_success: "Delivered", del_delay: "Delayed", del_cancel: "Cancelled",
        age_teen: "Teenager", age_adult: "Adult", age_senior: "Senior",
        cat_labels: ['Italian', 'Dessert', 'Fast Food', 'Continental', 'Chinese'],
        action_lbl: "💡 Action:",
        action_1: "Create a Value Meal combo to boost ticket size",
        action_2: "Offer a value set for families",
        action_3: "Recommend as a cost-effective Lunch set",
        desc_rev: "Revenue:", desc_ord: "Volume:", desc_ord_unit: "orders",
        desc_price: "Price:", desc_price_unit: "item", desc_rat: "Rating:",
        pasta_desc: "Highest total revenue", 
        sandwich_desc: "Popular morning menu", 
        pizza_desc: "Perfect for family meals", 
        fries_desc: "Most frequently ordered side dish", 
        burger_desc: "Popular late-night menu",
        mem_1: "Artittayaporn Singate", mem_2: "Pirata Damrongrat", mem_3: "Pradchaya Pingyot", mem_4: "Paweenuch Matchwong", mem_5: "Nattaporn Vichangam", mem_6: "Supawit Dangsaskoi",
        footer_text: "© Artittayaporn Singate, Pirata Damrongrat, Pradchaya Pingyot, Paweenuch Matchwong, Nattaporn Vichangam, Supawit Dangsaskoi 2026"
    }
};

function changeLanguage(lang) {
    currentLang = lang;
    const t = translations[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.innerText = t[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.placeholder = t[key];
    });

    initCharts(); 
    updateAllData(); 
    handleSearch(); 
}

const cityData = {
    all: {
        revenue: 14343912, orders: 6000, 
        payment: [2039, 2002, 1959], delivery: [2060, 1972, 1968],
        category: [3006032, 2649188, 2870929, 2928524, 2889236], age: [2062, 1984, 1954]
    },
    Multan: {
        revenue: 3052313, orders: 1256, 
        payment: [452, 417, 387], delivery: [430, 410, 416],
        category: [675969, 488620, 641836, 668897, 576990], age: [429, 389, 438]
    },
    Lahore: {
        revenue: 2916372, orders: 1217, 
        payment: [412, 395, 410], delivery: [409, 396, 412],
        category: [664721, 525636, 505473, 569086, 651454], age: [419, 426, 372]
    },
    Karachi: {
        revenue: 2633229, orders: 1145, 
        payment: [377, 393, 375], delivery: [412, 376, 357],
        category: [540540, 489273, 595612, 538130, 469672], age: [385, 390, 370]
    },
    Peshawar: {
        revenue: 2906686, orders: 1195, 
        payment: [402, 390, 403], delivery: [402, 399, 394],
        category: [548249, 570796, 586542, 592423, 608674], age: [402, 370, 423]
    },
    Islamabad: {
        revenue: 2835310, orders: 1187, 
        payment: [396, 407, 384], delivery: [407, 391, 389],
        category: [576552, 574862, 541464, 559986, 582444], age: [427, 409, 351]
    }
};

const restaurantProfiles = {
    all: { 
        rating: "3.0", factor: 1.0, 
        menus: ["Pasta", "Sandwich", "Pizza", "Fries", "Burger"],
        gallery: [
            { id: 'pasta', name: 'PASTA', image: 'PASTA.jpg', rev: '2,925,553', qty: '1,222', price: '2,394', rating: '4.8', descKey: 'pasta_desc' },
            { id: 'sandwich', name: 'SANDWICH', image: 'SANDWICH.jpg', rev: '2,895,309', qty: '1,215', price: '2,383', rating: '4.7', descKey: 'sandwich_desc' },
            { id: 'pizza', name: 'PIZZA', image: 'Pizza.jpg', rev: '2,883,673', qty: '1,202', price: '2,399', rating: '4.9', descKey: 'pizza_desc' },
            { id: 'fries', name: 'FRIES', image: 'FRIES.jpg', rev: '2,836,321', qty: '1,189', price: '2,385', rating: '4.6', descKey: 'fries_desc' },
            { id: 'burger', name: 'BURGER', image: 'BURGER.jpg', rev: '2,803,055', qty: '1,172', price: '2,392', rating: '4.8', descKey: 'burger_desc' }
        ],
        combos: [
            { items: "Burger + Fries", percent: 85, recKey: "action_1" },
            { items: "Pizza + Pasta", percent: 72, recKey: "action_2" },
            { items: "Sandwich + Fries", percent: 68, recKey: "action_3" }
        ]
    },
    kfc: { 
        rating: "4.2", factor: 0.35, 
        menus: ["Burger", "Fries", "Sandwich", "Pasta", "Pizza"],
        gallery: [
            { id: 'burger', name: 'BURGER', image: 'BURGER.jpg', rev: '1,023,943', qty: '427', price: '2,398', rating: '4.8', descKey: 'burger_desc' },
            { id: 'fries', name: 'FRIES', image: 'FRIES.jpg', rev: '992,712', qty: '416', price: '2,386', rating: '4.6', descKey: 'fries_desc' },
            { id: 'sandwich', name: 'SANDWICH', image: 'SANDWICH.jpg', rev: '950,550', qty: '395', price: '2,406', rating: '4.5', descKey: 'sandwich_desc' },
            { id: 'pasta', name: 'PASTA', image: 'PASTA.jpg', rev: '850,000', qty: '350', price: '2,428', rating: '4.1', descKey: 'pasta_desc' },
            { id: 'pizza', name: 'PIZZA', image: 'Pizza.jpg', rev: '700,000', qty: '300', price: '2,333', rating: '4.0', descKey: 'pizza_desc' }
        ],
        combos: [
            { items: "Burger + Fries", percent: 88, recKey: "action_1" },
            { items: "Sandwich + Fries", percent: 75, recKey: "action_3" },
            { items: "Burger + Pasta", percent: 65, recKey: "action_2" }
        ]
    },
    mcdonalds: { 
        rating: "4.0", factor: 0.28, 
        menus: ["Burger", "Fries", "Sandwich", "Pizza", "Pasta"],
        gallery: [
            { id: 'burger', name: 'BURGER', image: 'BURGER.jpg', rev: '819,154', qty: '342', price: '2,395', rating: '4.6', descKey: 'burger_desc' },
            { id: 'fries', name: 'FRIES', image: 'FRIES.jpg', rev: '794,170', qty: '333', price: '2,384', rating: '4.8', descKey: 'fries_desc' },
            { id: 'sandwich', name: 'SANDWICH', image: 'SANDWICH.jpg', rev: '750,200', qty: '315', price: '2,381', rating: '4.5', descKey: 'sandwich_desc' },
            { id: 'pizza', name: 'PIZZA', image: 'Pizza.jpg', rev: '600,000', qty: '250', price: '2,400', rating: '4.3', descKey: 'pizza_desc' },
            { id: 'pasta', name: 'PASTA', image: 'PASTA.jpg', rev: '500,000', qty: '210', price: '2,380', rating: '4.7', descKey: 'pasta_desc' }
        ],
        combos: [
            { items: "Burger + Fries", percent: 90, recKey: "action_1" },
            { items: "Sandwich + Fries", percent: 80, recKey: "action_3" },
            { items: "Burger + Pizza", percent: 60, recKey: "action_2" }
        ]
    },
    pizzahut: { 
        rating: "3.8", factor: 0.22, 
        menus: ["Pizza", "Pasta", "Sandwich", "Fries", "Burger"],
        gallery: [
            { id: 'pizza', name: 'PIZZA', image: 'Pizza.jpg', rev: '643,621', qty: '264', price: '2,437', rating: '4.8', descKey: 'pizza_desc' },
            { id: 'pasta', name: 'PASTA', image: 'PASTA.jpg', rev: '630,000', qty: '260', price: '2,423', rating: '4.7', descKey: 'pasta_desc' },
            { id: 'sandwich', name: 'SANDWICH', image: 'SANDWICH.jpg', rev: '580,200', qty: '240', price: '2,417', rating: '4.5', descKey: 'sandwich_desc' },
            { id: 'fries', name: 'FRIES', image: 'FRIES.jpg', rev: '450,000', qty: '185', price: '2,432', rating: '4.4', descKey: 'fries_desc' },
            { id: 'burger', name: 'BURGER', image: 'BURGER.jpg', rev: '400,000', qty: '165', price: '2,424', rating: '4.6', descKey: 'burger_desc' }
        ],
        combos: [
            { items: "Pizza + Pasta", percent: 82, recKey: "action_2" },
            { items: "Pizza + Fries", percent: 75, recKey: "action_1" },
            { items: "Sandwich + Fries", percent: 65, recKey: "action_3" }
        ]
    },
    burgerking: { 
        rating: "3.9", factor: 0.10, 
        menus: ["Burger", "Fries", "Sandwich", "Pasta", "Pizza"],
        gallery: [
            { id: 'burger', name: 'BURGER', image: 'BURGER.jpg', rev: '292,555', qty: '122', price: '2,397', rating: '4.7', descKey: 'burger_desc' },
            { id: 'fries', name: 'FRIES', image: 'FRIES.jpg', rev: '283,632', qty: '119', price: '2,383', rating: '4.5', descKey: 'fries_desc' },
            { id: 'sandwich', name: 'SANDWICH', image: 'SANDWICH.jpg', rev: '250,200', qty: '105', price: '2,382', rating: '4.8', descKey: 'sandwich_desc' },
            { id: 'pasta', name: 'PASTA', image: 'PASTA.jpg', rev: '220,000', qty: '90', price: '2,444', rating: '4.4', descKey: 'pasta_desc' },
            { id: 'pizza', name: 'PIZZA', image: 'Pizza.jpg', rev: '180,000', qty: '75', price: '2,400', rating: '4.3', descKey: 'pizza_desc' }
        ],
        combos: [
            { items: "Burger + Fries", percent: 85, recKey: "action_1" },
            { items: "Burger + Sandwich", percent: 78, recKey: "action_3" },
            { items: "Sandwich + Fries", percent: 60, recKey: "action_2" }
        ]
    },
    subway: { 
        rating: "4.5", factor: 0.05, 
        menus: ["Sandwich", "Fries", "Burger", "Pasta", "Pizza"],
        gallery: [
            { id: 'sandwich', name: 'SANDWICH', image: 'SANDWICH.jpg', rev: '146,277', qty: '61', price: '2,397', rating: '4.8', descKey: 'sandwich_desc' },
            { id: 'fries', name: 'FRIES', image: 'FRIES.jpg', rev: '141,816', qty: '59', price: '2,403', rating: '4.6', descKey: 'fries_desc' },
            { id: 'burger', name: 'BURGER', image: 'BURGER.jpg', rev: '120,200', qty: '50', price: '2,404', rating: '4.9', descKey: 'burger_desc' },
            { id: 'pasta', name: 'PASTA', image: 'PASTA.jpg', rev: '95,000', qty: '40', price: '2,375', rating: '4.5', descKey: 'pasta_desc' },
            { id: 'pizza', name: 'PIZZA', image: 'Pizza.jpg', rev: '85,000', qty: '35', price: '2,428', rating: '4.4', descKey: 'pizza_desc' }
        ],
        combos: [
            { items: "Sandwich + Fries", percent: 80, recKey: "action_3" },
            { items: "Sandwich + Pasta", percent: 70, recKey: "action_2" },
            { items: "Burger + Fries", percent: 55, recKey: "action_1" }
        ]
    }
};

let revenueChart, paymentChart, deliveryChart, categoryChart, ageChart;
const cities = ['Multan', 'Lahore', 'Karachi', 'Peshawar', 'Islamabad'];
const revenues = [3052313, 2916372, 2633229, 2906686, 2835310];

function switchTab(tabName) {
    document.getElementById('tab-dashboard').classList.remove('active');
    document.getElementById('tab-member').classList.remove('active');
    document.getElementById('tab-menu').classList.remove('active');

    document.getElementById('dashboard-view').style.display = 'none';
    document.getElementById('member-view').style.display = 'none';
    document.getElementById('menu-view').style.display = 'none';

    document.getElementById('tab-' + tabName).classList.add('active');
    document.getElementById(tabName + '-view').style.display = 'block';
}

function initCharts() {
    const t = translations[currentLang];

    if (revenueChart) revenueChart.destroy();
    if (paymentChart) paymentChart.destroy();
    if (deliveryChart) deliveryChart.destroy();
    if (categoryChart) categoryChart.destroy();
    if (ageChart) ageChart.destroy();

    const ctxRev = document.getElementById('revenueChart').getContext('2d');
    revenueChart = new Chart(ctxRev, {
        type: 'bar',
        data: {
            labels: cities,
            datasets: [{ label: t.lbl_rev_rs, data: revenues, backgroundColor: '#d70f64', borderRadius: 10 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    const ctxPay = document.getElementById('paymentChart').getContext('2d');
    paymentChart = new Chart(ctxPay, {
        type: 'doughnut',
        data: {
            labels: [t.pay_cash, t.pay_card, t.pay_wallet],
            datasets: [{ data: [0,0,0], backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'] }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    const ctxDel = document.getElementById('deliveryChart').getContext('2d');
    deliveryChart = new Chart(ctxDel, {
        type: 'pie',
        data: {
            labels: [t.del_success, t.del_delay, t.del_cancel],
            datasets: [{ data: [0,0,0], backgroundColor: ['#4BC0C0', '#FF9F40', '#9966FF'] }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    const ctxCat = document.getElementById('categoryChart').getContext('2d');
    categoryChart = new Chart(ctxCat, {
        type: 'bar',
        data: {
            labels: t.cat_labels,
            datasets: [{ label: t.lbl_rev_rs, data: [0,0,0,0,0], backgroundColor: '#d70f64' }]
        },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    const ctxAge = document.getElementById('ageChart').getContext('2d');
    ageChart = new Chart(ctxAge, {
        type: 'bar',
        data: {
            labels: [t.age_teen, t.age_adult, t.age_senior],
            datasets: [{ label: t.lbl_qty_person, data: [0,0,0], backgroundColor: '#36A2EB' }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}

function renderGallery(galleryData) {
    const galleryContainer = document.getElementById('menu-gallery');
    const t = translations[currentLang];

    if (galleryData.length === 0) {
        galleryContainer.innerHTML = `<p style="text-align:center; width: 100%; color: #888; grid-column: 1 / -1;">${t.no_results}</p>`;
        return;
    }

    galleryContainer.innerHTML = galleryData.map(item => `
        <div class="menu-item-card" onclick="openModal('${item.id}')">
            <h4>${item.name}</h4>
        </div>
    `).join('');
}

// --- ฟังก์ชันจัดการค้นหาแบบเรียลไทม์ (อัปเกรดให้ฉลาดขึ้น) ---
function handleSearch() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    const rest = document.getElementById('restaurant-select').value;
    const profile = restaurantProfiles[rest];
    const t = translations[currentLang];

    // ถ้ายกเลิกการพิมพ์ (ช่องว่างเปล่า) ให้โชว์เมนูทั้งหมดตามเดิม
    if (query === "") {
        renderGallery(profile.gallery);
        return;
    }

    // 1. ระบบค้นหาหน้าเว็บ (Tab Navigation) พิมพ์ปุ๊บ สลับหน้าให้เลย
    if (query === 'member' || query === 'สมาชิก' || query === 'team') {
        switchTab('member');
        return;
    }
    if (query === 'dashboard' || query === 'แดชบอร์ด') {
        switchTab('dashboard');
        return;
    }
    if (query === 'menu' || query === 'เมนู') {
        switchTab('menu');
        renderGallery(profile.gallery); // โชว์เมนูทั้งหมด
        return;
    }

    // 2. ระบบค้นหาเมนูอาหาร (Menu Search)
    const filteredGallery = profile.gallery.filter(item => {
        const menuName = item.name.toLowerCase();
        const menuDesc = t[item.descKey] ? t[item.descKey].toLowerCase() : "";
        return menuName.includes(query) || menuDesc.includes(query);
    });

    // ถ้าไม่ได้อยู่หน้า MENU ให้สลับมาหน้า MENU อัตโนมัติเพื่อโชว์ผลลัพธ์อาหาร
    if (document.getElementById('menu-view').style.display === 'none') {
        switchTab('menu');
    }

    renderGallery(filteredGallery);
}

function updateAllData() {
    const city = document.getElementById('city-select').value;
    const rest = document.getElementById('restaurant-select').value;

    const baseData = cityData[city];
    const profile = restaurantProfiles[rest];
    const factor = profile.factor; 
    const t = translations[currentLang];

    document.getElementById('search-input').value = "";

    const newRev = Math.round(baseData.revenue * factor);
    const newOrd = Math.round(baseData.orders * factor);
    document.getElementById('revenue').innerText = "Rs. " + newRev.toLocaleString();
    document.getElementById('orders').innerText = newOrd.toLocaleString();
    document.getElementById('rating').innerText = profile.rating;

    const menuList = document.getElementById('top-menu');
    const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
    menuList.innerHTML = profile.menus.map((item, index) => 
        `<li>
            <div class="medal-icon">${medals[index]}</div>
            <div>${item}</div>
         </li>`
    ).join('');

    renderGallery(profile.gallery);

    const comboList = document.getElementById('combo-list');
    comboList.innerHTML = profile.combos.map((combo, index) => `
        <div class="combo-card">
            <div class="combo-info">
                <div class="combo-names">${index + 1}. ${combo.items}</div>
                <div class="combo-action"><b>${t.action_lbl}</b> ${t[combo.recKey]}</div>
            </div>
            <div class="combo-percent">${combo.percent}%</div>
        </div>
    `).join('');

    if (revenueChart) {
        const newColors = cities.map(c => c === city ? '#FFD700' : '#d70f64');
        revenueChart.data.datasets[0].backgroundColor = (city === 'all') ? '#d70f64' : newColors;
        revenueChart.data.datasets[0].data = revenues.map(r => Math.round(r * factor));
        revenueChart.update();

        paymentChart.data.datasets[0].data = baseData.payment.map(v => Math.round(v * factor));
        paymentChart.update();

        deliveryChart.data.datasets[0].data = baseData.delivery.map(v => Math.round(v * factor));
        deliveryChart.update();

        categoryChart.data.datasets[0].data = baseData.category.map(v => Math.round(v * factor));
        categoryChart.update();

        ageChart.data.datasets[0].data = baseData.age.map(v => Math.round(v * factor));
        ageChart.update();
    }
}

function openModal(id) {
    const rest = document.getElementById('restaurant-select').value;
    const profile = restaurantProfiles[rest];
    const item = profile.gallery.find(m => m.id === id); 
    const t = translations[currentLang];
    
    if (item) {
        document.getElementById('modal-img').src = item.image;
        document.getElementById('modal-title').innerText = item.name;
        
        document.getElementById('modal-desc').innerHTML = `
            <strong>🏷️ ${t.desc_price}</strong> Rs. ${item.price} / ${t.desc_price_unit}<br>
            <strong>⭐ ${t.desc_rat}</strong> ${item.rating} / 5.0
        `;
        
        document.getElementById('info-modal').style.display = 'flex';
    }
}

function closeModal() {
    document.getElementById('info-modal').style.display = 'none';
}

window.onload = () => {
    initCharts();
    updateAllData(); 
};