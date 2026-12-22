(function (root) {
  function pd(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCMonth() === +m[2] - 1 ? d : null;
  }
  function ym(s) {
    var m = /^(\d{4})-(\d{2})$/.exec(s || "");
    return m && +m[2] >= 1 && +m[2] <= 12 ? { y: +m[1], m: +m[2] } : null;
  }
  function dim(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function diff(a, b) { return Math.round((b - a) / 86400000); }
  function cents(v) {
    var n = parseFloat(v);
    return isFinite(n) && n >= 0 ? Math.round(n * 100) : null;
  }
  function num(v) {
    var n = parseFloat(v);
    return isFinite(n) ? n : null;
  }
  function addMonths(d, n) {
    var m = d.getUTCMonth() + n;
    var ny = d.getUTCFullYear() + Math.floor(m / 12);
    var nm = ((m % 12) + 12) % 12;
    return new Date(Date.UTC(ny, nm, Math.min(d.getUTCDate(), dim(ny, nm + 1))));
  }

  function unpaid(o) {
    if (o.method === "26") {
      var ded = Math.round(o.s * o.u / 26);
      return { pay: o.s - ded, ded: ded, daily: Math.round(o.s / 26) };
    }
    var pay = Math.round(o.s * (o.D - o.u) / o.D);
    return { pay: pay, ded: o.s - pay };
  }
  function part(o) { return { pay: Math.round(o.s * o.days / o.D) }; }
  function raise(o) {
    var d1 = o.day - 1, d2 = o.D - d1;
    var a = Math.round(o.s1 * d1 / o.D), b = Math.round(o.s2 * d2 / o.D);
    return { d1: d1, d2: d2, a: a, b: b, total: a + b };
  }
  function encash(o) { return { daily: Math.round(o.s / 26), amount: Math.round(o.s * o.days / 26) }; }
  function months(start, end, byDays) {
    var n = 0;
    while (n < 12) {
      var last = new Date(addMonths(start, n + 1).getTime() - 86400000);
      if (last <= end) n++; else break;
    }
    var frac = 0;
    if (byDays && n < 12) {
      var p = addMonths(start, n);
      var rem = diff(p, end) + 1;
      if (rem > 0) frac = Math.min(rem / dim(p.getUTCFullYear(), p.getUTCMonth() + 1), 0.999999);
    }
    return { n: n, frac: frac, total: n + frac };
  }
  function leave(o) {
    var mm = months(o.start, o.end, o.byDays);
    var earned = o.ent * mm.total / 12;
    return { months: mm, earned: earned, balance: earned + o.bf - o.taken };
  }


  function wt(dow, pat) {
    if (dow === 0) return 0;
    if (dow === 6) return pat === "5" ? 0 : pat === "5.5" ? 0.5 : 1;
    return 1;
  }
  function workRange(a, b, pat) {
    var s = 0;
    for (var d = a.getTime(); d <= b.getTime(); d += 86400000) s += wt(new Date(d).getUTCDay(), pat);
    return s;
  }
  function workDays(y, m, pat) { return workRange(new Date(Date.UTC(y, m - 1, 1)), new Date(Date.UTC(y, m - 1, dim(y, m))), pat); }
  function countDow(y, m, dow) {
    var n = 0, D = dim(y, m);
    for (var i = 1; i <= D; i++) if (new Date(Date.UTC(y, m - 1, i)).getUTCDay() === dow) n++;
    return n;
  }
  function sgUnpaid(o) {
    if (o.type === "unauth") {
      var daily = 12 * o.g / (52 * o.dpw);
      var ded = Math.round(daily * o.u);
      return { pay: o.g - ded, ded: ded, daily: Math.round(daily) };
    }
    var pay = Math.round(o.g * (o.W - o.u) / o.W);
    return { pay: pay, ded: o.g - pay };
  }
  function sgPart(o) { return { pay: Math.round(o.g * o.worked / o.W) }; }
  function sgRaise(o) {
    var a = Math.round(o.g1 * o.w1 / o.W), b = Math.round(o.g2 * o.w2 / o.W);
    return { a: a, b: b, total: a + b };
  }
  function sgEncash(o) {
    return { daily: Math.round(12 * o.g / (52 * o.dpw)), amount: Math.round(12 * o.g * o.days / (52 * o.dpw)) };
  }
  function sgLeave(o) {
    var mm = months(o.start, o.end, false);
    var eff = Math.max(0, mm.n - o.excl);
    var pr = eff >= 12 ? o.ent : Math.floor((2 * o.ent * eff + 12) / 24);
    return { n: mm.n, eff: eff, eligible: mm.n >= 3, pr: pr, balance: (mm.n >= 3 ? pr : 0) + o.bf - o.taken };
  }

  var api = { wt: wt, workRange: workRange, workDays: workDays, countDow: countDow, sgUnpaid: sgUnpaid, sgPart: sgPart, sgRaise: sgRaise, sgEncash: sgEncash, sgLeave: sgLeave, pd: pd, ym: ym, dim: dim, diff: diff, cents: cents, num: num, unpaid: unpaid, part: part, raise: raise, encash: encash, months: months, leave: leave };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PM = api;
})(typeof window !== "undefined" ? window : this);
