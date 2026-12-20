/* Demo admin: edits are stored in this browser (localStorage). In production this becomes a protected dashboard (e.g. Laravel + database). */
(function () {
  var S = Q.S, ASSETS = ['bangle-honeycomb','bracelet-mesh-clasp','bracelet-rope-clasp','ring-solitaire','bangles-ornate-green','bangle-baguette','chains-tricolor','bracelet-rope-braid','bracelet-pearl-slider','ring-snake-angle','ring-snake-top','wedding-bands-veil','wedding-rings-box','ring-baguette','ring-eternity','rings-eternity-solitaire','wedding-bands-crystal','bangle-tricolor-beads-a','bangle-tricolor-beads-b','bangles-cross','bracelet-slider','bangle-bamboo-box'];
  var TYPES = ['rings', 'bracelets', 'bangles', 'chains'], tab = 'rates', edit = null;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inp(id, label, val, type, extra) { return '<div class="fld"><label>' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val) + '" ' + (extra || '') + '></div>'; }
  function toast(m) { var e = document.createElement('div'); e.textContent = m; e.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#171717;color:#fff;padding:12px 20px;z-index:99'; document.body.appendChild(e); setTimeout(function () { e.remove(); }, 1800); }
  var TABS = [['rates', 'Gold rates'], ['products', 'Pieces'], ['branches', 'Showrooms'], ['shop', 'Shop details'], ['data', 'Backup / reset']];
  function tabs() { $('#tabs').innerHTML = TABS.map(function (t) { return '<button class="' + (t[0] === tab ? 'on' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join(''); document.querySelectorAll('#tabs button').forEach(function (b) { b.onclick = function () { tab = b.dataset.t; edit = null; render(); }; }); }
  function render() { tabs(); S = Q.S; R[tab](); }
  var warn = '<div class="warn"><b>Demo admin.</b> No login here, and changes are saved only in this browser. In the real project this is a protected dashboard backed by a database, so the shop owner can update rates and pieces from any device.</div>';

  var R = {
    rates: function () {
      var p = S.prices, m = S.makingDefault;
      $('#pane').innerHTML = warn + '<h2 style="font-size:40px;margin-bottom:6px">Gold rates</h2><p class="fine" style="margin-bottom:20px">EGP per gram, excluding making charge, hallmark and tax. Every price on the site updates from these numbers.</p>' +
        '<div class="box"><div class="four">' + inp('k24', '24K', p.k24, 'number') + inp('k21', '21K', p.k21, 'number') + inp('k18', '18K', p.k18, 'number') + inp('upd', 'Updated on', p.updated, 'date') + '</div>' +
        '<h3 style="font-size:26px;margin:10px 0 12px">Default making charge (EGP per gram)</h3><div class="four">' + TYPES.map(function (t) { return inp('m_' + t, t, m[t], 'number'); }).join('') + '</div>' +
        '<button class="btn" id="sv">Save rates</button></div>';
      $('#sv').onclick = function () {
        S.prices = { k24: +$('#k24').value, k21: +$('#k21').value, k18: +$('#k18').value, updated: $('#upd').value };
        TYPES.forEach(function (t) { S.makingDefault[t] = +$('#m_' + t).value; }); Q.save(); toast('Saved');
      };
    },
    products: function () {
      if (edit) return form();
      $('#pane').innerHTML = warn + '<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:14px"><h2 style="font-size:40px">Pieces (' + S.products.length + ')</h2><button class="btn" id="add">+ Add piece</button></div><div style="overflow:auto"><table class="t"><thead><tr><th></th><th>Code</th><th>Name</th><th>Type</th><th>Karat</th><th>Weight</th><th>Est. price</th><th></th></tr></thead><tbody>' +
        S.products.map(function (p, i) { return '<tr><td><img src="' + Q.imgSrc(p.imgs[0]) + '" alt=""></td><td>' + esc(p.code) + '</td><td>' + esc(p.en.name) + '<br><small>' + esc(p.ar && p.ar.name) + '</small></td><td>' + p.type + '</td><td>' + p.karat + 'K</td><td>' + p.weight + ' g</td><td>' + Q.money(Q.priceOf(p).total) + '</td><td style="white-space:nowrap"><button class="btn sm ghost" data-e="' + i + '">Edit</button> <button class="btn sm ghost" data-d="' + i + '">Delete</button></td></tr>'; }).join('') + '</tbody></table></div>';
      $('#add').onclick = function () { var n = S.products.reduce(function (a, p) { return Math.max(a, +p.code.replace(/\D/g, '') || 0); }, 0) + 1; edit = { i: -1, p: { code: 'QRT-' + String(n).padStart(3, '0'), type: 'rings', karat: 21, weight: 5, imgs: [ASSETS[0]], tags: [], featured: 0, en: { name: '', desc: '' }, ar: { name: '', desc: '' } } }; render(); };
      document.querySelectorAll('[data-e]').forEach(function (b) { b.onclick = function () { edit = { i: +b.dataset.e, p: Q.clone(S.products[+b.dataset.e]) }; render(); }; });
      document.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { if (confirm('Delete this piece?')) { S.products.splice(+b.dataset.d, 1); Q.save(); render(); } }; });
    },
    branches: function () {
      $('#pane').innerHTML = warn + '<h2 style="font-size:40px;margin-bottom:14px">Showrooms</h2>' + S.branches.map(function (b, i) {
        return '<div class="box" style="margin-bottom:14px"><div class="two">' + inp('be' + i, 'Name (EN)', b.en) + inp('ba' + i, 'Name (AR)', b.ar) + inp('ae' + i, 'Address (EN)', b.addrEn) + inp('aa' + i, 'Address (AR)', b.addrAr) + inp('bh' + i, 'Hours', b.hours) + inp('bp' + i, 'Phone', b.phone) + '</div><button class="btn sm ghost" data-x="' + i + '">Remove</button></div>';
      }).join('') + '<div class="row"><button class="btn ghost" id="bn">+ Add showroom</button><button class="btn" id="bs">Save showrooms</button></div>';
      function grab() { S.branches = S.branches.map(function (b, i) { return { id: b.id, en: $('#be' + i).value, ar: $('#ba' + i).value, addrEn: $('#ae' + i).value, addrAr: $('#aa' + i).value, hours: $('#bh' + i).value, phone: $('#bp' + i).value }; }); }
      $('#bs').onclick = function () { grab(); Q.save(); toast('Saved'); };
      $('#bn').onclick = function () { grab(); S.branches.push({ id: 'b' + Date.now(), en: 'New showroom', ar: 'معرض جديد', addrEn: '', addrAr: '', hours: '', phone: '' }); render(); };
      document.querySelectorAll('[data-x]').forEach(function (b) { b.onclick = function () { grab(); S.branches.splice(+b.dataset.x, 1); render(); }; });
    },
    shop: function () {
      var s = S.shop;
      $('#pane').innerHTML = warn + '<h2 style="font-size:40px;margin-bottom:14px">Shop details</h2><div class="box"><div class="two">' + inp('sn', 'Shop name (EN)', s.name) + inp('sa', 'Shop name (AR)', s.nameAr) +
        inp('sw', 'WhatsApp number (international, no + or spaces)', s.whatsapp) + inp('sp', 'Phone shown on site', s.phone) + inp('si', 'Instagram username', s.instagram) + inp('se', 'Email', s.email) + '</div><button class="btn" id="ss">Save</button></div>';
      $('#ss').onclick = function () { S.shop = { name: $('#sn').value, nameAr: $('#sa').value, whatsapp: $('#sw').value.replace(/\D/g, ''), phone: $('#sp').value, instagram: $('#si').value, email: $('#se').value }; Q.save(); toast('Saved'); };
    },
    data: function () {
      $('#pane').innerHTML = warn + '<h2 style="font-size:40px;margin-bottom:14px">Backup / reset</h2><div class="box"><div class="row"><button class="btn" id="ex">Export JSON</button><label class="btn ghost" style="cursor:pointer">Import JSON<input id="im" type="file" accept=".json" hidden></label><button class="btn ghost" id="rs">Reset to demo data</button></div><p class="fine" style="margin-top:14px">Export gives you a file with all rates, pieces and showrooms. Import restores it in any browser.</p></div>';
      $('#ex').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' })); a.download = 'qirat-data.json'; a.click(); };
      $('#im').onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { var d = JSON.parse(r.result); if (!d.products) throw 0; Q.S = d; Q.save(); toast('Imported'); render(); } catch (e) { alert('Invalid file'); } }; r.readAsText(f); };
      $('#rs').onclick = function () { if (confirm('Reset everything to the demo data?')) { localStorage.removeItem(Q.KEY); localStorage.removeItem('qirat_bag_v1'); location.reload(); } };
    }
  };

  function form() {
    var p = edit.p;
    var opt = function (arr, v) { return arr.map(function (x) { return '<option' + (x == v ? ' selected' : '') + '>' + x + '</option>'; }).join(''); };
    var imgSel = function (id, v) { var builtin = ASSETS.indexOf(v) > -1; return '<select id="' + id + '"><option value="">(none)</option>' + ASSETS.map(function (a) { return '<option' + (a === v ? ' selected' : '') + '>' + a + '</option>'; }).join('') + (builtin || !v ? '' : '<option selected value="' + esc(v) + '">(uploaded image)</option>') + '</select>'; };
    $('#pane').innerHTML = '<h2 style="font-size:40px;margin-bottom:14px">' + (edit.i < 0 ? 'Add piece' : 'Edit ' + esc(p.code)) + '</h2><div class="box"><div class="four">' + inp('fc', 'Code', p.code) +
      '<div class="fld"><label>Category</label><select id="ft">' + opt(TYPES, p.type) + '</select></div><div class="fld"><label>Karat</label><select id="fk">' + opt([18, 21, 24], p.karat) + '</select></div>' + inp('fw', 'Weight (g)', p.weight, 'number', 'step="0.01"') + '</div>' +
      '<div class="two">' + inp('fm', 'Making charge EGP/g (empty = default)', p.making == null ? '' : p.making, 'number') + '<div class="fld"><label>Tags</label><div class="row" style="padding-top:10px">' + ['bridal', 'heritage', 'everyday'].map(function (t) { return '<label style="display:flex;gap:6px;align-items:center;text-transform:none;letter-spacing:0"><input type="checkbox" style="width:auto" data-tag="' + t + '"' + ((p.tags || []).indexOf(t) > -1 ? ' checked' : '') + '>' + t + '</label>'; }).join('') + '<label style="display:flex;gap:6px;align-items:center;text-transform:none;letter-spacing:0"><input type="checkbox" style="width:auto" id="ff"' + (p.featured ? ' checked' : '') + '>featured on home</label></div></div></div>' +
      '<div class="two">' + inp('nE', 'Name (EN)', p.en.name) + inp('nA', 'Name (AR)', p.ar.name) + '<div class="fld"><label>Description (EN)</label><textarea id="dE" rows="3">' + esc(p.en.desc) + '</textarea></div><div class="fld"><label>Description (AR)</label><textarea id="dA" rows="3">' + esc(p.ar.desc) + '</textarea></div></div>' +
      '<div class="two"><div class="fld"><label>Main image (library)</label>' + imgSel('i1', p.imgs[0]) + '</div><div class="fld"><label>Or upload a photo</label><input type="file" id="up" accept="image/*"></div><div class="fld"><label>Second image (optional)</label>' + imgSel('i2', p.imgs[1] || '') + '</div></div>' +
      '<div class="row" style="margin-top:8px"><button class="btn" id="fs">Save piece</button><button class="btn ghost" id="fx">Cancel</button></div></div>';
    $('#fx').onclick = function () { edit = null; render(); };
    var uploaded = null;
    $('#up').onchange = function () {
      var f = this.files[0]; if (!f) return; var r = new FileReader();
      r.onload = function () { var im = new Image(); im.onload = function () { var s = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); uploaded = c.toDataURL('image/jpeg', .8); toast('Photo ready'); }; im.src = r.result; }; r.readAsDataURL(f);
    };
    $('#fs').onclick = function () {
      var code = $('#fc').value.trim().toUpperCase(); if (!code || !$('#nE').value.trim()) { alert('Code and English name are required.'); return; }
      if (S.products.some(function (x, i) { return x.code === code && i !== edit.i; })) { alert('This code already exists.'); return; }
      var imgs = [uploaded || $('#i1').value]; if ($('#i2').value) imgs.push($('#i2').value); if (!imgs[0]) { alert('Choose or upload a main image.'); return; }
      var tags = [].slice.call(document.querySelectorAll('[data-tag]')).filter(function (c) { return c.checked; }).map(function (c) { return c.dataset.tag; });
      var np = { code: code, type: $('#ft').value, karat: +$('#fk').value, weight: +$('#fw').value, imgs: imgs, tags: tags, featured: $('#ff').checked ? 1 : 0,
        en: { name: $('#nE').value.trim(), desc: $('#dE').value.trim() }, ar: { name: $('#nA').value.trim() || $('#nE').value.trim(), desc: $('#dA').value.trim() || $('#dE').value.trim() } };
      if ($('#fm').value !== '') np.making = +$('#fm').value;
      if (edit.i < 0) S.products.push(np); else S.products[edit.i] = np;
      Q.save(); edit = null; toast('Saved'); render();
    };
  }
  render();
})();
