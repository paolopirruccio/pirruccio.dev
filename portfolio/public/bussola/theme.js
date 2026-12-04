/**
 * Bussola appearance settings: automatic, dark, and light palettes with independent fonts.
 */
(function () {
    const THEMES = ['auto', 'black', 'white'];
    const FONTS = {
        // Inter e Instrument Serif sono ospitati in locale (vendor/fonts): nessuna richiesta esterna.
        inter: { url: null },
        bricolage: {
            url: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap'
        },
        instrument: { url: null },
        opendyslexic: {
            url: 'https://cdn.jsdelivr.net/npm/opendyslexic@0.0.3/index.css'
        },
        atkinson: {
            url: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap'
        },
        dm_sans: {
            url: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap'
        },
        lora: {
            url: 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap'
        },
        nunito: {
            url: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap'
        },
        source_sans: {
            url: 'https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700;800&display=swap'
        },
        fira_code: {
            url: 'https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&display=swap'
        }
    };

    function loadFont(name) {
        const font = FONTS[name];
        if (!font || !font.url || document.querySelector('link[data-bussola-font="' + name + '"]')) return;
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = font.url;
        link.setAttribute('data-bussola-font', name);
        document.head.appendChild(link);
    }

    function applyResolvedTheme(theme) {
        const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
        const resolvedTheme = theme === 'auto' ? (prefersLight ? 'white' : 'classic') : theme;
        document.documentElement.setAttribute('data-theme', resolvedTheme);
        // Barre di scorrimento, selettori di data/ora e barra del browser seguono il tema effettivo.
        const light = resolvedTheme === 'white';
        document.documentElement.style.colorScheme = light ? 'light' : 'dark';
        const schemeMeta = document.querySelector('meta[name="color-scheme"]');
        if (schemeMeta) schemeMeta.content = light ? 'light' : 'dark';
        let themeMeta = document.querySelector('meta[name="theme-color"]');
        if (!themeMeta) { themeMeta = document.createElement('meta'); themeMeta.name = 'theme-color'; document.head.appendChild(themeMeta); }
        themeMeta.content = { white: '#ffffff', black: '#000000' }[resolvedTheme] || '#111113';
        document.documentElement.setAttribute('data-theme-choice', theme);
    }

    function applyTheme(theme) {
        if (!THEMES.includes(theme)) theme = 'auto';
        applyResolvedTheme(theme);
        localStorage.setItem('bussola_theme', theme);
    }

    function applyFont(name) {
        if (!FONTS[name]) name = 'inter';
        document.documentElement.setAttribute('data-font', name);
        loadFont(name);
        localStorage.setItem('bussola_font', name);
        const select = document.getElementById('bussolaFontSelect');
        if (select && select.value !== name) select.value = name;
    }

    // The old "classic" palette was the default; make that default follow the device.
    const savedTheme = localStorage.getItem('bussola_theme');
    const legacyToTheme = { classic: 'auto', letterato: 'white', dislessia: 'white' };
    applyTheme(THEMES.includes(savedTheme) ? savedTheme : (legacyToTheme[savedTheme] || 'auto'));
    if (window.matchMedia) {
        const colorPreference = window.matchMedia('(prefers-color-scheme: light)');
        const onColorPreferenceChange = function () {
            const selectedTheme = localStorage.getItem('bussola_theme') || 'auto';
            if (selectedTheme === 'auto') applyResolvedTheme('auto');
        };
        if (colorPreference.addEventListener) colorPreference.addEventListener('change', onColorPreferenceChange);
        else if (colorPreference.addListener) colorPreference.addListener(onColorPreferenceChange);
    }
    localStorage.removeItem('bussola_color_scheme');
    applyFont(localStorage.getItem('bussola_font') || 'inter');

    function injectSettings() {
        if (document.getElementById('bussolaSettingsOverlay')) return;

        const trigger = document.createElement('div');
        trigger.className = 'bussola-settings-trigger visible';
        trigger.id = 'bussolaSettingsTrigger';
        trigger.innerHTML = '<button onclick="BussolaSettings.open()" class="scroll-btn" title="Impostazioni" aria-label="Impostazioni"><i class="ri-settings-3-line"></i></button>';
        document.body.appendChild(trigger);

        const overlay = document.createElement('div');
        overlay.className = 'bs-overlay';
        overlay.id = 'bussolaSettingsOverlay';
        overlay.addEventListener('click', function (event) { if (event.target === overlay) window.BussolaSettings.close(); });
        const fonts = [
            ['inter', 'Inter'], ['bricolage', 'Bricolage Grotesque'], ['instrument', 'Instrument Serif'],
            ['opendyslexic', 'OpenDyslexic'], ['atkinson', 'Atkinson Hyperlegible'], ['dm_sans', 'DM Sans'],
            ['lora', 'Lora'], ['nunito', 'Nunito'], ['source_sans', 'Source Sans 3'], ['fira_code', 'Fira Code']
        ];
        const themes = [['auto', 'theme_auto', 'Automatico'], ['black', 'theme_dark', 'Scuro'], ['white', 'theme_light', 'Chiaro']];
        overlay.innerHTML = [
            '<section class="bs-sheet" role="dialog" aria-modal="true" aria-labelledby="bussolaSettingsTitle">',
            '  <div class="bs-handle" aria-hidden="true"></div>',
            '  <div class="bs-head">',
            '    <h2 id="bussolaSettingsTitle" data-i18n="nav_settings">Impostazioni</h2>',
            '    <button type="button" class="bs-close" aria-label="Chiudi" data-i18n-aria-label="close" onclick="BussolaSettings.close()"><i class="ri-close-line" aria-hidden="true"></i></button>',
            '  </div>',
            '  <p class="bs-label" id="bsThemeLabel" data-i18n="settings_theme">Tema</p>',
            '  <div class="bs-themes" id="bussolaThemeGrid" role="radiogroup" aria-labelledby="bsThemeLabel">',
            themes.map(function (t) {
                return '    <button type="button" class="bs-theme" role="radio" data-theme="' + t[0] + '" onclick="BussolaSettings.selectTheme(\'' + t[0] + '\')">' +
                    '<span class="bs-preview bs-preview-' + t[0] + '" aria-hidden="true"><span></span><span></span></span>' +
                    '<span class="bs-theme-name" data-i18n="' + t[1] + '">' + t[2] + '</span></button>';
            }).join(''),
            '  </div>',
            '  <p class="bs-label" id="bsLangLabel" data-i18n="settings_language">Lingua</p>',
            '  <div class="bs-seg" role="group" aria-labelledby="bsLangLabel">',
            '    <button type="button" class="bs-seg-btn" id="bussolaLangIT" lang="it" onclick="BussolaSettings.setLang(\'it\')">Italiano</button>',
            '    <button type="button" class="bs-seg-btn" id="bussolaLangEN" lang="en" onclick="BussolaSettings.setLang(\'en\')">English</button>',
            '  </div>',
            '  <p class="bs-label" data-i18n="settings_reading">Lettura e preferenze</p>',
            '  <div class="bs-group">',
            '    <label class="bs-row" for="bussolaFontSelect">',
            '      <span data-i18n="settings_font">Carattere</span>',
            '      <span class="bs-select-wrap"><select id="bussolaFontSelect" class="bs-select">',
            fonts.map(function (f) { return '<option value="' + f[0] + '">' + f[1] + '</option>'; }).join(''),
            '      </select><i class="ri-arrow-down-s-line" aria-hidden="true"></i></span>',
            '    </label>',
            '    <label class="bs-row" for="bussolaLinksNewTab">',
            '      <span data-i18n="links_new_tab">Apri i link in una nuova scheda</span>',
            '      <input id="bussolaLinksNewTab" class="bs-switch" type="checkbox" role="switch">',
            '    </label>',
            '    <label class="bs-row" for="bussolaFiltersDefaultVisible">',
            '      <span data-i18n="filters_default_visible">Mostra i filtri aperti di default</span>',
            '      <input id="bussolaFiltersDefaultVisible" class="bs-switch" type="checkbox" role="switch">',
            '    </label>',
            '  </div>',
            '</section>'
        ].join('');
        document.body.appendChild(overlay);

        document.getElementById('bussolaFontSelect').addEventListener('change', function () {
            applyFont(this.value);
        });
        document.getElementById('bussolaLinksNewTab').addEventListener('change', function () {
            localStorage.setItem('bussola_links_new_tab', String(this.checked));
            if (typeof window.renderLinks === 'function') window.renderLinks();
        });
        document.getElementById('bussolaFiltersDefaultVisible').addEventListener('change', function () {
            localStorage.setItem('bussola_filters_default_visible', String(this.checked));
            window.dispatchEvent(new CustomEvent('bussola:filters-default-changed', { detail: { visible: this.checked } }));
        });
        // Il pannello nasce dopo la traduzione iniziale della pagina: traducilo subito.
        if (window.BussolaI18n && window.BussolaI18n.applyDataI18n) window.BussolaI18n.applyDataI18n(localStorage.getItem('bussola_lang') || 'it');
        refreshGrid();
        refreshLang();
        refreshLinkTargetPreference();
        refreshFilterDefaultPreference();

    }

    function refreshGrid() {
        const current = localStorage.getItem('bussola_theme') || 'auto';
        document.querySelectorAll('#bussolaThemeGrid .bs-theme').forEach(function (card) {
            const selected = card.dataset.theme === current;
            card.classList.toggle('active', selected);
            card.setAttribute('aria-checked', String(selected));
        });
    }

    function refreshLang() {
        const lang = localStorage.getItem('bussola_lang') || 'it';
        const it = document.getElementById('bussolaLangIT');
        const en = document.getElementById('bussolaLangEN');
        [[it, 'it'], [en, 'en']].forEach(function (pair) {
            if (!pair[0]) return;
            pair[0].classList.toggle('active', lang === pair[1]);
            pair[0].setAttribute('aria-pressed', String(lang === pair[1]));
        });
    }

    function refreshLinkTargetPreference() {
        const toggle = document.getElementById('bussolaLinksNewTab');
        if (toggle) toggle.checked = localStorage.getItem('bussola_links_new_tab') === 'true';
    }

    function refreshFilterDefaultPreference() {
        const toggle = document.getElementById('bussolaFiltersDefaultVisible');
        if (toggle) toggle.checked = localStorage.getItem('bussola_filters_default_visible') === 'true';
    }

    let lastFocus = null;
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') window.BussolaSettings && window.BussolaSettings.close();
    });

    window.BussolaTheme = {
        get: function () { return localStorage.getItem('bussola_theme') || 'auto'; },
        set: function (theme) { applyTheme(theme); refreshGrid(); }
    };
    window.BussolaSettings = {
        open: function () {
            const overlay = document.getElementById('bussolaSettingsOverlay');
            if (!overlay) return;
            refreshGrid(); refreshLang(); refreshLinkTargetPreference(); refreshFilterDefaultPreference();
            applyFont(localStorage.getItem('bussola_font') || 'inter');
            lastFocus = document.activeElement;
            overlay.classList.add('active');
            document.documentElement.classList.add('bs-open');
            const close = overlay.querySelector('.bs-close');
            if (close) setTimeout(function () { close.focus({ preventScroll: true }); }, 50);
        },
        close: function () {
            const overlay = document.getElementById('bussolaSettingsOverlay');
            if (!overlay || !overlay.classList.contains('active')) return;
            overlay.classList.remove('active');
            document.documentElement.classList.remove('bs-open');
            if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
        },
        selectTheme: function (theme) { applyTheme(theme); refreshGrid(); },
        setLang: function (lang) {
            localStorage.setItem('bussola_lang', lang);
            refreshLang();
            if (typeof applyLang === 'function') applyLang(lang);
            else if (window.BussolaI18n) window.BussolaI18n.applyDataI18n(lang);
            refreshLinkTargetPreference();
        }
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectSettings);
    else injectSettings();
})();
