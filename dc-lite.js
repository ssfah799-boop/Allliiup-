/* dc-lite.js — runtime صغير مستقل (بدون أي مكتبات).
   يقرأ القالب من <template id="tpl">، ويعالج:
   <sc-if value="{{x}}"> ، <sc-for list="{{xs}}" as="x"> ، {{a.b}} ، onClick/onInput="{{fn}}"
   ثم يحدّث الصفحة تدريجياً (بدون إعادة بناء كل شيء) فتبقى الحركات ومؤشر الكتابة سليمة. */
(function () {
  'use strict';

  class DCLogic {
    constructor() { this.state = {}; this._app = null; this._queued = false; }
    setState(patch) {
      const p = typeof patch === 'function' ? patch(this.state) : patch;
      this.state = Object.assign({}, this.state, p);
      if (!this._queued && this._app) {
        this._queued = true;
        Promise.resolve().then(() => { this._queued = false; this._app.render(); });
      }
    }
  }

  const lookup = (scope, path) => {
    let v = scope;
    const parts = path.split('.');
    for (let i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  };
  const SINGLE = /^\s*\{\{\s*([\w.$]+)\s*\}\}\s*$/;
  const ANY = /\{\{\s*([\w.$]+)\s*\}\}/g;
  const evalSingle = (str, scope) => { const m = SINGLE.exec(str); return m ? lookup(scope, m[1]) : undefined; };
  const interp = (str, scope) => str.replace(ANY, (_, p) => { const v = lookup(scope, p); return v == null || v === false ? '' : String(v); });

  const T = (v) => (window.__tr ? window.__tr(v) : v);
  const TR_ATTR = { 'aria-label':1, placeholder:1, title:1, alt:1 };

  const ids = new WeakMap(); let nextId = 1;
  const idOf = (n) => { let v = ids.get(n); if (!v) { v = nextId++; ids.set(n, v); } return v; };

  // يبني شجرة DOM منفصلة من القالب لحالة معيّنة (لكل عقدة مفتاح ثابت ليُعاد استخدام العنصر نفسه)
  function build(tplNode, scope, out, lk) {
    for (let n = tplNode.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) {                       // نص
        const t = n.nodeValue;
        out.push({ key: idOf(n) + lk, text: T(t.indexOf('{{') > -1 ? interp(t, scope) : t) });
      } else if (n.nodeType === 1) {
        const tag = n.localName;
        if (tag === 'sc-if') {
          if (evalSingle(n.getAttribute('value') || '', scope)) build(n, scope, out, lk);
        } else if (tag === 'sc-for') {
          const list = evalSingle(n.getAttribute('list') || '', scope) || [];
          const as = n.getAttribute('as') || 'item';
          list.forEach((item, i) => {
            const s2 = Object.create(scope); s2[as] = item; s2.$index = i;
            build(n, s2, out, lk + '|' + idOf(n) + ':' + i);
          });
        } else {
          const el = { key: idOf(n) + lk, tag, ns: n.namespaceURI, attrs: {}, handlers: {}, props: {}, kids: [] };
          for (let i = 0; i < n.attributes.length; i++) {
            const a = n.attributes[i];
            const name = a.name;
            if (name.indexOf('hint-') === 0) continue;
            if (/^on[a-z]+$/.test(name) && SINGLE.test(a.value)) {
              const fn = evalSingle(a.value, scope);
              if (typeof fn === 'function') el.handlers[name] = fn;
            } else if (name === 'value' && (tag === 'input' || tag === 'textarea')) {
              el.props.value = interp(a.value, scope);
            } else {
              { const av = a.value.indexOf('{{') > -1 ? interp(a.value, scope) : a.value; el.attrs[name] = TR_ATTR[name] ? T(av) : av; }
            }
          }
          build(n, scope, el.kids, lk);
          out.push(el);
        }
      }
    }
    return out;
  }

  // يحوّل وصف عقدة إلى عنصر DOM جديد
  function create(d) {
    if (d.text !== undefined) { const t = document.createTextNode(d.text); t._k = d.key; return t; }
    const el = document.createElementNS(d.ns || 'http://www.w3.org/1999/xhtml', d.tag);
    el._k = d.key;
    patchEl(el, d);
    d.kids.forEach((k) => el.appendChild(create(k)));
    return el;
  }
  function patchEl(el, d) {
    const cur = el.attributes;
    for (let i = cur.length - 1; i >= 0; i--) {
      if (!(cur[i].name in d.attrs)) el.removeAttribute(cur[i].name);
    }
    for (const k in d.attrs) { if (el.getAttribute(k) !== d.attrs[k]) el.setAttribute(k, d.attrs[k]); }
    for (const h in d.handlers) el[h] = d.handlers[h];
    for (const p in d.props) { if (el[p] !== d.props[p]) el[p] = d.props[p]; }
  }
  // يطابق الأبناء الحاليين مع الجدد حسب المفتاح
  function sync(parent, kids) {
    const map = new Map();
    for (let c = parent.firstChild; c; c = c.nextSibling) if (c._k !== undefined) map.set(c._k, c);
    let cursor = parent.firstChild;
    const used = new Set();
    kids.forEach((d) => {
      let el = map.get(d.key);
      if (el && !used.has(el) && ((d.text !== undefined && el.nodeType === 3) || (d.text === undefined && el.nodeType === 1 && el.localName === d.tag))) {
        if (d.text !== undefined) { if (el.nodeValue !== d.text) el.nodeValue = d.text; }
        else { patchEl(el, d); sync(el, d.kids); }
      } else {
        el = create(d);
      }
      used.add(el);
      if (el === cursor) cursor = cursor.nextSibling; else parent.insertBefore(el, cursor);
    });
    for (let c = parent.firstChild; c;) { const nx = c.nextSibling; if (!used.has(c)) parent.removeChild(c); c = nx; }
  }

  window.DCLogic = DCLogic;
  window.mountApp = function (app, rootSel, tplSel) {
    const root = document.querySelector(rootSel);
    const tpl = document.querySelector(tplSel).content;
    app._app = {
      render() {
        const vals = app.renderVals();
        const kids = build(tpl, vals, [], '');
        sync(root, kids);
        if (app.afterRender) { try { app.afterRender(); } catch (e) {} }
      }
    };
    app._app.render();
    window.addEventListener('pagehide', () => app.componentWillUnmount && app.componentWillUnmount());
  };
})();
