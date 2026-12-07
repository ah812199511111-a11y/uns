/* أُنْس — the one place the app's identity is set.
   Change the name / dedication here, run `node build.mjs`, push.
   build.mjs regenerates: app.js (in-app strings), manifest.json,
   the <title> and apple title in index.html, and every icon size.
   brand.js reads the same file at runtime for the splash and header. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.UNS = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    name: 'أُنْس',
    latin: 'UNS',
    /* the wordmark as it appears on the icon and the splash */
    word: 'أنس',
    slug: 'uns',
    /* exactly as dictated - never reworded, never reordered */
    dedication: [
      'صدقة جارية على روح المرحوم بإذن ربه',
      'محمود سليمان'
    ],
    description: 'المصحف والأذكار ومواقيت الصلاة',
    themeColor: '#0d2b4e',
    backgroundColor: '#081627',
    icon: {
      style: 'name',
      /* the wordmark as it reads on the home screen: same letters, no tashkeel,
         heavier strokes so it still reads at 60 px */
      word: 'أنس',
      field: '#071527',
      gold: '#ffd84a',
      /* word size as a fraction of the tile */
      scale: 0.46,
      maskableScale: 0.62
    },
    palette: [
      { id: '1', title: 'نهار أزرق', swatch: '#1f6fb2' },
      { id: '2', title: 'ليل أزرق', swatch: '#ffd84a' },
      { id: '3', title: 'أزرق قوي', swatch: '#0f4c81' }
    ]
  };
});
