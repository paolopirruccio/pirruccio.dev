/**
 * Navigazione della Bussola.
 * Desktop: barra in alto con marchio, sezioni e azioni (Aiuto, Impostazioni).
 * Mobile: dock in basso per le sezioni; le azioni diventano due pulsanti rotondi in alto.
 */
function initNavbar() {
    // fill: false = la variante piena dell'icona non regge (ri-presentation-fill si deforma): resta a linea.
    const pages = [
        { id: 'aule',      i18nKey: 'nav_aule',      label: 'Aule libere', icon: 'ri-door-open',    url: './aule.html' },
        { id: 'links',     i18nKey: 'nav_links',     label: 'Servizi',     icon: 'ri-bookmark',     url: './links.html' },
        { id: 'lezioni',   i18nKey: 'nav_lezioni',   label: 'Lezioni',     icon: 'ri-presentation', fill: false, url: './lezioni.html' },
        { id: 'orientati', i18nKey: 'nav_orientati', label: 'Orientati',   icon: 'ri-map-2',        url: './orientati.html' }
    ];
    const i18n = window.BussolaI18n || { t: k => '' };
    const t = (key, fallback) => i18n.t(key) || fallback;

    // Netlify serve anche URL "puliti" (/bussola/aule): confronta l'ultimo segmento senza .html.
    const slug = window.location.pathname.replace(/\/$/, '').split('/').pop().replace(/\.html$/, '');
    const current = pages.find(p => p.id === slug)?.id || '';

    const header = document.createElement('div');
    header.className = 'bn-header';
    header.innerHTML = `
        <a class="bn-brand" href="./aule.html">
            <img src="assets/compass-96.webp" alt="" width="30" height="30" decoding="async">
            <span>La Bussola</span>
        </a>
        <nav class="bn-nav" aria-label="${t('nav_sections', 'Sezioni')}" data-i18n-aria-label="nav_sections">
            ${pages.map(page => {
                const active = current === page.id;
                return `<a href="${page.url}" class="bn-tab"${active ? ' aria-current="page"' : ''}>
                    <span class="bn-tab-icon" aria-hidden="true"><i class="${page.icon}-${active && page.fill !== false ? 'fill' : 'line'}"></i></span>
                    <span class="bn-tab-label" data-i18n="${page.i18nKey}">${t(page.i18nKey, page.label)}</span>
                </a>`;
            }).join('')}
        </nav>
        <div class="bn-actions">
            <a class="bn-fab bn-help" href="./aiuto.html"${slug === 'aiuto' ? ' aria-current="page"' : ''}
               title="${t('nav_help', 'Aiuto')}" aria-label="${t('nav_help', 'Aiuto')}" data-i18n-aria-label="nav_help">
                <i class="ri-question-line" aria-hidden="true"></i>
            </a>
            <button type="button" class="bn-fab bn-settings" title="${t('nav_settings', 'Impostazioni')}"
                    aria-label="${t('nav_settings', 'Impostazioni')}" data-i18n-aria-label="nav_settings" aria-haspopup="dialog">
                <i class="ri-settings-3-line" aria-hidden="true"></i>
            </button>
        </div>`;
    header.querySelector('.bn-settings').addEventListener('click', () => window.BussolaSettings && window.BussolaSettings.open());
    document.body.insertBefore(header, document.body.firstChild);
    document.body.classList.add('has-bn');

    // Bordo della barra solo quando il contenuto le scorre sotto.
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    // Prima lettura al frame successivo: leggere scrollY subito dopo aver inserito la barra forzava un reflow.
    requestAnimationFrame(onScroll);
}

document.addEventListener('DOMContentLoaded', initNavbar);
