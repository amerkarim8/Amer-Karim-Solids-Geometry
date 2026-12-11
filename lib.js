// Amer Karim Solids Geometry - volume and surface area of the solids on the course (no DOM)
(function (root) {
  'use strict';
  var PI = Math.PI;

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }

  var SOLIDS = [
    { key: 'cube', nameAr: 'مكعب', dimsAr: ['الضلع a'] },
    { key: 'cuboid', nameAr: 'متوازي مستطيلات', dimsAr: ['الطول l', 'العرض w', 'الارتفاع h'] },
    { key: 'cylinder', nameAr: 'أسطوانة', dimsAr: ['نصف القطر r', 'الارتفاع h'] },
    { key: 'cone', nameAr: 'مخروط', dimsAr: ['نصف القطر r', 'الارتفاع h'] },
    { key: 'sphere', nameAr: 'كرة', dimsAr: ['نصف القطر r'] },
    { key: 'pyramid', nameAr: 'هرم قاعدته مربعة', dimsAr: ['ضلع القاعدة a', 'الارتفاع h'] },
    { key: 'prism', nameAr: 'منشور قاعدته مثلث', dimsAr: ['مساحة القاعدة A', 'الارتفاع h'] }
  ];

  function solid(key) {
    var k = String(key == null ? '' : key).trim().toLowerCase();
    var found = SOLIDS.filter(function (s) { return s.key === k; });
    if (!found.length) throw new Error('المجسم ' + key + ' مش في الجدول');
    return found[0];
  }
  function list() { return SOLIDS.map(function (s) { return { key: s.key, nameAr: s.nameAr, dimsAr: s.dimsAr.slice() }; }); }

  // The slant height of a cone, from its radius and height
  function coneSlant(r, h) {
    var R = pos(r, 'نصف القطر'), H = pos(h, 'الارتفاع');
    return Math.sqrt(R * R + H * H);
  }
  // The slant height of a square pyramid
  function pyramidSlant(a, h) {
    var A = pos(a, 'ضلع القاعدة'), H = pos(h, 'الارتفاع');
    return Math.sqrt(H * H + (A / 2) * (A / 2));
  }

  function volume(key, d) {
    var s = solid(key);
    var dims = d || {};
    switch (s.key) {
      case 'cube': return Math.pow(pos(dims.a, 'الضلع'), 3);
      case 'cuboid': return pos(dims.l, 'الطول') * pos(dims.w, 'العرض') * pos(dims.h, 'الارتفاع');
      case 'cylinder': return PI * Math.pow(pos(dims.r, 'نصف القطر'), 2) * pos(dims.h, 'الارتفاع');
      case 'cone': return PI * Math.pow(pos(dims.r, 'نصف القطر'), 2) * pos(dims.h, 'الارتفاع') / 3;
      case 'sphere': return 4 / 3 * PI * Math.pow(pos(dims.r, 'نصف القطر'), 3);
      case 'pyramid': return Math.pow(pos(dims.a, 'ضلع القاعدة'), 2) * pos(dims.h, 'الارتفاع') / 3;
      case 'prism': return pos(dims.A, 'مساحة القاعدة') * pos(dims.h, 'الارتفاع');
      default: throw new Error('المجسم مش معروف');
    }
  }

  function surfaceArea(key, d) {
    var s = solid(key);
    var dims = d || {};
    switch (s.key) {
      case 'cube': return 6 * Math.pow(pos(dims.a, 'الضلع'), 2);
      case 'cuboid': {
        var l = pos(dims.l, 'الطول'), w = pos(dims.w, 'العرض'), h = pos(dims.h, 'الارتفاع');
        return 2 * (l * w + l * h + w * h);
      }
      case 'cylinder': {
        var r = pos(dims.r, 'نصف القطر'), hh = pos(dims.h, 'الارتفاع');
        return 2 * PI * r * (r + hh);
      }
      case 'cone': {
        var rc = pos(dims.r, 'نصف القطر'), hc = pos(dims.h, 'الارتفاع');
        var slant = coneSlant(rc, hc);
        return PI * rc * (rc + slant);
      }
      case 'sphere': return 4 * PI * Math.pow(pos(dims.r, 'نصف القطر'), 2);
      case 'pyramid': {
        var a = pos(dims.a, 'ضلع القاعدة'), hp = pos(dims.h, 'الارتفاع');
        var sl = pyramidSlant(a, hp);
        return a * a + 2 * a * sl;
      }
      case 'prism': return NaN; // needs the perimeter, which the course gives separately
      default: throw new Error('المجسم مش معروف');
    }
  }

  // Volume and surface together, with the slant shown where it matters
  function details(key, d) {
    var s = solid(key), out = { solid: s.nameAr, volume: volume(key, d) };
    try { out.surface = surfaceArea(key, d); } catch (e) { out.surface = null; }
    if (s.key === 'cone') out.slant = coneSlant(d.r, d.h);
    if (s.key === 'pyramid') out.slant = pyramidSlant(d.a, d.h);
    return out;
  }

  var api = {
    PI: PI,
    SOLIDS: SOLIDS,
    solid: solid,
    list: list,
    coneSlant: coneSlant,
    pyramidSlant: pyramidSlant,
    volume: volume,
    surfaceArea: surfaceArea,
    details: details
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Solids = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);