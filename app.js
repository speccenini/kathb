const APP_DATA = {
  sources: {
    compendium: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
    rosary: 'https://www.vatican.va/special/rosary/documents/misteri_ge.html',
    mass: 'https://www.vatican.va/news_services/liturgy/libretti/2011/messale_germania2011.pdf'
  },
  categories: [
    'Grundgebete',
    'Mariengebete',
    'Rosenkranz',
    'Tagesgebete',
    'Busse und Beichte',
    'Heiliger Geist',
    'Familie',
    'Verstorbene',
    'Liturgische Grundtexte'
  ],
  prayers: [
    {
      id: 'kreuzzeichen',
      title: 'Kreuzzeichen',
      category: 'Grundgebete',
      language: 'de',
      tradition: 'katholisch',
      text: 'Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen.',
      shortIntroduction: 'Das Kreuzzeichen eroeffnet und beschliesst viele katholische Gebete.',
      sourceLabel: 'Katechismus-Kompendium (Anhang A)',
      sourceUrl: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Grundgebet', 'Dreifaltigkeit', 'Alltag'],
      isMvp: true
    },
    {
      id: 'vaterunser',
      title: 'Vaterunser',
      category: 'Grundgebete',
      language: 'de',
      tradition: 'katholisch',
      text: 'Vater unser im Himmel, dein Name werde geheiligt. Dein Reich komme. Dein Wille geschehe, wie im Himmel so auf Erden. Unser taegliches Brot gib uns heute. Und vergib uns unsere Schuld, wie auch wir vergeben unsern Schuldigern. Und fuehre uns nicht in Versuchung, sondern erloese uns von dem Boesen. Amen.',
      sourceLabel: 'Katechismus-Kompendium (Das Gebet des Herrn)',
      sourceUrl: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Grundgebet', 'Neues Testament', 'Alltag'],
      isMvp: true
    },
    {
      id: 'ave-maria',
      title: 'Gegruesset seist du, Maria (Ave Maria)',
      category: 'Mariengebete',
      language: 'de',
      tradition: 'katholisch',
      text: 'Gegruesset seist du, Maria, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte fuer uns Suender jetzt und in der Stunde unseres Todes. Amen.',
      shortIntroduction: 'Das Ave Maria ist das zentrale Mariengebet im Rosenkranz.',
      sourceLabel: 'Katechismus-Kompendium (Anhang A)',
      sourceUrl: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Mariengebet', 'Rosenkranz', 'Fuerbitte'],
      isMvp: true
    },
    {
      id: 'ehre-sei-dem-vater',
      title: 'Ehre sei dem Vater',
      category: 'Grundgebete',
      language: 'de',
      tradition: 'katholisch',
      text: 'Ehre sei dem Vater und dem Sohn und dem Heiligen Geist. Wie im Anfang, so auch jetzt und alle Zeit und in Ewigkeit. Amen.',
      sourceLabel: 'Katechismus-Kompendium (Anhang A)',
      sourceUrl: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Grundgebet', 'Doxologie', 'Rosenkranz'],
      isMvp: true
    },
    {
      id: 'credo',
      title: 'Apostolisches Glaubensbekenntnis (Credo)',
      category: 'Grundgebete',
      language: 'de',
      tradition: 'katholisch',
      text: 'Ich glaube an Gott, den Vater, den Allmaechtigen, den Schoepfer des Himmels und der Erde, und an Jesus Christus, seinen eingeborenen Sohn, unsern Herrn, empfangen durch den Heiligen Geist, geboren von der Jungfrau Maria, gelitten unter Pontius Pilatus, gekreuzigt, gestorben und begraben, hinabgestiegen in das Reich des Todes, am dritten Tage auferstanden von den Toten, aufgefahren in den Himmel; er sitzt zur Rechten Gottes, des allmaechtigen Vaters; von dort wird er kommen, zu richten die Lebenden und die Toten. Ich glaube an den Heiligen Geist, die heilige katholische Kirche, Gemeinschaft der Heiligen, Vergebung der Suenden, Auferstehung der Toten und das ewige Leben. Amen.',
      shortIntroduction: 'Das Credo bekennt den Kern des christlichen Glaubens.',
      sourceLabel: 'Katechismus-Kompendium (Das Credo)',
      sourceUrl: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Grundgebet', 'Glaubensbekenntnis', 'Rosenkranz'],
      isMvp: true
    },
    {
      id: 'ewige-ruhe',
      title: 'Herr, gib ihnen die ewige Ruhe',
      category: 'Verstorbene',
      language: 'de',
      tradition: 'katholisch',
      text: 'Herr, gib ihnen die ewige Ruhe, und das ewige Licht leuchte ihnen. Lass sie ruhen in Frieden. Amen.',
      sourceLabel: 'Katechismus-Kompendium (Anhang A)',
      sourceUrl: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Verstorbene', 'Ruhe', 'Fuerbitte'],
      isMvp: true
    },
    {
      id: 'rosenkranz-freudenreich',
      title: 'Freudenreiche Geheimnisse',
      category: 'Rosenkranz',
      language: 'de',
      tradition: 'katholisch',
      text: '1) Jesus, den du, o Jungfrau, vom Heiligen Geist empfangen hast.\n2) Jesus, den du, o Jungfrau, zu Elisabet getragen hast.\n3) Jesus, den du, o Jungfrau, zu Betlehem geboren hast.\n4) Jesus, den du, o Jungfrau, im Tempel aufgeopfert hast.\n5) Jesus, den du, o Jungfrau, im Tempel wiedergefunden hast.',
      shortIntroduction: 'Meditationen fuer Montag und Samstag.',
      sourceLabel: 'Rosenkranz nach Vatican-Template',
      sourceUrl: 'https://www.vatican.va/special/rosary/documents/misteri_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Rosenkranz', 'Freudenreich', 'Meditation'],
      isMvp: true
    },
    {
      id: 'rosenkranz-lichtreich',
      title: 'Lichtreiche Geheimnisse',
      category: 'Rosenkranz',
      language: 'de',
      tradition: 'katholisch',
      text: '1) Jesus, der von Johannes getauft worden ist.\n2) Jesus, der sich bei der Hochzeit in Kana offenbart hat.\n3) Jesus, der uns das Reich Gottes verkuendet hat.\n4) Jesus, der auf dem Berg verklaert worden ist.\n5) Jesus, der uns die Eucharistie geschenkt hat.',
      shortIntroduction: 'Meditationen fuer Donnerstag.',
      sourceLabel: 'Rosenkranz nach Vatican-Template',
      sourceUrl: 'https://www.vatican.va/special/rosary/documents/misteri_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Rosenkranz', 'Lichtreich', 'Meditation'],
      isMvp: true
    },
    {
      id: 'rosenkranz-schmerzhaft',
      title: 'Schmerzhafte Geheimnisse',
      category: 'Rosenkranz',
      language: 'de',
      tradition: 'katholisch',
      text: '1) Jesus, der fuer uns Blut geschwitzt hat.\n2) Jesus, der fuer uns gegeisselt worden ist.\n3) Jesus, der fuer uns mit Dornen gekroent worden ist.\n4) Jesus, der fuer uns das schwere Kreuz getragen hat.\n5) Jesus, der fuer uns gekreuzigt worden ist.',
      shortIntroduction: 'Meditationen fuer Dienstag und Freitag.',
      sourceLabel: 'Rosenkranz nach Vatican-Template',
      sourceUrl: 'https://www.vatican.va/special/rosary/documents/misteri_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Rosenkranz', 'Schmerzhaft', 'Meditation'],
      isMvp: true
    },
    {
      id: 'rosenkranz-glorreich',
      title: 'Glorreiche Geheimnisse',
      category: 'Rosenkranz',
      language: 'de',
      tradition: 'katholisch',
      text: '1) Jesus, der von den Toten auferstanden ist.\n2) Jesus, der in den Himmel aufgefahren ist.\n3) Jesus, der uns den Heiligen Geist gesandt hat.\n4) Jesus, der dich, o Jungfrau, in den Himmel aufgenommen hat.\n5) Jesus, der dich, o Jungfrau, im Himmel gekroent hat.',
      shortIntroduction: 'Meditationen fuer Mittwoch und Sonntag.',
      sourceLabel: 'Rosenkranz nach Vatican-Template',
      sourceUrl: 'https://www.vatican.va/special/rosary/documents/misteri_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Rosenkranz', 'Glorreich', 'Meditation'],
      isMvp: true
    },
    {
      id: 'rosenkranz-schlussgebet',
      title: 'Schlussversikel und Schlussgebet des Rosenkranzes',
      category: 'Rosenkranz',
      language: 'de',
      tradition: 'katholisch',
      text: 'Bitte fuer uns, heilige Gottesmutter. Dass wir wuerdig werden der Verheissungen Christi.\n\nLasset uns beten.\nGott, dein eingeborener Sohn hat uns durch sein Leben, seinen Tod und seine Auferstehung die Schaetze des ewigen Heiles erworben. Wir verehren diese Geheimnisse im heiligen Rosenkranz der seligen Jungfrau Maria. Lass uns nachahmen, was sie enthalten, und erlangen, was sie verheissen. Darum bitten wir durch Christus, unsern Herrn. Amen.',
      sourceLabel: 'Katechismus-Kompendium / Rosenkranzblock',
      sourceUrl: 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_ge.html',
      licenseStatus: 'gemeinfrei',
      tags: ['Rosenkranz', 'Schlussgebet', 'Liturgische Praxis'],
      isMvp: true
    }
  ],
  rosary: {
    introSteps: [
      'Kreuzzeichen',
      'Apostolisches Glaubensbekenntnis',
      'Vaterunser',
      '3 x Gegruesset seist du, Maria',
      'Ehre sei dem Vater'
    ],
    mysteries: [
      {
        id: 'freudenreiche-geheimnisse',
        title: 'Freudenreiche Geheimnisse',
        weekday: 'Montag und Samstag',
        description: 'Die Freude ueber die Heilsereignisse im Leben Jesu.',
        meditations: [
          'Jesus, den du, o Jungfrau, vom Heiligen Geist empfangen hast.',
          'Jesus, den du, o Jungfrau, zu Elisabet getragen hast.',
          'Jesus, den du, o Jungfrau, zu Betlehem geboren hast.',
          'Jesus, den du, o Jungfrau, im Tempel aufgeopfert hast.',
          'Jesus, den du, o Jungfrau, im Tempel wiedergefunden hast.'
        ]
      },
      {
        id: 'lichtreiche-geheimnisse',
        title: 'Lichtreiche Geheimnisse',
        weekday: 'Donnerstag',
        description: 'Die Offenbarung Jesu als Licht der Welt.',
        meditations: [
          'Jesus, der von Johannes getauft worden ist.',
          'Jesus, der sich bei der Hochzeit in Kana offenbart hat.',
          'Jesus, der uns das Reich Gottes verkuendet hat.',
          'Jesus, der auf dem Berg verklaert worden ist.',
          'Jesus, der uns die Eucharistie geschenkt hat.'
        ]
      },
      {
        id: 'schmerzhafte-geheimnisse',
        title: 'Schmerzhafte Geheimnisse',
        weekday: 'Dienstag und Freitag',
        description: 'Die Leiden Christi fuer uns.',
        meditations: [
          'Jesus, der fuer uns Blut geschwitzt hat.',
          'Jesus, der fuer uns gegeisselt worden ist.',
          'Jesus, der fuer uns mit Dornen gekroent worden ist.',
          'Jesus, der fuer uns das schwere Kreuz getragen hat.',
          'Jesus, der fuer uns gekreuzigt worden ist.'
        ]
      },
      {
        id: 'glorreiche-geheimnisse',
        title: 'Glorreiche Geheimnisse',
        weekday: 'Mittwoch und Sonntag',
        description: 'Die Auferstehung und Herrlichkeit Jesu.',
        meditations: [
          'Jesus, der von den Toten auferstanden ist.',
          'Jesus, der in den Himmel aufgefahren ist.',
          'Jesus, der uns den Heiligen Geist gesandt hat.',
          'Jesus, der dich, o Jungfrau, in den Himmel aufgenommen hat.',
          'Jesus, der dich, o Jungfrau, im Himmel gekroent hat.'
        ]
      }
    ],
    closingVersicle: [
      'Bitte fuer uns, heilige Gottesmutter.',
      'Dass wir wuerdig werden der Verheissungen Christi.'
    ],
    closingPrayer:
      'Gott, dein eingeborener Sohn hat uns durch sein Leben, seinen Tod und seine Auferstehung die Schaetze des ewigen Heiles erworben. Wir verehren diese Geheimnisse im heiligen Rosenkranz der seligen Jungfrau Maria. Lass uns nachahmen, was sie enthalten, und erlangen, was sie verheissen. Darum bitten wir durch Christus, unsern Herrn. Amen.'
  },
  gottesdienst: {
    title: 'Heilige Messe (Template)',
    subtitle:
      'Feste Grundstruktur der Messfeier in deutscher Sprache. Lesungen und Evangelium bleiben taeglich variabel.',
    sourceLabel: 'Messbuch fuer die Feier - Apostolische Reise nach Deutschland (2011)',
    sourceUrl: 'https://www.vatican.va/news_services/liturgy/libretti/2011/messale_germania2011.pdf',
    sections: [
      {
        title: '1) Eroeffnungsriten',
        blocks: [
          {
            label: 'Liturgischer Gruss',
            lines: ['Papst: Der Friede sei mit euch.', 'Gemeinde: Und mit deinem Geiste.']
          },
          {
            label: 'Bussakt',
            lines: [
              'Papst: Brueder und Schwestern, damit wir die heiligen Geheimnisse in rechter Weise feiern koennen, wollen wir bekennen, dass wir gesuendigt haben.',
              'Gemeinde: Ich bekenne Gott, dem Allmaechtigen ... durch meine Schuld, durch meine Schuld, durch meine grosse Schuld.',
              'Papst: Der allmaechtige Gott erbarme sich unser. Er lasse uns die Suenden nach und fuehre uns zum ewigen Leben.',
              'Gemeinde: Amen.'
            ]
          },
          {
            label: 'Tagesgebet',
            lines: ['Papst: Lasset uns beten.']
          }
        ]
      },
      {
        title: '2) Wortgottesdienst',
        blocks: [
          {
            label: 'Nach der Lesung',
            lines: ['Lektor: Wort des lebendigen Gottes.', 'Gemeinde: Dank sei Gott.']
          },
          {
            label: 'Evangeliums-Dialog',
            lines: [
              'Diakon: Der Herr sei mit euch.',
              'Gemeinde: Und mit deinem Geiste.',
              'Diakon: Aus dem heiligen Evangelium nach ...',
              'Gemeinde: Ehre sei dir, o Herr.',
              'Diakon: Evangelium unseres Herrn Jesus Christus.',
              'Gemeinde: Lob sei dir, Christus.'
            ]
          }
        ]
      },
      {
        title: '3) Eucharistische Liturgie',
        blocks: [
          {
            label: 'Einladung zum Gabengebet',
            lines: [
              'Papst: Betet, Brueder und Schwestern, dass mein und euer Opfer Gott, dem allmaechtigen Vater, gefalle.',
              'Gemeinde: Der Herr nehme das Opfer an aus deinen Haenden zum Lob und Ruhm seines Namens, zum Segen fuer uns und seine ganze heilige Kirche.'
            ]
          },
          {
            label: 'Friedensgebet und Friedenszeichen',
            lines: [
              'Papst: Der Herr hat zu seinen Aposteln gesagt: Frieden hinterlasse ich euch, meinen Frieden gebe ich euch ...',
              'Diakon: Gebt einander ein Zeichen des Friedens und der Versoehnung.'
            ]
          },
          {
            label: 'Einsetzungsworte',
            lines: [
              'NEHMET UND ESSET ALLE DAVON: DAS IST MEIN LEIB, DER FUER EUCH HINGEGEBEN WIRD.',
              'NEHMET UND TRINKET ALLE DARAUS: DAS IST DER KELCH DES NEUEN UND EWIGEN BUNDES ... TUT DIES ZU MEINEM GEDAECHTNIS.'
            ]
          }
        ]
      },
      {
        title: '4) Kommunionritus',
        blocks: [
          {
            label: 'Einladung zur Kommunion',
            lines: [
              'Papst: Seht das Lamm Gottes, das hinwegnimmt die Suende der Welt.',
              'Gemeinde: Herr, ich bin nicht wuerdig, dass du eingehst unter mein Dach, aber sprich nur ein Wort, so wird meine Seele gesund.'
            ]
          },
          {
            label: 'Weitere Formeln',
            lines: [
              'Papst: Selig, die zum Hochzeitsmahl des Lammes geladen sind.',
              'Papst: Der Leib Christi schenke mir das ewige Leben.',
              'Papst: Das Blut Christi schenke mir das ewige Leben.'
            ]
          }
        ]
      },
      {
        title: '5) Schluss',
        blocks: [
          {
            label: 'Schlussgebet (Beispiel)',
            lines: [
              'Papst: Lasset uns beten. Allmaechtiger Gott, in der Feier der Eucharistie haben wir den Tod des Herrn verkuendet...',
              'Gemeinde: Amen.'
            ]
          }
        ]
      }
    ]
  }
};

const THEME_MODES = ['system', 'light', 'dark'];
const FONT_SIZES = ['small', 'medium', 'large', 'very_large'];
const ANGELUS_TIMES = ['06:00', '12:00', '18:00'];
const STORAGE_KEYS = {
  themeMode: 'kb.settings.theme_mode',
  fontSize: 'kb.settings.font_size',
  favorites: 'kb.settings.favorites',
  angelus: 'kb.settings.angelus'
};

const state = {
  themeMode: readStorage(STORAGE_KEYS.themeMode, 'system'),
  fontSize: readStorage(STORAGE_KEYS.fontSize, 'medium'),
  favorites: readStorage(STORAGE_KEYS.favorites, []),
  angelus: readStorage(STORAGE_KEYS.angelus, {
    '06:00': true,
    '12:00': true,
    '18:00': true
  })
};

const rosaryGuideState = {
  mystery: null,
  sequence: [],
  index: 0
};

if (!THEME_MODES.includes(state.themeMode)) {
  state.themeMode = 'system';
}
if (!FONT_SIZES.includes(state.fontSize)) {
  state.fontSize = 'medium';
}
if (!Array.isArray(state.favorites)) {
  state.favorites = [];
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  applyTheme();
  applyFontSize();
  bindSystemThemeListener();

  const page = document.body.dataset.page;
  switch (page) {
    case 'home':
      initHomePage();
      break;
    case 'prayers':
      initPrayersPage();
      break;
    case 'prayer-detail':
      initPrayerDetailPage();
      break;
    case 'rosary':
      initRosaryPage();
      break;
    case 'gottesdienst':
      initGottesdienstPage();
      break;
    case 'settings':
      initSettingsPage();
      break;
    default:
      break;
  }
});

function initNavigation() {
  const page = document.body.dataset.page;
  const pageToTab = {
    home: 'home',
    prayers: 'prayers',
    'prayer-detail': 'prayers',
    rosary: 'rosary',
    gottesdienst: 'gottesdienst',
    settings: 'settings'
  };

  const activeTab = pageToTab[page];
  document.querySelectorAll('[data-nav]').forEach((link) => {
    if (link.dataset.nav === activeTab) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

function initHomePage() {
  setText('home-category-count', String(APP_DATA.categories.length));
  setText('home-prayer-count', String(APP_DATA.prayers.length));
  setText('home-mystery-count', String(APP_DATA.rosary.mysteries.length));

  const container = document.getElementById('home-featured-prayers');
  if (!container) {
    return;
  }

  const featured = APP_DATA.prayers.slice(0, 3);
  container.innerHTML = featured
    .map((prayer) => renderPrayerCard(prayer, false))
    .join('');
}

function initPrayersPage() {
  const categorySelect = document.getElementById('prayer-category');
  if (categorySelect) {
    categorySelect.innerHTML += APP_DATA.categories
      .map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
      .join('');
  }

  const search = document.getElementById('prayer-search');
  const favoritesOnly = document.getElementById('prayer-favorites-only');

  const render = () => {
    const term = search && 'value' in search ? String(search.value).trim().toLowerCase() : '';
    const category = categorySelect && 'value' in categorySelect ? String(categorySelect.value) : '';
    const favoriteFilter = favoritesOnly && 'checked' in favoritesOnly ? Boolean(favoritesOnly.checked) : false;

    const filtered = APP_DATA.prayers.filter((prayer) => {
      if (category && prayer.category !== category) {
        return false;
      }
      if (favoriteFilter && !isFavorite(prayer.id)) {
        return false;
      }
      if (!term) {
        return true;
      }

      const haystack = [prayer.title, prayer.text, prayer.category, prayer.tags.join(' ')].join(' ').toLowerCase();
      return haystack.includes(term);
    });

    setText('prayer-results-meta', `${filtered.length} Gebete gefunden`);
    renderPrayerGroups(filtered);
  };

  if (search) {
    search.addEventListener('input', render);
  }
  if (categorySelect) {
    categorySelect.addEventListener('change', render);
  }
  if (favoritesOnly) {
    favoritesOnly.addEventListener('change', render);
  }

  render();
}

function initPrayerDetailPage() {
  const detailContainer = document.getElementById('prayer-detail');
  if (!detailContainer) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const prayer = APP_DATA.prayers.find((entry) => entry.id === id);

  if (!prayer) {
    detailContainer.innerHTML = `
      <h1>Gebet nicht gefunden</h1>
      <p class="error-text">Die angeforderte Gebetsseite existiert nicht.</p>
      <p><a class="back-link" href="prayers.html">Zurueck zur Gebetsliste</a></p>
    `;
    return;
  }

  detailContainer.innerHTML = `
    <h1 class="detail-title">${escapeHtml(prayer.title)}</h1>
    <p class="info-line">${escapeHtml(prayer.category)} · ${escapeHtml(prayer.licenseStatus)}</p>
    ${
      prayer.shortIntroduction
        ? `<p class="subtitle">${escapeHtml(prayer.shortIntroduction)}</p>`
        : ''
    }
    <p class="detail-text">${escapeHtml(prayer.text)}</p>
    <p class="info-line"><strong>Quelle:</strong> ${escapeHtml(prayer.sourceLabel)}</p>
    ${
      prayer.sourceUrl
        ? `<p class="info-line"><strong>Link:</strong> <a class="back-link" href="${escapeHtml(
            prayer.sourceUrl
          )}" target="_blank" rel="noreferrer">vatican.va</a></p>`
        : ''
    }
    <p class="info-line"><strong>Tags:</strong> ${escapeHtml(prayer.tags.join(', '))}</p>
    <div class="cta-row">
      <button data-fav-id="${escapeHtml(prayer.id)}" class="fav-btn ${
        isFavorite(prayer.id) ? 'is-active' : ''
      }" type="button">${isFavorite(prayer.id) ? 'Favorit entfernen' : 'Als Favorit markieren'}</button>
      <a class="btn btn-secondary" href="prayers.html">Zurueck zur Liste</a>
    </div>
  `;

  bindFavoriteButtons(detailContainer);
}

function initRosaryPage() {
  const container = document.getElementById('rosary-mysteries');
  if (!container) {
    return;
  }

  const mysteryCards = APP_DATA.rosary.mysteries
    .map(
      (mystery) => `
      <article class="mystery-card">
        <h2>${escapeHtml(mystery.title)}</h2>
        <p class="info-line"><strong>Gebetstage:</strong> ${escapeHtml(mystery.weekday)}</p>
        <p class="subtitle">${escapeHtml(mystery.description)}</p>
        <ol class="mystery-steps">
          ${mystery.meditations.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
        </ol>
        <div class="cta-row">
          <button class="btn btn-primary" data-mystery-start="${escapeHtml(mystery.id)}" type="button">
            Gefuehrtes Gebet starten
          </button>
        </div>
      </article>
    `
    )
    .join('');

  const closingCard = `
    <article class="mystery-card">
      <h2>Schlussversikel und Schlussgebet</h2>
      <p class="detail-text">${escapeHtml(APP_DATA.rosary.closingVersicle.join('\n'))}</p>
      <p class="detail-text">${escapeHtml(APP_DATA.rosary.closingPrayer)}</p>
      <p class="prayer-source">
        Quelle:
        <a class="back-link" href="${escapeHtml(APP_DATA.sources.compendium)}" target="_blank" rel="noreferrer">vatican.va</a>
      </p>
    </article>
  `;

  container.innerHTML = `${mysteryCards}${closingCard}`;

  container.querySelectorAll('[data-mystery-start]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.mysteryStart;
      const mystery = APP_DATA.rosary.mysteries.find((entry) => entry.id === id);
      if (!mystery) {
        return;
      }
      startRosaryGuide(mystery);
    });
  });

  const prev = document.getElementById('rosary-prev');
  const next = document.getElementById('rosary-next');
  const reset = document.getElementById('rosary-reset');

  if (prev) {
    prev.addEventListener('click', () => {
      rosaryGuideState.index = Math.max(0, rosaryGuideState.index - 1);
      renderRosaryGuide();
    });
  }
  if (next) {
    next.addEventListener('click', () => {
      rosaryGuideState.index = Math.min(rosaryGuideState.sequence.length - 1, rosaryGuideState.index + 1);
      renderRosaryGuide();
    });
  }
  if (reset) {
    reset.addEventListener('click', resetRosaryGuide);
  }
}

function initGottesdienstPage() {
  const container = document.getElementById('gottesdienst-content');
  if (!container) {
    return;
  }

  const sections = APP_DATA.gottesdienst.sections
    .map(
      (section) => `
        <section class="mass-section">
          <h2>${escapeHtml(section.title)}</h2>
          <div class="stack">
            ${section.blocks
              .map(
                (block) => `
                  <article class="mass-block">
                    <h3>${escapeHtml(block.label)}</h3>
                    <ul class="dialogue-list">
                      ${block.lines.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
                    </ul>
                  </article>
                `
              )
              .join('')}
          </div>
        </section>
      `
    )
    .join('');

  container.innerHTML = `
    <article class="card">
      <h1>${escapeHtml(APP_DATA.gottesdienst.title)}</h1>
      <p class="subtitle">${escapeHtml(APP_DATA.gottesdienst.subtitle)}</p>
      <p class="info-line">
        <strong>Quelle:</strong> ${escapeHtml(APP_DATA.gottesdienst.sourceLabel)}
        (<a class="back-link" href="${escapeHtml(
          APP_DATA.gottesdienst.sourceUrl
        )}" target="_blank" rel="noreferrer">PDF</a>)
      </p>
    </article>
    ${sections}
  `;
}

function initSettingsPage() {
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.addEventListener('click', () => {
      const mode = button.dataset.themeOption;
      if (!THEME_MODES.includes(mode)) {
        return;
      }
      state.themeMode = mode;
      writeStorage(STORAGE_KEYS.themeMode, mode);
      applyTheme();
      refreshSettingsUi();
    });
  });

  document.querySelectorAll('[data-font-option]').forEach((button) => {
    button.addEventListener('click', () => {
      const size = button.dataset.fontOption;
      if (!FONT_SIZES.includes(size)) {
        return;
      }
      state.fontSize = size;
      writeStorage(STORAGE_KEYS.fontSize, size);
      applyFontSize();
      refreshSettingsUi();
    });
  });

  renderAngelusOptions();

  const reset = document.getElementById('reset-settings');
  if (reset) {
    reset.addEventListener('click', () => {
      state.themeMode = 'system';
      state.fontSize = 'medium';
      state.angelus = {
        '06:00': true,
        '12:00': true,
        '18:00': true
      };
      writeStorage(STORAGE_KEYS.themeMode, state.themeMode);
      writeStorage(STORAGE_KEYS.fontSize, state.fontSize);
      writeStorage(STORAGE_KEYS.angelus, state.angelus);
      applyTheme();
      applyFontSize();
      renderAngelusOptions();
      refreshSettingsUi();
    });
  }

  refreshSettingsUi();
}

function renderAngelusOptions() {
  const angelusContainer = document.getElementById('angelus-options');
  if (!angelusContainer) {
    return;
  }

  angelusContainer.innerHTML = ANGELUS_TIMES.map(
    (time) => `
      <label class="angelus-line">
        <span>Erinnerung ${time}</span>
        <input type="checkbox" data-angelus-time="${time}" ${state.angelus[time] ? 'checked' : ''} />
      </label>
    `
  ).join('');

  angelusContainer.querySelectorAll('[data-angelus-time]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const time = checkbox.dataset.angelusTime;
      if (!ANGELUS_TIMES.includes(time)) {
        return;
      }
      state.angelus[time] = checkbox.checked;
      writeStorage(STORAGE_KEYS.angelus, state.angelus);
    });
  });
}

function renderPrayerGroups(prayers) {
  const container = document.getElementById('prayer-groups');
  if (!container) {
    return;
  }

  if (prayers.length === 0) {
    container.innerHTML = '<div class="empty-state">Keine Gebete mit diesem Filter gefunden.</div>';
    return;
  }

  const byCategory = APP_DATA.categories.map((category) => ({
    category,
    items: prayers.filter((prayer) => prayer.category === category)
  }));

  container.innerHTML = byCategory
    .filter((group) => group.items.length > 0)
    .map(
      (group) => `
        <section class="category-group">
          <h2 class="category-title">${escapeHtml(group.category)}</h2>
          <div class="stack">
            ${group.items.map((prayer) => renderPrayerCard(prayer, true)).join('')}
          </div>
        </section>
      `
    )
    .join('');

  bindFavoriteButtons(container);
}

function renderPrayerCard(prayer, withMeta) {
  return `
    <article class="prayer-card">
      <div class="prayer-card-top">
        <div>
          <h3><a href="prayer.html?id=${encodeURIComponent(prayer.id)}">${escapeHtml(prayer.title)}</a></h3>
          <p class="prayer-source">${escapeHtml(prayer.sourceLabel)}</p>
        </div>
        <button class="fav-btn ${isFavorite(prayer.id) ? 'is-active' : ''}" data-fav-id="${escapeHtml(
          prayer.id
        )}" type="button">${isFavorite(prayer.id) ? 'Favorit' : 'Merken'}</button>
      </div>
      ${
        withMeta
          ? `<p class="prayer-meta">${escapeHtml(prayer.category)} · ${escapeHtml(prayer.licenseStatus)}</p>`
          : ''
      }
    </article>
  `;
}

function bindFavoriteButtons(root) {
  root.querySelectorAll('[data-fav-id]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.favId;
      if (!id) {
        return;
      }
      toggleFavorite(id);
      refreshFavoriteButtons(document);

      if (document.body.dataset.page === 'prayers') {
        const trigger = document.getElementById('prayer-search');
        if (trigger) {
          trigger.dispatchEvent(new Event('input'));
        }
      }
    });
  });
}

function refreshFavoriteButtons(root) {
  root.querySelectorAll('[data-fav-id]').forEach((button) => {
    const id = button.dataset.favId;
    if (!id) {
      return;
    }
    const favorite = isFavorite(id);
    button.classList.toggle('is-active', favorite);
    button.textContent = favorite ? 'Favorit' : 'Merken';

    if (document.body.dataset.page === 'prayer-detail') {
      button.textContent = favorite ? 'Favorit entfernen' : 'Als Favorit markieren';
    }
  });
}

function startRosaryGuide(mystery) {
  rosaryGuideState.mystery = mystery;
  rosaryGuideState.sequence = buildRosarySequence(mystery);
  rosaryGuideState.index = 0;

  const guide = document.getElementById('rosary-guide');
  if (guide) {
    guide.classList.remove('is-hidden');
  }
  renderRosaryGuide();
}

function resetRosaryGuide() {
  rosaryGuideState.mystery = null;
  rosaryGuideState.sequence = [];
  rosaryGuideState.index = 0;

  const guide = document.getElementById('rosary-guide');
  if (guide) {
    guide.classList.add('is-hidden');
  }
}

function renderRosaryGuide() {
  if (!rosaryGuideState.mystery || rosaryGuideState.sequence.length === 0) {
    return;
  }

  const title = document.getElementById('rosary-guide-title');
  const progress = document.getElementById('rosary-guide-progress');
  const step = document.getElementById('rosary-current-step');
  const prev = document.getElementById('rosary-prev');
  const next = document.getElementById('rosary-next');

  const currentStep = rosaryGuideState.sequence[rosaryGuideState.index];
  const stepCount = rosaryGuideState.sequence.length;

  if (title) {
    title.textContent = rosaryGuideState.mystery.title;
  }
  if (progress) {
    progress.textContent = `Schritt ${rosaryGuideState.index + 1} von ${stepCount}`;
  }
  if (step) {
    step.textContent = currentStep;
  }

  if (prev) {
    prev.disabled = rosaryGuideState.index === 0;
  }
  if (next) {
    const atEnd = rosaryGuideState.index >= stepCount - 1;
    next.disabled = atEnd;
    next.textContent = atEnd ? 'Fertig' : 'Weiter';
  }
}

function buildRosarySequence(mystery) {
  const sequence = [...APP_DATA.rosary.introSteps];

  mystery.meditations.forEach((meditation, idx) => {
    const decade = idx + 1;
    sequence.push(`Gesaetz ${decade}: Vaterunser`);
    for (let ave = 1; ave <= 10; ave += 1) {
      sequence.push(`Gesaetz ${decade}: Gegruesset seist du, Maria (${ave}/10)`);
    }
    sequence.push(`Gesaetz ${decade}: ${meditation}`);
    sequence.push(`Gesaetz ${decade}: Ehre sei dem Vater`);
  });

  sequence.push(APP_DATA.rosary.closingVersicle[0]);
  sequence.push(APP_DATA.rosary.closingVersicle[1]);
  sequence.push('Lasset uns beten.');
  sequence.push(APP_DATA.rosary.closingPrayer);
  return sequence;
}

function applyTheme() {
  const resolved = resolveThemeMode(state.themeMode);
  document.documentElement.dataset.theme = resolved;
  document.querySelectorAll('.theme-status').forEach((target) => {
    target.textContent = resolved === 'dark' ? 'Dunkel' : 'Hell';
  });
  setText('settings-resolved-theme', resolved === 'dark' ? 'Dunkel' : 'Hell');
}

function applyFontSize() {
  document.documentElement.dataset.fontSize = state.fontSize;
}

function refreshSettingsUi() {
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.themeOption === state.themeMode);
  });

  document.querySelectorAll('[data-font-option]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.fontOption === state.fontSize);
  });

  document.querySelectorAll('[data-angelus-time]').forEach((checkbox) => {
    const time = checkbox.dataset.angelusTime;
    checkbox.checked = Boolean(state.angelus[time]);
  });

  applyTheme();
}

function toggleFavorite(id) {
  const existing = new Set(state.favorites);
  if (existing.has(id)) {
    existing.delete(id);
  } else {
    existing.add(id);
  }
  state.favorites = Array.from(existing);
  writeStorage(STORAGE_KEYS.favorites, state.favorites);
}

function isFavorite(id) {
  return state.favorites.includes(id);
}

function resolveThemeMode(mode) {
  if (mode === 'light' || mode === 'dark') {
    return mode;
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function bindSystemThemeListener() {
  if (!window.matchMedia) {
    return;
  }

  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', () => {
    if (state.themeMode === 'system') {
      applyTheme();
      refreshSettingsUi();
    }
  });
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (_error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function setText(id, value) {
  const target = document.getElementById(id);
  if (target) {
    target.textContent = value;
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
