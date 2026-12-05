// מדריך התפקיד — תפריט, קישורי וואטסאפ, דוגמאות, בדיקה של דקה, טופס פנייה.
(function () {
  'use strict';
  var PHONE = '972508224522';
  var wa = function (text) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // קישורי וואטסאפ: בלי JS הם מובילים לטופס הפנייה
  document.querySelectorAll('a.wa').forEach(function (a) { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  // תפריט נייד
  var btn = $('.menu-btn'), nav = $('.nav');
  btn.addEventListener('click', function () { var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

  // דוגמאות — נכתבו להמחשה בלבד
  var EX = [
    { name: 'מזכירת מרפאת שיניים', img: 'clinic', alt: 'צוות מרפאה עובר יחד על תיק ליד דלפק הקבלה',
      def: 'לדאוג שכל מטופל יודע מתי הוא מגיע, מתקבל יפה, ויוצא עם תור המשך.',
      not: 'לא בתפקיד: לתת ייעוץ רפואי, לקבוע מחיר לטיפול.',
      proc: 'מטופל חדש מגיע למרפאה', steps: ['מקבלים אותו בשם ובחיוך, לפני שממשיכים להקליד.', 'פותחים כרטיס ומוודאים מספר טלפון.', 'נותנים טופס הצהרת בריאות ומסבירים למה הוא חשוב.', 'מעדכנים את הרופא שהמטופל הגיע.'],
      done: 'הכרטיס מלא, הטופס חתום, והרופא יודע.',
      msg: 'שלום [שם], מזכירים שיש לך תור מחר ב־[שעה] אצל ד"ר [שם].\nאם משהו השתנה, נשמח שתעדכנו אותנו עוד היום.',
      good: '"בוקר טוב רונית, הרופא יקבל אותך בעוד כמה דקות. בינתיים אשמח שתמלאי את הטופס."', bad: '"שבי, יקראו לך."', why: 'הטובה אומרת למטופלת מה קורה ומה מבקשים ממנה. הגרועה משאירה אותה לחכות בלי לדעת כלום.',
      q: 'מטופל מתקשר לבטל תור שעה לפני. מה עושים קודם?', opts: ['מודיעים לו שיש דמי ביטול', 'מציעים לו מיד מועד אחר', 'מעדכנים את הרופא'], right: 1, exp: 'קודם שומרים על המטופל ומציעים מועד אחר. את הרופא מעדכנים מיד אחר כך.' },
    { name: 'יועץ שירות במוסך', img: 'garage', alt: 'מכונאי בודק מנוע של רכב במוסך',
      def: 'לקבל את הרכב ואת הלקוח, להסביר בפשטות מה ייעשה וכמה זה יעלה, ולהחזיר רכב שהלקוח מרוצה ממנו.',
      not: 'לא בתפקיד: לאשר הנחה מעל מה שסוכם, לאבחן תקלה במקום המכונאי.',
      proc: 'קבלת רכב לטיפול', steps: ['שואלים את הלקוח מה מפריע לו, ורושמים במילים שלו.', 'עוברים איתו סביב הרכב ומצלמים פגיעות קיימות.', 'נותנים הערכת מחיר ושעת סיום.', 'מסכמים איך מעדכנים אותו אם מתגלה משהו נוסף.'],
      done: 'כרטיס העבודה פתוח, יש תמונות, והלקוח יודע מחיר ושעה.',
      msg: 'שלום [שם], הרכב שלך בבדיקה.\nמצאנו [מה נמצא]. העלות: [סכום]. לאשר ולהמשיך?',
      good: '"מצאנו רפידות בלם שחוקות. זה עניין בטיחותי. ההחלפה עולה [סכום] ותוסיף כשעה. לאשר?"', bad: '"יש עוד כמה דברים שצריך לעשות, נעדכן בסוף."', why: 'הטובה אומרת מה נמצא, למה זה חשוב, כמה עולה וכמה זמן. הגרועה מובילה לוויכוח על החשבון.',
      q: 'באמצע הטיפול מתגלה תקלה נוספת. מה עושים?', opts: ['מתקנים וכוללים בחשבון', 'עוצרים ומבקשים אישור מהלקוח', 'משאירים לטיפול הבא בלי לומר'], right: 1, exp: 'לא מתקנים שום דבר שהלקוח לא אישר. עוצרים, מסבירים ומבקשים אישור.' },
    { name: 'מנהל עבודה באתר בנייה', img: 'site', alt: 'עובד באפוד זוהר בודק ברזל באתר בנייה',
      def: 'לדאוג שהעבודה של היום מתבצעת בבטיחות, לפי התוכנית ובאיכות, ושמחר יש חומר ואנשים.',
      not: 'לא בתפקיד: לשנות תוכנית בלי אישור המתכנן, לסכם מחירים עם קבלני משנה.',
      proc: 'פתיחת יום עבודה באתר', steps: ['עוברים על האתר לפני שהצוותים מתחילים.', 'מחלקים משימות לכל צוות, עם מה נחשב "גמור" להיום.', 'בודקים שהחומר של היום באתר.', 'רושמים ביומן העבודה מי הגיע ומה מתוכנן.'],
      done: 'כל צוות יודע מה הוא עושה היום, והיומן מעודכן.',
      msg: 'בוקר טוב [שם], מחר ב־[שעה] יציקה ב־[מקום].\nצריך אצלך [מה צריך] עד [שעה]. מאשר?',
      good: '"היום גומרים טיח בקומה 2, דירות 3 ו־4. גמור זה אחרי יישור ובדיקה שלי."', bad: '"תמשיכו עם הטיח."', why: 'הטובה מגדירה איפה, כמה ומה נחשב גמור. הגרועה משאירה את הצוות להחליט לבד.',
      q: 'חומר שהוזמן להיום לא הגיע. מה עושים קודם?', opts: ['מחכים שיגיע', 'מעבירים את הצוות למשימה אחרת ומבררים עם הספק', 'משחררים את הצוות הביתה'], right: 1, exp: 'קודם דואגים שהצוות לא עומד, ובמקביל מבררים עם הספק מתי החומר מגיע.' }
  ];

  var tabs = $('.tabs'), panel = $('#ex-panel');
  function card(title, cls) { var a = el('article', cls); a.appendChild(el('h4', null, title)); return a; }
  function show(i) {
    var x = EX[i];
    tabs.querySelectorAll('button').forEach(function (b, j) { b.setAttribute('aria-selected', j === i); });
    panel.textContent = '';

    var fig = el('figure', 'ex-photo full'), im = el('img');
    im.src = 'images/' + x.img + '.webp'; im.alt = x.alt; im.width = 1200; im.height = 800; im.loading = 'lazy';
    fig.appendChild(im); panel.appendChild(fig);

    var a = card('הגדרת התפקיד במשפט אחד', 'full');
    a.appendChild(el('p', null, x.def)); a.appendChild(el('p', 'note', x.not)); panel.appendChild(a);

    a = card('תהליך: ' + x.proc);
    var ol = el('ol'); x.steps.forEach(function (s) { ol.appendChild(el('li', null, s)); });
    a.appendChild(ol); a.appendChild(el('p', 'doneif', 'גמור כש: ' + x.done)); panel.appendChild(a);

    a = card('הודעה מוכנה להעתקה'); a.appendChild(el('p', 'msg', x.msg)); panel.appendChild(a);

    a = card('דוגמה טובה מול גרועה');
    var g = el('p', 'good'); g.appendChild(el('b', null, 'טוב: ')); g.appendChild(document.createTextNode(x.good));
    var b = el('p', 'bad'); b.appendChild(el('b', null, 'גרוע: ')); b.appendChild(document.createTextNode(x.bad));
    a.appendChild(g); a.appendChild(b); a.appendChild(el('p', 'note', x.why)); panel.appendChild(a);

    a = card('שאלה מהמבחן — נסה לענות'); a.appendChild(el('p', null, x.q));
    var ul = el('ul', 'opts'), why = el('p', 'why'); why.setAttribute('aria-live', 'polite');
    x.opts.forEach(function (o, k) {
      var li = el('li'), bt = el('button', null, o); bt.type = 'button';
      bt.addEventListener('click', function () {
        ul.querySelectorAll('button').forEach(function (q, m) { q.className = m === x.right ? 'right' : (q === bt ? 'wrong' : ''); });
        why.textContent = (k === x.right ? 'נכון. ' : 'לא מדויק. ') + x.exp;
      });
      li.appendChild(bt); ul.appendChild(li);
    });
    a.appendChild(ul); a.appendChild(why); panel.appendChild(a);
  }
  EX.forEach(function (x, i) {
    var b = el('button', null, x.name); b.type = 'button'; b.setAttribute('role', 'tab');
    b.addEventListener('click', function () { show(i); }); tabs.appendChild(b);
  });
  show(0);

  // בדיקה של דקה — הכול נשאר בדפדפן
  var quiz = $('#quiz'), out = $('#quiz-out');
  var LEVELS = [
    [0, 'סמן את מה שנכון אצלך, והתוצאה תופיע כאן.'],
    [1, 'העסק שלך מסודר יחסית. מדריך לתפקיד אחד יסגור את הפינה שנשארה.'],
    [3, 'חלק גדול מהידע יושב אצלך בראש. תפקיד אחד כתוב יוריד ממך עומס כבר בחודש הקרוב.'],
    [5, 'העסק נשען עליך. כל יום שאתה לא שם, משהו נתקע. כדאי להתחיל מהתפקיד שהכי כואב.']
  ];
  quiz.addEventListener('change', function () {
    var n = quiz.querySelectorAll('input:checked').length, text = LEVELS[0][1];
    LEVELS.forEach(function (l) { if (n >= l[0]) text = l[1]; });
    out.textContent = '';
    out.appendChild(el('p', 'quiz-score', 'סימנת ' + n + ' מתוך 6'));
    out.appendChild(el('p', 'quiz-text', text));
    if (n > 0) {
      var a = el('a', 'btn', 'לדבר עם יורם על זה'); a.target = '_blank'; a.rel = 'noopener';
      a.href = wa('היי יורם, עשיתי את הבדיקה באתר של מדריך התפקיד וסימנתי ' + n + ' מתוך 6. אשמח לדבר.');
      out.appendChild(a);
    }
  });

  // טופס פנייה → וואטסאפ. שום דבר לא נשלח עד שהגולש לוחץ "שלח" בוואטסאפ.
  $('#lead').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, v = function (n) { return f.elements[n].value.trim(); };
    var t = 'היי יורם, אני ' + v('name') + '.';
    if (v('biz')) t += ' העסק שלי: ' + v('biz') + '.';
    if (v('role')) t += ' התפקיד שהכי כואב לי: ' + v('role') + '.';
    t += ' אשמח לראות מדריך תפקיד לדוגמה.';
    window.open(wa(t), '_blank', 'noopener');
  });

  // מחשבון עלות עובד שלא נקלט — לפי Gallup (חצי עד פי שניים משכר שנתי) והמחקר שמצוטט בכלכליסט (3 משכורות)
  var sal = $('#salary'), cout = $('#calc-out');
  var nis = function (n) { return Math.round(n).toLocaleString('he-IL') + ' ₪'; };
  function calc() {
    var m = Math.min(100000, Math.max(0, Number(sal.value) || 0));
    cout.textContent = '';
    var rows = [['לפי המחקר של הרווארד (3 משכורות)', nis(m * 3)], ['לפי Gallup (חצי שנה עד שנתיים של שכר)', nis(m * 6) + ' עד ' + nis(m * 24)], ['מדריך לתפקיד, פעם אחת', '2,900 ₪ + מע"מ']];
    rows.forEach(function (r, i) {
      var p = el('p', i === 2 ? 'calc-row ours' : 'calc-row'); p.appendChild(el('span', null, r[0])); p.appendChild(el('b', null, r[1])); cout.appendChild(p);
    });
  }
  sal.addEventListener('input', calc); calc();
})();

// חץ חזרה לראש העמוד: מופיע אחרי גלילה של מסך אחד בערך
(function () {
  var b = document.getElementById('toTop');
  if (!b) return;
  var show = function () { b.hidden = window.scrollY < 600; };
  window.addEventListener('scroll', show, { passive: true }); show();
})();
