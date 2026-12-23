/* Hàm dùng chung: định dạng tiền, giỏ hàng, thẻ sản phẩm */
const money = (v) => v.toLocaleString('vi-VN') + '₫';
/* Ảnh sản phẩm: ảnh theo màu (p.photos[màu]) hoặc ảnh chính p.photo */
const pimg = (p, c) => (p.photos && p.photos[c]) || p.photo;
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Chưa có file ảnh thì thay bằng khung chờ (không cần ảnh vẽ sẵn) */
window.swNoImg = function (img) {
  const d = document.createElement('div'); d.className = 'noimg';
  d.innerHTML = '<i class="bi bi-camera"></i><span>' + esc(img.alt || '') + '</span><small>Ảnh sắp cập nhật</small>';
  img.replaceWith(d);
};
const imgTag = (src, alt, cls = '') => `<img ${cls ? `class="${cls}" ` : ''}src="${src}" alt="${esc(alt)}" loading="lazy" onerror="swNoImg(this)">`;
/* Điểm đánh giá: trung bình các đánh giá mẫu (5, 4) và đánh giá khách đã gửi */
const rateOf = (p) => { const a = [5, 4, ...Reviews.get(p.id).map((r) => +r[1])]; return (a.reduce((s, x) => s + x, 0) / a.length).toFixed(1); };
const getP = (id) => PRODUCTS.find((p) => p.id === Number(id));
const qs = (k) => new URLSearchParams(location.search).get(k);

const Cart = {
  key: 'sw_cart',
  all() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { return []; } },
  save(items) { try { localStorage.setItem(this.key, JSON.stringify(items)); } catch (e) {} this.badge(); },
  add(id, size, color, qty = 1) {
    const items = this.all();
    const f = items.find((i) => i.id === id && i.size === size && i.color === color);
    if (f) f.qty += qty; else items.push({ id, size, color, qty });
    this.save(items);
  },
  setQty(idx, qty) { const it = this.all(); if (it[idx]) { it[idx].qty = Math.max(1, qty); this.save(it); } },
  remove(idx) { const it = this.all(); it.splice(idx, 1); this.save(it); },
  clear() { this.save([]); },
  count() { return this.all().reduce((s, i) => s + i.qty, 0); },
  total() { return this.all().reduce((s, i) => s + getP(i.id).price * i.qty, 0); },
  badge() { $('.cart-count').text(this.count()).toggleClass('d-none', this.count() === 0); },
};

/* Thẻ sản phẩm kiểu trang danh sách: ảnh, tim yêu thích, nhãn, ô màu, chọn size nhanh khi rê chuột */
function productCard(p, cols) {
  if (typeof cols !== 'string') cols = 'col-6 col-md-4 col-xl-3'; // tránh nhận nhầm chỉ số khi dùng .map(productCard)
  const c0 = p.colors[0], max = 6, extra = p.colors.length - max;
  const sw = p.colors.slice(0, max).map((c, i) => `<button type="button" class="gsw-b${i ? '' : ' on'}" data-c="${c}" style="background:${COLORS[c].c}" title="${COLORS[c].n}" aria-label="${COLORS[c].n}"></button>`).join('') + (extra > 0 ? `<span class="gsw-more">+${extra}</span>` : '');
  const n = Math.min(p.sizes.length, 4);
  const sizes = p.sizes.map((s) => `<button type="button" data-s="${s}">${s}</button>`).join('');
  const price = `<b>${money(p.price)}</b>` + (p.old ? ` <s class="price-old">${money(p.old)}</s>` : '');
  return `<div class="${cols}"><article class="gcard" data-id="${p.id}" data-color="${c0}">
    <div class="gmedia">
      <a class="gimg" href="product-detail.html?id=${p.id}" aria-label="${esc(p.name)}">${imgTag(pimg(p, c0), p.name)}</a>
      <button type="button" class="wish-btn" aria-label="Yêu thích"><i class="bi ${Wish.has(p.id) ? 'bi-heart-fill' : 'bi-heart'}"></i></button>
      ${p.badge ? `<span class="gtag">${p.badge}</span>` : ''}
      <button type="button" class="qplus" aria-label="Chọn nhanh kích cỡ"><i class="bi bi-plus-lg"></i></button>
      <div class="qsizes" style="--n:${n}" role="group" aria-label="Chọn kích cỡ">${sizes}</div>
    </div>
    <div class="gsw">${sw}</div>
    <div class="gname"><a href="product-detail.html?id=${p.id}">${esc(p.name)}</a><span class="grate"><i class="bi bi-star-fill"></i>${rateOf(p)}</span></div>
    <div class="gsub">${p.cat} · <span class="gcolor">${COLORS[c0].n}</span></div>
    <div class="gprice">${price}</div>
  </article></div>`;
}
/* Tương tác chung cho thẻ sản phẩm (dùng ở mọi trang có danh sách) */
$(document).on('click', '.gcard .gsw-b', function () {
  const card = $(this).closest('.gcard'), p = getP(card.data('id')), c = $(this).data('c');
  card.data('color', c).attr('data-color', c);
  card.find('.gsw-b').removeClass('on'); $(this).addClass('on');
  card.find('.gcolor').text(COLORS[c].n);
  const box = card.find('.gimg');
  box.html(imgTag(pimg(p, c), p.name));
  card.find('.gimg, .gname a').attr('href', 'product-detail.html?id=' + p.id + '&c=' + c);
});
$(document).on('click', '.gcard .wish-btn', function (e) {
  e.preventDefault();
  const id = +$(this).closest('.gcard').data('id'), on = Wish.toggle(id);
  $(this).find('i').attr('class', 'bi ' + (on ? 'bi-heart-fill' : 'bi-heart'));
  toast(on ? 'Đã thêm vào yêu thích' : 'Đã bỏ khỏi yêu thích');
});
$(document).on('click', '.gcard .qplus', function () { $(this).closest('.gmedia').toggleClass('open'); });
$(document).on('click', '.gcard .qsizes button', function () {
  const card = $(this).closest('.gcard'), p = getP(card.data('id')), s = String($(this).data('s'));
  Cart.add(p.id, s, card.attr('data-color'));
  card.find('.gmedia').removeClass('open');
  toast(`Đã thêm ${p.name} (${s}) vào giỏ hàng`);
});
function toast(msg) {
  const t = $(`<div class="sw-toast" role="status">${msg}</div>`).appendTo('body');
  setTimeout(() => t.addClass('show'), 10);
  setTimeout(() => { t.removeClass('show'); setTimeout(() => t.remove(), 300); }, 2200);
}

/* ---------- Tài khoản, đơn hàng, yêu thích, đánh giá (lưu ở localStorage) ---------- */
const jget = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? def : v; } catch (e) { return def; } };
const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

const Auth = {
  async hash(s) {
    if (window.crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
    }
    return btoa(unescape(encodeURIComponent(s)));
  },
  user() { return jget('sw_user', null); },
  async register(u) {
    const users = jget('sw_users', []);
    if (users.some((x) => x.email === u.email)) return { ok: false, msg: 'Email này đã được đăng ký.' };
    users.push({ name: u.name, email: u.email, phone: u.phone, addr: '', pw: await this.hash(u.pw) });
    jset('sw_users', users);
    return { ok: true };
  },
  async login(email, pw) {
    const u = jget('sw_users', []).find((x) => x.email === email);
    if (!u || u.pw !== (await this.hash(pw))) return { ok: false, msg: 'Email hoặc mật khẩu chưa đúng.' };
    jset('sw_user', { name: u.name, email: u.email, phone: u.phone, addr: u.addr });
    return { ok: true };
  },
  update(patch) {
    const cur = { ...this.user(), ...patch }; jset('sw_user', cur);
    jset('sw_users', jget('sw_users', []).map((x) => (x.email === cur.email ? { ...x, ...patch } : x)));
  },
  logout() { try { localStorage.removeItem('sw_user'); } catch (e) {} },
};

const Orders = {
  key: 'swa_orders', // dùng chung khóa với trang quản trị để đơn mới hiện bên quản trị
  all() { return jget(this.key, null) || SEED_ORDERS.map((o) => ({ ...o })); },
  save(a) { jset(this.key, a); },
  add(o) { const a = this.all(); a.unshift(o); this.save(a); },
  mine(email) { return this.all().filter((o) => o.email === email); },
  cancel(id) { const a = this.all(); const o = a.find((x) => x.id === id); if (o && o.st === 'cho') { o.st = 'huy'; this.save(a); return true; } return false; },
};

const Wish = {
  all() { return jget('sw_wish', []); },
  has(id) { return this.all().includes(id); },
  toggle(id) { const a = this.all(); const i = a.indexOf(id); if (i >= 0) a.splice(i, 1); else a.push(id); jset('sw_wish', a); return i < 0; },
};

const Reviews = {
  get(id) { return jget('sw_reviews', {})[id] || []; },
  add(id, r) { const all = jget('sw_reviews', {}); (all[id] = all[id] || []).unshift(r); jset('sw_reviews', all); },
};
