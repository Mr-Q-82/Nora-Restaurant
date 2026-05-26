// ============ APP STATE ============
let cart = JSON.parse(localStorage.getItem('noor_cart') || '[]')
let favorites = JSON.parse(localStorage.getItem('noor_favorites') || '[]')
let user = JSON.parse(localStorage.getItem('noor_user') || 'null')
let orders = JSON.parse(localStorage.getItem('noor_orders') || '[]')
let payments = JSON.parse(localStorage.getItem('noor_payments') || '[]')
let currentPage = 'home'
let cartDiscount = 0
let detailQty = 1
let currentDetailFood = null

// ============ UTILITY FUNCTIONS ============
function toPersianNum(num) {
    return num.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
}

function formatPrice(price) {
    return toPersianNum(price.toLocaleString()) + ' تومان'
}

function getDiscountedPrice(food) {
    return Math.round(food.price * (1 - food.discount / 100))
}

function showToast(msg) {
    const existing = document.querySelector('.toast')
    if (existing) existing.remove()
    const t = document.createElement('div')
    t.className = 'toast'
    t.textContent = msg
    document.body.appendChild(t)
    setTimeout(() => t.remove(), 2500)
}

function saveState() {
    localStorage.setItem('noor_cart', JSON.stringify(cart))
    localStorage.setItem('noor_favorites', JSON.stringify(favorites))
    localStorage.setItem('noor_user', JSON.stringify(user))
    localStorage.setItem('noor_orders', JSON.stringify(orders))
    localStorage.setItem('noor_payments', JSON.stringify(payments))
}

// ============ NAVIGATION ============
function navigateTo(page) {
    currentPage = page
    document
        .querySelectorAll('#pages-container > section')
        .forEach((s) => (s.style.display = 'none'))
    const target = document.getElementById('page-' + page)
    if (target) target.style.display = 'block'
    document.querySelector('.app-wrapper').scrollTop = 0
}

// Nav links
document.querySelectorAll('[data-page]').forEach((link) => {
    link.addEventListener('click', () => navigateTo(link.dataset.page))
})

// ============ RENDER FUNCTIONS ============
function renderFoodCard(food) {
    const discounted = getDiscountedPrice(food)
    const isFav = favorites.includes(food.id)
    return `
    <div class="food-card" data-food-id="${food.id}" style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">
      <div class="food-img-placeholder">${food.emoji}</div>
      <div style="padding: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: start;">
          <h4 style="margin: 0 0 6px; color: var(--primary); font-size: 16px;">${food.name}</h4>
          <span class="badge-discount">${toPersianNum(food.discount)}٪</span>
        </div>
        <p style="color: #777; font-size: 13px; margin: 0 0 12px; line-height: 1.6;">${food.description.substring(0, 50)}...</p>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <span style="text-decoration: line-through; color: #bbb; font-size: 12px;">${formatPrice(food.price)}</span>
            <span style="display: block; color: var(--accent); font-weight: 700;">${formatPrice(discounted)}</span>
          </div>
          <button class="btn-outline" style="padding: 6px 12px; font-size: 12px;" onclick="event.stopPropagation(); addToCart('${food.id}')">+ سبد</button>
        </div>
      </div>
      <div class="card-overlay">
        <button style="background: white; border: none; border-radius: 50%; width: 32px; height: 32px; cursor: pointer; font-size: 16px;" onclick="event.stopPropagation(); toggleFavorite('${food.id}')">${isFav ? '❤️' : '🤍'}</button>
      </div>
    </div>
  `

}

function renderFeatured() {
    const featured = foodData.filter((f) => f.featured).slice(0, 6)
    document.getElementById('featured-foods').innerHTML = featured
        .map(renderFoodCard)
        .join('')
    attachCardClicks()
}

function renderCategoryPreview() {
    const cats = [...new Set(foodData.map((f) => f.category))]
    const emojis = {
        ایرانی: '🇮🇷',
        ایتالیایی: '🇮🇹',
        ژاپنی: '🇯🇵',
        فست‌فود: '🍔',
        مکزیکی: '🇲🇽',
        سالاد: '🥗',
        گریل: '🔥'
    }
    document.getElementById('category-preview').innerHTML = cats
        .map(
            (cat) => `
    <div style="background: rgba(200,150,62,0.1); padding: 24px; border-radius: 12px; cursor: pointer; transition: all 0.3s;" onclick="navigateTo('menu'); setTimeout(()=>filterByCategory('${cat}'), 100)">
      <div style="font-size: 36px; margin-bottom: 8px;">${emojis[cat] || '🍽️'}</div>
      <p style="color: var(--secondary); font-weight: 600; margin: 0;">${cat}</p>
      <p style="color: #b0a990; font-size: 13px; margin: 4px 0 0;">${toPersianNum(foodData.filter((f) => f.category === cat).length)} غذا</p>
    </div>
  `
        )
        .join('')
}

function renderMenu(filter = 'all', search = '') {
    const cats = ['all', ...new Set(foodData.map((f) => f.category))]
    document.getElementById('category-tabs').innerHTML = cats
        .map(
            (cat) => `
    <button class="category-tab ${filter === cat ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat === 'all' ? 'همه' : cat}</button>
  `
        )
        .join('')

    let foods = foodData
    if (filter !== 'all') foods = foods.filter((f) => f.category === filter)
    if (search)
        foods = foods.filter(
            (f) => f.name.includes(search) || f.description.includes(search)
        )

    document.getElementById('food-grid').innerHTML = foods.length
        ? foods.map(renderFoodCard).join('')
        : '<p style="text-align:center;color:#999;grid-column:1/-1;padding:40px;">غذایی یافت نشد</p>'
    attachCardClicks()
}

let currentFilter = 'all'
function filterByCategory(cat) {
    currentFilter = cat
    renderMenu(cat, document.getElementById('search-input').value)
}

function attachCardClicks() {
    document.querySelectorAll('.food-card').forEach((card) => {
        card.addEventListener('click', () =>
            openFoodDetail(card.dataset.foodId)
        )
    })
}

// ============ FOOD DETAIL ============
function openFoodDetail(foodId) {
    const food = foodData.find((f) => f.id === foodId)
    if (!food) return
    currentDetailFood = food
    detailQty = 1
    document.getElementById('detail-name').textContent = food.name
    document.getElementById('detail-img').textContent = food.emoji
    document.getElementById('detail-desc').textContent = food.description
    document.getElementById('detail-ingredients').textContent =
        food.ingredients
    document.getElementById('detail-original-price').textContent =
        formatPrice(food.price)
    document.getElementById('detail-price').textContent = formatPrice(
        getDiscountedPrice(food)
    )
    document.getElementById('detail-discount').textContent =
        toPersianNum(food.discount) + '٪ تخفیف'
    document.getElementById('detail-qty').textContent = toPersianNum(1)
    document.getElementById('detail-fav').textContent = favorites.includes(
        food.id
    )
        ? '❤️'
        : '🤍'
    openModal('food-detail-modal')
}

document.getElementById('detail-plus').addEventListener('click', () => {
    detailQty = Math.min(detailQty + 1, 20)
    document.getElementById('detail-qty').textContent =
        toPersianNum(detailQty)
})

document.getElementById('detail-minus').addEventListener('click', () => {
    detailQty = Math.max(detailQty - 1, 1)
    document.getElementById('detail-qty').textContent =
        toPersianNum(detailQty)
})

document
    .getElementById('detail-add-cart')
    .addEventListener('click', () => {
        if (!currentDetailFood) return
        for (let i = 0; i < detailQty; i++)
            addToCart(currentDetailFood.id, true)
        closeModal('food-detail-modal')
        showToast(
            `${currentDetailFood.name} × ${toPersianNum(detailQty)} به سبد اضافه شد`
        )
    })

document.getElementById('detail-fav').addEventListener('click', () => {
    if (currentDetailFood) {
        toggleFavorite(currentDetailFood.id)
        document.getElementById('detail-fav').textContent =
            favorites.includes(currentDetailFood.id) ? '❤️' : '🤍'
    }
})

// ============ CART ============
function addToCart(foodId, silent = false) {
    const existing = cart.find((c) => c.id === foodId)
    if (existing) {
        existing.qty++
    } else {
        cart.push({ id: foodId, qty: 1 })
    }
    saveState()
    updateCartBadge()
    if (!silent) showToast('به سبد خرید اضافه شد ✓')
}

function removeFromCart(foodId) {
    cart = cart.filter((c) => c.id !== foodId)
    saveState()
    updateCartBadge()
    renderCart()
}

function updateCartQty(foodId, delta) {
    const item = cart.find((c) => c.id === foodId)
    if (!item) return
    item.qty += delta
    if (item.qty <= 0) {
        removeFromCart(foodId)
        return
    }
    saveState()
    renderCart()
}

function updateCartBadge() {
    const total = cart.reduce((s, c) => s + c.qty, 0)
    const badge = document.getElementById('cart-count')
    if (total > 0) {
        badge.style.display = 'flex'
        badge.textContent = toPersianNum(total)
    } else {
        badge.style.display = 'none'
    }
}

function renderCart() {
    const container = document.getElementById('cart-items')
    const summary = document.getElementById('cart-summary')
    const empty = document.getElementById('cart-empty')

    if (cart.length === 0) {
        container.innerHTML = ''
        summary.style.display = 'none'
        empty.style.display = 'block'
        return
    }
    empty.style.display = 'none'
    summary.style.display = 'block'

    container.innerHTML = cart
        .map((item) => {
            const food = foodData.find((f) => f.id === item.id)
            if (!food) return ''
            const price = getDiscountedPrice(food)
            return `
      <div style="display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
        <span style="font-size: 32px;">${food.emoji}</span>
        <div style="flex: 1;">
          <p style="margin: 0; font-weight: 600; font-size: 14px;">${food.name}</p>
          <p style="margin: 2px 0 0; color: var(--accent); font-size: 13px;">${formatPrice(price)}</p>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button onclick="updateCartQty('${item.id}', -1)" style="width: 24px; height: 24px; border: 1px solid #ddd; border-radius: 4px; background: white; cursor: pointer;">−</button>
          <span style="font-weight: 700; min-width: 20px; text-align: center;">${toPersianNum(item.qty)}</span>
          <button onclick="updateCartQty('${item.id}', 1)" style="width: 24px; height: 24px; border: 1px solid #ddd; border-radius: 4px; background: white; cursor: pointer;">+</button>
        </div>
        <button onclick="removeFromCart('${item.id}')" style="background: none; border: none; cursor: pointer; color: var(--accent); font-size: 16px;">✕</button>
      </div>
    `
        })
        .join('')

    updateCartTotals()
}

function updateCartTotals() {
    const subtotal = cart.reduce((s, item) => {
        const food = foodData.find((f) => f.id === item.id)
        return s + (food ? getDiscountedPrice(food) * item.qty : 0)
    }, 0)
    const discountAmount = Math.round((subtotal * cartDiscount) / 100)
    const total = subtotal - discountAmount

    document.getElementById('cart-subtotal').textContent =
        formatPrice(subtotal)
    document.getElementById('cart-total').textContent = formatPrice(total)

    const discountRow = document.getElementById('cart-discount-row')
    if (cartDiscount > 0) {
        discountRow.style.display = 'flex'
        document.getElementById('cart-discount-amount').textContent =
            formatPrice(discountAmount)
    } else {
        discountRow.style.display = 'none'
    }
}

// Discount codes
const discountCodes = { NOOR10: 10, WELCOME: 15, VIP20: 20 }
document
    .getElementById('apply-discount-btn')
    .addEventListener('click', () => {
        const code = document
            .getElementById('discount-code')
            .value.toUpperCase()
            .trim()
        const msg = document.getElementById('discount-msg')
        if (discountCodes[code]) {
            cartDiscount = discountCodes[code]
            msg.textContent = `کد تخفیف ${toPersianNum(discountCodes[code])}٪ اعمال شد ✓`
            msg.style.color = 'green'
            msg.style.display = 'block'
            updateCartTotals()
        } else {
            msg.textContent = 'کد تخفیف نامعتبر است'
            msg.style.color = 'var(--accent)'
            msg.style.display = 'block'
        }
    })

// Checkout
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (!user) {
        closeModal('cart-modal')
        openModal('auth-modal')
        showToast('لطفاً ابتدا وارد شوید')
        return
    }
    if (cart.length === 0) return

    const subtotal = cart.reduce((s, item) => {
        const food = foodData.find((f) => f.id === item.id)
        return s + (food ? getDiscountedPrice(food) * item.qty : 0)
    }, 0)
    const total = subtotal - Math.round((subtotal * cartDiscount) / 100)

    const order = {
        id: Date.now().toString(),
        items: cart.map((c) => ({
            ...c,
            name: foodData.find((f) => f.id === c.id)?.name
        })),
        total,
        date: new Date().toISOString(),
        status: 'در حال آماده‌سازی'
    }
    orders.unshift(order)
    payments.unshift({
        id: Date.now().toString(),
        amount: total,
        date: new Date().toISOString(),
        method: 'آنلاین',
        orderId: order.id
    })

    cart = []
    cartDiscount = 0
    saveState()
    updateCartBadge()
    closeModal('cart-modal')
    showToast('سفارش شما با موفقیت ثبت شد! 🎉')
})

// ============ FAVORITES ============
function toggleFavorite(foodId) {
    const idx = favorites.indexOf(foodId)
    if (idx > -1) {
        favorites.splice(idx, 1)
        showToast('از علاقه‌مندی‌ها حذف شد')
    } else {
        favorites.push(foodId)
        showToast('به علاقه‌مندی‌ها اضافه شد ❤️')
    }
    saveState()
    renderFeatured()
    if (currentPage === 'menu')
        renderMenu(
            currentFilter,
            document.getElementById('search-input').value
        )
}

// ============ AUTH ============
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const phoneRegex = /^09\d{9}$/
const passwordRegex = /^.{6,}$/
const nameRegex = /^.{3,}$/

function validateField(input, regex, errorEl) {
    const valid = regex.test(input.value)
    input.classList.toggle('input-error', !valid)
    document.getElementById(errorEl).classList.toggle('show', !valid)
    return valid
}

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault()
    const emailOk = validateField(
        document.getElementById('login-email'),
        emailRegex,
        'login-email-error'
    )
    const passOk = validateField(
        document.getElementById('login-password'),
        passwordRegex,
        'login-password-error'
    )
    if (!emailOk || !passOk) return

    user = {
        name: 'کاربر',
        email: document.getElementById('login-email').value,
        phone: ''
    }
    saveState()
    closeModal('auth-modal')
    updateAuthUI()
    showToast('خوش آمدید! 👋')
})

document
    .getElementById('register-form')
    .addEventListener('submit', (e) => {
        e.preventDefault()
        const nameOk = validateField(
            document.getElementById('reg-name'),
            nameRegex,
            'reg-name-error'
        )
        const emailOk = validateField(
            document.getElementById('reg-email'),
            emailRegex,
            'reg-email-error'
        )
        const phoneOk = validateField(
            document.getElementById('reg-phone'),
            phoneRegex,
            'reg-phone-error'
        )
        const passOk = validateField(
            document.getElementById('reg-password'),
            passwordRegex,
            'reg-password-error'
        )
        if (!nameOk || !emailOk || !phoneOk || !passOk) return

        user = {
            name: document.getElementById('reg-name').value,
            email: document.getElementById('reg-email').value,
            phone: document.getElementById('reg-phone').value
        }
        saveState()
        closeModal('auth-modal')
        updateAuthUI()
        showToast('ثبت‌نام با موفقیت انجام شد! 🎉')
    })

document.getElementById('show-register').addEventListener('click', () => {
    document.getElementById('login-form').style.display = 'none'
    document.getElementById('register-form').style.display = 'block'
    document.getElementById('auth-title').textContent = 'ثبت‌نام'
})

document.getElementById('show-login').addEventListener('click', () => {
    document.getElementById('register-form').style.display = 'none'
    document.getElementById('login-form').style.display = 'block'
    document.getElementById('auth-title').textContent = 'ورود'
})

function updateAuthUI() {
    const authBtn = document.getElementById('auth-btn')
    if (user) {
        authBtn.textContent = user.name
        authBtn.onclick = () => navigateTo('profile')
        document.getElementById('profile-name').textContent = user.name
        document.getElementById('settings-name').value = user.name
        document.getElementById('settings-email').value = user.email
        document.getElementById('settings-phone').value = user.phone || ''
    } else {
        authBtn.textContent = 'ورود / ثبت‌نام'
        authBtn.onclick = () => openModal('auth-modal')
    }
}

// ============ PROFILE ============
document.querySelectorAll('.profile-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
        document
            .querySelectorAll('.profile-tab')
            .forEach((t) => (t.style.background = 'transparent'))
        tab.style.background = 'var(--surface)'
        document
            .querySelectorAll('.profile-section')
            .forEach((s) => s.classList.remove('active'))
        document
            .getElementById('profile-' + tab.dataset.tab)
            .classList.add('active')
        if (tab.dataset.tab === 'orders') renderOrders()
        if (tab.dataset.tab === 'payments') renderPayments()
        if (tab.dataset.tab === 'favorites') renderFavoritesList()
    })
})

function renderOrders() {
    const el = document.getElementById('orders-list')
    if (orders.length === 0) {
        el.innerHTML =
            '<p style="color:#999;text-align:center;">هنوز سفارشی ثبت نشده</p>'
        return
    }
    el.innerHTML = orders
        .slice(0, 10)
        .map(
            (o) => `
    <div style="padding: 12px; border: 1px solid #eee; border-radius: 8px; margin-bottom: 8px;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
        <span style="font-weight: 600; font-size: 14px;">سفارش #${o.id.slice(-4)}</span>
        <span style="font-size: 12px; color: #666;">${new Date(o.date).toLocaleDateString('fa-IR')}</span>
      </div>
      <div style="font-size: 13px; color: #555;">${o.items.map((i) => i.name + ' × ' + toPersianNum(i.qty)).join('، ')}</div>
      <div style="display: flex; justify-content: space-between; margin-top: 6px;">
        <span style="color: var(--accent); font-weight: 600;">${formatPrice(o.total)}</span>
        <span style="font-size: 12px; background: #e8f5e9; color: #2e7d32; padding: 2px 8px; border-radius: 4px;">${o.status}</span>
      </div>
    </div>
  `
        )
        .join('')
}

function renderPayments() {
    const el = document.getElementById('payments-list')
    if (payments.length === 0) {
        el.innerHTML =
            '<p style="color:#999;text-align:center;">تاریخچه پرداختی وجود ندارد</p>'
        return
    }
    el.innerHTML = payments
        .slice(0, 10)
        .map(
            (p) => `
    <div style="padding: 12px; border: 1px solid #eee; border-radius: 8px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <p style="margin: 0; font-weight: 600; font-size: 14px;">💳 پرداخت ${p.method}</p>
        <p style="margin: 4px 0 0; color: #666; font-size: 12px;">${new Date(p.date).toLocaleDateString('fa-IR')}</p>
      </div>
      <span style="color: var(--primary); font-weight: 700;">${formatPrice(p.amount)}</span>
    </div>
  `
        )
        .join('')
}

function renderFavoritesList() {
    const el = document.getElementById('favorites-list')
    if (favorites.length === 0) {
        el.innerHTML =
            '<p style="color:#999;text-align:center;">لیست علاقه‌مندی‌ها خالی است</p>'
        return
    }
    el.innerHTML = favorites
        .map((id) => {
            const food = foodData.find((f) => f.id === id)
            if (!food) return ''
            return `
      <div style="display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid #eee; border-radius: 8px; margin-bottom: 8px;">
        <span style="font-size: 32px;">${food.emoji}</span>
        <div style="flex: 1;">
          <p style="margin: 0; font-weight: 600;">${food.name}</p>
          <p style="margin: 2px 0 0; color: var(--accent); font-size: 13px;">${formatPrice(getDiscountedPrice(food))}</p>
        </div>
        <button class="btn-outline" style="padding: 6px 12px; font-size: 12px;" onclick="addToCart('${food.id}')">+ سبد</button>
        <button style="background: none; border: none; cursor: pointer; font-size: 16px;" onclick="toggleFavorite('${food.id}'); renderFavoritesList();">✕</button>
      </div>
    `
        })
        .join('')
}

document
    .getElementById('settings-form')
    .addEventListener('submit', (e) => {
        e.preventDefault()
        if (!user) return
        user.name = document.getElementById('settings-name').value
        user.email = document.getElementById('settings-email').value
        user.phone = document.getElementById('settings-phone').value
        saveState()
        updateAuthUI()
        showToast('تغییرات ذخیره شد ✓')
    })

document.getElementById('logout-btn').addEventListener('click', () => {
    user = null
    saveState()
    updateAuthUI()
    navigateTo('home')
    showToast('از حساب خارج شدید')
})

// ============ MODALS ============
function openModal(id) {
    document.getElementById(id).classList.add('show')
}
function closeModal(id) {
    document.getElementById(id).classList.remove('show')
}

document.getElementById('cart-btn').addEventListener('click', () => {
    renderCart()
    openModal('cart-modal')
})
document.getElementById('auth-btn').addEventListener('click', () => {
    if (!user) openModal('auth-modal')
    else navigateTo('profile')
})
document.getElementById('profile-btn').addEventListener('click', () => {
    if (user) navigateTo('profile')
    else openModal('auth-modal')
})
document.getElementById('favorites-btn').addEventListener('click', () => {
    if (user) {
        navigateTo('profile')
        setTimeout(
            () => document.querySelector('[data-tab="favorites"]').click(),
            100
        )
    } else openModal('auth-modal')
})

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach((modal) => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal.id)
    })
})

// ============ SEARCH ============
document.getElementById('search-input').addEventListener('input', (e) => {
    renderMenu(currentFilter, e.target.value)
})

// ============ CONTACT FORM ============
document
    .getElementById('contact-form')
    .addEventListener('submit', (e) => {
        e.preventDefault()
        const name = document.getElementById('contact-name').value
        const email = document.getElementById('contact-email').value
        if (!name || !emailRegex.test(email)) {
            showToast('لطفاً فرم را به درستی پر کنید')
            return
        }
        showToast('پیام شما ارسال شد! 📨')
        e.target.reset()
    })

// ============ INIT ============
function init() {
    renderFeatured()
    renderCategoryPreview()
    renderMenu()
    updateCartBadge()
    updateAuthUI()
    lucide.createIcons()
    initSlider()
}

init()



