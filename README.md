# 28 — SouqStyle Fashion (Premium)

Riyadh ki modest luxury fashion website: abayas, kaftans, jalabiya, modest
dresses, evening gown, silk hijab aur mardon ke liye thobe. Qeematein demo
hain, SAR (Saudi Riyal) mein.

## Khaas cheezein
- Pinned scroll-zoom hero asal desert abaya tasveer ke sath, Arabic touch
  (Amiri font, Arabic alfaaz), English UI, ek hi gold accent rang
- Mixed typography: Marcellus display + Cormorant italic + Inter
- Outfit builder: product chuno, size (XS–XXL, hijab One Size), colour
  swatches, quantity stepper, live qeemat aur free-delivery hint
- Collection rail: drag + arrows, category filters, card par click se
  builder mein load, Quick add
- Cart drawer: quantity steppers, remove, subtotal, delivery
  (SAR 500+ par free, warna SAR 35), live total, badge aur toast
- Order WhatsApp 923012481127 par poori tafseel ke sath jata hai
- Private fitting booking form live summary ke sath, WhatsApp request
- Marquee strip, sticky nav (scroll par shrink/blur), bara footer,
  email aibcsuleman2105@gmail.com, demo price label har jagah
- Mobile responsive, reduced-motion support, asal tasveerein assets/ mein
  compress ki hui, emoji bilkul nahi

## Files
- `index.html` — page ka structure
- `styles.css` — luxury design (ivory base, gehra brown, gold accent, arch shapes)
- `app.js` — products, builder, rail, cart, fitting, hero zoom
- `assets/` — asal fashion tasveerein (image-search se, preflight download)

## Test
`node --check app.js`, local server par index/css/js/assets HTTP 200,
jsdom flow test: size/colour badalna, cart total aur delivery check.
