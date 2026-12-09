(() => {
  const T = {
    he: {
      title: 'פורטל השירותים הלאומי | מדינת ישראל',
      skip: 'דילוג לתוכן הראשי', official: 'אתר רשמי של מדינת ישראל',
      contrast: 'ניגודיות גבוהה', fontsize: 'הגדלת טקסט',
      state: 'מדינת ישראל', portal: 'פורטל השירותים הלאומי', navLabel: 'ניווט ראשי',
      navServices: 'שירותים', navMinistries: 'משרדי ממשלה', navUpdates: 'עדכונים', navEmergency: 'חירום', navContact: 'צור קשר',
      heroEyebrow: 'ממשלת ישראל · בשירות הציבור', heroTitle: 'כל שירותי המדינה, במקום אחד.',
      heroLede: 'מידע, טפסים ושירותים מקוונים לכל אזרח ותושב — בשפה ברורה ונגישה.',
      searchLabel: 'חיפוש שירות', searchPh: 'מה תרצו לעשות? לדוגמה: חידוש דרכון', searchBtn: 'חיפוש',
      popular: 'פופולרי:', chip1: 'חידוש דרכון', chip2: 'החזר מס', chip3: 'רישיון נהיגה',
      servicesTitle: 'שירותים לציבור', servicesSub: 'השירותים המבוקשים ביותר, מסודרים לפי נושא.',
      noResults: 'לא נמצאו שירותים תואמים. נסו מילה אחרת.',
      ministriesTitle: 'משרדי ממשלה', ministriesSub: 'גישה ישירה למשרדים וליחידות הממשלה.',
      updatesTitle: 'עדכונים והודעות', updatesSub: 'הודעות רשמיות לציבור.',
      emergencyTitle: 'מספרי חירום', emergencySub: 'במצב חירום — חייגו מיד.',
      contactTitle: 'צור קשר', contactText: 'מוקד המידע הממשלתי זמין לכל שאלה לגבי שירותי המדינה. ניתן לפנות גם באמצעות האתר של המשרד הרלוונטי.',
      accessTitle: 'נגישות', accessText: 'אנו פועלים להנגיש את האתר לכלל הציבור, בהתאם לתקן הישראלי 5568 ולהנחיות WCAG 2.1 ברמה AA.',
      accessLink: 'להצהרת הנגישות', fPrivacy: 'מדיניות פרטיות', fTerms: 'תנאי שימוש', fAccess: 'הצהרת נגישות',
      rights: 'מדינת ישראל. כל הזכויות שמורות.', more: 'לשירות', read: 'קראו עוד', switchTo: 'English',
    },
    en: {
      title: 'National Services Portal | State of Israel',
      skip: 'Skip to main content', official: 'An official website of the State of Israel',
      contrast: 'High contrast', fontsize: 'Larger text',
      state: 'State of Israel', portal: 'National Services Portal', navLabel: 'Main navigation',
      navServices: 'Services', navMinistries: 'Ministries', navUpdates: 'Updates', navEmergency: 'Emergency', navContact: 'Contact',
      heroEyebrow: 'Government of Israel · Serving the public', heroTitle: 'Every state service, in one place.',
      heroLede: 'Information, forms and online services for every citizen and resident — in clear, accessible language.',
      searchLabel: 'Search for a service', searchPh: 'What do you need? e.g. renew a passport', searchBtn: 'Search',
      popular: 'Popular:', chip1: 'Renew passport', chip2: 'Tax refund', chip3: 'Driving licence',
      servicesTitle: 'Public services', servicesSub: 'The most requested services, organised by topic.',
      noResults: 'No matching services found. Try a different word.',
      ministriesTitle: 'Government ministries', ministriesSub: 'Direct access to ministries and government units.',
      updatesTitle: 'News & announcements', updatesSub: 'Official notices to the public.',
      emergencyTitle: 'Emergency numbers', emergencySub: 'In an emergency — call immediately.',
      contactTitle: 'Contact us', contactText: 'The government information centre can help with any question about state services. You can also contact the relevant ministry directly.',
      accessTitle: 'Accessibility', accessText: 'We work to make this site accessible to everyone, in line with Israeli Standard 5568 and WCAG 2.1 level AA.',
      accessLink: 'Accessibility statement', fPrivacy: 'Privacy policy', fTerms: 'Terms of use', fAccess: 'Accessibility statement',
      rights: 'State of Israel. All rights reserved.', more: 'Go to service', read: 'Read more', switchTo: 'עברית',
    },
  };

  const SERVICES = [
    { icon: '🛂', key: 'passport', he: ['תיעוד ומסמכים', 'דרכון, תעודת זהות ביומטרית ושינוי כתובת'], en: ['Identity & documents', 'Passports, biometric ID cards and change of address'] },
    { icon: '🧾', key: 'tax', he: ['מסים', 'החזרי מס, דיווח שנתי ומע״מ'], en: ['Taxes', 'Tax refunds, annual returns and VAT'] },
    { icon: '🚗', key: 'license', he: ['תחבורה', 'רישיון נהיגה, רישוי רכב ותחבורה ציבורית'], en: ['Transport', 'Driving licences, vehicle registration and public transport'] },
    { icon: '🏥', key: 'health', he: ['בריאות', 'קופות חולים, חיסונים וזכויות מטופלים'], en: ['Health', 'Health funds, vaccinations and patient rights'] },
    { icon: '🎓', key: 'education', he: ['חינוך', 'רישום לגנים ולבתי ספר, בגרות ומלגות'], en: ['Education', 'School enrolment, matriculation and scholarships'] },
    { icon: '💼', key: 'employment', he: ['תעסוקה', 'דמי אבטלה, זכויות עובדים והכשרה מקצועית'], en: ['Employment', 'Unemployment benefits, worker rights and training'] },
    { icon: '🏠', key: 'housing', he: ['דיור', 'דירה בהנחה, סיוע בשכר דירה ומשכנתאות'], en: ['Housing', 'Subsidised housing, rent assistance and mortgages'] },
    { icon: '🤝', key: 'welfare', he: ['רווחה וביטוח לאומי', 'קצבאות, נכות, זקנה ומשפחות'], en: ['Welfare & social security', 'Allowances, disability, old age and families'] },
    { icon: '✈️', key: 'aliyah', he: ['עלייה וקליטה', 'זכויות עולים, אולפן וליווי בקליטה'], en: ['Aliyah & integration', 'New-immigrant rights, ulpan and integration support'] },
  ];

  const MINISTRIES = [
    ['משרד ראש הממשלה', "Prime Minister's Office"], ['משרד האוצר', 'Ministry of Finance'],
    ['משרד הפנים', 'Ministry of Interior'], ['משרד הבריאות', 'Ministry of Health'],
    ['משרד החינוך', 'Ministry of Education'], ['משרד התחבורה', 'Ministry of Transport'],
    ['משרד הביטחון', 'Ministry of Defense'], ['משרד החוץ', 'Ministry of Foreign Affairs'],
    ['משרד המשפטים', 'Ministry of Justice'], ['משרד העלייה והקליטה', 'Ministry of Aliyah and Integration'],
    ['משרד הכלכלה והתעשייה', 'Ministry of Economy and Industry'], ['משרד הרווחה', 'Ministry of Welfare'],
  ];

  const UPDATES = [
    { tag: ['שירות דיגיטלי', 'Digital service'], he: ['שירותים חדשים זמינים מקוונים', 'עוד שירותים ממשלתיים זמינים כעת באופן מקוון, ללא צורך בהגעה פיזית ללשכה.'], en: ['More services now available online', 'Additional government services can now be completed online, with no need to visit an office.'] },
    { tag: ['נגישות', 'Accessibility'], he: ['שיפורי נגישות באתר', 'הוספנו מצב ניגודיות גבוהה והגדלת טקסט, והאתר זמין בעברית ובאנגלית.'], en: ['Accessibility improvements', 'We added high-contrast mode and larger text, and the site is available in Hebrew and English.'] },
    { tag: ['היערכות', 'Preparedness'], he: ['הנחיות התגוננות לציבור', 'הנחיות פיקוד העורף העדכניות זמינות תמיד באתר ובאפליקציית פיקוד העורף.'], en: ['Civil defense guidance', 'The latest Home Front Command guidelines are always available on its website and app.'] },
  ];

  const HOTLINES = [
    ['100', 'משטרה', 'Police'], ['101', 'מגן דוד אדום', 'Magen David Adom'],
    ['102', 'כבאות והצלה', 'Fire & Rescue'], ['104', 'פיקוד העורף', 'Home Front Command'],
    ['106', 'מוקד עירוני', 'Municipal hotline'],
  ];

  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || localStorage.getItem('lang') || 'he';
  if (!T[lang]) lang = 'he';
  let query = '';

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  function renderServices() {
    const list = $('#serviceList'); list.replaceChildren();
    const q = query.trim().toLowerCase();
    let shown = 0;
    SERVICES.forEach((s) => {
      const hay = [s.key, ...s.he, ...s.en].join(' ').toLowerCase();
      if (q && !hay.includes(q)) return;
      shown++;
      const li = el('li', 'service');
      const a = el('a'); a.href = '#services';
      a.append(el('span', 'service-icon', s.icon), el('h3', null, s[lang][0]), el('p', null, s[lang][1]), el('span', 'more', T[lang].more + (lang === 'he' ? ' ←' : ' →')));
      li.append(a); list.append(li);
    });
    $('#noResults').hidden = shown > 0;
  }

  function render() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.title = t.title;
    document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t[n.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = t[n.dataset.i18nPh]; });
    document.querySelectorAll('[data-i18n-aria]').forEach((n) => { n.setAttribute('aria-label', t[n.dataset.i18nAria]); });
    const btn = $('#lang'); btn.textContent = t.switchTo; btn.lang = lang === 'he' ? 'en' : 'he';

    renderServices();

    const ml = $('#ministryList'); ml.replaceChildren();
    MINISTRIES.forEach((m) => { const li = el('li'); const a = el('a', null, lang === 'he' ? m[0] : m[1]); a.href = '#ministries'; li.append(a); ml.append(li); });

    const ul = $('#updateList'); ul.replaceChildren();
    UPDATES.forEach((u) => {
      const art = el('article', 'update');
      art.append(el('span', 'tag', u.tag[lang === 'he' ? 0 : 1]), el('h3', null, u[lang][0]), el('p', null, u[lang][1]));
      ul.append(art);
    });

    const hl = $('#hotlineList'); hl.replaceChildren();
    HOTLINES.forEach((h) => {
      const li = el('li'); const a = el('a'); a.href = 'tel:' + h[0];
      a.append(el('strong', null, h[0]), el('span', null, lang === 'he' ? h[1] : h[2]));
      li.append(a); hl.append(li);
    });
  }

  $('#lang').addEventListener('click', () => { lang = lang === 'he' ? 'en' : 'he'; localStorage.setItem('lang', lang); render(); });

  const toggle = (id, cls) => {
    const b = $(id), key = 'pref-' + cls;
    const set = (on) => { document.body.classList.toggle(cls, on); b.setAttribute('aria-pressed', String(on)); localStorage.setItem(key, on ? '1' : ''); };
    set(localStorage.getItem(key) === '1');
    b.addEventListener('click', () => set(!document.body.classList.contains(cls)));
  };
  toggle('#contrast', 'hc');
  toggle('#fontsize', 'big');

  const input = $('#q');
  input.addEventListener('input', () => { query = input.value; renderServices(); });
  $('.search').addEventListener('submit', () => { query = input.value; renderServices(); $('#services').scrollIntoView({ behavior: 'smooth' }); });
  document.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
    input.value = c.textContent; query = c.dataset.q; renderServices(); $('#services').scrollIntoView({ behavior: 'smooth' });
  }));

  $('#year').textContent = new Date().getFullYear();
  render();
})();
