/* Foglio da disegno delle figure spiegate (kidney-explained, hypothalamus): scatole, frecce, curve e zone con un nome su un foglio 1600×900
   (se ne vede la parte da y=135). FigSheet(FIG) dà { n, svg(i, zona, titolo), zones(i) }. Testi 'italiano|inglese'. */
'use strict';
const FigSheet = FIG => {
  const N = '#1f2d3a';
  const tr = s => { const x = String(s).split('|'); return x.length < 2 || lang === 'it' ? x[0] : x[1]; };
  class Sheet {
    constructor() { this.o = []; this.z = {}; }
    zone(n, x, y, w, h) { (this.z[n] ||= []).push([x, y, w, h]); }   // la stessa zona può avere più riquadri
    t(x, y, s, sz = 30, c = N, a = 'start', b = 0) { tr(s).split('\n').forEach((r, i) => { if (r) this.o.push(`<text x="${x}" y="${Math.round(y + i * sz * 1.25)}" font-size="${sz}" fill="${c}" text-anchor="${a}"${b ? ' font-weight="700"' : ''}>${esc(r)}</text>`); }); }
    rect(x, y, w, h, f, c, rx = 0, sw = 4) { this.o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"${c ? ` stroke="${c}" stroke-width="${sw}"` : ''}/>`); }
    box(x, y, w, h, s, f, c, sz = 30, z, b = 0) { this.rect(x, y, w, h, f, c, 18); if (s) { const n = tr(s).split('\n').length; this.t(x + w / 2, y + h / 2 - (n - 1) * sz * .625 + sz * .35, s, sz, N, 'middle', b); } if (z) this.zone(z, x - 8, y - 8, w + 16, h + 16); }
    /* freccia; quella «viva» ha un tratteggio che scorre nel verso giusto */
    fr(x1, y1, x2, y2, c = N, w = 8) { const a = Math.atan2(y2 - y1, x2 - x1), k = w * 2.6, X = x2 - k * Math.cos(a), Y = y2 - k * Math.sin(a), p = -Math.sin(a) * k * .6, q = Math.cos(a) * k * .6, f = v => v.toFixed(1);
      this.o.push(`<path d="M${x1} ${y1}L${f(X)} ${f(Y)}" stroke="${c}" stroke-width="${w}" fill="none"/>${w > 5 && c !== N ? `<path class="kx-flow" d="M${x1} ${y1}L${f(X)} ${f(Y)}" stroke="#fff" stroke-width="${f(w * .34)}" fill="none"/>` : ''}<path d="M${x2} ${y2}L${f(X + p)} ${f(Y + q)}L${f(X - p)} ${f(Y - q)}Z" fill="${c}"/>`); }
    cur(d, c = N, w = 8, dash = '', flow = 0) { this.o.push(`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>${flow ? `<path class="kx-flow" d="${d}" stroke="#fff" stroke-width="${w * .34}" fill="none"/>` : ''}`); }
    c(x, y, r, f, st) { this.o.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st ? ` stroke="${st}" stroke-width="4"` : ''}/>`); }
    phrase(s, y = 800, sz = 34, z = 'frase') { this.t(800, y, s, sz, N, 'middle', 1); this.zone(z, 90, y - sz * 1.35, 1420, sz * 1.9); }
    axes(x, y, w, h, tx, ty) { this.fr(x, y, x + w, y, N, 5); this.fr(x, y, x, y - h, N, 5); this.t(x + w / 2, y + 82, tx, 28, N, 'middle', 1); this.t(x, y - h - 18, ty, 28, N, 'start', 1); }
  }
  const Y0 = 135, H = 745, sheet = i => { const p = new Sheet(); FIG[i](p); return p; };
  /* figura con una zona accesa: il resto sbiadisce */
  const svg = (i, z, title) => { const p = sheet(i), q = p.z[z]; return `<svg class="fig kx-fig" viewBox="0 ${Y0} 1600 ${H}" role="img" aria-label="${esc(title)}"><rect y="${Y0}" width="1600" height="${H}" fill="#fff"/>${p.o.join('')}${q ? `<path d="M0 ${Y0}H1600V${Y0 + H}H0Z${q.map(r => `M${r[0]} ${r[1]}v${r[3]}h${r[2]}v${-r[3]}Z`).join('')}" fill="#fff" fill-rule="evenodd" opacity=".62"/>${q.map(r => `<rect class="kx-z" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="14" fill="none" stroke="#e8590c" stroke-width="7"/>`).join('')}` : ''}</svg>`; };
  return { n: FIG.length, svg, zones: i => sheet(i).z };
};
