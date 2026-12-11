// מונה ביקורים בלי עוגיות (Cloudflare Web Analytics). כבוי כל עוד TOKEN ריק.
// להדלקה: יורם פותח חשבון ומוסיף את האתר, ואת המזהה שמתקבל (ציבורי, מופיע ממילא בקוד הדף) שמים כאן.
// באותה דחיפה מעדכנים את privacy.html: הנוסח המוכן נמצא ב-CLAUDE.md ("מונה ביקורים").
(function () {
  var TOKEN = '';
  if (!TOKEN || location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
  document.head.appendChild(s);
})();
