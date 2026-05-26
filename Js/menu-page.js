(function () {
    // Shared state (localStorage)
    let cart = JSON.parse(localStorage.getItem('noor_cart') || '[]')
    let favorites = JSON.parse(localStorage.getItem('noor_favorites') || '[]')
    let user = JSON.parse(localStorage.getItem('noor_user') || 'null')
    let orders = JSON.parse(localStorage.getItem('noor_orders') || '[]')
    let payments = JSON.parse(localStorage.getItem('noor_payments') || '[]')

    let cartDiscount = 0
    let currentFilter = 'all'

    // Food data (copy from index.html)
    const foodData = [
        // Iranian Foods
        {
            id: '1',
            name: 'چلو کباب کوبیده',
            category: 'ایرانی',
            emoji: '🥩',
            description:
                'کباب کوبیده اصیل ایرانی با برنج ایرانی مرغوب و گوجه کبابی',
            ingredients: 'گوشت گوسفندی، پیاز، زعفران، برنج ایرانی، گوجه، کره',
            price: 285000,
            discount: 15,
            featured: true
        },
        {
            id: '2',
            name: 'قورمه سبزی',
            category: 'ایرانی',
            emoji: '🥘',
            description:
                'خورشت قورمه سبزی خانگی با لوبیا قرمز و گوشت گوسفندی',
            ingredients: 'سبزی قورمه، لوبیا قرمز، گوشت گوسفندی، لیمو عمانی، تره',
            price: 195000,
            discount: 10,
            featured: true
        },
        {
            id: '3',
            name: 'جوجه کباب',
            category: 'ایرانی',
            emoji: '🍗',
            description: 'جوجه کباب زعفرانی با سینه مرغ تازه و سس مخصوص',
            ingredients: 'سینه مرغ، زعفران، لیمو، ماست، فلفل دلمه‌ای',
            price: 225000,
            discount: 20,
            featured: true
        },
        {
            id: '4',
            name: 'فسنجان',
            category: 'ایرانی',
            emoji: '🍲',
            description: 'خورشت فسنجان با گردو و رب انار اصل',
            ingredients: 'مرغ، گردو، رب انار، پیاز، شکر، دارچین',
            price: 235000,
            discount: 12,
            featured: false
        },
        {
            id: '5',
            name: 'زرشک پلو با مرغ',
            category: 'ایرانی',
            emoji: '🍚',
            description: 'زرشک پلو معطر با مرغ زعفرانی',
            ingredients: 'برنج، زرشک، مرغ، زعفران، کره، پسته',
            price: 215000,
            discount: 8,
            featured: false
        },
        {
            id: '6',
            name: 'آبگوشت سنتی',
            category: 'ایرانی',
            emoji: '🫕',
            description: 'آبگوشت اصیل ایرانی با نخود و لوبیا',
            ingredients: 'گوشت گوسفندی، نخود، لوبیا، سیب‌زمینی، گوجه، پیاز',
            price: 165000,
            discount: 5,
            featured: false
        },
        {
            id: '7',
            name: 'باقالی پلو با ماهیچه',
            category: 'ایرانی',
            emoji: '🍖',
            description: 'باقالی پلو با ماهیچه گوسفندی آب‌پز شده',
            ingredients: 'برنج، باقالی، ماهیچه گوسفندی، شوید، زعفران',
            price: 310000,
            discount: 10,
            featured: false
        },
        {
            id: '8',
            name: 'خورش هویج',
            category: 'ایرانی',
            emoji: '🥕',
            description: 'خورشت هویج و سیب با گوشت گوسفندی',
            ingredients: 'هویج، سیب، گوشت، دارچین، شکر',
            price: 185000,
            discount: 8,
            featured: false
        },
        {
            id: '9',
            name: 'کتای ماهی',
            category: 'ایرانی',
            emoji: '🐟',
            description: 'ماهی کتای تازه با سس محلی',
            ingredients: 'ماهی کتای، لیمو، سیر، روغن زیتون',
            price: 295000,
            discount: 12,
            featured: false
        },
        {
            id: '10',
            name: 'فالوده شیرازی',
            category: 'ایرانی',
            emoji: '🍨',
            description: 'فالوده سنتی شیرازی با بستنی',
            ingredients: 'نشاسته، شربت، بستنی، فندق',
            price: 95000,
            discount: 0,
            featured: false
        },
        // International
        {
            id: '11',
            name: 'پاستا آلفردو',
            category: 'ایتالیایی',
            emoji: '🍝',
            description: 'پاستا با سس آلفردو خامه‌ای و مرغ گریل شده',
            ingredients: 'پاستا فتوچینی، خامه، پنیر پارمزان، مرغ، سیر',
            price: 195000,
            discount: 15,
            featured: true
        },
        {
            id: '12',
            name: 'پیتزا مارگاریتا',
            category: 'ایتالیایی',
            emoji: '🍕',
            description: 'پیتزا ایتالیایی با خمیر دست‌ساز و مواد تازه',
            ingredients: 'خمیر پیتزا، سس گوجه، موزارلا، ریحان تازه',
            price: 175000,
            discount: 10,
            featured: false
        },
        {
            id: '13',
            name: 'ریسوتو قارچ',
            category: 'ایتالیایی',
            emoji: '🍚',
            description: 'ریسوتو سفید با قارچ تازه و پنیر',
            ingredients: 'برنج آربوریو، قارچ، پنیر، شراب سفید',
            price: 215000,
            discount: 12,
            featured: false
        },
        {
            id: '14',
            name: 'سوشی سالمون',
            category: 'ژاپنی',
            emoji: '🍣',
            description: 'سوشی تازه با ماهی سالمون نروژی',
            ingredients: 'برنج سوشی، سالمون، نوری، سرکه برنج، واسابی',
            price: 320000,
            discount: 18,
            featured: true
        },
        {
            id: '15',
            name: 'رامن ژاپنی',
            category: 'ژاپنی',
            emoji: '🍜',
            description: 'رامن با آبگوشت ۱۲ ساعته و تخم‌مرغ نیمه‌پز',
            ingredients: 'نودل رامن، آبگوشت استخوان، تخم‌مرغ، نوری، پیازچه',
            price: 210000,
            discount: 10,
            featured: false
        },
        {
            id: '16',
            name: 'تمپورا میگو',
            category: 'ژاپنی',
            emoji: '🍤',
            description: 'میگو سرخ شده با خمیر بسیار سبک',
            ingredients: 'میگو، آرد سرخ شدن، سس دیپ',
            price: 185000,
            discount: 8,
            featured: false
        },
        {
            id: '17',
            name: 'برگر واگیو',
            category: 'فست‌فود',
            emoji: '🍔',
            description: 'برگر با گوشت واگیو و سس مخصوص خانه',
            ingredients: 'گوشت واگیو، نان بریوش، کاهو، گوجه، پنیر چدار، سس',
            price: 265000,
            discount: 20,
            featured: true
        },
        {
            id: '18',
            name: 'ناگت مرغ ترد',
            category: 'فست‌فود',
            emoji: '🍟',
            description: 'ناگت مرغ ترد شده با سس گلی',
            ingredients: 'سینه مرغ، سس دیپ، سیب‌زمینی',
            price: 125000,
            discount: 15,
            featured: false
        },
        {
            id: '19',
            name: 'تاکو مکزیکی',
            category: 'مکزیکی',
            emoji: '🌮',
            description: 'تاکو با گوشت چرخ‌کرده ادویه‌دار و سالسا تازه',
            ingredients: 'نان تورتیلا، گوشت، لوبیا، کاهو، پنیر، سالسا',
            price: 155000,
            discount: 12,
            featured: false
        },
        {
            id: '20',
            name: 'انچیلادا',
            category: 'مکزیکی',
            emoji: '🌯',
            description: 'انچیلادا با گوشت و سس تند مکزیکی',
            ingredients: 'تورتیلا، گوشت، فلفل، سس',
            price: 175000,
            discount: 10,
            featured: false
        },
        {
            id: '21',
            name: 'سالاد سزار',
            category: 'سالاد',
            emoji: '🥗',
            description: 'سالاد سزار کلاسیک با مرغ گریل و سس سزار خانگی',
            ingredients: 'کاهو رومن، مرغ گریل، نان تست، پنیر پارمزان، سس سزار',
            price: 145000,
            discount: 8,
            featured: false
        },
        {
            id: '22',
            name: 'سالاد شرقی',
            category: 'سالاد',
            emoji: '🥙',
            description: 'سالاد شرقی با رشته‌های سرخ شده',
            ingredients: 'کاهو، گوجه، خیار، رشته',
            price: 125000,
            discount: 5,
            featured: false
        },
        {
            id: '23',
            name: 'استیک ریب‌آی',
            category: 'گریل',
            emoji: '🥩',
            description: 'استیک ریب‌آی با پخت مدیوم‌ریر و سس قارچ',
            ingredients: 'گوشت ریب‌آی، سس قارچ، سیب‌زمینی، کره، رزماری',
            price: 385000,
            discount: 15,
            featured: false
        },
        {
            id: '24',
            name: 'مرغ شش‌گرام',
            category: 'گریل',
            emoji: '🍗',
            description: 'مرغ شش‌گراج با سس بوربن',
            ingredients: 'سینه مرغ، بوربن، دیژون',
            price: 215000,
            discount: 10,
            featured: false
        }
    ]

    function toPersianNum(num) {
        return num.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
    }

    function formatPrice(price) {
        return toPersianNum(price.toLocaleString()) + ' تومان'
    }

    function getDiscountedPrice(food) {
        return Math.round(food.price * (1 - food.discount / 100))
    }

    function saveState() {
        localStorage.setItem('noor_cart', JSON.stringify(cart))
        localStorage.setItem('noor_favorites', JSON.stringify(favorites))
        localStorage.setItem('noor_user', JSON.stringify(user))
        localStorage.setItem('noor_orders', JSON.stringify(orders))
        localStorage.setItem('noor_payments', JSON.stringify(payments))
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

    function openModal(id) {
        document.getElementById(id)?.classList.add('show')
    }

    function closeModal(id) {
        document.getElementById(id)?.classList.remove('show')
    }

    function updateCartBadge() {
        const badge = document.getElementById('cart-count')
        const total = cart.reduce((s, c) => s + c.qty, 0)
        if (!badge) return
        if (total > 0) {
            badge.style.display = 'flex'
            badge.textContent = toPersianNum(total)
        } else badge.style.display = 'none'
    }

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

    function attachCardClicks() {
        document.querySelectorAll('.food-card').forEach((card) => {
            card.addEventListener('click', () => {
                // optional: could open detail modal; for now keep stable
            })
        })
    }

    function renderMenu(filter = 'all', search = '') {
        const cats = ['all', ...new Set(foodData.map((f) => f.category))]

        document.getElementById('category-tabs').innerHTML = cats
            .map(
                (cat) =>
                    `<button class="category-tab ${filter === cat ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat === 'all' ? 'همه' : cat}</button>`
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

    function filterByCategory(cat) {
        currentFilter = cat
        renderMenu(cat, document.getElementById('search-input')?.value || '')
    }

    function addToCart(foodId, silent = false) {
        const existing = cart.find((c) => c.id === foodId)
        if (existing) existing.qty++
        else cart.push({ id: foodId, qty: 1 })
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

    function updateCartTotals() {
        const subtotal = cart.reduce((s, item) => {
            const food = foodData.find((f) => f.id === item.id)
            return s + (food ? getDiscountedPrice(food) * item.qty : 0)
        }, 0)

        const discountAmount = Math.round((subtotal * cartDiscount) / 100)
        const total = subtotal - discountAmount

        document.getElementById('cart-subtotal').textContent = formatPrice(subtotal)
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
          <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #f0f0f0;">
            <span style="font-size:32px;">${food.emoji}</span>
            <div style="flex:1;">
              <p style="margin:0;font-weight:600;font-size:14px;">${food.name}</p>
              <p style="margin:2px 0 0;color:var(--accent);font-size:13px;">${formatPrice(price)}</p>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button onclick="updateCartQty('${item.id}',-1)" style="width:24px;height:24px;border:1px solid #ddd;border-radius:4px;background:white;cursor:pointer;">−</button>
              <span style="font-weight:700;min-width:20px;text-align:center;">${toPersianNum(item.qty)}</span>
              <button onclick="updateCartQty('${item.id}',1)" style="width:24px;height:24px;border:1px solid #ddd;border-radius:4px;background:white;cursor:pointer;">+</button>
            </div>
            <button onclick="removeFromCart('${item.id}')" style="background:none;border:none;cursor:pointer;color:var(--accent);font-size:16px;">✕</button>
          </div>
        `
            })
            .join('')

        updateCartTotals()
    }

    const discountCodes = { NOOR10: 10, WELCOME: 15, VIP20: 20 }

    function applyDiscount() {
        const code = document.getElementById('discount-code').value.toUpperCase().trim()
        const msg = document.getElementById('discount-msg')
        if (!discountCodes[code]) {
            msg.textContent = 'کد تخفیف نامعتبر است'
            msg.style.color = 'var(--accent)'
            msg.style.display = 'block'
            return
        }

        cartDiscount = discountCodes[code]
        msg.textContent = `کد تخفیف ${toPersianNum(discountCodes[code])}٪ اعمال شد ✓`
        msg.style.color = 'green'
        msg.style.display = 'block'
        updateCartTotals()
    }

    // Favorites (simple toggle)
    function toggleFavorite(foodId) {
        const idx = favorites.indexOf(foodId)
        if (idx > -1) favorites.splice(idx, 1)
        else favorites.push(foodId)
        saveState()
        renderMenu(currentFilter, document.getElementById('search-input')?.value || '')
    }

    // Expose functions used by inline onclick
    window.addToCart = addToCart
    window.removeFromCart = removeFromCart
    window.updateCartQty = updateCartQty
    window.filterByCategory = filterByCategory
    window.toggleFavorite = toggleFavorite
    window.closeModal = closeModal

    // Init
    function init() {
        // lucide icons
        try {
            lucide.createIcons()
        } catch (e) { }

        document.getElementById('cart-btn').addEventListener('click', () => {
            renderCart()
            openModal('cart-modal')
        })

        document
            .getElementById('apply-discount-btn')
            ?.addEventListener('click', applyDiscount)

        document
            .getElementById('search-input')
            ?.addEventListener('input', (e) => {
                renderMenu(currentFilter, e.target.value)
            })

        updateCartBadge()
        renderMenu()
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init)
    } else {
        init()
    }
})()

