"""QA Playwright untuk demo hotel Embun Arga.

Pakai: env -u PYTHONPATH ~/.hermes/hermes-agent/venv/bin/python scripts/qa.py <BASE> <OUT>
Memeriksa tiap rute di 1366 & 390 px, gerak normal & dikurangi: galat konsol, geser ke samping,
pemandu tidak menutupi kontrol saat digulir, alur pesan sampai selesai, filter, 404.
"""
import json, os, sys, time
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8833'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/home/yogik/.hermes/cache/scratch/demo-lamaran/v3'
os.makedirs(OUT, exist_ok=True)
ROUTES = ['/', '/kamar', '/kamar/deluxe-lereng', '/kamar/suite-keluarga', '/pesan?kamar=loteng-bintang', '/pesanan', '/favorit', '/proses']
GUARD = 'a[href], button, [data-cta], input, select, textarea, .err, .bnav, .chip, .cal-day, .stepper'

OVERLAP_JS = """(sel) => {
  const g = document.querySelector('.guide');
  if (!g) return {guide: false, hits: []};
  if (g.hasAttribute('data-tucked')) return {guide: true, tucked: true, hits: []};
  const parts = [g.querySelector('.guide-fig'), g.querySelector('.guide-bubble')].filter(p => p && getComputedStyle(p).visibility !== 'hidden' && getComputedStyle(p).opacity !== '0');
  const vh = innerHeight; const hits = [];
  document.querySelectorAll(sel).forEach(el => {
    if (g.contains(el)) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.bottom < 0 || r.top > vh) return;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden') return;
    for (const p of parts) { const q = p.getBoundingClientRect();
      if (r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top)
        hits.push((p.className + ' x ' + (el.innerText || el.getAttribute('aria-label') || el.tagName)).trim().slice(0, 70) + ' @' + Math.round(scrollY)); }
  });
  const fr = g.querySelector('.guide-fig').getBoundingClientRect();
  const inside = fr.left >= 0 && fr.top >= 0 && fr.right <= innerWidth && fr.bottom <= innerHeight;
  return {guide: true, tucked: false, hits, inside, anchor: g.dataset.anchor};
}"""

res = {'base': BASE, 'runs': [], 'flow': [], 'status': {}, 'errors': []}


def ctx_for(b, w, reduce=False):
    mobile = w < 800
    return b.new_context(viewport={'width': w, 'height': 844 if mobile else 800}, is_mobile=mobile, has_touch=mobile,
                         device_scale_factor=2 if mobile else 1, reduced_motion='reduce' if reduce else 'no-preference',
                         locale='id-ID', timezone_id='Asia/Jakarta')


def attach(pg, errs):
    pg.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))


def wait_guide(pg, t=6000):
    try:
        pg.wait_for_selector('.guide, .guide-pill', timeout=t, state='attached')
    except Exception:
        pass


with sync_playwright() as p:
    b = p.chromium.launch()
    # ---------- status rute ----------
    c = ctx_for(b, 1366)
    pg = c.new_page()
    for r in ROUTES + ['/kamar/tidak-ada', '/halaman-ngawur', '/proyek']:
        resp = pg.goto(BASE + r, wait_until='domcontentloaded')
        res['status'][r] = resp.status if resp else None
    c.close()

    # ---------- semua rute × lebar × gerak ----------
    for reduce in (False, True):
        for w in (1366, 390):
            c = ctx_for(b, w, reduce)
            for r in ROUTES:
                pg = c.new_page()
                errs = []
                attach(pg, errs)
                pg.goto(BASE + r, wait_until='networkidle')
                wait_guide(pg)
                pg.wait_for_timeout(1200)
                ov = pg.evaluate('() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})')
                hits, tucked_n, steps, outside = [], 0, 0, 0
                H = pg.evaluate('() => document.documentElement.scrollHeight')
                y = 0
                while y < H:
                    pg.evaluate(f'window.scrollTo(0,{y})')
                    pg.wait_for_timeout(450)
                    o = pg.evaluate(OVERLAP_JS, GUARD)
                    steps += 1
                    if o.get('tucked'): tucked_n += 1
                    if o.get('guide') and not o.get('tucked') and o.get('inside') is False: outside += 1
                    hits += o.get('hits', [])
                    y += 380
                    H = pg.evaluate('() => document.documentElement.scrollHeight')
                res['runs'].append({'route': r, 'w': w, 'reduce': reduce, 'errors': errs, 'overflow': ov['sw'] - ov['cw'],
                                    'hits': hits[:8], 'hit_count': len(hits), 'steps': steps, 'tucked_steps': tucked_n, 'outside': outside})
                pg.close()
            c.close()

    # ---------- alur pemesanan end-to-end ----------
    for w in (390, 1366):
        for reduce in (False, True):
            c = ctx_for(b, w, reduce)
            pg = c.new_page()
            errs = []
            attach(pg, errs)
            log = {'w': w, 'reduce': reduce}
            tag = f"{w}{'-rm' if reduce else ''}"
            # filter di daftar kamar
            pg.goto(BASE + '/kamar', wait_until='networkidle')
            wait_guide(pg)
            if w < 800:
                pg.click('.filter-toggle')
            n0 = pg.locator('.results .room-card').count()
            pg.click('.chip:has-text("King")')
            pg.wait_for_timeout(900)
            n1 = pg.locator('.results .room-card').count()
            log['filter'] = [n0, n1]
            if w == 390 and not reduce:
                pg.click('.chip:has-text("Sarapan")')
                pg.wait_for_timeout(900)
                pg.evaluate('window.scrollTo(0, 0)')
                pg.wait_for_timeout(1500)
                pg.screenshot(path=f'{OUT}/kamar-filter-390.png')
            # favorit
            pg.locator('.results .fav').first.click()
            pg.wait_for_timeout(400)
            log['fav_toast'] = pg.locator('.toast').count()
            # mulai pesan
            pg.goto(BASE + '/pesan', wait_until='networkidle')
            wait_guide(pg)
            pg.wait_for_timeout(800)
            pg.click('button:has-text("Lanjut ke data tamu")')
            pg.wait_for_timeout(300)
            log['step1_err_room'] = pg.locator('#p-room-err').count()
            log['step1_focus'] = pg.evaluate('document.activeElement && document.activeElement.id')
            ok = False
            for slug in ['kamar-kabut', 'twin-kebun-apel', 'deluxe-lereng', 'loteng-bintang', 'pondok-sungai', 'suite-keluarga']:
                pg.check(f'#room-{slug}', force=True)
                for off in range(10, 60, 3):
                    d0 = pg.evaluate(f"(() => {{ const d = new Date(); d.setDate(d.getDate() + {off}); return d.toISOString().slice(0,10) }})()")
                    d1 = pg.evaluate(f"(() => {{ const d = new Date(); d.setDate(d.getDate() + {off + 2}); return d.toISOString().slice(0,10) }})()")
                    pg.fill('#p-in', d0)
                    pg.fill('#p-out', d1)
                    pg.click('button:has-text("Lanjut ke data tamu")')
                    pg.wait_for_timeout(500)
                    if pg.locator('#g-name').count():
                        ok = True
                        log['room'] = slug
                        log['dates'] = [d0, d1]
                        break
                if ok:
                    break
            log['step2'] = ok
            if ok:
                pg.wait_for_timeout(700)
                log['step2_focus'] = pg.evaluate('document.activeElement && document.activeElement.className')
                pg.click('button:has-text("Lanjut ke ringkasan")')
                pg.wait_for_timeout(400)
                log['step2_errs'] = pg.locator('.panel .err').count()
                log['step2_err_focus'] = pg.evaluate('document.activeElement && document.activeElement.id')
                if w == 390 and not reduce:
                    pg.wait_for_timeout(600)
                    pg.screenshot(path=f'{OUT}/pesan-langkah2-galat-390.png')
                pg.fill('#g-name', 'Budi Contoh')
                pg.fill('#g-email', 'budi@contoh.com')
                pg.fill('#g-phone', '0812 3456 7890')
                pg.select_option('#g-arrival', '16.00–18.00')
                pg.click('button:has-text("Lanjut ke ringkasan")')
                pg.wait_for_timeout(700)
                log['step3'] = pg.locator('button:has-text("Konfirmasi demo")').count() == 1
                total = pg.locator('.summary .price-total dd').inner_text() if pg.locator('.summary .price-total dd').count() else None
                log['total'] = total
                pg.click('button:has-text("Konfirmasi demo")')
                pg.wait_for_timeout(300)
                log['agree_err'] = pg.locator('#agree-err').count()
                pg.check('#agree')
                pg.click('button:has-text("Konfirmasi demo")')
                pg.wait_for_selector('.success', timeout=4000)
                pg.wait_for_timeout(1800)
                log['success'] = True
                log['code'] = pg.locator('.success .code').inner_text()
                log['guide_pose'] = pg.evaluate("(() => { const i = document.querySelector('.guide-bob img'); return i && i.getAttribute('src') })()")
                log['bubble'] = pg.evaluate("(() => { const b = document.querySelector('.guide-bubble'); return b ? b.innerText.slice(0, 60) : null })()")
                log['success_overlap'] = pg.evaluate(OVERLAP_JS, GUARD)
                if not reduce:
                    pg.screenshot(path=f'{OUT}/sukses-{w}.png')
                pg.click('a:has-text("Lihat Pesanan saya")')
                pg.wait_for_timeout(1200)
                log['pesanan_items'] = pg.locator('.booking-item').count()
                log['pesanan_has_code'] = log['code'] in pg.inner_text('main')
                pg.reload(wait_until='networkidle')
                pg.wait_for_timeout(600)
                log['pesanan_after_reload'] = pg.locator('.booking-item').count()
            log['errors'] = errs
            res['flow'].append(log)
            c.close()

    # ---------- tangkapan layar ----------
    c = ctx_for(b, 390)
    pg = c.new_page()
    pg.goto(BASE + '/', wait_until='networkidle')
    try:
        pg.wait_for_selector('.guide-bubble', timeout=7000)
        pg.wait_for_timeout(700)
    except Exception:
        res['errors'].append('no bubble on mobile home')
    res['home_mobile_bubble'] = pg.evaluate(OVERLAP_JS, GUARD)
    pg.screenshot(path=f'{OUT}/home-390-bubble.png')
    pg.goto(BASE + '/pesan?kamar=kamar-kabut', wait_until='networkidle')
    pg.wait_for_timeout(2600)
    pg.screenshot(path=f'{OUT}/pesan-langkah1-390.png')
    c.close()
    c = ctx_for(b, 1366)
    pg = c.new_page()
    pg.goto(BASE + '/', wait_until='networkidle')
    try:
        pg.wait_for_selector('.guide-bubble', timeout=7000)
        pg.wait_for_timeout(700)
    except Exception:
        res['errors'].append('no bubble on desktop home')
    pg.screenshot(path=f'{OUT}/home-1366.png')
    pg.goto(BASE + '/kamar/deluxe-lereng', wait_until='networkidle')
    pg.wait_for_timeout(2000)
    pg.screenshot(path=f'{OUT}/detail-1366.png', full_page=True)
    c.close()
    b.close()

json.dump(res, open(f'{OUT}/qa.json', 'w'), indent=1, ensure_ascii=False)
bad = [r for r in res['runs'] if r['errors'] or r['overflow'] > 0 or r['hit_count'] or r['outside']]
print('status', res['status'])
print('runs', len(res['runs']), 'bad', len(bad))
for r in bad[:20]:
    print(' BAD', r['route'], r['w'], 'rm' if r['reduce'] else '', 'ov', r['overflow'], 'hits', r['hit_count'], r['hits'][:3], 'out', r['outside'], r['errors'][:2])
for r in res['runs']:
    print(' ', r['route'], r['w'], 'rm' if r['reduce'] else '  ', 'tucked', f"{r['tucked_steps']}/{r['steps']}")
for f in res['flow']:
    print('flow', json.dumps({k: v for k, v in f.items() if k != 'success_overlap'}, ensure_ascii=False))
    print('   success_overlap', f.get('success_overlap'))
print('home_mobile_bubble', res.get('home_mobile_bubble'))
print('errors', res['errors'])
