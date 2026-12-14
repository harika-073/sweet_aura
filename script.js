/* ===== Sweet Aura – shared script ===== */

// Small toast helper (global so inline handlers can use it)
function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ---------- Cart (saved in the browser with localStorage) ----------
const CART_KEY = 'sweetAuraCart';
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
}
function saveCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* storage blocked */ }
}
function updateCartBadge() {
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = getCart().length;
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  e.preventDefault();
  const cart = getCart();
  cart.push(btn.dataset.add);
  saveCart(cart);
  updateCartBadge();
  toast(`${btn.dataset.add} added to your bag 🛍`);
});
updateCartBadge();

// ---------- Wishlist hearts ----------
document.querySelectorAll('.heart-btn').forEach((h) => {
  h.addEventListener('click', () => {
    h.classList.toggle('on');
    h.textContent = h.classList.contains('on') ? '♥' : '♡';
    toast(h.classList.contains('on') ? 'Added to wishlist ♥' : 'Removed from wishlist');
  });
});

// ---------- Mobile menu ----------
const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
  menuToggle.addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
}

// ---------- Hero slider (tagline + dots) ----------
const dots = document.querySelectorAll('#heroDots span');
const tagline = document.getElementById('heroTagline');
if (dots.length && tagline) {
  const lines = [
    'Because every gift<br />carries a little love…',
    'Wrap your wishes<br />in happiness…',
    'Make every moment<br />a little sweeter…',
    'Gifts that say<br />what words can’t…',
  ];
  let i = 0;
  const show = (n) => {
    i = n;
    dots.forEach((d, idx) => d.classList.toggle('on', idx === n));
    tagline.innerHTML = lines[n];
  };
  dots.forEach((d, idx) => d.addEventListener('click', () => show(idx)));
  setInterval(() => show((i + 1) % dots.length), 5000);
}

// ---------- Newsletter ----------
const sub = document.getElementById('subscribeForm');
if (sub) {
  sub.addEventListener('submit', (e) => {
    e.preventDefault();
    toast('Thank you for subscribing ♡');
    sub.reset();
  });
}

// ---------- Sidebar highlight (dashboards) ----------
document.querySelectorAll('.sidebar a[href="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.sidebar a').forEach((x) => x.classList.remove('active'));
    a.classList.add('active');
    toast('This section is a placeholder – connect your backend ✨');
  });
});

// ---------- Admin sales chart (plain SVG, no libraries) ----------
const chart = document.getElementById('salesChart');
if (chart) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const sales = [9000, 13000, 15500, 8500, 20000, 14500, 25500]; // edit with real data
  const W = 600, H = 220, padL = 40, padR = 14, padT = 14, padB = 28, max = 30000;
  const x = (i) => padL + (i * (W - padL - padR)) / (days.length - 1);
  const y = (v) => padT + (1 - v / max) * (H - padT - padB);

  let svg = '';
  for (let g = 0; g <= 3; g++) {
    const val = (max / 3) * g, yy = y(val);
    svg += `<line x1="${padL}" x2="${W - padR}" y1="${yy}" y2="${yy}" stroke="#f3c2d4" stroke-dasharray="3 4"/>`;
    svg += `<text x="${padL - 6}" y="${yy + 4}" font-size="10" text-anchor="end" fill="#9a6b84">${val / 1000}k</text>`;
  }
  const pts = sales.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  svg += `<polygon points="${x(0)},${y(0)} ${pts} ${x(days.length - 1)},${y(0)}" fill="#f7a8c4" opacity=".35"/>`;
  svg += `<polyline points="${pts}" fill="none" stroke="#e0507e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  sales.forEach((v, i) => {
    svg += `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="#fff" stroke="#e0507e" stroke-width="2.5"><title>${days[i]}: ₹${v.toLocaleString('en-IN')}</title></circle>`;
    svg += `<text x="${x(i)}" y="${H - 8}" font-size="10" text-anchor="middle" fill="#9a6b84">${days[i]}</text>`;
  });
  chart.innerHTML = svg;
    }
