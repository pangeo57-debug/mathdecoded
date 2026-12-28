// Ρόδακας με διαβήτη (όπως στο λογότυπο): 6 πέταλα και 6 ενδιάμεσα κομμάτια.
// Χρωματίζεται δεξιόστροφα όσο ο μαθητής λύνει τις ασκήσεις του κεφαλαίου.
window.MDRosette = (() => {
  const R = 46;
  const V = k => {
    const a = (-90 + 60 * k) * Math.PI / 180;
    return (R * Math.cos(a)).toFixed(2) + ' ' + (R * Math.sin(a)).toFixed(2);
  };
  const petal = k => `M0 0A${R} ${R} 0 0 1 ${V(k)}A${R} ${R} 0 0 1 0 0Z`;
  const gap = k => `M0 0A${R} ${R} 0 0 1 ${V(k + 1)}A${R} ${R} 0 0 0 ${V(k)}A${R} ${R} 0 0 1 0 0Z`;
  const pieces = [];
  for (let k = 0; k < 6; k++) {
    pieces.push({ d: petal(k), c: k % 2 ? 'r2' : 'r1' }, { d: gap(k), c: 'r3' });
  }
  const filled = (done, total) => {
    if (!done || !total) return 0;
    if (done >= total) return 12;
    return Math.max(1, Math.floor(done / total * 12));
  };
  function svg(done, total, center = '') {
    const n = filled(done, total);
    return `<svg class="rosette" viewBox="-49 -49 98 98" aria-hidden="true">` +
      pieces.map((p, i) => `<path d="${p.d}" class="${i < n ? p.c : 'r0'}"/>`).join('') +
      (center !== '' ? `<circle r="19" class="hub"/><text y="7" text-anchor="middle">${center}</text>` : '') +
      `</svg>`;
  }
  return { svg };
})();
