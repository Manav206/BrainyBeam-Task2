/* ==========================================================================
   ARCHIVE — Curated Atelier Application Logic (Vanilla JS)
   ========================================================================== */

'use strict';

const $ = s => document.querySelector(s);
const $$all = s => [...document.querySelectorAll(s)];

/* ---------- Storage Helpers ---------- */
const ld = (k, d) => {
    try {
        const v = localStorage.getItem('ar_' + k);
        return v !== null ? JSON.parse(v) : d;
    } catch {
        return d;
    }
};
const sv = (k, v) => localStorage.setItem('ar_' + k, JSON.stringify(v));

/* ---------- Default Seed Data ---------- */
const DEFAULT_PRODUCTS = [
    {
        id: 1, n: 'Hand Thrown Vase', c: ['Object'], s: 'ceramics', p: 58, e: '🏺', bg: '#ecd0bb', i: 'images/vase.png',
        desc: 'Wheel-thrown stoneware vessel with a raw matte glaze. Made in small studio batches.',
        variants: [
            { label: 'Terracotta', color: '#d89b78', priceDelta: 0, stock: 3 },
            { label: 'Chalk', color: '#e6e2da', priceDelta: 8, stock: 8 },
            { label: 'Obsidian', color: '#222222', priceDelta: 12, stock: 2 }
        ],
        gallery: [
            { bg: '#ecd0bb', e: '🏺', label: 'Studio View', i: 'images/vase.png' },
            { bg: '#dec0a8', e: '🪨', label: 'Raw Glaze Texture', i: '' },
            { bg: '#d4b39b', e: '📐', label: '24cm × 12cm Profile', i: '' }
        ]
    },
    {
        id: 2, n: 'Cast Weight', c: ['Object'], s: 'metal', p: 35, e: '⬛', bg: '#e9e9e9', i: 'images/weight.png', fl: [18, 35],
        desc: 'Solid machined architectural paperweight with chamfered facets and felt base.',
        variants: [
            { label: 'Matte Iron', color: '#2b2b2b', priceDelta: 0, stock: 3 },
            { label: 'Brushed Brass', color: '#b59449', priceDelta: 10, stock: 6 }
        ],
        gallery: [
            { bg: '#e9e9e9', e: '⬛', label: 'Front Facet', i: 'images/weight.png' },
            { bg: '#d8d8d8', e: '🔩', label: 'Machined Finish', i: '' },
            { bg: '#cfcfcf', e: '⚖️', label: '480g Solid Core', i: '' }
        ]
    },
    {
        id: 3, n: 'Void Dripper', c: ['Object', 'Kitchen'], s: 'ceramics', p: 64, e: '☕', bg: '#e6e2dd', i: 'images/dripper.png',
        desc: 'Precision pour-over ceramic brewer engineered for even thermal retention.',
        variants: [
            { label: 'Matte Black', color: '#1b1b1b', priceDelta: 0, stock: 4 },
            { label: 'Warm Sand', color: '#d8cfc2', priceDelta: 6, stock: 9 }
        ],
        gallery: [
            { bg: '#e6e2dd', e: '☕', label: 'Pour-Over Set', i: 'images/dripper.png' },
            { bg: '#d6d1ca', e: '🫖', label: 'Spiral Ribbing', i: '' },
            { bg: '#c8c2ba', e: '🌿', label: 'Atelier Pairing', i: '' }
        ]
    },
    {
        id: 4, n: 'Drafting Pencil', c: ['Object', 'Office'], s: 'wood', p: 22, e: '✏️', bg: '#ebeae8', i: 'images/pencil.png',
        desc: 'Balanced 0.7mm mechanical drafting instrument with knurled grip.',
        variants: [
            { label: '0.5 mm', priceDelta: 0, stock: 12 },
            { label: '0.7 mm', priceDelta: 2, stock: 3 },
            { label: '0.9 mm', priceDelta: 4, stock: 0 }
        ],
        gallery: [
            { bg: '#ebeae8', e: '✏️', label: 'Full Length', i: 'images/pencil.png' },
            { bg: '#dcdad6', e: '📏', label: 'Knurled Grip', i: '' },
            { bg: '#cfcdc8', e: '🖋️', label: 'Precision Tip', i: '' }
        ]
    },
    {
        id: 5, n: 'Linen Throw', c: ['Wear', 'Living'], s: 'fabric', p: 120, e: '🧣', bg: '#e8dcc8', i: 'images/throw.png',
        desc: 'Heavyweight Belgian flax linen throw woven for breathable year-round warmth.',
        variants: [
            { label: 'Bone', color: '#e8dcc8', priceDelta: 0, stock: 5 },
            { label: 'Oatmeal', color: '#cbbba0', priceDelta: 15, stock: 2 },
            { label: 'Charcoal', color: '#3b3b38', priceDelta: 15, stock: 7 }
        ],
        gallery: [
            { bg: '#e8dcc8', e: '🧣', label: 'Draped View', i: 'images/throw.png' },
            { bg: '#ddd0ba', e: '🧵', label: 'Flax Weave Detail', i: '' },
            { bg: '#d2c2a8', e: '🛋️', label: 'Living Styling', i: '' }
        ]
    },
    {
        id: 6, n: 'Oxidized Desk Mat', c: ['Utility', 'Office'], s: 'wood', p: 88, e: '🟧', bg: '#c97a3a', i: 'images/deskmat.png', fl: [42, 88],
        desc: 'Vegetable-tanned leather & cork desk surface that develops a rich patina.',
        variants: [
            { label: 'Saddle Tan (M)', color: '#c97a3a', priceDelta: 0, stock: 3 },
            { label: 'Espresso (L)', color: '#4f3322', priceDelta: 14, stock: 6 }
        ],
        gallery: [
            { bg: '#c97a3a', e: '🟧', label: 'Top Surface', i: 'images/deskmat.png' },
            { bg: '#b3682c', e: '🪵', label: 'Cork Backing', i: '' },
            { bg: '#9f5720', e: '💼', label: 'Desk Setup', i: '' }
        ]
    },
    {
        id: 7, n: 'Lounge Chair', c: ['Living'], s: 'wood', p: 340, e: '🛋️', bg: '#d9c9b6', i: 'images/chair.png',
        desc: 'Low-slung solid ash frame with architectural linen cushions.',
        variants: [
            { label: 'Natural Ash', color: '#d9c9b6', priceDelta: 0, stock: 2 },
            { label: 'Smoked Oak', color: '#5c4636', priceDelta: 40, stock: 4 }
        ],
        gallery: [
            { bg: '#d9c9b6', e: '🛋️', label: 'Three-Quarter', i: 'images/chair.png' },
            { bg: '#cbb8a2', e: '🪵', label: 'Ash Joinery', i: '' },
            { bg: '#bca68f', e: '🏛️', label: 'Atelier Space', i: '' }
        ]
    },
    {
        id: 8, n: 'Glass Carafe', c: ['Kitchen', 'Object'], s: 'glass', p: 46, e: '🫙', bg: '#dfe8ea', i: 'images/carafe.png',
        desc: 'Hand-blown borosilicate carafe with minimalist pouring lip.',
        variants: [
            { label: 'Clear (750ml)', color: '#dfe8ea', priceDelta: 0, stock: 9 },
            { label: 'Smoke (1L)', color: '#9aa4a6', priceDelta: 8, stock: 3 }
        ],
        gallery: [
            { bg: '#dfe8ea', e: '🫙', label: 'Carafe Silhouette', i: 'images/carafe.png' },
            { bg: '#cdd8db', e: '💧', label: 'Borosilicate Rim', i: '' },
            { bg: '#bcc9cd', e: '🍽️', label: 'Table Setting', i: '' }
        ]
    }
];

const CATS = [
    ['Living', 124, '#a79985', '🛋️'],
    ['Object', 88, '#b8a79a', '🏺'],
    ['Utility', 56, '#9b6b3f', '🟧'],
    ['Wear', 210, '#a39c92', '🧣'],
    ['Kitchen', 92, '#7d7d7d', '☕'],
    ['Office', 47, '#999', '✏️']
];

const TREND = ['matte black', 'japanese ceramics', 'linen throw', 'drafting pencil'];

const DEFAULT_USERS = [
    { name: 'Alex Mercer', email: 'demo@archive.com', mobile: '9876543210', password: 'password123' }
];

const DEFAULT_ADDRESSES = [
    { id: 'addr_1', label: 'Home', name: 'Alex Mercer', mobile: '9876543210', street: '42 Atelier Lane, Vesu', city: 'Surat', state: 'Gujarat', pincode: '395007' }
];

const DEFAULT_REVIEWS = {
    1: [{ author: 'Maya K.', rating: 5, date: '2 days ago', text: 'The matte glaze texture is extraordinary in morning light.' }],
    2: [{ author: 'Rohan S.', rating: 4, date: '1 week ago', text: 'Solid heft, keeps blueprints completely flat.' }],
    3: [{ author: 'Elena V.', rating: 5, date: '3 days ago', text: 'Brews an ultra-clean cup and looks sculptural on the counter.' }],
    5: [{ author: 'Kabir M.', rating: 5, date: '5 days ago', text: 'Heavyweight drape without feeling warm. Worth every penny.' }]
};

const DEFAULT_NOTIFS = [
    { id: 'n1', type: 'offer', title: 'Flash Sale Live', body: 'Up to 50% off on Cast Weight & Oxidized Desk Mat today only.', time: '2h ago', read: false },
    { id: 'n2', type: 'offer', title: 'Welcome Code: ARCHIVE10', body: 'Use code ARCHIVE10 in your bag for 10% off your first order.', time: '1d ago', read: false }
];

const DELIVERY_OPTIONS = [
    { id: 'std', label: 'Standard Atelier Courier', eta: '3–5 business days', fee: 8 },
    { id: 'exp', label: 'Express Air Dispatch', eta: '1–2 business days', fee: 18 },
    { id: 'same', label: 'Same-Day White Glove', eta: 'Today by 8 PM', fee: 28 }
];

const TIMELINE_STEPS = ['Placed', 'Packed', 'Shipped', 'Delivered'];

/* ---------- Application State ---------- */
let products = ld('products', DEFAULT_PRODUCTS);
let users = ld('users', DEFAULT_USERS);
let user = ld('user', null);
let addresses = ld('addresses', DEFAULT_ADDRESSES);
let selAddrId = ld('selAddr', addresses[0]?.id || null);
let reviews = ld('reviews', DEFAULT_REVIEWS);
let notifs = ld('notifs', DEFAULT_NOTIFS);
let saved = ld('saved', [1, 2, 3, 5]);
let recent = ld('recent', ['linen throw', 'oak chair', 'drafting pencil', 'vase']);
let promo = ld('promo', '');
let orders = ld('orders', []);
let dark = ld('dark', 0);

// Migrate legacy numeric cart keys ("5") to variant-aware keys ("5:0")
let rawCart = ld('cart', { '5:0': 1, '3:0': 1, '4:0': 1 });
let cart = {};
for (const [k, v] of Object.entries(rawCart)) {
    const key = k.includes(':') ? k : `${k}:0`;
    cart[key] = (cart[key] || 0) + v;
}

let stack = [];
let cur = null;
let sortM = 0; // 0=default, 1=low-high, 2=high-low, 3=top-rated
let searchFilters = { maxPrice: 400, cats: [], inStockOnly: false };
let checkoutState = { step: 1, addr: null, deliv: 'std', payMode: 'card' };
let activeProdVariant = {}; // pid -> variantIdx
let activeGalleryIdx = 0;
let searchDebounceTimer = null;
let otpSession = { email: '', code: '' };
let adminEditId = null;
let profileTapCount = 0;

/* ---------- Product & Format Helpers ---------- */
const getBasePrice = p => (p.fl ? p.fl[0] : p.p);
const getPrice = (p, vIdx = 0) => {
    const v = p.variants?.[vIdx];
    return Math.max(1, getBasePrice(p) + (v?.priceDelta || 0));
};
const getStock = (p, vIdx = 0) => {
    const v = p.variants?.[vIdx];
    return v ? v.stock : (p.stock ?? 5);
};
const isAnyInStock = p => p.variants ? p.variants.some(v => v.stock > 0) : (p.stock ?? 5) > 0;
const getRatingStats = pid => {
    const list = reviews[pid] || [];
    if (!list.length) return { avg: 4.8, count: 0 };
    const sum = list.reduce((a, r) => a + r.rating, 0);
    return { avg: +(sum / list.length).toFixed(1), count: list.length };
};
const $$ = n => '$' + Number(n).toFixed(2);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

const getSelectedAddr = () => addresses.find(a => a.id === selAddrId) || addresses[0] || null;
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const unreadNotifCount = () => notifs.filter(n => !n.read).length;

const img = p => {
    const art = PROD_ART[p.id];
    const fallback = art || `<span>${p.e}</span>`;
    return `<div class="im" style="background:${p.bg}">${fallback}${p.i ? `<img src="${esc(p.i)}" onerror="this.remove()" alt="${esc(p.n)}">` : ''}</div>`;
};
const heart = p => `<button class="heart ${saved.includes(p.id) ? 'on' : ''}" data-a="heart" data-id="${p.id}" aria-label="${saved.includes(p.id) ? 'Remove from saved' : 'Save item'}">${saved.includes(p.id) ? '♥' : '♡'}</button>`;

/* Minimalist studio-lit SVG illustrations for each curated object */
const PROD_ART = {
    1: `<svg viewBox="0 0 120 140" aria-hidden="true"><defs><linearGradient id="gv" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f1c7aa"/><stop offset="100%" stop-color="#c68661"/></linearGradient></defs><ellipse cx="60" cy="124" rx="26" ry="5" fill="#0001"/><path d="M48 24h24l-3 14c14 14 20 34 15 58-3 14-12 26-24 26s-21-12-24-26c-5-24 1-44 15-58z" fill="url(#gv)"/><ellipse cx="60" cy="24" rx="12" ry="3.5" fill="#d9a17e"/></svg>`,
    2: `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="96" rx="28" ry="6" fill="#0002"/><polygon points="60,24 88,42 88,74 60,92 32,74 32,42" fill="#2c2e30"/><polygon points="60,24 88,42 60,58 32,42" fill="#484b4f"/><polygon points="60,58 88,42 88,74 60,92" fill="#1b1d1f"/></svg>`,
    3: `<svg viewBox="0 0 120 140" aria-hidden="true"><ellipse cx="60" cy="122" rx="28" ry="5" fill="#0002"/><path d="M36 74h48l-6 44H42z" fill="#1e2022"/><path d="M82 82c12 0 14 22 0 24" fill="none" stroke="#1e2022" stroke-width="5" stroke-linecap="round"/><polygon points="28,28 92,28 68,74 52,74" fill="#2b2d30"/><ellipse cx="60" cy="28" rx="32" ry="6" fill="#3c3f42"/></svg>`,
    4: `<svg viewBox="0 0 120 120" aria-hidden="true"><g transform="rotate(42 60 60)"><rect x="54" y="16" width="12" height="78" rx="2" fill="#c7bfb2"/><rect x="54" y="16" width="12" height="10" rx="1" fill="#2a2c2e"/><polygon points="54,94 66,94 60,110" fill="#777"/><circle cx="60" cy="110" r="1.5" fill="#111"/></g></svg>`,
    5: `<svg viewBox="0 0 120 140" aria-hidden="true"><rect x="24" y="74" width="72" height="10" rx="2" fill="#b48354"/><rect x="30" y="84" width="6" height="36" fill="#9a6c42"/><rect x="84" y="84" width="6" height="36" fill="#9a6c42"/><path d="M34 38c14-6 38-6 52 0l8 44c-16 8-48 8-68 0z" fill="#efe6d5"/><path d="M40 44c10 14 28 18 42 12" fill="none" stroke="#d5c6ae" stroke-width="3"/></svg>`,
    6: `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="18" y="34" width="84" height="52" rx="4" fill="#d97b32" stroke="#9b4e18" stroke-width="2"/><rect x="23" y="39" width="74" height="42" rx="2" fill="none" stroke="#f0a86e" stroke-dasharray="3 3"/></svg>`,
    7: `<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M28 42h64v38H28z" rx="6" fill="#d5c4af"/><path d="M24 76h72v14H24z" rx="4" fill="#c4b099"/><rect x="26" y="90" width="5" height="28" fill="#3a2f26"/><rect x="89" y="90" width="5" height="28" fill="#3a2f26"/><rect x="26" y="102" width="68" height="4" fill="#3a2f26"/></svg>`,
    8: `<svg viewBox="0 0 120 140" aria-hidden="true"><ellipse cx="60" cy="122" rx="26" ry="5" fill="#0001"/><path d="M46 24h28l-4 22c14 14 16 38 12 68H38c-4-30-2-54 12-68z" fill="#ffffff99" stroke="#adc2c7" stroke-width="2"/><ellipse cx="60" cy="24" rx="14" ry="3.5" fill="none" stroke="#adc2c7" stroke-width="2"/></svg>`
};

const HERO_ART = `<svg class="hero-art" viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5d7c6" stop-opacity=".35"/><stop offset="100%" stop-color="#4e3d30" stop-opacity=".6"/></linearGradient></defs><polygon points="0,0 190,0 110,300 0,300" fill="#fff" opacity=".12"/><polygon points="220,0 360,0 360,180" fill="#fff" opacity=".08"/><g transform="translate(115,92) scale(1.45)" opacity=".55"><path d="M20 42h74l-6 40H26z" fill="#e6d6c3"/><path d="M16 78h82v14H16z" rx="4" fill="#d3bfa7"/><rect x="20" y="92" width="5" height="32" fill="#2e241d"/><rect x="89" y="92" width="5" height="32" fill="#2e241d"/><rect x="20" y="108" width="74" height="4" fill="#2e241d"/></g><rect width="360" height="300" fill="url(#hg)"/></svg>`;

const emptyIllustration = (title, sub = '', cta = '') => `
<div class="empty">
    <svg class="empty-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <rect x="12" y="18" width="40" height="34" rx="4"/>
        <path d="M22 18v-4a10 10 0 0120 0v4"/>
        <path d="M24 34h16" stroke-linecap="round"/>
    </svg>
    <strong>${esc(title)}</strong>
    ${sub ? `<span style="font-size:12px">${esc(sub)}</span>` : ''}
    ${cta}
</div>`;

function toast(t) {
    const e = $('#toast');
    e.textContent = t;
    e.classList.add('s');
    clearTimeout(e.t);
    e.t = setTimeout(() => e.classList.remove('s'), 2000);
}

/* ---------- Navigation & Rendering ---------- */
const svgIcons = {
    home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="currentColor"/>',
    explore: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 15h7M14 20h7"/></g>',
    cart: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="16" height="13" rx="1"/><path d="M8 8a4 4 0 018 0"/></g>',
    profile: '<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 16-5 16 0z"/></g>'
};

function go(s, a = 0, push = true) {
    if (push && cur) stack.push(cur);
    cur = { s, a };
    if (s === 'prod') activeGalleryIdx = 0;
    render();
}

function back() {
    const x = stack.pop();
    if (x) {
        cur = x;
        render(true);
    } else {
        go('home', 0, false);
    }
}

function nav() {
    const tabs = ['home', 'explore', 'cart', 'profile'];
    const n = cartCount();
    const map = {
        home: 'home', search: 'home', notifications: 'home',
        saved: 'profile', orders: 'profile', addresses: 'profile', admin: 'profile',
        cat: 'explore', cats: 'explore',
        checkout: 'cart', 'order-confirm': 'cart'
    };
    const on = map[cur.s] || cur.s;
    $('#nav').innerHTML = tabs.map(x => `
        <button class="${on === x ? 'on' : ''}" data-a="tab" data-id="${x}" aria-label="${x}" aria-current="${on === x ? 'page' : 'false'}">
            <svg viewBox="0 0 24 24" aria-hidden="true">${svgIcons[x]}</svg>
            ${x.toUpperCase()}
            ${x === 'cart' && n ? `<span class="badge">${n}</span>` : ''}
        </button>
    `).join('');
}

const card = (p, showHeart = true) => `
    <div class="p" data-a="prod" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.n)}, ${$$(getBasePrice(p))}">
        <div style="position:relative">${img(p)}${showHeart ? heart(p) : ''}</div>
        <div>${esc(p.n)}</div>
        <div class="pr"><b>${$$(getBasePrice(p))}</b></div>
    </div>`;

const hdr = (t, r = '') => `<div class="hd"><button class="bk" data-a="back" aria-label="Go back">←</button><h3>${esc(t)}</h3>${r}</div>`;

/* ---------- Views ---------- */
const V = {
    home() {
        const addr = getSelectedAddr();
        const locText = addr ? `📍 ${esc(addr.city)} , ${esc(addr.state)}` : '📍 Add address';
        const unread = unreadNotifCount();
        const catArtIds = { Living: 7, Object: 1, Utility: 6, Wear: 5, Kitchen: 3, Office: 4 };
        return `
        <div class="top">
            <div style="display:flex;align-items:center;gap:8px">
                <button class="deliver-btn" data-a="go" data-id="addresses" aria-label="Change delivery address">
                    Deliver to
                    <div class="deliver-loc">${locText}</div>
                </button>
                <button class="ic ${unread ? 'has-unread' : ''}" data-a="notif" aria-label="Notifications${unread ? ', unread updates' : ''}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>${unread ? '<span class="bell-dot" aria-hidden="true"></span>' : ''}
                </button>
                <button class="ic" data-a="tab" data-id="profile" aria-label="Profile"></button>
            </div>
            <button class="srch" data-a="search" aria-label="Search curated items">🔍 <span id="ph">Search curated items....</span></button>
        </div>
        <div class="hero">
            ${HERO_ART}
            <span class="tag">NEW SEASON</span>
            <h1>THE<br>ARCHIVE</h1>
            <p>Curated essentials for the<br>modern atelier.</p>
            <button data-a="cats">SHOP NOW</button>
        </div>
        <div class="sec"><h4>Categories</h4><button class="lk" data-a="cats">See all</button></div>
        <div class="cats">
            ${CATS.slice(0, 4).map(c => `<div class="cat" data-a="cat" data-id="${c[0]}" tabindex="0" role="button"><div class="c" style="background:${c[2]}44">${PROD_ART[catArtIds[c[0]]] || c[3]}</div>${c[0] === 'Wear' ? 'wear' : c[0]}</div>`).join('')}
        </div>
        <div class="flash">
            <div class="sec"><h4>FLASHSALE <small id="cd" style="font-size:11px;color:#c55"></small></h4><span style="color:#f0795f">›</span></div>
            <div class="hs">
                ${products.filter(p => p.fl).map(p => `
                    <div class="p" data-a="prod" data-id="${p.id}" tabindex="0" role="button">
                        ${img(p)}${esc(p.n)}
                        <div class="pr"><span><b>$${p.fl[0]}</b><span class="old">$${p.fl[1]}</span></span></div>
                    </div>`).join('')}
            </div>
        </div>
        <div class="sec"><h4>Trending Now</h4><button class="lk" data-a="cats">View all</button></div>
        <div class="grid">${products.slice(0, 4).map(p => card(p, true)).join('')}</div>`;
    },

    cats() {
        const catArtIds = { Living: 7, Object: 1, Utility: 6, Wear: 5, Kitchen: 3, Office: 4 };
        return hdr('All Categories', '<button data-a="sort" aria-label="Sort">⇅</button>') + `<div class="cg">${CATS.map(c => `<div class="cc" data-a="cat" data-id="${c[0]}" tabindex="0" role="button" style="background:linear-gradient(transparent,#0007),${c[2]}">${PROD_ART[catArtIds[c[0]]] || ''}<small>${c[1]} ITEMS</small>${c[0]}</div>`).join('')}</div>`;
    },

    explore() {
        return V.cats();
    },

    cat() {
        const n = cur.a;
        const subs = ['ALL', ...new Set(products.filter(p => p.c.includes(n)).map(p => p.s.toUpperCase()))];
        const f = cur.f || 'ALL';
        let l = products.filter(p => p.c.includes(n) && (f === 'ALL' || p.s.toUpperCase() === f));
        if (sortM === 1) l.sort((a, b) => getBasePrice(a) - getBasePrice(b));
        else if (sortM === 2) l.sort((a, b) => getBasePrice(b) - getBasePrice(a));
        else if (sortM === 3) l.sort((a, b) => getRatingStats(b.id).avg - getRatingStats(a.id).avg);
        return hdr(n) + `
            <div class="chips">${subs.map(s => `<button class="chip ${s === f ? 'on' : ''}" data-a="chip" data-id="${s}">${s}</button>`).join('')}</div>
            <div class="meta"><span>${l.length} ITEMS</span><button data-a="sort">⇅ Sort${['', ': Low–High', ': High–Low', ': Top Rated'][sortM]}</button></div>
            ${l.length ? `<div class="grid">${l.map(p => card(p, false)).join('')}</div>` : emptyIllustration('Nothing in this category')}`;
    },

    saved() {
        const l = products.filter(p => saved.includes(p.id));
        return hdr('Saved') + (l.length
            ? `<div class="grid">${l.map(p => `<div class="p" data-a="prod" data-id="${p.id}" tabindex="0" role="button"><div style="position:relative">${img(p)}${heart(p)}</div>${esc(p.n)}<div class="pr"><span>${$$(getBasePrice(p))}</span><button class="add" data-a="add" data-id="${p.id}">ADD</button></div></div>`).join('')}</div>`
            : emptyIllustration('No saved items yet', 'Tap the heart on any item to save it here.'));
    },

    prod() {
        const p = products.find(x => x.id == cur.a);
        if (!p) return hdr('Not Found') + emptyIllustration('Product unavailable');
        const vIdx = activeProdVariant[p.id] || 0;
        const variants = p.variants || [{ label: 'Standard', priceDelta: 0, stock: p.stock ?? 5 }];
        const activePrice = getPrice(p, vIdx);
        const stock = getStock(p, vIdx);
        const slides = p.gallery?.length ? p.gallery : [{ bg: p.bg, e: p.e, label: 'Atelier View', i: p.i }];
        const prodReviews = reviews[p.id] || [];
        const stats = getRatingStats(p.id);

        const stockHtml = stock <= 0
            ? `<span class="stock-tag out">Out of Stock</span>`
            : stock <= 5
                ? `<span class="stock-tag low">Only ${stock} left</span>`
                : `<span class="stock-tag ok">In Stock (${stock})</span>`;

        return hdr(p.n) + `
        <div style="padding:16px">
            <div class="gal" id="gal" data-count="${slides.length}">
                ${heart(p)}
                <div class="gal-track" style="transform:translateX(-${activeGalleryIdx * 100}%)">
                    ${slides.map((s, idx) => `
                        <div class="gal-slide" style="background:${s.bg || p.bg}">
                            ${idx === 0 && PROD_ART[p.id] ? PROD_ART[p.id] : `<span>${s.e || p.e}</span>`}
                            ${s.i ? `<img src="${esc(s.i)}" onerror="this.remove()" alt="${esc(p.n)}">` : ''}
                            <span class="gal-cap">${esc(s.label)}</span>
                        </div>`).join('')}
                </div>
                ${slides.length > 1 ? `
                    <button class="gal-arr prev" data-a="gal-prev" aria-label="Previous image">‹</button>
                    <button class="gal-arr next" data-a="gal-next" aria-label="Next image">›</button>
                    <div class="gal-dots">${slides.map((_, i) => `<button class="${i === activeGalleryIdx ? 'on' : ''}" data-a="gal-dot" data-id="${i}" aria-label="View slide ${i + 1}"></button>`).join('')}</div>
                ` : ''}
            </div>

            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                <h2>${esc(p.n)}</h2>
                <span class="stars" aria-label="Rated ${stats.avg} out of 5">★ ${stats.avg} <small style="color:var(--mu)">(${prodReviews.length})</small></span>
            </div>
            <p style="color:var(--mu);font-size:12px;margin:4px 0">${esc(p.c.join(' · '))} · ${esc(p.s)}</p>

            <div class="pr" style="margin-top:8px">
                <div>
                    <b style="font-size:22px">${$$(activePrice)}</b>
                    ${p.fl ? `<span class="old">$${p.fl[1]}</span>` : ''}
                    ${stockHtml}
                </div>
            </div>

            <div class="var-label">SELECT VARIANT</div>
            <div class="var-row">
                ${variants.map((v, i) => `
                    <button class="var-btn ${i === vIdx ? 'on' : ''}" data-a="pick-var" data-id="${p.id}:${i}" aria-pressed="${i === vIdx}">
                        ${v.color ? `<span class="swatch" style="background:${v.color}"></span>` : ''}
                        ${esc(v.label)} ${v.priceDelta ? `<small style="color:var(--mu)">(+${$$(v.priceDelta)})</small>` : ''}
                    </button>`).join('')}
            </div>

            <p style="font-size:13px;color:var(--mu);margin:10px 0 16px;line-height:1.45">${esc(p.desc || 'A considered piece from the ARCHIVE collection — made to last, designed to be lived with.')}</p>

            <button class="btn" data-a="add" data-id="${p.id}" ${stock <= 0 ? 'disabled' : ''}>
                ${stock <= 0 ? 'OUT OF STOCK' : `ADD TO BAG — ${$$(activePrice)}`}
            </button>
        </div>

        <div class="rev-sec">
            <div class="sec" style="padding:0 0 10px"><h4>Reviews (${prodReviews.length})</h4><span class="stars">★ ${stats.avg}</span></div>
            ${prodReviews.length
                ? prodReviews.map(r => `
                    <div class="rev-card">
                        <div class="rev-head"><span>${esc(r.author)}</span><span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span></div>
                        <p style="line-height:1.4">${esc(r.text)}</p>
                        <div style="font-size:10px;color:var(--mu);margin-top:4px">${esc(r.date)}</div>
                    </div>`).join('')
                : `<p style="font-size:12px;color:var(--mu)">No reviews yet. Be the first to review this piece.</p>`}

            <form class="rev-form" id="rev-form" data-pid="${p.id}">
                <div style="font-size:11px;font-weight:800;letter-spacing:.8px">WRITE A REVIEW</div>
                <div class="star-pick" id="rev-stars" data-val="5">
                    ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="${n <= 5 ? 'on' : ''}" data-a="set-star" data-id="${n}" aria-label="${n} star">★</button>`).join('')}
                </div>
                <div class="f" style="margin-bottom:8px">
                    <div class="in"><input id="rev-name" placeholder="Your name" value="${esc(user?.name || '')}" required></div>
                </div>
                <div class="f" style="margin-bottom:10px">
                    <div class="in area"><textarea id="rev-text" rows="2" placeholder="Share your thoughts on craft & finish..." required></textarea></div>
                </div>
                <button class="btn" type="submit" style="height:38px;font-size:12px">SUBMIT REVIEW</button>
            </form>
        </div>

        <div class="sec"><h4>You may also like</h4></div>
        <div class="hs" style="padding-bottom:16px">
            ${products.filter(x => x.id != p.id && x.c.some(c => p.c.includes(c))).slice(0, 4).map(x => `<div class="p" data-a="prod" data-id="${x.id}" tabindex="0" role="button">${img(x)}${esc(x.n)}</div>`).join('')}
        </div>`;
    },

    cart() {
        const keys = Object.keys(cart).filter(k => cart[k] > 0);
        if (!keys.length) {
            return hdr('Your Bag (0)') + emptyIllustration('Your bag is empty', 'Explore curated objects to get started.', `<button class="btn" style="width:180px;margin-top:8px" data-a="tab" data-id="home">KEEP SHOPPING</button>`);
        }
        let sub = 0;
        const rows = keys.map(k => {
            const [pid, vIdxStr] = k.split(':');
            const vIdx = Number(vIdxStr) || 0;
            const p = products.find(x => x.id == pid);
            if (!p) return '';
            const unit = getPrice(p, vIdx);
            const vLabel = p.variants?.[vIdx]?.label || p.s;
            sub += unit * cart[k];
            return `
            <div class="ci">
                ${img(p)}
                <div class="d">
                    <b style="font-weight:700">${esc(p.n)}</b>
                    <span style="color:var(--mu);font-size:11px">${esc(vLabel)}</span>
                    <div class="q">
                        <button data-a="q" data-id="${k}" data-d="-1" aria-label="Decrease quantity">-</button>
                        <span>${cart[k]}</span>
                        <button data-a="q" data-id="${k}" data-d="1" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div style="display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end">
                    <button data-a="del" data-id="${k}" style="color:#aaa" aria-label="Remove item">🗑</button>
                    <b>${$$(unit * cart[k])}</b>
                </div>
            </div>`;
        }).join('');

        const sh = 8;
        const dc = promo ? sub * 0.1 : 0;
        return hdr(`Your Bag (${keys.length})`) + rows + `
            <div style="display:flex;gap:8px;padding:12px 20px 0">
                <input id="pc" placeholder="Promo code (try ARCHIVE10)" value="${esc(promo)}" style="background:var(--fd);border:1px solid var(--ln);border-radius:8px;height:36px;padding:0 10px;text-transform:uppercase">
                <button class="add" style="padding:0 16px" data-a="promo">APPLY</button>
            </div>
            <div class="sm">
                <div class="tot" style="padding:6px 0"><span>Sub Total</span><span>${$$(sub)}</span></div>
                <div class="tot" style="padding:6px 0"><span>Est. Shipping</span><span>${$$(sh)}</span></div>
                ${dc ? `<div class="tot" style="padding:6px 0;color:var(--ac)"><span>Promo (10%)</span><span>-${$$(dc)}</span></div>` : ''}
            </div>
            <div class="tot" style="font-weight:800;font-size:18px"><span>Total</span><span>${$$(sub + sh - dc)}</span></div>
            <div style="padding:10px 16px"><button class="btn" data-a="start-checkout" style="letter-spacing:4px">CHECKOUT</button></div>`;
    },

    checkout() {
        const keys = Object.keys(cart).filter(k => cart[k] > 0);
        if (!keys.length) return V.cart();
        const sub = keys.reduce((s, k) => {
            const [pid, v] = k.split(':');
            const p = products.find(x => x.id == pid);
            return s + (p ? getPrice(p, +v || 0) * cart[k] : 0);
        }, 0);
        const dc = promo ? sub * 0.1 : 0;
        const dOpt = DELIVERY_OPTIONS.find(d => d.id === checkoutState.deliv) || DELIVERY_OPTIONS[0];
        const total = sub - dc + dOpt.fee;

        const step = checkoutState.step;
        const addr = checkoutState.addr || getSelectedAddr() || { name: user?.name || '', mobile: '', street: '', city: '', state: '', pincode: '' };

        let body = '';
        if (step === 1) {
            body = `
            <div style="padding:16px">
                ${addresses.length ? `
                    <div class="var-label" style="margin-top:0">SAVED ADDRESSES</div>
                    ${addresses.map(a => `
                        <button type="button" class="addr-card ${addr.id === a.id ? 'on' : ''}" data-a="co-pick-addr" data-id="${a.id}">
                            <div>
                                <span class="addr-tag">${esc(a.label)}</span>
                                <div style="font-weight:800;margin-top:6px">${esc(a.name)} · ${esc(a.mobile)}</div>
                                <div style="font-size:12px;color:var(--mu);margin-top:2px">${esc(a.street)}, ${esc(a.city)}, ${esc(a.state)} - ${esc(a.pincode)}</div>
                            </div>
                        </button>`).join('')}
                ` : ''}
                <div class="var-label">DELIVERY DETAILS</div>
                <form id="co-addr-form" novalidate>
                    <div class="f"><label>FULL NAME</label><div class="in"><input id="co-name" value="${esc(addr.name)}" placeholder="Alex Mercer"></div><div class="err-t" id="co-e-name"></div></div>
                    <div class="f"><label>10-DIGIT MOBILE</label><div class="in"><input id="co-mob" inputmode="numeric" maxlength="10" value="${esc(addr.mobile)}" placeholder="9876543210"></div><div class="err-t" id="co-e-mob"></div></div>
                    <div class="f"><label>STREET / HOUSE NO.</label><div class="in"><input id="co-str" value="${esc(addr.street)}" placeholder="42 Atelier Lane"></div><div class="err-t" id="co-e-str"></div></div>
                    <div class="row" style="gap:10px">
                        <div class="f"><label>CITY</label><div class="in"><input id="co-city" value="${esc(addr.city)}" placeholder="Surat"></div><div class="err-t" id="co-e-city"></div></div>
                        <div class="f"><label>6-DIGIT PINCODE</label><div class="in"><input id="co-pin" inputmode="numeric" maxlength="6" value="${esc(addr.pincode)}" placeholder="395007"></div><div class="err-t" id="co-e-pin"></div></div>
                    </div>
                    <div class="f"><label>STATE</label><div class="in"><input id="co-state" value="${esc(addr.state)}" placeholder="Gujarat"></div></div>
                    <button class="btn" type="submit" style="margin-top:8px">CONTINUE TO DELIVERY</button>
                </form>
            </div>`;
        } else if (step === 2) {
            body = `
            <div style="padding:16px">
                <div class="var-label" style="margin-top:0">CHOOSE DELIVERY SPEED</div>
                ${DELIVERY_OPTIONS.map(d => `
                    <button type="button" class="deliv-opt ${checkoutState.deliv === d.id ? 'on' : ''}" data-a="co-deliv" data-id="${d.id}">
                        <div>
                            <div style="font-weight:800;font-size:14px">${esc(d.label)}</div>
                            <div style="font-size:12px;color:var(--mu);margin-top:3px">Arrives in ${esc(d.eta)}</div>
                        </div>
                        <b>${$$(d.fee)}</b>
                    </button>`).join('')}
                <div class="row" style="gap:10px;margin-top:16px">
                    <button class="out" type="button" data-a="co-step" data-id="1">BACK</button>
                    <button class="btn" type="button" style="flex:2" data-a="co-step" data-id="3">CONTINUE TO PAYMENT</button>
                </div>
            </div>`;
        } else {
            const pm = checkoutState.payMode;
            body = `
            <div style="padding:16px">
                <div class="pay-tabs">
                    <button type="button" class="${pm === 'card' ? 'on' : ''}" data-a="co-paymode" data-id="card">💳 CARD</button>
                    <button type="button" class="${pm === 'upi' ? 'on' : ''}" data-a="co-paymode" data-id="upi">⚡ UPI</button>
                </div>
                <form id="co-pay-form" novalidate>
                    ${pm === 'card' ? `
                        <div class="f"><label>CARD NUMBER (16 DIGITS)</label><div class="in"><input id="pay-card" inputmode="numeric" maxlength="19" placeholder="4532 1234 5678 9012"></div><div class="err-t" id="pay-e-card"></div></div>
                        <div class="row" style="gap:10px">
                            <div class="f"><label>EXPIRY (MM/YY)</label><div class="in"><input id="pay-exp" maxlength="5" placeholder="08/28"></div><div class="err-t" id="pay-e-exp"></div></div>
                            <div class="f"><label>CVV</label><div class="in"><input id="pay-cvv" type="password" inputmode="numeric" maxlength="3" placeholder="123"></div><div class="err-t" id="pay-e-cvv"></div></div>
                        </div>
                        <div class="f"><label>NAME ON CARD</label><div class="in"><input id="pay-cname" value="${esc(addr.name)}" placeholder="Alex Mercer"></div></div>
                    ` : `
                        <div class="f"><label>UPI ID</label><div class="in"><input id="pay-upi" placeholder="alex@okaxis"></div><div class="err-t" id="pay-e-upi"></div></div>
                        <p style="font-size:11px;color:var(--mu);margin-bottom:12px">Simulated instant UPI verification (demo).</p>
                    `}
                    <div class="sm" style="padding:10px 0;margin:8px 0 14px">
                        <div class="tot" style="padding:4px 0"><span>Subtotal</span><span>${$$(sub)}</span></div>
                        <div class="tot" style="padding:4px 0"><span>Delivery (${esc(dOpt.label)})</span><span>${$$(dOpt.fee)}</span></div>
                        ${dc ? `<div class="tot" style="padding:4px 0;color:var(--ac)"><span>Promo</span><span>-${$$(dc)}</span></div>` : ''}
                        <div class="tot" style="padding:6px 0 0;font-weight:800;font-size:17px"><span>Total Payable</span><span>${$$(total)}</span></div>
                    </div>
                    <div class="row" style="gap:10px">
                        <button class="out" type="button" data-a="co-step" data-id="2">BACK</button>
                        <button class="btn" type="submit" style="flex:2">PLACE ORDER · ${$$(total)}</button>
                    </div>
                </form>
            </div>`;
        }

        return hdr('Checkout') + `
            <div class="steps" aria-label="Checkout progress">
                <div class="step ${step === 1 ? 'on' : 'done'}">1. Address</div>
                <div class="step ${step === 2 ? 'on' : step > 2 ? 'done' : ''}">2. Delivery</div>
                <div class="step ${step === 3 ? 'on' : ''}">3. Payment</div>
            </div>` + body;
    },

    'order-confirm'() {
        const oid = cur.a;
        const o = orders.find(x => x.id === oid) || orders[0];
        if (!o) return hdr('Order') + emptyIllustration('Order not found');
        const st = o.status ?? 0;
        return hdr(`Order #${o.id}`) + `
        <div style="padding:20px 16px">
            <div style="text-align:center;margin-bottom:18px">
                <div style="font-size:44px">✅</div>
                <h2 style="margin-top:6px">Order Confirmed</h2>
                <p style="font-size:12px;color:var(--mu);margin-top:4px">Placed on ${esc(o.d)} · ${o.n} item(s) · Total ${$$(o.t)}</p>
            </div>

            <div class="var-label">ORDER TIMELINE</div>
            <div class="timeline">
                ${TIMELINE_STEPS.map((label, i) => `
                    <div class="tl-item ${i <= st ? 'done' : ''}">
                        <div class="tl-dot">${i <= st ? '✓' : ''}</div>
                        <div>
                            <div style="font-weight:800;font-size:13px">${label}</div>
                            <div style="font-size:11px;color:var(--mu)">${i <= st ? (i === 0 ? 'Order received by atelier' : i === 1 ? 'Quality checked & packed' : i === 2 ? 'Handed to courier' : 'Delivered to your door') : 'Pending'}</div>
                        </div>
                    </div>`).join('')}
            </div>

            ${st < 3 ? `<button class="out" style="width:100%;margin-bottom:10px" data-a="adv-order" data-id="${o.id}">SIMULATE NEXT STAGE →</button>` : ''}
            ${o.address ? `<div class="rev-card" style="margin-top:8px"><div style="font-weight:800;margin-bottom:3px">Delivering to ${esc(o.address.name)}</div><div style="color:var(--mu)">${esc(o.address.street)}, ${esc(o.address.city)} - ${esc(o.address.pincode)}</div></div>` : ''}
            <button class="btn" style="margin-top:12px" data-a="tab" data-id="home">CONTINUE SHOPPING</button>
        </div>`;
    },

    search() {
        return `
        <div class="hd" style="padding-top:38px">
            <button class="bk" data-a="back" aria-label="Go back">←</button>
            <div class="srch" style="margin:0;flex:1">
                <span aria-hidden="true">🔍</span>
                <input id="q" value="${esc(cur.q || '')}" placeholder="Search curated items...." autofocus aria-label="Search products">
                <button data-a="clr" aria-label="Clear search">✕</button>
            </div>
            <button class="bk" data-a="open-filter" aria-label="Filter and sort" title="Filter & Sort">⚙</button>
        </div>
        <div id="sres"></div>`;
    },

    profile() {
        const addr = getSelectedAddr();
        return hdr('Profile') + `
        <div style="padding:24px 20px;text-align:center">
            <div class="logo" data-a="profile-logo" style="margin:0 auto 10px;border-radius:50%;cursor:pointer" title="ARCHIVE Member"><b></b></div>
            <h3>${esc(user?.name || user?.email || 'Guest')}</h3>
            <p style="color:var(--mu);font-size:12px;margin-bottom:22px">${addr ? `${esc(addr.city)}, ${esc(addr.state)}` : 'No address selected'}</p>

            <button class="btn" data-a="go" data-id="saved" style="margin-bottom:10px">♥ SAVED ITEMS (${saved.length})</button>
            <button class="btn" data-a="go" data-id="orders" style="margin-bottom:10px">📦 MY ORDERS (${orders.length})</button>
            <button class="btn" data-a="go" data-id="addresses" style="margin-bottom:10px">📍 ADDRESS BOOK (${addresses.length})</button>
            <button class="btn" data-a="notif" style="margin-bottom:10px">🔔 NOTIFICATIONS ${unreadNotifCount() ? `(${unreadNotifCount()} NEW)` : ''}</button>
            <button class="btn" data-a="dark" style="margin-bottom:14px">${dark ? '☀️ LIGHT' : '🌙 DARK'} MODE</button>
            <button class="out" style="width:100%" data-a="logout">LOG OUT</button>
            <p style="font-size:10px;color:var(--mu);margin-top:18px">ARCHIVE v2.0 · <button class="lk" style="font-size:10px" data-a="go" data-id="admin">Admin</button></p>
        </div>`;
    },

    addresses() {
        return hdr('Address Book') + `
        <div style="padding:16px">
            ${addresses.map(a => `
                <div class="addr-card ${a.id === selAddrId ? 'on' : ''}" data-a="sel-addr" data-id="${a.id}" tabindex="0" role="button">
                    <div style="flex:1">
                        <span class="addr-tag">${esc(a.label)}</span>
                        ${a.id === selAddrId ? '<span style="font-size:10px;color:var(--ac);font-weight:800;margin-left:6px">ACTIVE</span>' : ''}
                        <div style="font-weight:800;margin-top:6px">${esc(a.name)} · ${esc(a.mobile)}</div>
                        <div style="font-size:12px;color:var(--mu);margin-top:2px">${esc(a.street)}, ${esc(a.city)}, ${esc(a.state)} - ${esc(a.pincode)}</div>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:6px">
                        <button class="lk" data-a="edit-addr" data-id="${a.id}" aria-label="Edit address">Edit</button>
                        <button style="font-size:12px;color:var(--mu)" data-a="del-addr" data-id="${a.id}" aria-label="Delete address">🗑</button>
                    </div>
                </div>`).join('')}

            <div class="var-label">${cur.editAddr ? 'EDIT ADDRESS' : 'ADD NEW ADDRESS'}</div>
            <form id="addr-form" novalidate>
                <div class="row" style="gap:10px">
                    <div class="f"><label>LABEL</label><div class="in"><input id="ad-lbl" value="${esc(cur.editAddr?.label || 'Home')}" placeholder="Home / Work"></div></div>
                    <div class="f"><label>FULL NAME</label><div class="in"><input id="ad-name" value="${esc(cur.editAddr?.name || '')}" placeholder="Alex Mercer"></div></div>
                </div>
                <div class="f"><label>10-DIGIT MOBILE</label><div class="in"><input id="ad-mob" inputmode="numeric" maxlength="10" value="${esc(cur.editAddr?.mobile || '')}" placeholder="9876543210"></div></div>
                <div class="f"><label>STREET / BUILDING</label><div class="in"><input id="ad-str" value="${esc(cur.editAddr?.street || '')}" placeholder="42 Atelier Lane"></div></div>
                <div class="row" style="gap:10px">
                    <div class="f"><label>CITY</label><div class="in"><input id="ad-city" value="${esc(cur.editAddr?.city || '')}" placeholder="Surat"></div></div>
                    <div class="f"><label>STATE</label><div class="in"><input id="ad-state" value="${esc(cur.editAddr?.state || '')}" placeholder="Gujarat"></div></div>
                </div>
                <div class="f"><label>6-DIGIT PINCODE</label><div class="in"><input id="ad-pin" inputmode="numeric" maxlength="6" value="${esc(cur.editAddr?.pincode || '')}" placeholder="395007"></div></div>
                <div class="row" style="gap:10px">
                    ${cur.editAddr ? `<button type="button" class="out" data-a="cancel-edit-addr">CANCEL</button>` : ''}
                    <button class="btn" type="submit" style="flex:2">${cur.editAddr ? 'UPDATE ADDRESS' : 'SAVE ADDRESS'}</button>
                </div>
            </form>
        </div>`;
    },

    orders() {
        return hdr('My Orders') + (orders.length
            ? orders.map(o => `
                <div class="ci" data-a="view-order" data-id="${o.id}" tabindex="0" role="button" style="justify-content:space-between;cursor:pointer">
                    <div>
                        <b>#${esc(o.id)}</b>
                        <div style="color:var(--mu);font-size:11px;margin-top:4px">${esc(o.d)} · ${o.n} item(s)</div>
                    </div>
                    <div style="text-align:right">
                        <b>${$$(o.t)}</b>
                        <div style="color:var(--ac);font-size:11px;margin-top:4px;font-weight:700">${TIMELINE_STEPS[o.status ?? 0]} ›</div>
                    </div>
                </div>`).join('')
            : emptyIllustration('No orders yet', 'Your completed orders and tracking timelines will appear here.'));
    },

    notifications() {
        return hdr('Notifications', `<button class="lk" data-a="clear-notifs">Clear</button>`) + (notifs.length
            ? notifs.map(n => `
                <div class="notif-item ${n.read ? '' : 'unread'}">
                    <div class="notif-ico">${n.type === 'order' ? '📦' : '🏷️'}</div>
                    <div style="flex:1">
                        <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px">
                            <span>${esc(n.title)}</span>
                            <small style="color:var(--mu);font-weight:500">${esc(n.time)}</small>
                        </div>
                        <p style="font-size:12px;color:var(--mu);margin-top:3px;line-height:1.4">${esc(n.body)}</p>
                    </div>
                </div>`).join('')
            : emptyIllustration('All caught up', 'No new notifications right now.'));
    },

    admin() {
        const ep = adminEditId ? products.find(p => p.id === adminEditId) : null;
        return hdr('Admin Catalog', `<button class="lk" data-a="admin-reset">Reset</button>`) + `
        <div style="padding:14px 16px;background:var(--fd);border-bottom:1px solid var(--ln)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <span class="admin-badge">HIDDEN ADMIN ROUTE</span>
                <small style="color:var(--mu)">${products.length} products</small>
            </div>
            <form id="admin-form" novalidate>
                <div class="row" style="gap:8px">
                    <div class="f"><label>NAME</label><div class="in"><input id="adm-n" value="${esc(ep?.n || '')}" placeholder="Ceramic Bowl" required></div></div>
                    <div class="f" style="max-width:90px"><label>PRICE ($)</label><div class="in"><input id="adm-p" type="number" min="1" value="${ep ? getBasePrice(ep) : ''}" placeholder="48" required></div></div>
                </div>
                <div class="row" style="gap:8px">
                    <div class="f"><label>CATEGORY</label><div class="in"><input id="adm-c" value="${esc(ep?.c?.[0] || 'Object')}" placeholder="Object"></div></div>
                    <div class="f"><label>SUBCATEGORY</label><div class="in"><input id="adm-s" value="${esc(ep?.s || 'ceramics')}" placeholder="ceramics"></div></div>
                </div>
                <div class="row" style="gap:8px">
                    <div class="f"><label>STOCK</label><div class="in"><input id="adm-st" type="number" min="0" value="${ep ? getStock(ep, 0) : 5}"></div></div>
                    <div class="f" style="max-width:70px"><label>EMOJI</label><div class="in"><input id="adm-e" value="${esc(ep?.e || '🏺')}"></div></div>
                    <div class="f" style="max-width:90px"><label>BG HEX</label><div class="in"><input id="adm-bg" value="${esc(ep?.bg || '#e6e2dd')}"></div></div>
                </div>
                <div class="row" style="gap:8px">
                    ${ep ? `<button type="button" class="out" data-a="adm-cancel">CANCEL</button>` : ''}
                    <button class="btn" type="submit" style="flex:2">${ep ? 'UPDATE PRODUCT' : '+ ADD PRODUCT'}</button>
                </div>
            </form>
        </div>
        <div>
            ${products.map(p => `
                <div class="admin-row">
                    <span style="font-size:24px">${p.e}</span>
                    <div style="flex:1">
                        <b>${esc(p.n)}</b>
                        <div style="color:var(--mu)">${esc(p.c.join(', '))} · ${$$(getBasePrice(p))} · Stock: ${getStock(p, 0)}</div>
                    </div>
                    <button class="lk" data-a="adm-edit" data-id="${p.id}">Edit</button>
                    <button style="color:var(--mu);font-size:14px" data-a="adm-del" data-id="${p.id}" aria-label="Delete ${esc(p.n)}">🗑</button>
                </div>`).join('')}
        </div>`;
    }
};

/* ---------- Search Results & Filter Sheet ---------- */
function renderSearchResults() {
    const qEl = $('#q');
    const b = $('#sres');
    if (!qEl || !b) return;
    const q = (qEl.value || '').trim().toLowerCase();
    cur.q = q;

    const hasActiveFilter = searchFilters.cats.length > 0 || searchFilters.inStockOnly || searchFilters.maxPrice < 400 || sortM > 0;
    if (!q && !hasActiveFilter) {
        b.innerHTML = `
            <div class="rt">RECENT</div>
            <div style="padding:0 20px">${recent.map(r => `<button class="pill" data-a="fill" data-id="${esc(r)}">${esc(r)}</button>`).join('')}</div>
            <div class="rt">TRENDING SEARCH</div>
            <div style="padding:0 20px">${TREND.map((t, i) => `<div class="tr" data-a="fill" data-id="${esc(t)}" tabindex="0" role="button"><span><i>0${i + 1}</i>${esc(t)}</span>→</div>`).join('')}</div>
            <div class="rt">SUGGESTED</div>
            <div class="grid" style="padding-top:0">${products.slice(4, 6).map(card).join('')}</div>`;
        return;
    }

    let list = products.filter(p => {
        const matchQ = !q || (p.n + ' ' + p.c.join(' ') + ' ' + p.s).toLowerCase().includes(q);
        const matchCat = !searchFilters.cats.length || p.c.some(c => searchFilters.cats.includes(c));
        const matchPrice = getBasePrice(p) <= searchFilters.maxPrice;
        const matchStock = !searchFilters.inStockOnly || isAnyInStock(p);
        return matchQ && matchCat && matchPrice && matchStock;
    });

    if (sortM === 1) list.sort((a, b) => getBasePrice(a) - getBasePrice(b));
    else if (sortM === 2) list.sort((a, b) => getBasePrice(b) - getBasePrice(a));
    else if (sortM === 3) list.sort((a, b) => getRatingStats(b.id).avg - getRatingStats(a.id).avg);

    b.innerHTML = `
        <div class="meta">
            <span>${list.length} RESULTS</span>
            <button data-a="open-filter">⚙ Filter & Sort${hasActiveFilter ? ' •' : ''}</button>
        </div>` + (list.length
            ? `<div class="grid">${list.map(card).join('')}</div>`
            : emptyIllustration(`No results${q ? ` for "${q}"` : ''}`, 'Try adjusting your filters or search terms.'));
}

function openFilterSheet() {
    const wrap = $('#sheet-wrap');
    const sheet = $('#sheet');
    const allCats = CATS.map(c => c[0]);
    sheet.innerHTML = `
        <div class="sheet-handle"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <h3>Filter & Sort</h3>
            <button class="lk" data-a="reset-filter">Reset all</button>
        </div>
        <div class="var-label" style="margin-top:4px">SORT BY</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">
            ${['Default', 'Price: Low–High', 'Price: High–Low', 'Top Rated'].map((lbl, i) =>
                `<button class="chip ${sortM === i ? 'on' : ''}" data-a="set-sort" data-id="${i}">${lbl}</button>`
            ).join('')}
        </div>
        <div class="range-row">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:6px">
                <span>MAX PRICE</span><span id="fp-val">${$$(searchFilters.maxPrice)}</span>
            </div>
            <input type="range" id="fp-range" min="20" max="400" step="10" value="${searchFilters.maxPrice}">
        </div>
        <div class="var-label">CATEGORIES</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            ${allCats.map(c => `<button class="chip ${searchFilters.cats.includes(c) ? 'on' : ''}" data-a="toggle-fcat" data-id="${c}">${c}</button>`).join('')}
        </div>
        <label class="toggle-row">
            <span>In-stock items only</span>
            <input type="checkbox" id="fp-stock" ${searchFilters.inStockOnly ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--ac)">
        </label>
        <button class="btn" data-a="apply-filter">SHOW RESULTS</button>`;
    wrap.classList.remove('hidden');
}

function closeFilterSheet() {
    $('#sheet-wrap').classList.add('hidden');
}

/* ---------- Core Render Loop ---------- */
const io = new IntersectionObserver(es => {
    es.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.08 });

function render(isBack = false) {
    const s = cur.s;
    if (!V[s]) return;
    const k = s + ':' + cur.a;
    const isNewView = k !== window.lk;
    window.lk = k;

    const vw = $('#view');
    const y = vw.scrollTop;
    vw.classList.toggle('anim', isNewView && !isBack);
    vw.classList.toggle('slide-back', isBack);
    if (isBack) setTimeout(() => vw.classList.remove('slide-back'), 300);

    vw.innerHTML = V[s]();
    nav();
    if (s === 'search') renderSearchResults();

    if (isNewView) {
        vw.scrollTop = 0;
        [...vw.children].forEach((c, i) => c.style.animationDelay = Math.min(i, 8) * 0.05 + 's');
        vw.querySelectorAll('.p,.cat,.cc,.ci').forEach(e => {
            e.classList.add('rv');
            io.observe(e);
        });
    } else {
        vw.scrollTop = y;
    }
}

function showSkeletonAndRender(fn) {
    const vw = $('#view');
    vw.innerHTML = `<div class="skel-grid">${'<div class="skel-card"></div>'.repeat(4)}</div>`;
    setTimeout(() => { fn(); }, 180);
}

/* ---------- Auth Flows (Login, Sign Up, Forgot Password OTP) ---------- */
function showAuthScreen(id) {
    ['#login', '#signup', '#forgot', '#shell'].forEach(sel => $(sel).classList.add('hidden'));
    $(id).classList.remove('hidden');
}

function enterApp() {
    showAuthScreen('#shell');
    stack = [];
    if (location.hash === '#admin') {
        go('admin', 0, false);
    } else {
        go('home', 0, false);
    }
}

$('#sh').onclick = () => {
    const p = $('#pw');
    const hidden = p.type === 'password';
    p.type = hidden ? 'text' : 'password';
    $('#sh').textContent = hidden ? 'HIDE' : 'SHOW';
};

$('#login-form').onsubmit = e => {
    e.preventDefault();
    const em = $('#em').value.trim().toLowerCase();
    const pw = $('#pw').value;
    const validId = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || /^\d{10}$/.test(em);
    $('#ee').textContent = validId ? '' : 'Enter a valid email or 10-digit mobile';
    $('#eb').classList.toggle('err', !validId);
    const validPw = pw.length >= 6;
    $('#pe').textContent = validPw ? '' : 'Password must be at least 6 characters';
    $('#pb').classList.toggle('err', !validPw);
    if (!validId || !validPw) return;

    const found = users.find(u => (u.email.toLowerCase() === em || u.mobile === em) && u.password === pw);
    if (!found) {
        $('#pe').textContent = 'Invalid credentials (try demo@archive.com / password123)';
        $('#pb').classList.add('err');
        return;
    }
    user = { name: found.name, email: found.email, mobile: found.mobile || '' };
    if ($('#rm').checked) sv('user', user);
    toast(`Welcome back, ${found.name.split(' ')[0]}!`);
    enterApp();
};

$('#signup-form').onsubmit = e => {
    e.preventDefault();
    const name = $('#su-name').value.trim();
    const email = $('#su-em').value.trim().toLowerCase();
    const pw = $('#su-pw').value;
    const cpw = $('#su-cpw').value;

    const okName = name.length >= 2;
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const okPw = pw.length >= 6;
    const okCpw = cpw === pw && cpw.length > 0;

    $('#su-ne').textContent = okName ? '' : 'Enter your full name';
    $('#su-nb').classList.toggle('err', !okName);
    $('#su-ee').textContent = okEmail ? '' : 'Enter a valid email address';
    $('#su-eb').classList.toggle('err', !okEmail);
    $('#su-pe').textContent = okPw ? '' : 'Password must be at least 6 characters';
    $('#su-pb').classList.toggle('err', !okPw);
    $('#su-cpe').textContent = okCpw ? '' : 'Passwords do not match';
    $('#su-cpb').classList.toggle('err', !okCpw);

    if (!okName || !okEmail || !okPw || !okCpw) return;
    if (users.some(u => u.email.toLowerCase() === email)) {
        $('#su-ee').textContent = 'An account with this email already exists';
        $('#su-eb').classList.add('err');
        return;
    }

    const newUser = { name, email, mobile: '', password: pw };
    users = [...users, newUser];
    sv('users', users);
    user = { name, email, mobile: '' };
    sv('user', user);
    toast('Account created! Welcome to ARCHIVE');
    enterApp();
};

$('#fp-send').onclick = () => {
    const em = $('#fp-em').value.trim().toLowerCase();
    const found = users.find(u => u.email.toLowerCase() === em || u.mobile === em);
    if (!found) {
        $('#fp-ee').textContent = 'No account found with that email or mobile';
        $('#fp-eb').classList.add('err');
        return;
    }
    $('#fp-ee').textContent = '';
    $('#fp-eb').classList.remove('err');
    const code = String(Math.floor(1000 + Math.random() * 9000));
    otpSession = { email: found.email, code };
    $('#fp-otp-banner').textContent = `Simulated OTP sent: ${code}`;
    $('#fp-step1').classList.add('hidden');
    $('#fp-step2').classList.remove('hidden');
    toast(`Demo OTP: ${code}`);
};

$('#fp-reset').onclick = () => {
    const otp = $('#fp-otp').value.trim();
    const npw = $('#fp-npw').value;
    const okOtp = otp === otpSession.code;
    const okPw = npw.length >= 6;
    $('#fp-oe').textContent = okOtp ? '' : 'Incorrect 4-digit OTP';
    $('#fp-ob').classList.toggle('err', !okOtp);
    $('#fp-npe').textContent = okPw ? '' : 'Min 6 characters';
    $('#fp-npb').classList.toggle('err', !okPw);
    if (!okOtp || !okPw) return;

    users = users.map(u => u.email === otpSession.email ? { ...u, password: npw } : u);
    sv('users', users);
    $('#fp-step2').classList.add('hidden');
    $('#fp-step1').classList.remove('hidden');
    $('#fp-otp').value = '';
    $('#fp-npw').value = '';
    toast('Password updated! Please sign in');
    showAuthScreen('#login');
};

/* ---------- Global Click & Form Delegation ---------- */
document.addEventListener('click', e => {
    // Ripple effect on primary buttons
    const rb = e.target.closest('.btn,.out,.add,.chip');
    if (rb) {
        const r = rb.getBoundingClientRect();
        const z = Math.max(r.width, r.height) * 2;
        const sp = document.createElement('span');
        sp.className = 'rp';
        sp.style.cssText = `width:${z}px;height:${z}px;left:${e.clientX - r.left - z / 2}px;top:${e.clientY - r.top - z / 2}px`;
        rb.append(sp);
        setTimeout(() => sp.remove(), 600);
    }

    const t = e.target.closest('[data-a]');
    if (!t) return;
    const a = t.dataset.a;
    const id = t.dataset.id;
    const pid = +id;
    const saveCartSaved = () => { sv('cart', cart); sv('saved', saved); };

    switch (a) {
        case 'tab': stack = []; go(id, 0, false); break;
        case 'back': back(); break;
        case 'go': go(id); break;
        case 'search': go('search'); break;
        case 'cats': go('cats'); break;
        case 'cat': sortM = 0; go('cat', id); break;
        case 'chip': cur.f = id; render(); break;
        case 'sort': sortM = (sortM + 1) % 4; toast(['Default order', 'Price: low to high', 'Price: high to low', 'Top rated'][sortM]); render(); break;

        case 'prod':
            if (e.target.closest('[data-a=heart],[data-a=add]')) return;
            go('prod', pid);
            break;

        case 'heart':
            e.stopPropagation();
            saved = saved.includes(pid) ? saved.filter(x => x !== pid) : [...saved, pid];
            saveCartSaved();
            toast(saved.includes(pid) ? 'Saved ♥' : 'Removed from saved');
            render();
            $$all(`[data-a=heart][data-id="${pid}"]`).forEach(h => h.classList.add('pop'));
            break;

        case 'add': {
            e.stopPropagation();
            const vIdx = activeProdVariant[pid] || 0;
            const p = products.find(x => x.id === pid);
            if (!p || getStock(p, vIdx) <= 0) { toast('Out of stock'); return; }
            const key = `${pid}:${vIdx}`;
            cart[key] = (cart[key] || 0) + 1;
            saveCartSaved();
            toast('Added to bag');
            nav();
            $('.badge')?.classList.add('bump');
            fly(t);
            break;
        }

        case 'pick-var': {
            const [pStr, vStr] = id.split(':');
            activeProdVariant[+pStr] = +vStr;
            render();
            break;
        }

        case 'gal-prev': {
            const count = Number($('#gal')?.dataset.count || 1);
            activeGalleryIdx = (activeGalleryIdx - 1 + count) % count;
            render();
            break;
        }
        case 'gal-next': {
            const count = Number($('#gal')?.dataset.count || 1);
            activeGalleryIdx = (activeGalleryIdx + 1) % count;
            render();
            break;
        }
        case 'gal-dot':
            activeGalleryIdx = +id;
            render();
            break;

        case 'set-star': {
            const val = +id;
            const box = $('#rev-stars');
            box.dataset.val = val;
            [...box.children].forEach((b, idx) => b.classList.toggle('on', idx < val));
            break;
        }

        case 'q':
            cart[id] = Math.max(1, cart[id] + +t.dataset.d);
            saveCartSaved();
            render();
            break;

        case 'del': {
            const row = t.closest('.ci');
            row.classList.add('out');
            setTimeout(() => { delete cart[id]; saveCartSaved(); render(); }, 300);
            break;
        }

        case 'promo': {
            const c = $('#pc').value.trim().toUpperCase();
            promo = c === 'ARCHIVE10' ? c : '';
            sv('promo', promo);
            toast(promo ? '10% off applied 🎉' : 'Invalid promo code');
            render();
            break;
        }

        case 'start-checkout':
            checkoutState = { step: 1, addr: getSelectedAddr(), deliv: 'std', payMode: 'card' };
            go('checkout');
            break;

        case 'co-pick-addr':
            checkoutState.addr = addresses.find(x => x.id === id) || null;
            render();
            break;

        case 'co-deliv':
            checkoutState.deliv = id;
            render();
            break;

        case 'co-step':
            checkoutState.step = +id;
            render();
            break;

        case 'co-paymode':
            checkoutState.payMode = id;
            render();
            break;

        case 'adv-order': {
            orders = orders.map(o => o.id === id ? { ...o, status: Math.min(3, (o.status ?? 0) + 1) } : o);
            sv('orders', orders);
            toast('Order status updated');
            render();
            break;
        }

        case 'view-order':
            go('order-confirm', id);
            break;

        case 'sel-addr':
            if (e.target.closest('[data-a=edit-addr],[data-a=del-addr]')) return;
            selAddrId = id;
            sv('selAddr', selAddrId);
            toast('Delivery address updated');
            render();
            break;

        case 'edit-addr':
            e.stopPropagation();
            cur.editAddr = addresses.find(x => x.id === id) || null;
            render();
            break;

        case 'cancel-edit-addr':
            cur.editAddr = null;
            render();
            break;

        case 'del-addr':
            e.stopPropagation();
            addresses = addresses.filter(x => x.id !== id);
            if (selAddrId === id) selAddrId = addresses[0]?.id || null;
            sv('addresses', addresses);
            sv('selAddr', selAddrId);
            toast('Address removed');
            render();
            break;

        case 'open-filter': openFilterSheet(); break;
        case 'close-sheet': closeFilterSheet(); break;
        case 'set-sort': sortM = +id; openFilterSheet(); break;
        case 'toggle-fcat':
            searchFilters.cats = searchFilters.cats.includes(id)
                ? searchFilters.cats.filter(c => c !== id)
                : [...searchFilters.cats, id];
            openFilterSheet();
            break;
        case 'reset-filter':
            sortM = 0;
            searchFilters = { maxPrice: 400, cats: [], inStockOnly: false };
            openFilterSheet();
            break;
        case 'apply-filter':
            searchFilters.maxPrice = Number($('#fp-range')?.value || 400);
            searchFilters.inStockOnly = !!$('#fp-stock')?.checked;
            closeFilterSheet();
            renderSearchResults();
            break;

        case 'fill':
            $('#q').value = id;
            if (!recent.includes(id)) {
                recent = [id, ...recent].slice(0, 6);
                sv('recent', recent);
            }
            renderSearchResults();
            break;

        case 'clr':
            $('#q').value = '';
            renderSearchResults();
            $('#q').focus();
            break;

        case 'notif':
            notifs = notifs.map(n => ({ ...n, read: true }));
            sv('notifs', notifs);
            go('notifications');
            break;

        case 'clear-notifs':
            notifs = [];
            sv('notifs', notifs);
            render();
            break;

        case 'dark':
            dark = dark ? 0 : 1;
            sv('dark', dark);
            document.body.classList.toggle('dk', !!dark);
            render();
            break;

        case 'profile-logo':
            profileTapCount++;
            if (profileTapCount >= 5) {
                profileTapCount = 0;
                toast('Admin mode unlocked');
                go('admin');
            }
            break;

        case 'adm-edit': adminEditId = pid; render(); break;
        case 'adm-cancel': adminEditId = null; render(); break;
        case 'adm-del':
            products = products.filter(p => p.id !== pid);
            sv('products', products);
            toast('Product deleted');
            render();
            break;
        case 'admin-reset':
            products = DEFAULT_PRODUCTS;
            sv('products', products);
            adminEditId = null;
            toast('Catalog reset to defaults');
            render();
            break;

        case 'go-signup': showAuthScreen('#signup'); break;
        case 'go-login': showAuthScreen('#login'); break;
        case 'forgot': showAuthScreen('#forgot'); break;
        case 'social': toast('Social login is a demo — use demo@archive.com'); break;
        case 'logout':
            localStorage.removeItem('ar_user');
            user = null;
            showAuthScreen('#login');
            break;
    }
});

/* ---------- Dynamic Form Submissions ---------- */
document.addEventListener('submit', e => {
    if (e.target.id === 'rev-form') {
        e.preventDefault();
        const pid = +e.target.dataset.pid;
        const rating = Number($('#rev-stars').dataset.val || 5);
        const author = $('#rev-name').value.trim() || 'Atelier Guest';
        const text = $('#rev-text').value.trim();
        if (!text) return;
        reviews[pid] = [{ author, rating, date: 'Just now', text }, ...(reviews[pid] || [])];
        sv('reviews', reviews);
        toast('Review published');
        render();
    }

    if (e.target.id === 'addr-form') {
        e.preventDefault();
        const label = $('#ad-lbl').value.trim() || 'Home';
        const name = $('#ad-name').value.trim();
        const mobile = $('#ad-mob').value.trim();
        const street = $('#ad-str').value.trim();
        const city = $('#ad-city').value.trim();
        const state = $('#ad-state').value.trim();
        const pincode = $('#ad-pin').value.trim();

        if (!name || !street || !city || !state) { toast('Please fill all address fields'); return; }
        if (!/^\d{10}$/.test(mobile)) { toast('Enter a valid 10-digit mobile'); return; }
        if (!/^\d{6}$/.test(pincode)) { toast('Enter a valid 6-digit pincode'); return; }

        if (cur.editAddr) {
            addresses = addresses.map(a => a.id === cur.editAddr.id ? { ...a, label, name, mobile, street, city, state, pincode } : a);
            cur.editAddr = null;
            toast('Address updated');
        } else {
            const newId = 'addr_' + Date.now();
            addresses = [...addresses, { id: newId, label, name, mobile, street, city, state, pincode }];
            selAddrId = newId;
            sv('selAddr', selAddrId);
            toast('Address saved');
        }
        sv('addresses', addresses);
        render();
    }

    if (e.target.id === 'co-addr-form') {
        e.preventDefault();
        const name = $('#co-name').value.trim();
        const mobile = $('#co-mob').value.trim();
        const street = $('#co-str').value.trim();
        const city = $('#co-city').value.trim();
        const state = $('#co-state').value.trim() || 'Gujarat';
        const pincode = $('#co-pin').value.trim();

        const okMob = /^\d{10}$/.test(mobile);
        const okPin = /^\d{6}$/.test(pincode);
        $('#co-e-name').textContent = name ? '' : 'Required';
        $('#co-e-mob').textContent = okMob ? '' : 'Enter 10-digit mobile';
        $('#co-e-str').textContent = street ? '' : 'Required';
        $('#co-e-city').textContent = city ? '' : 'Required';
        $('#co-e-pin').textContent = okPin ? '' : 'Enter 6-digit pincode';
        if (!name || !street || !city || !okMob || !okPin) return;

        checkoutState.addr = { name, mobile, street, city, state, pincode };
        checkoutState.step = 2;
        render();
    }

    if (e.target.id === 'co-pay-form') {
        e.preventDefault();
        if (checkoutState.payMode === 'card') {
            const num = $('#pay-card').value.replace(/\s+/g, '');
            const exp = $('#pay-exp').value.trim();
            const cvv = $('#pay-cvv').value.trim();
            const okNum = /^\d{16}$/.test(num);
            const okExp = /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp);
            const okCvv = /^\d{3}$/.test(cvv);
            $('#pay-e-card').textContent = okNum ? '' : 'Enter 16-digit card number';
            $('#pay-e-exp').textContent = okExp ? '' : 'Format MM/YY';
            $('#pay-e-cvv').textContent = okCvv ? '' : '3 digits';
            if (!okNum || !okExp || !okCvv) return;
        } else {
            const upi = $('#pay-upi').value.trim();
            const okUpi = /^[\w.-]+@[\w.-]+$/.test(upi);
            $('#pay-e-upi').textContent = okUpi ? '' : 'Enter valid UPI ID (e.g. name@okaxis)';
            if (!okUpi) return;
        }

        const keys = Object.keys(cart).filter(k => cart[k] > 0);
        const sub = keys.reduce((s, k) => {
            const [pid, v] = k.split(':');
            const p = products.find(x => x.id == pid);
            return s + (p ? getPrice(p, +v || 0) * cart[k] : 0);
        }, 0);
        const dOpt = DELIVERY_OPTIONS.find(d => d.id === checkoutState.deliv) || DELIVERY_OPTIONS[0];
        const total = sub * (promo ? 0.9 : 1) + dOpt.fee;
        const oid = 'AR' + Date.now().toString().slice(-6);

        orders = [{
            id: oid,
            d: new Date().toLocaleDateString(),
            n: keys.length,
            t: total,
            status: 0,
            address: checkoutState.addr,
            delivery: dOpt.label,
            payment: checkoutState.payMode.toUpperCase()
        }, ...orders];
        sv('orders', orders);

        notifs = [{
            id: 'n_' + Date.now(),
            type: 'order',
            title: `Order #${oid} Placed`,
            body: `Your order (${$$(total)}) is confirmed and being prepared.`,
            time: 'Just now',
            read: false
        }, ...notifs];
        sv('notifs', notifs);

        cart = {};
        promo = '';
        sv('cart', cart);
        sv('promo', promo);
        confetti();
        go('order-confirm', oid, false);
    }

    if (e.target.id === 'admin-form') {
        e.preventDefault();
        const n = $('#adm-n').value.trim();
        const p = Math.max(1, Number($('#adm-p').value) || 0);
        const c = $('#adm-c').value.trim() || 'Object';
        const s = $('#adm-s').value.trim() || 'ceramics';
        const st = Math.max(0, Number($('#adm-st').value) || 0);
        const em = $('#adm-e').value.trim() || '🏺';
        const bg = $('#adm-bg').value.trim() || '#e6e2dd';
        if (!n || !p) { toast('Name and price are required'); return; }

        if (adminEditId) {
            products = products.map(item => item.id === adminEditId ? {
                ...item, n, p, c: [c], s, e: em, bg,
                variants: [{ label: 'Standard', priceDelta: 0, stock: st }]
            } : item);
            adminEditId = null;
            toast('Product updated');
        } else {
            const newId = Math.max(0, ...products.map(x => x.id)) + 1;
            products = [{
                id: newId, n, p, c: [c], s, e: em, bg, i: '',
                variants: [{ label: 'Standard', priceDelta: 0, stock: st }],
                gallery: [{ bg, e: em, label: 'Studio View', i: '' }]
            }, ...products];
            toast('Product added');
        }
        sv('products', products);
        render();
    }
});

/* ---------- Input Handlers (Debounced Search, Range Live Label, Card Format) ---------- */
document.addEventListener('input', e => {
    if (e.target.id === 'q') {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => renderSearchResults(), 250);
    }
    if (e.target.id === 'fp-range') {
        $('#fp-val').textContent = $$(e.target.value);
    }
    if (e.target.id === 'pay-card') {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
        e.target.value = digits.replace(/(.{4})/g, '$1 ').trim();
    }
});

/* ---------- Keyboard Accessibility ---------- */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (!$('#sheet-wrap').classList.contains('hidden')) { closeFilterSheet(); return; }
        if (cur && stack.length > 0) back();
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-a][tabindex="0"]')) {
        e.preventDefault();
        e.target.click();
    }
    if (e.key === 'Enter' && e.target.id === 'q') {
        const v = e.target.value.trim().toLowerCase();
        if (v && !recent.includes(v)) {
            recent = [v, ...recent].slice(0, 6);
            sv('recent', recent);
        }
    }
});

/* ---------- Gestures: Gallery Swipe, Swipe-Back & Pull-to-Refresh ---------- */
let touchStart = null;
$('#app').addEventListener('touchstart', e => {
    const t = e.touches[0];
    touchStart = {
        x: t.clientX,
        y: t.clientY,
        onGal: !!e.target.closest('#gal'),
        atTop: $('#view')?.scrollTop === 0
    };
}, { passive: true });

$('#app').addEventListener('touchmove', e => {
    if (!touchStart || !touchStart.atTop) return;
    const dy = e.touches[0].clientY - touchStart.y;
    if (dy > 16 && dy < 90) {
        $('#ptr').style.height = Math.min(44, dy * 0.55) + 'px';
        $('#ptr-txt').textContent = dy > 55 ? 'Release to refresh' : 'Pull to refresh';
    }
}, { passive: true });

$('#app').addEventListener('touchend', e => {
    if (!touchStart) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.x;
    const dy = t.clientY - touchStart.y;

    // Pull-to-refresh release
    if (touchStart.atTop && dy > 55) {
        $('#ptr').classList.add('spin');
        $('#ptr-txt').textContent = 'Refreshing...';
        setTimeout(() => {
            $('#ptr').style.height = '0';
            $('#ptr').classList.remove('spin');
            showSkeletonAndRender(() => { render(); toast('Refreshed'); });
        }, 380);
    } else {
        $('#ptr').style.height = '0';
    }

    // Product gallery horizontal swipe
    if (touchStart.onGal && Math.abs(dx) > 40 && Math.abs(dy) < 50) {
        const count = Number($('#gal')?.dataset.count || 1);
        if (count > 1) {
            activeGalleryIdx = dx < 0 ? (activeGalleryIdx + 1) % count : (activeGalleryIdx - 1 + count) % count;
            render();
        }
    } else if (touchStart.x < 42 && dx > 72 && Math.abs(dy) < 50 && stack.length > 0) {
        // Edge swipe-back gesture
        back();
    }
    touchStart = null;
});

/* ---------- Visual Effects & Timers ---------- */
function confetti() {
    for (let i = 0; i < 55; i++) {
        const c = document.createElement('i');
        c.className = 'cf';
        c.style.cssText = `left:${Math.random() * 100}%;background:${['#F04A12', '#0f1215', '#f4b7a8', '#e8c3a8', '#d8d4ca'][i % 5]};animation-delay:${Math.random() * 0.5}s;animation-duration:${1.6 + Math.random()}s;border-radius:${i % 3 ? '2px' : '50%'}`;
        $('#app').append(c);
        setTimeout(() => c.remove(), 3200);
    }
}

function fly(t) {
    const o = $('#app');
    const a = t.getBoundingClientRect();
    const c = $('#nav button:nth-child(3)')?.getBoundingClientRect();
    if (!c) return;
    const ap = o.getBoundingClientRect();
    const d = document.createElement('div');
    d.className = 'fly';
    d.style.left = a.left - ap.left - o.clientLeft + a.width / 2 - 9 + 'px';
    d.style.top = a.top - ap.top - o.clientTop + a.height / 2 - 9 + 'px';
    o.append(d);
    requestAnimationFrame(() => {
        d.style.transform = `translate(${c.left + c.width / 2 - a.left - a.width / 2}px,${c.top - a.top}px) scale(.3)`;
        d.style.opacity = 0.3;
    });
    setTimeout(() => d.remove(), 700);
}

function updateCountdown() {
    const e = $('#cd');
    if (!e) return;
    const d = new Date();
    const x = 86400 - (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds());
    const f = n => String(n).padStart(2, '0');
    e.textContent = `${f(x / 3600 | 0)}:${f(x % 3600 / 60 | 0)}:${f(x % 60)}`;
}
setInterval(updateCountdown, 1000);

const PH = ['Search curated items....', 'Try "linen throw"', 'Try "japanese ceramics"', 'Try "drafting pencil"'];
let pi = 0;
setInterval(() => {
    const e = $('#ph');
    if (e) {
        e.style.opacity = 0;
        setTimeout(() => { e.textContent = PH[pi = (pi + 1) % PH.length]; e.style.opacity = 1; }, 250);
    }
}, 2600);

window.addEventListener('hashchange', () => {
    if (location.hash === '#admin' && user) go('admin');
});

/* ---------- Boot Sequence ---------- */
document.body.classList.toggle('dk', !!dark);
[...$('#login').children].forEach((c, i) => c.style.animation = `up .6s ${i * 0.07}s both`);

setTimeout(() => {
    $('#splash').style.cssText = 'opacity:0;transform:scale(1.2)';
    setTimeout(() => $('#splash').classList.add('hidden'), 500);
    user ? enterApp() : showAuthScreen('#login');
}, 2200);
