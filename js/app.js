/* Qirat demo storefront — vanilla JS. Bilingual (EN / AR + RTL), reads data from js/data.js or the admin overrides. */
(function () {
  'use strict';
  var D = window.QIRAT_DEFAULTS, KEY = 'qirat_state_v1', BAG = 'qirat_bag_v1';
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.products) return s; } catch (e) {} return clone(D); }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { alert('Browser storage is full. Use smaller images.'); } }

  var qs = new URLSearchParams(location.search);
  var lang = qs.get('lang') || (function () { try { return localStorage.getItem('qirat_lang'); } catch (e) {} })() || 'en';
  if (lang !== 'en' && lang !== 'ar') lang = 'en';
  try { localStorage.setItem('qirat_lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  var T = {
    en: {
      hero_new: 'New in', hero_new_d: 'Fresh pieces this week', hero_rings_d: 'Solitaires, bands & stacks', hero_br_d: 'Mesh, rope & slider styles', hero_bg_d: 'Engraved, pavé & open cuffs', hero_ch_d: 'Fine chains & stations', hero_bridal: 'Bridal', hero_bridal_d: 'For the big day',
      f_title: 'Filters', f_cat: 'Category', f_karat: 'Karat', f_style: 'Style', f_price: 'Price range (est.)', p1: 'Under 30,000', p2: '30,000 – 60,000', p3: '60,000 – 100,000', p4: 'Over 100,000', reset: 'Reset filters', promo_t: 'Wedding & bridal', promo_d: 'Bands, solitaires and eternity rings', promo_cta: 'Explore',
      brand: 'Qirat', tagline: 'Fine gold jewellery', nav_home: 'Home', nav_shop: 'Shop', nav_auth: 'Authenticity', nav_about: 'Workshop', nav_visit: 'Visit', bag: 'Reservation', lang_other: 'عربي',
      tick_label: 'Gold today', k18: '18K', k21: '21K', k24: '24K', per_g: '/g', tick_note: 'Demo rates · excl. making, hallmark & tax', updated: 'Updated', egp: 'EGP', g: 'g',
      hero_eyebrow: 'Fine gold · reserved on WhatsApp', hero_h1: 'Gold, <em>weighed</em> in front of you.',
      hero_sub: 'Hallmarked 18K and 21K jewellery, priced by the gram at today’s rate. Choose online, reserve on WhatsApp, then see and weigh it in the showroom.',
      cta_shop: 'Shop the collection', cta_how: 'How reservation works',
      trust1_t: 'Hallmarked & itemised', trust1_d: 'Karat stamp, weight and making charge on every invoice.',
      trust2_t: 'Today’s gold rate', trust2_d: 'A clear price: grams × rate + making charge.',
      trust3_t: 'Reserve on WhatsApp', trust3_d: 'No online payment. Pay and collect in the showroom.',
      cats_eyebrow: 'Categories', cats_h: 'Shop by category', type_rings: 'Rings', type_bracelets: 'Bracelets', type_bangles: 'Bangles', type_chains: 'Chains', all: 'All',
      feat_eyebrow: 'Selected', feat_h: 'Featured pieces', view_all: 'View all', est: 'Est.', reserve: 'Reserve', details: 'Details',
      calc_eyebrow: 'Price estimator', calc_h: 'What is a piece worth today?', calc_p: 'Enter the weight and karat. We use the rate in the bar above, so you always know what to expect before you walk in.',
      weight: 'Weight (g)', karat: 'Karat', making_g: 'Making charge (EGP per g)', gold_val: 'Gold value', making: 'Making charge', total_est: 'Estimated total',
      calc_note: 'Excludes hallmark fee and taxes. The final price is confirmed in the showroom.',
      edit_eyebrow: 'Everyday & bridal', edit_h: 'Pieces made to be worn, not kept in a drawer.',
      edit_p1: 'From slim stacking rings to wide engraved bangles, every piece is chosen for how it feels on the hand and how it ages.',
      edit_p2: 'Wedding bands, solitaires and heritage 21K designs are all available to see and try in the showroom.',
      auth_eyebrow: 'Authenticity', auth_h: 'Know exactly what you are buying.',
      auth_p: 'Every piece comes with a certificate you can check online: karat, weight, hallmark reference and invoice number.', auth_cta: 'Verify a piece',
      craft_eyebrow: 'The workshop', craft_h: 'Set by hand, checked under the loupe.',
      craft_p: 'Stones are set and every clasp is tested at the bench before a piece reaches the showroom. Resizing and repairs are handled by the same hands.',
      how_eyebrow: 'Reservation', how_h: 'How reservation works',
      s1_t: 'Choose', s1_d: 'Browse by weight and price and add pieces to your reservation.',
      s2_t: 'Send on WhatsApp', s2_d: 'Your list opens in a WhatsApp chat with our team, ready to send.',
      s3_t: 'Visit & weigh', s3_d: 'We hold the pieces. You see them, weigh them and pay in the showroom.',
      visit_eyebrow: 'Showrooms', visit_h: 'Visit us', directions: 'Directions', call: 'Call', hours: 'Hours',
      ftr_about: 'Fine 18K and 21K gold jewellery, reserved online and seen in the showroom.', ftr_explore: 'Explore', ftr_contact: 'Contact', ftr_demo: 'Demo website. Prices, weights and photos are placeholders.',
      shop_eyebrow: 'Catalogue', shop_h: 'The collection', search_ph: 'Search pieces…', sort_new: 'Featured', sort_low: 'Price: low to high', sort_high: 'Price: high to low', sort_w: 'Weight: light to heavy',
      showing: 'pieces', empty: 'No pieces match these filters.', tag_bridal: 'Bridal', tag_heritage: 'Heritage', tag_everyday: 'Everyday', all_karat: 'All karats', all_tags: 'All styles',
      pd_weight: 'Weight', pd_karat: 'Karat', pd_code: 'Piece code', pd_type: 'Category', pd_hall: 'Hallmark', pd_hall_v: 'Official hallmark', add: 'Add to reservation', ask: 'Ask about this piece',
      cert_t: 'Certificate included', cert_d: 'Verify this piece online with its code.', related: 'You may also like', notfound: 'Piece not found.', added: 'Added to your reservation',
      bag_h: 'Your reservation', bag_empty: 'Nothing here yet. Add pieces to reserve them.', f_name: 'Your name', f_phone: 'Phone', f_branch: 'Preferred showroom', f_date: 'Visit date', f_notes: 'Notes (optional)',
      send: 'Send on WhatsApp', wa_hello: 'Hello Qirat, I’d like to reserve these pieces:', wa_note: 'Prices are estimates at today’s gold rate.', need_name: 'Please enter your name.', wa_ask: 'Hello Qirat, I have a question about this piece:',
      au_h: 'Authenticity', au_p: 'A gold purchase is a long-term decision. Here is how we make it easy to trust, and how you can check any piece yourself.',
      verify_h: 'Verify a piece', verify_ph: 'Piece code, e.g. QRT-009', verify_btn: 'Verify', v_ok: 'Piece verified', v_no: 'No piece found with this code.', v_hall: 'Hallmark ref.', v_inv: 'Invoice no.', v_demo: 'Demo certificate data.',
      tips_h: 'Before you buy any gold',
      tip1_t: 'Check the karat stamp', tip1_d: '18K, 21K or 24K should be stamped and match what is written on the invoice.',
      tip2_t: 'Ask for an itemised invoice', tip2_d: 'Weight, karat, making charge and hallmark should be listed separately.',
      tip3_t: 'Weigh it in front of you', tip3_d: 'A trustworthy shop weighs the piece while you watch.',
      tip4_t: 'Do not rely on a stamp alone', tip4_d: 'Stamps can be copied, so keep the invoice and certificate for any future resale.'
    },
    ar: {
      hero_new: 'جديد', hero_new_d: 'قطع جديدة هذا الأسبوع', hero_rings_d: 'سوليتير ودبل وطقم', hero_br_d: 'شبك وجدائل وسحّاب', hero_bg_d: 'منقوشة ومرصّعة ومفتوحة', hero_ch_d: 'سلاسل رفيعة ونقاط', hero_bridal: 'عرايس', hero_bridal_d: 'ليوم العمر',
      f_title: 'الفلاتر', f_cat: 'الفئة', f_karat: 'العيار', f_style: 'النوع', f_price: 'السعر التقريبي', p1: 'أقل من 30,000', p2: '30,000 – 60,000', p3: '60,000 – 100,000', p4: 'أكثر من 100,000', reset: 'مسح الفلاتر', promo_t: 'دبل وعرايس', promo_d: 'دبل وسوليتير وخواتم إيترنيتي', promo_cta: 'استكشف',
      brand: 'قيراط', tagline: 'مجوهرات ذهب فاخرة', nav_home: 'الرئيسية', nav_shop: 'المتجر', nav_auth: 'ضمان الأصالة', nav_about: 'الورشة', nav_visit: 'زيارتنا', bag: 'الحجز', lang_other: 'English',
      tick_label: 'سعر الذهب اليوم', k18: 'عيار 18', k21: 'عيار 21', k24: 'عيار 24', per_g: '/جم', tick_note: 'أسعار تجريبية · بدون المصنعية والدمغة والضريبة', updated: 'آخر تحديث', egp: 'ج.م', g: 'جم',
      hero_eyebrow: 'ذهب فاخر · الحجز على واتساب', hero_h1: 'ذهب <em>يُوزن</em> أمامك.',
      hero_sub: 'مجوهرات عيار 18 و21 مدموغة، بسعر الجرام اليوم. اختر من الموقع، واحجز على واتساب، وشاهد القطعة وزنها في المعرض.',
      cta_shop: 'تسوّق المجموعة', cta_how: 'إزاي الحجز بيتم',
      trust1_t: 'مدموغ وبفاتورة مفصّلة', trust1_d: 'العيار والوزن والمصنعية مكتوبين في كل فاتورة.',
      trust2_t: 'بسعر الذهب اليوم', trust2_d: 'سعر واضح: الجرامات × سعر الجرام + المصنعية.',
      trust3_t: 'احجز على واتساب', trust3_d: 'من غير دفع أونلاين. تدفع وتستلم من المعرض.',
      cats_eyebrow: 'الفئات', cats_h: 'تسوّق حسب الفئة', type_rings: 'خواتم', type_bracelets: 'أساور', type_bangles: 'غوايش', type_chains: 'سلاسل', all: 'الكل',
      feat_eyebrow: 'مختارات', feat_h: 'قطع مميزة', view_all: 'عرض الكل', est: 'تقريبًا', reserve: 'احجز', details: 'التفاصيل',
      calc_eyebrow: 'حاسبة السعر', calc_h: 'بكام القطعة النهاردة؟', calc_p: 'اكتب الوزن والعيار وهنحسب بسعر الجرام الموجود في الشريط فوق، فتعرف التكلفة قبل ما تيجي المعرض.',
      weight: 'الوزن (جم)', karat: 'العيار', making_g: 'المصنعية (ج.م للجرام)', gold_val: 'قيمة الذهب', making: 'المصنعية', total_est: 'الإجمالي التقريبي',
      calc_note: 'بدون رسوم الدمغة والضريبة. السعر النهائي يتأكد في المعرض.',
      edit_eyebrow: 'للمناسبات واليومي', edit_h: 'قطع اتعملت عشان تتلبس مش تتحط في الدرج.',
      edit_p1: 'من الخواتم الرفيعة المتراصّة لحد الغوايش العريضة المنقوشة، كل قطعة بنختارها عشان شكلها على الإيد وعشان تعيش.',
      edit_p2: 'دبل الزفاف والسوليتير والتصاميم التراثية عيار 21 كلها متاحة للمعاينة والتجربة في المعرض.',
      auth_eyebrow: 'ضمان الأصالة', auth_h: 'اعرف بالظبط إنت بتشتري إيه.',
      auth_p: 'كل قطعة معاها شهادة تقدر تتأكد منها أونلاين: العيار والوزن ومرجع الدمغة ورقم الفاتورة.', auth_cta: 'تحقق من قطعة',
      craft_eyebrow: 'الورشة', craft_h: 'تترصّع باليد وتتفحص تحت العدسة.',
      craft_p: 'الأحجار بتتركّب وكل قفل بيتجرّب على الطاولة قبل ما القطعة توصل المعرض. والتوسيع والتصليح بيتعملوا بنفس الأيادي.',
      how_eyebrow: 'الحجز', how_h: 'الحجز بيتم إزاي',
      s1_t: 'اختار', s1_d: 'تصفح بالوزن والسعر وضيف القطع لقائمة الحجز.',
      s2_t: 'ابعت على واتساب', s2_d: 'القائمة بتتفتح في شات واتساب معانا جاهزة للإرسال.',
      s3_t: 'زور وزن', s3_d: 'بنحجزلك القطع. بتشوفها وتوزنها وتدفع في المعرض.',
      visit_eyebrow: 'المعارض', visit_h: 'زورونا', directions: 'الاتجاهات', call: 'اتصل', hours: 'المواعيد',
      ftr_about: 'مجوهرات ذهب عيار 18 و21، احجز أونلاين وشاهد القطعة في المعرض.', ftr_explore: 'استكشف', ftr_contact: 'تواصل', ftr_demo: 'موقع تجريبي. الأسعار والأوزان والصور للعرض فقط.',
      shop_eyebrow: 'الكتالوج', shop_h: 'المجموعة', search_ph: 'ابحث عن قطعة…', sort_new: 'المميزة', sort_low: 'السعر: من الأقل', sort_high: 'السعر: من الأعلى', sort_w: 'الوزن: من الأخف',
      showing: 'قطعة', empty: 'مفيش قطع مطابقة للفلاتر دي.', tag_bridal: 'عرايس', tag_heritage: 'تراثي', tag_everyday: 'يومي', all_karat: 'كل العيارات', all_tags: 'كل الأنواع',
      pd_weight: 'الوزن', pd_karat: 'العيار', pd_code: 'كود القطعة', pd_type: 'الفئة', pd_hall: 'الدمغة', pd_hall_v: 'دمغة رسمية', add: 'أضف للحجز', ask: 'اسأل عن القطعة',
      cert_t: 'شهادة مرفقة', cert_d: 'تقدر تتحقق من القطعة أونلاين بالكود بتاعها.', related: 'قد يعجبك أيضًا', notfound: 'القطعة غير موجودة.', added: 'تمت الإضافة لقائمة الحجز',
      bag_h: 'قائمة الحجز', bag_empty: 'القائمة فاضية. أضف قطع عشان تحجزها.', f_name: 'اسمك', f_phone: 'رقم التليفون', f_branch: 'المعرض المفضل', f_date: 'تاريخ الزيارة', f_notes: 'ملاحظات (اختياري)',
      send: 'ابعت على واتساب', wa_hello: 'أهلاً قيراط، عايز أحجز القطع دي:', wa_note: 'الأسعار تقديرية على سعر الذهب النهارده.', need_name: 'من فضلك اكتب اسمك.', wa_ask: 'أهلاً قيراط، عندي سؤال عن القطعة دي:',
      au_h: 'ضمان الأصالة', au_p: 'شراء الدهب قرار طويل المدى. هنا بنوضّح إزاي بنخلّي الثقة سهلة، وإزاي تتأكد من أي قطعة بنفسك.',
      verify_h: 'تحقق من قطعة', verify_ph: 'كود القطعة مثل QRT-009', verify_btn: 'تحقق', v_ok: 'تم التحقق من القطعة', v_no: 'مفيش قطعة بالكود ده.', v_hall: 'مرجع الدمغة', v_inv: 'رقم الفاتورة', v_demo: 'بيانات الشهادة تجريبية.',
      tips_h: 'قبل ما تشتري أي دهب',
      tip1_t: 'اتأكد من ختم العيار', tip1_d: 'عيار 18 أو 21 أو 24 لازم يكون مختوم ومطابق للمكتوب في الفاتورة.',
      tip2_t: 'اطلب فاتورة مفصّلة', tip2_d: 'الوزن والعيار والمصنعية والدمغة كل واحد لوحده في الفاتورة.',
      tip3_t: 'وزنها قدامك', tip3_d: 'المحل الأمين بيوزن القطعة وإنت واقف.',
      tip4_t: 'ماتعتمدش على الختم لوحده', tip4_d: 'الأختام ممكن تتقلّد، فاحتفظ بالفاتورة والشهادة لأي إعادة بيع.'
    }
  };
  function t(k) { var v = T[lang][k]; return v === undefined ? (T.en[k] === undefined ? k : T.en[k]) : v; }
  function tr(root) {
    (root || document).querySelectorAll('[data-i18n]').forEach(function (e) { e.textContent = t(e.getAttribute('data-i18n')); });
    (root || document).querySelectorAll('[data-i18n-html]').forEach(function (e) { e.innerHTML = t(e.getAttribute('data-i18n-html')); });
    (root || document).querySelectorAll('[data-i18n-ph]').forEach(function (e) { e.placeholder = t(e.getAttribute('data-i18n-ph')); });
  }

  /* ---------- helpers ---------- */
  function money(n) { return Math.round(n).toLocaleString('en-US') + ' ' + t('egp'); }
  function rate(k) { return Number(S.prices['k' + k]) || 0; }
  function priceOf(p) {
    var mk = p.making != null && p.making !== '' ? Number(p.making) : Number(S.makingDefault[p.type] || 200);
    var gold = p.weight * rate(p.karat), making = p.weight * mk;
    return { gold: gold, making: making, perG: mk, total: gold + making };
  }
  function imgSrc(x) { return /^(data:|https?:|assets\/)/.test(x) ? x : 'assets/' + x + '.jpg'; }
  function loc(p, f) { return (p[lang] && p[lang][f]) || (p.en && p.en[f]) || ''; }
  function branchName(b) { return lang === 'ar' ? (b.ar || b.en) : b.en; }
  function branchAddr(b) { return lang === 'ar' ? (b.addrAr || b.addrEn) : b.addrEn; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function waLink(text) { return 'https://wa.me/' + S.shop.whatsapp + '?text=' + encodeURIComponent(text); }
  function bagGet() { try { return JSON.parse(localStorage.getItem(BAG)) || []; } catch (e) { return []; } }
  function bagSet(b) { try { localStorage.setItem(BAG, JSON.stringify(b)); } catch (e) {} bagRender(); }
  function byCode(c) { return S.products.filter(function (p) { return p.code === c; })[0]; }
  function wmark(n) { return Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  var ICON = {
    hall: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    scale: '<svg viewBox="0 0 24 24"><path d="M12 4v16M6 20h12M5 8h14M5 8l-3 7a3.5 3.5 0 007 0zM19 8l-3 7a3.5 3.5 0 007 0z"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.2 14.1c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.1.1.6-.1 1.3z"/></svg>'
  };

  /* ---------- shell ---------- */
  var page = document.body.getAttribute('data-page') || 'home';
  function shell() {
    var p = S.prices;
    var ticker = '<div class="ticker"><div class="wrap"><span class="lbl">' + t('tick_label') + '</span>' +
      [24, 21, 18].map(function (k) { return '<span>' + t('k' + k) + ' <b>' + wmark(rate(k)) + '</b> ' + t('egp') + t('per_g') + '</span>'; }).join('<span class="sep">|</span>') +
      '<span class="note">' + t('updated') + ' ' + esc(p.updated) + ' · ' + t('tick_note') + '</span></div></div>';
    var nav = [['index.html', 'nav_home', 'home'], ['shop.html', 'nav_shop', 'shop'], ['authenticity.html', 'nav_auth', 'auth'], ['index.html#craft', 'nav_about', 'x1'], ['index.html#visit', 'nav_visit', 'x2']];
    var navHtml = nav.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === page ? ' class="on"' : '') + '>' + t(n[1]) + '</a>'; }).join('');
    var other = lang === 'ar' ? 'en' : 'ar';
    var header = '<header class="hdr"><div class="wrap">' +
      '<div><nav class="nav">' + navHtml + '</nav><button class="pill menu-btn" id="menuBtn" aria-label="Menu">☰</button></div>' +
      '<a class="logo" href="index.html"><span class="mark">Q</span><span><b>' + t('brand').toUpperCase() + '</b><small>' + t('tagline') + '</small></span></a>' +
      '<div class="acts"><button class="pill" id="langBtn">' + t('lang_other') + '</button><button class="pill" id="bagBtn"><span class="t">' + t('bag') + '</span><span class="n" id="bagN">0</span></button></div>' +
      '</div></header><div class="mm" id="mm">' + navHtml + '</div>';
    document.body.insertAdjacentHTML('afterbegin', ticker + header);
    var ig = S.shop.instagram ? '<a href="https://instagram.com/' + esc(S.shop.instagram) + '" target="_blank" rel="noopener">Instagram</a>' : '';
    var footer = '<footer class="ftr"><div class="wrap"><div class="cols">' +
      '<div><a class="logo" href="index.html"><span class="mark">Q</span><span><b>' + t('brand').toUpperCase() + '</b></span></a><p style="margin-top:16px;max-width:300px">' + t('ftr_about') + '</p></div>' +
      '<div><h4>' + t('ftr_explore') + '</h4><a href="shop.html">' + t('nav_shop') + '</a><a href="authenticity.html">' + t('nav_auth') + '</a><a href="index.html#craft">' + t('nav_about') + '</a><a href="index.html#visit">' + t('nav_visit') + '</a></div>' +
      '<div><h4>' + t('nav_shop') + '</h4>' + ['rings', 'bracelets', 'bangles', 'chains'].map(function (k) { return '<a href="shop.html?type=' + k + '">' + t('type_' + k) + '</a>'; }).join('') + '</div>' +
      '<div><h4>' + t('ftr_contact') + '</h4><a href="' + waLink('') + '" target="_blank" rel="noopener">WhatsApp</a><a href="tel:' + esc(S.shop.phone) + '" dir="ltr" style="text-align:start">' + esc(S.shop.phone) + '</a>' + ig + '<a href="admin.html">Admin (demo)</a></div>' +
      '</div><small class="c">© ' + new Date().getFullYear() + ' ' + t('brand') + ' · ' + t('ftr_demo') + '</small></div></footer>' +
      '<a class="wa" href="' + waLink('') + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICON.wa + '</a>' +
      '<div class="ov" id="ov"></div><aside class="drawer" id="drawer" aria-label="' + t('bag_h') + '"></aside>';
    document.body.insertAdjacentHTML('beforeend', footer);
    document.getElementById('langBtn').onclick = function () {
      try { localStorage.setItem('qirat_lang', other); } catch (e) {}
      qs.set('lang', other); location.search = qs.toString();
    };
    document.getElementById('menuBtn').onclick = function () { document.getElementById('mm').classList.toggle('on'); };
    document.getElementById('bagBtn').onclick = openBag;
    document.getElementById('ov').onclick = closeBag;
    bagRender();
  }

  /* ---------- reservation bag ---------- */
  function openBag() { document.getElementById('drawer').classList.add('on'); document.getElementById('ov').classList.add('on'); }
  function closeBag() { document.getElementById('drawer').classList.remove('on'); document.getElementById('ov').classList.remove('on'); }
  function addToBag(code) {
    var b = bagGet(), f = b.filter(function (i) { return i.c === code; })[0];
    if (f) f.q++; else b.push({ c: code, q: 1 });
    bagSet(b); openBag();
  }
  window.qAdd = addToBag;
  function bagRender() {
    var b = bagGet().filter(function (i) { return byCode(i.c); }), n = b.reduce(function (a, i) { return a + i.q; }, 0);
    var nEl = document.getElementById('bagN'); if (nEl) nEl.textContent = n;
    var d = document.getElementById('drawer'); if (!d) return;
    var total = 0;
    var items = b.map(function (i) {
      var p = byCode(i.c), pr = priceOf(p); total += pr.total * i.q;
      return '<div class="it"><img src="' + imgSrc(p.imgs[0]) + '" alt=""><div><b>' + esc(loc(p, 'name')) + '</b><span>' + wmark(p.weight) + ' ' + t('g') + ' · ' + t('k' + p.karat) + ' · ' + money(pr.total) + '</span>' +
        '<div class="qty"><button data-q="-1" data-c="' + p.code + '">−</button><span>' + i.q + '</span><button data-q="1" data-c="' + p.code + '">+</button></div></div>' +
        '<button class="x" data-rm="' + p.code + '" aria-label="Remove">×</button></div>';
    }).join('');
    var branches = S.branches.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(branchName(x)) + '</option>'; }).join('');
    d.innerHTML = '<header><h3>' + t('bag_h') + '</h3><button class="x" id="bagClose" aria-label="Close">×</button></header>' +
      '<div class="body">' + (b.length ? items : '<p class="empty">' + t('bag_empty') + '</p>') + '</div>' +
      (b.length ? '<footer><div class="sum"><span>' + t('total_est') + '</span><span>' + money(total) + '</span></div>' +
        '<div class="fld"><input id="bName" placeholder="' + t('f_name') + '"></div><div class="two"><div class="fld"><input id="bPhone" inputmode="tel" placeholder="' + t('f_phone') + '"></div><div class="fld"><input id="bDate" type="date" aria-label="' + t('f_date') + '"></div></div>' +
        '<div class="fld"><select id="bBranch" aria-label="' + t('f_branch') + '">' + branches + '</select></div><div class="fld"><input id="bNotes" placeholder="' + t('f_notes') + '"></div>' +
        '<button class="btn gold block" id="bSend">' + t('send') + '</button><p class="fine" style="margin-top:10px">' + t('wa_note') + '</p></footer>' : '');
    d.querySelector('#bagClose').onclick = closeBag;
    d.querySelectorAll('[data-q]').forEach(function (e) { e.onclick = function () { var bb = bagGet(), it = bb.filter(function (x) { return x.c === e.dataset.c; })[0]; it.q += Number(e.dataset.q); bagSet(bb.filter(function (x) { return x.q > 0; })); }; });
    d.querySelectorAll('[data-rm]').forEach(function (e) { e.onclick = function () { bagSet(bagGet().filter(function (x) { return x.c !== e.dataset.rm; })); }; });
    var send = d.querySelector('#bSend');
    if (send) send.onclick = function () {
      var name = d.querySelector('#bName').value.trim(); if (!name) { alert(t('need_name')); return; }
      var br = S.branches.filter(function (x) { return x.id === d.querySelector('#bBranch').value; })[0];
      var lines = [t('wa_hello'), ''];
      b.forEach(function (i, k) { var p = byCode(i.c); lines.push((k + 1) + ') ' + loc(p, 'name') + ' (' + p.code + ') ×' + i.q + ' — ' + wmark(p.weight) + ' ' + t('g') + ' · ' + t('k' + p.karat) + ' · ' + t('est') + ' ' + money(priceOf(p).total * i.q)); });
      lines.push('', t('total_est') + ': ' + money(total), t('wa_note'), '',
        t('f_name') + ': ' + name, t('f_phone') + ': ' + d.querySelector('#bPhone').value, t('f_branch') + ': ' + (br ? branchName(br) : ''), t('f_date') + ': ' + d.querySelector('#bDate').value);
      var nt = d.querySelector('#bNotes').value.trim(); if (nt) lines.push(t('f_notes') + ': ' + nt);
      window.open(waLink(lines.join('\n')), '_blank');
    };
  }

  /* ---------- cards ---------- */
  function card(p) {
    var pr = priceOf(p);
    return '<article class="card"><a class="ph" href="product.html?id=' + p.code + '">' +
      p.imgs.slice(0, 2).map(function (x) { return '<img loading="lazy" src="' + imgSrc(x) + '" alt="' + esc(loc(p, 'name')) + '">'; }).join('') + '</a>' +
      '<div class="cb"><div><h3><a href="product.html?id=' + p.code + '">' + esc(loc(p, 'name')) + '</a></h3><span class="sub">' + t('type_' + p.type) + ' · ' + t('k' + p.karat) + ' · ' + wmark(p.weight) + ' ' + t('g') + '</span><span class="price">' + t('est') + ' ' + money(pr.total) + '</span></div>' +
      '<button class="plus" aria-label="' + t('reserve') + '" title="' + t('reserve') + '" onclick="qAdd(\'' + p.code + '\')">+</button></div></article>';
  }

  /* ---------- pages ---------- */
  var PAGES = {
    home: function () {
      document.getElementById('heroWord').textContent = t('brand');
      var f = S.products.filter(function (p) { return p.featured; }).slice(0, 8);
      document.getElementById('featured').innerHTML = f.map(card).join('');
      var cats = { rings: 'ring-solitaire', bracelets: 'bracelet-mesh-clasp', bangles: 'bangles-ornate-green', chains: 'chains-tricolor' };
      document.getElementById('cats').innerHTML = Object.keys(cats).map(function (k) { return '<a class="cat" href="shop.html?type=' + k + '"><img loading="lazy" src="assets/' + cats[k] + '.jpg" alt=""><span>' + t('type_' + k) + '</span></a>'; }).join('');
      document.getElementById('branches').innerHTML = S.branches.map(function (b) {
        return '<div class="br"><h3>' + esc(branchName(b)) + '</h3><p>' + esc(branchAddr(b)) + '</p><p>' + t('hours') + ': ' + esc(b.hours) + '</p><div class="row">' +
          '<a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(branchAddr(b)) + '">' + t('directions') + '</a>' +
          (b.phone ? '<a class="btn sm ghost" dir="ltr" href="tel:' + esc(b.phone) + '">' + t('call') + '</a>' : '') + '</div></div>';
      }).join('');
      // estimator
      var w = document.getElementById('cW'), k = document.getElementById('cK'), m = document.getElementById('cM');
      function calc() {
        var g = Number(w.value) || 0, mk = Number(m.value) || 0, gold = g * rate(k.value);
        document.getElementById('cG').textContent = money(gold); document.getElementById('cMk').textContent = money(g * mk); document.getElementById('cT').textContent = money(gold + g * mk);
      }
      k.innerHTML = [18, 21, 24].map(function (x) { return '<option value="' + x + '"' + (x === 21 ? ' selected' : '') + '>' + t('k' + x) + '</option>'; }).join('');
      [w, k, m].forEach(function (e) { e.oninput = calc; }); calc();
    },
    shop: function () {
      var st = { type: qs.get('type') || 'all', karat: qs.get('karat') || 'all', tag: qs.get('tag') || 'all', price: qs.get('price') || 'all', q: qs.get('q') || '', sort: qs.get('sort') || 'new' };
      var types = ['all', 'rings', 'bracelets', 'bangles', 'chains'];
      var RANGES = { p1: [0, 30000], p2: [30000, 60000], p3: [60000, 100000], p4: [100000, 1e12] };
      function grp(title, name, opts) { return '<div class="fg"><h4>' + title + '</h4>' + opts.map(function (o) { return '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (st[name] === o[0] ? ' checked' : '') + '>' + o[1] + '</label>'; }).join('') + '</div>'; }
      document.getElementById('side').innerHTML = '<div class="fg"><input id="fQ" type="search" placeholder="' + t('search_ph') + '" value="' + esc(st.q) + '"></div>' +
        grp(t('f_cat'), 'type', types.map(function (k) { return [k, k === 'all' ? t('all') : t('type_' + k)]; })) +
        grp(t('f_karat'), 'karat', [['all', t('all_karat')], ['18', t('k18')], ['21', t('k21')]]) +
        grp(t('f_style'), 'tag', [['all', t('all_tags')], ['bridal', t('tag_bridal')], ['heritage', t('tag_heritage')], ['everyday', t('tag_everyday')]]) +
        grp(t('f_price'), 'price', [['all', t('all')], ['p1', t('p1')], ['p2', t('p2')], ['p3', t('p3')], ['p4', t('p4')]]) +
        '<button class="btn sm ghost" id="fReset">' + t('reset') + '</button>';
      document.getElementById('types').innerHTML = types.map(function (k) { return '<button class="chip" data-t="' + k + '">' + (k === 'all' ? t('all') : t('type_' + k)) + '</button>'; }).join('');
      var elS = document.getElementById('fSort'); elS.innerHTML = [['new', 'sort_new'], ['low', 'sort_low'], ['high', 'sort_high'], ['w', 'sort_w']].map(function (x) { return '<option value="' + x[0] + '">' + t(x[1]) + '</option>'; }).join(''); elS.value = st.sort;
      document.getElementById('fBtn').textContent = t('f_title');
      document.getElementById('fBtn').onclick = function () { document.getElementById('side').classList.toggle('open'); };
      function run() {
        st.q = document.getElementById('fQ').value.trim().toLowerCase(); st.sort = elS.value;
        ['type', 'karat', 'tag', 'price'].forEach(function (n) { var c = document.querySelector('#side input[name=' + n + ']:checked'); if (c) st[n] = c.value; });
        document.querySelectorAll('#types .chip').forEach(function (c) { c.classList.toggle('on', c.dataset.t === st.type); });
        var l = S.products.filter(function (p) {
          var pt = priceOf(p).total, r = RANGES[st.price];
          return (st.type === 'all' || p.type === st.type) && (st.karat === 'all' || String(p.karat) === st.karat) && (st.tag === 'all' || (p.tags || []).indexOf(st.tag) > -1) && (!r || (pt >= r[0] && pt < r[1])) &&
            (!st.q || (loc(p, 'name') + ' ' + (p.en ? p.en.name : '') + ' ' + p.code).toLowerCase().indexOf(st.q) > -1);
        });
        if (st.sort === 'low') l.sort(function (a, b) { return priceOf(a).total - priceOf(b).total; });
        if (st.sort === 'high') l.sort(function (a, b) { return priceOf(b).total - priceOf(a).total; });
        if (st.sort === 'w') l.sort(function (a, b) { return a.weight - b.weight; });
        document.getElementById('count').textContent = l.length + ' ' + t('showing');
        var cards = l.map(card);
        if (l.length > 6 && st.tag === 'all') cards.splice(5, 0, '<a class="promo" href="shop.html?tag=bridal"><img loading="lazy" src="assets/wedding-bands-veil.jpg" alt=""><div><h3>' + t('promo_t') + '</h3><p>' + t('promo_d') + '</p><span class="link" style="color:#fff;border-color:#fff">' + t('promo_cta') + '</span></div></a>');
        document.getElementById('grid').innerHTML = cards.length ? cards.join('') : '<p class="empty" style="grid-column:1/-1">' + t('empty') + '</p>';
        var u = new URLSearchParams(); u.set('lang', lang);
        ['type', 'karat', 'tag', 'price', 'sort'].forEach(function (k) { if (st[k] !== 'all' && st[k] !== 'new') u.set(k, st[k]); }); if (st.q) u.set('q', st.q);
        history.replaceState(null, '', '?' + u.toString());
      }
      document.querySelectorAll('#types .chip').forEach(function (c) { c.onclick = function () { var r = document.querySelector('#side input[name=type][value=' + c.dataset.t + ']'); r.checked = true; run(); }; });
      document.getElementById('side').addEventListener('input', run); elS.oninput = run;
      document.getElementById('fReset').onclick = function () { document.getElementById('fQ').value = ''; ['type', 'karat', 'tag', 'price'].forEach(function (n) { document.querySelector('#side input[name=' + n + '][value=all]').checked = true; }); run(); };
      run();
    },
    product: function () {
      var p = byCode(qs.get('id') || '') || null, root = document.getElementById('pd');
      if (!p) { root.innerHTML = '<p class="empty">' + t('notfound') + '</p>'; return; }
      var pr = priceOf(p); document.title = loc(p, 'name') + ' — ' + t('brand');
      root.innerHTML = '<div class="pd"><div class="gal"><div class="main"><img id="mainImg" src="' + imgSrc(p.imgs[0]) + '" alt="' + esc(loc(p, 'name')) + '"></div>' +
        (p.imgs.length > 1 ? '<div class="thumbs">' + p.imgs.map(function (x, i) { return '<button class="' + (i ? '' : 'on') + '" data-i="' + i + '"><img src="' + imgSrc(x) + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>' +
        '<div><p class="eyebrow">' + t('type_' + p.type) + ' · ' + t('k' + p.karat) + '</p><h1>' + esc(loc(p, 'name')) + '</h1><p class="d">' + esc(loc(p, 'desc')) + '</p>' +
        '<table class="spec"><tr><td>' + t('pd_weight') + '</td><td>' + wmark(p.weight) + ' ' + t('g') + '</td></tr><tr><td>' + t('pd_karat') + '</td><td>' + t('k' + p.karat) + '</td></tr>' +
        '<tr><td>' + t('pd_type') + '</td><td>' + t('type_' + p.type) + '</td></tr><tr><td>' + t('pd_hall') + '</td><td>' + t('pd_hall_v') + '</td></tr><tr><td>' + t('pd_code') + '</td><td dir="ltr">' + p.code + '</td></tr></table>' +
        '<div class="est"><div class="l"><span>' + t('gold_val') + ' (' + wmark(p.weight) + ' × ' + wmark(rate(p.karat)) + ')</span><span>' + money(pr.gold) + '</span></div>' +
        '<div class="l"><span>' + t('making') + ' (' + wmark(pr.perG) + t('per_g') + ')</span><span>' + money(pr.making) + '</span></div><div class="tot"><span>' + t('total_est') + '</span><span>' + money(pr.total) + '</span></div></div>' +
        '<div class="row"><button class="btn gold" style="flex:1" onclick="qAdd(\'' + p.code + '\')">' + t('add') + '</button><a class="btn ghost" target="_blank" rel="noopener" href="' + waLink(t('wa_ask') + '\n' + loc(p, 'name') + ' (' + p.code + ')') + '">' + t('ask') + '</a></div>' +
        '<div class="cert">' + ICON.hall + '<div><b style="color:var(--ink);font-weight:500">' + t('cert_t') + '</b><br>' + t('cert_d') + ' <a class="link" style="font-size:13px" href="authenticity.html?code=' + p.code + '">' + t('auth_cta') + '</a></div></div><p class="fine" style="margin-top:14px">' + t('calc_note') + '</p></div></div>';
      root.querySelectorAll('.thumbs button').forEach(function (b) { b.onclick = function () { document.getElementById('mainImg').src = imgSrc(p.imgs[b.dataset.i]); root.querySelectorAll('.thumbs button').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
      var rel = S.products.filter(function (x) { return x.type === p.type && x.code !== p.code; }).slice(0, 4);
      document.getElementById('related').innerHTML = rel.map(card).join('');
    },
    auth: function () {
      function show(code) {
        var p = byCode(code.trim().toUpperCase()), out = document.getElementById('vOut');
        if (!p) { out.innerHTML = '<p class="empty" style="padding:24px 0;text-align:start">' + t('v_no') + '</p>'; return; }
        var n = Number(p.code.replace(/\D/g, ''));
        out.innerHTML = '<div class="cert-card"><img src="' + imgSrc(p.imgs[0]) + '" alt=""><div><div class="ok">✓ ' + t('v_ok') + '</div><h3 style="font-size:30px">' + esc(loc(p, 'name')) + '</h3>' +
          '<table class="spec" style="margin:12px 0 6px"><tr><td>' + t('pd_code') + '</td><td dir="ltr">' + p.code + '</td></tr><tr><td>' + t('pd_karat') + '</td><td>' + t('k' + p.karat) + '</td></tr><tr><td>' + t('pd_weight') + '</td><td>' + wmark(p.weight) + ' ' + t('g') + '</td></tr>' +
          '<tr><td>' + t('v_hall') + '</td><td dir="ltr">HM-' + (7400 + n * 13) + '</td></tr><tr><td>' + t('v_inv') + '</td><td dir="ltr">INV-2026-' + (1000 + n * 7) + '</td></tr></table><p class="fine">' + t('v_demo') + '</p></div></div>';
      }
      document.getElementById('vBtn').onclick = function () { show(document.getElementById('vIn').value); };
      document.getElementById('vIn').onkeydown = function (e) { if (e.key === 'Enter') show(this.value); };
      var c = qs.get('code'); if (c) { document.getElementById('vIn').value = c; show(c); }
      document.getElementById('codes').innerHTML = S.products.slice(0, 6).map(function (p) { return '<button class="chip" data-c="' + p.code + '" dir="ltr">' + p.code + '</button>'; }).join('');
      document.querySelectorAll('#codes .chip').forEach(function (b) { b.onclick = function () { document.getElementById('vIn').value = b.dataset.c; show(b.dataset.c); }; });
    }
  };

  window.Q = { get S() { return S; }, set S(v) { S = v; }, save: save, clone: clone, D: D, lang: lang, imgSrc: imgSrc, money: money, priceOf: priceOf, KEY: KEY };
  if (page !== 'admin') shell();
  tr();
  if (PAGES[page]) PAGES[page]();
})();
