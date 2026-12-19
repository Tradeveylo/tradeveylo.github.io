'use strict';

(() => {
  const copy = window.tradeCopy;
  const content = window.tradeContent;
  const calculate = window.tradeCalculator.calculate;
  const languageOptions = ['en', 'az', 'ru'];
  const locales = { en: 'en-GB', az: 'az-AZ', ru: 'ru-RU' };
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const form = $('#cost-form');
  const dialog = $('#resource-dialog');
  const icons = {
    truck: '<path d="M2 5h13v11H2zM15 9h4l3 4v3h-7M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm13 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>',
    boxes: '<path d="M3 13h8v8H3zM13 13h8v8h-8zM8 3h8v8H8zM11 3v3m-5 7v3m10-3v3"/>',
    box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7.5 5l9 4"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
    chart: '<path d="M3 4v16h18M7 16l4-5 4 2 5-7M16 6h4v4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>'
  };

  let language = 'en';
  try {
    const candidate = new URL(location.href).searchParams.get('lang') || localStorage.getItem('tradeveylo-language');
    if (languageOptions.includes(candidate)) language = candidate;
  } catch {}
  let routeId = content.routes[0]?.id;
  let stepIndex = 0;
  let category = 'galleryAll';
  let currentBasis = 'weight';
  const sizeInputs = ['cargo', 'otherCargo'];
  let basisValues = {};

  function local(value) {
    return Array.isArray(value) ? value[languageOptions.indexOf(language)] || value[0] || '' : value || '';
  }

  function translation(key) { return local(copy[key]); }

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function icon(name) {
    const node = element('span', 'icon');
    node.setAttribute('aria-hidden', 'true');
    node.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (icons[name] || icons.file) + '</svg>';
    return node;
  }

  function svg(tag, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function button(label, className, onClick) {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }

  function number(value, options) {
    return new Intl.NumberFormat(locales[language], options).format(value);
  }

  function money(value) { return number(value, { maximumFractionDigits: 2 }) + ' AZN'; }

  function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value :
      new Intl.DateTimeFormat(locales[language], { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
  }

  function link(label, url, className, { external = false, download = false } = {}) {
    const node = element('a', className, label);
    node.href = url;
    if (external) {
      node.target = '_blank';
      node.rel = 'noopener noreferrer';
    }
    if (download) node.download = typeof download === 'string' ? download : '';
    return node;
  }

  function photo(media, alt) {
    const img = element('img');
    img.src = media.src;
    img.alt = alt || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    if (media.position) img.style.objectPosition = media.position;
    return img;
  }

  function renderStatic() {
    document.documentElement.lang = language;
    document.title = 'TradeVeylo | ' + translation('footerSlogan');
    $('meta[name="description"]').content = translation('heroSummary');
    $('meta[property="og:title"]').content = document.title;
    $('meta[property="og:description"]').content = translation('heroSummary');
    $$('[data-t]').forEach(node => { node.textContent = translation(node.dataset.t); });
    $$('[data-aria]').forEach(node => { node.setAttribute('aria-label', translation(node.dataset.aria)); });
    $$('[data-lang]').forEach(node => { node.setAttribute('aria-pressed', String(node.dataset.lang === language)); });
    const hero = $('#hero-media');
    if (hero.getAttribute('src') !== content.media.hero.src) hero.src = content.media.hero.src;
    hero.style.setProperty('--hero-position', content.media.hero.position || 'center');
    hero.style.setProperty('--hero-mobile-position', content.media.hero.mobilePosition || content.media.hero.position || 'center');
  }

  function renderMission() {
    $('#barriers').replaceChildren(...content.barriers.map(item => {
      const row = element('div', 'barrier');
      const text = element('div');
      text.append(element('h3', '', local(item.title)), element('p', '', local(item.text)));
      row.append(icon(item.icon), text);
      return row;
    }));
  }

  function renderSolution() {
    const picker = $('#solution-steps');
    picker.replaceChildren(...content.solution.map((item, index) => {
      const node = button('', 'step', () => selectStep(index));
      node.append(icon(item.icon), element('span', '', local(item.title)));
      node.setAttribute('aria-controls', 'solution-detail');
      return node;
    }));
    selectStep(stepIndex);
  }

  function selectStep(index) {
    stepIndex = index;
    const item = content.solution[index];
    $$('#solution-steps button').forEach((node, i) => node.setAttribute('aria-pressed', String(index === i)));
    $('#solution-detail').replaceChildren(element('strong', '', local(item.title)), element('p', '', local(item.text)));
  }

  // Coordinates are [longitude, latitude]. The base map uses the same projection.
  function mapPosition([longitude, latitude]) {
    return [(longitude - 12) * 10, (55 - latitude) * 12.5];
  }

  function isOperational(route) {
    return route.operational === true && route.verification?.authorized === true &&
      Boolean(route.verification.url && local(route.verification.title));
  }

  function renderMap() {
    const lineLayer = $('#map-routes');
    const markerLayer = $('#map-markers');
    const [ox, oy] = mapPosition(content.origin.coords);
    lineLayer.replaceChildren();
    markerLayer.replaceChildren();
    const waterLabels = [['blackSea', 34.5, 43.3], ['caspianSea', 55, 39.3]];
    waterLabels.forEach(([key, longitude, latitude]) => {
      const [x, y] = mapPosition([longitude, latitude]);
      const label = svg('text', { x, y, class: 'map-water-label', 'aria-hidden': 'true' });
      label.textContent = translation(key);
      lineLayer.append(label);
    });
    const picker = $('#route-picker');
    picker.replaceChildren(...content.routes.map(route => {
      const [x, y] = mapPosition(route.coords);
      const controlX = (x + ox) / 2;
      const controlY = (y + oy) / 2 + (route.bend || 0);
      const path = svg('path', {
        d: ['M', ox, oy, 'Q', controlX, controlY, x, y].join(' '),
        class: 'map-route' + (isOperational(route) ? ' is-verified' : ''),
        'data-route-line': route.id
      });
      lineLayer.append(path);
      const marker = svg('g', { class: 'map-marker', 'data-route-marker': route.id, role: 'button', tabindex: '0', 'aria-label': local(route.city) });
      const [dx, dy, anchor] = route.label || [12, -12, 'start'];
      const markerLabel = svg('text', { x: x + dx, y: y + dy, 'text-anchor': anchor });
      markerLabel.textContent = local(route.city);
      marker.append(svg('circle', { cx: x, cy: y, r: 17, class: 'map-hit' }), svg('circle', { cx: x, cy: y, r: 5, class: 'map-dot' }), markerLabel);
      marker.addEventListener('click', () => selectRoute(route.id));
      marker.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectRoute(route.id);
        }
      });
      markerLayer.append(marker);
      const option = button(local(route.city), 'route-button', () => selectRoute(route.id));
      option.dataset.routeButton = route.id;
      option.setAttribute('aria-controls', 'route-profile');
      return option;
    }));
    const originLabel = svg('text', { class: 'map-origin-label', x: ox + 12, y: oy + 24 });
    originLabel.textContent = local(content.origin.name);
    markerLayer.append(svg('circle', { cx: ox, cy: oy, r: 12, class: 'origin-halo' }), svg('circle', { cx: ox, cy: oy, r: 5, class: 'origin-dot' }), originLabel);
    if (content.routes.length) selectRoute(routeId);
  }

  function detailList(rows) {
    const list = element('dl', 'detail-list');
    rows.filter(([, value]) => Boolean(value)).forEach(([label, value]) => {
      const term = element('dt', '', label);
      const detail = element('dd');
      detail.append(value);
      list.append(term, detail);
    });
    return list;
  }

  function selectRoute(id) {
    const route = content.routes.find(item => item.id === id);
    if (!route) return;
    routeId = id;
    $$('[data-route-line]').forEach(node => node.classList.toggle('selected', node.dataset.routeLine === id));
    $$('[data-route-marker]').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.routeMarker === id)));
    $$('[data-route-button]').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.routeButton === id)));
    const verified = isOperational(route);
    const distance = route.distanceKm ? number(route.distanceKm) + ' ' + (language === 'ru' ? 'км' : 'km') : '';
    const cost = route.costAZN?.map(value => number(value)).join('–');
    const status = element('span', 'route-status' + (verified ? ' verified' : ''), translation(verified ? 'verifiedRoute' : 'illustrative'));
    const evidenceLink = verified ? link(local(route.verification.title), route.verification.url, '', { external: true }) : '';
    $('#route-profile').replaceChildren(
      status,
      element('h3', '', local(route.city)),
      element('p', 'route-country', local(route.country)),
      detailList([
        [translation('transport'), local(route.mode)],
        [translation('distance'), distance],
        [translation('routeCost'), cost ? cost + ' AZN' : ''],
        [translation('cargoType'), local(route.cargo)],
        [translation('opportunity'), local(route.opportunity)],
        [translation('routeEvidence'), evidenceLink]
      ]),
      element('p', 'small', translation('routeEstimate'))
    );
  }

  const inputs = ['cargo', 'otherCargo', 'solo', 'shared', 'producers', 'handling'];
  const sizeBasis = () => form.elements.basis.value;

  function updateSizeLabels() {
    const byVolume = sizeBasis() === 'volume';
    $('#cargo-label').textContent = translation(byVolume ? 'cargoVolume' : 'cargoWeight');
    $('#other-cargo-label').textContent = translation(byVolume ? 'otherVolume' : 'otherWeight');
  }

  function defaults(basis) {
    return { ...content.calculator, ...content.calculator.examples[basis] };
  }

  function resetCalculator() {
    form.elements.basis.value = 'weight';
    currentBasis = 'weight';
    basisValues = {};
    const example = defaults('weight');
    inputs.forEach(name => { form.elements[name].value = example[name]; });
    updateSizeLabels();
    updateCalculator();
  }

  function costRow(label, value) {
    const node = element('div', 'cost-row');
    node.append(element('span', '', label), element('strong', '', money(value)));
    return node;
  }

  function updateCalculator() {
    const result = $('#calc-results');
    const values = Object.fromEntries(inputs.map(name => [name, form.elements[name].valueAsNumber]));
    const data = form.matches(':valid') ? calculate(values) : null;
    const caption = element('p', 'eyebrow', translation('estimates'));
    if (!data) {
      result.replaceChildren(caption, element('p', 'calc-error', translation('calcInvalid')));
      return;
    }
    const savingsLabel = data.savings > 0 ? 'savings' : data.savings < 0 ? 'extraCost' : 'equalCost';
    const calculation = element('div', 'savings-result' + (data.savings < 0 ? ' extra' : ''));
    const percent = number(Math.abs(data.reduction), { style: 'percent', maximumFractionDigits: 1 });
    const resultText = data.savings ? percent + ' ' + translation(data.savings > 0 ? 'reduction' : 'increase') : percent;
    calculation.append(element('p', '', translation(savingsLabel)), element('strong', '', money(Math.abs(data.savings))), element('span', 'saving-rate', resultText));
    result.replaceChildren(
      caption, costRow(translation('standalone'), data.standalone),
      costRow(translation('consolidated'), data.consolidated), calculation,
      element('p', 'small cost-note', translation('formula')), element('p', 'small cost-note', translation('quoteNote'))
    );
  }

  function resource(title, body) {
    $('#resource-title').textContent = title;
    $('#resource-body').replaceChildren(body);
    if (!dialog.open) dialog.showModal();
  }

  function guideDownload(article) {
    const paragraphs = [local(article.title), '', local(article.summary), '', ...article.steps.map((step, index) => (index + 1) + '. ' + local(step)), '', 'TradeVeylo · ' + translation('academy')];
    const file = new Blob(['\uFEFF' + paragraphs.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const download = link('', url, '', { download: article.id + '-' + language + '.txt' });
    document.body.append(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function openGuide(article) {
    const body = element('div', 'guide-body');
    if (article.photo && content.media[article.photo]) body.append(photo(content.media[article.photo], ''));
    body.append(element('p', 'lead', local(article.summary)));
    if (article.diagram === 'solution') {
      const diagram = element('ol', 'guide-diagram');
      content.solution.forEach(stage => {
        const step = element('li');
        step.append(icon(stage.icon), element('span', '', local(stage.title)));
        diagram.append(step);
      });
      body.append(diagram);
    }
    const list = element('ol', 'guide-steps');
    article.steps.forEach(step => list.append(element('li', '', local(step))));
    body.append(list);
    const actions = element('div', 'actions');
    actions.append(button(translation('downloadGuide'), 'button button-primary', () => guideDownload(article)));
    const file = article.documents?.[language];
    if (file) actions.append(button(translation('previewPdf'), 'button button-outline', () => previewDocument(file)));
    body.append(actions);
    resource(local(article.title), body);
  }

  function renderAcademy() {
    $('#article-list').replaceChildren(...content.academy.map((article, index) => {
      const card = element('article', 'article-card' + (index === 0 ? ' feature-article' : ''));
      card.id = 'guide-' + article.id;
      const media = content.media[article.photo];
      if (media) card.append(photo(media, ''));
      const text = element('div', 'article-copy');
      text.append(icon(article.icon), element('h3', '', local(article.title)), element('p', '', local(article.summary)));
      text.append(button(translation('readGuide'), 'text-button', () => openGuide(article)));
      card.append(text);
      return card;
    }));
    const handbook = content.academyHandbook?.[language];
    const target = $('#academy-handbook');
    target.replaceChildren();
    if (handbook) {
      const card = element('article', 'handbook');
      const summary = element('div');
      const title = translation('handbookTitle');
      summary.append(element('h3', '', title), element('p', '', translation('handbookSummary')));
      const actions = element('div', 'actions');
      actions.append(button(translation('previewPdf'), 'button button-outline', () => previewDocument({ ...handbook, title })),
        link(translation('downloadPdf'), handbook.src, 'button button-primary', { download: true }));
      card.append(summary, actions);
      target.append(card);
    }
  }

  function previewDocument(file) {
    const body = element('div', 'pdf-preview');
    const title = local(file.title);
    const frame = element('iframe');
    frame.title = title;
    frame.src = file.src;
    const actions = element('div', 'actions pdf-actions');
    actions.append(
      link(translation('downloadPdf'), file.src, 'button button-primary', { download: true }),
      link(translation('openFile'), file.src, 'button button-outline', { external: true })
    );
    if (file.preview) {
      const view = Array.isArray(file.preview) ? file.preview : [file.preview];
      view.forEach(src => body.append(photo({ src }, title)));
    } else {
      body.append(frame);
    }
    body.append(actions);
    resource(title, body);
  }

  function authorizedDocuments(files) {
    return files.filter(file => file?.authorized === true && file.src && local(file.title));
  }

  function documentActions(files) {
    const list = element('ul', 'document-list');
    authorizedDocuments(files).forEach(file => {
      const row = element('li', 'document-row');
      const title = element('div', 'document-title');
      title.append(icon('file'), element('strong', '', local(file.title)));
      const actions = element('div', 'document-actions');
      actions.append(
        button(translation('previewPdf'), 'text-button', () => previewDocument(file)),
        link(translation('downloadPdf'), file.src, 'text-button', { download: true })
      );
      row.append(title, actions);
      list.append(row);
    });
    return list;
  }

  function dataTable(columns, rows) {
    const table = element('table', 'comparison-table');
    const head = table.createTHead().insertRow();
    columns.forEach(label => {
      const cell = element('th', '', local(label));
      cell.scope = 'col';
      head.append(cell);
    });
    const tableBody = table.createTBody();
    rows.forEach(([label, ...values]) => {
      const row = tableBody.insertRow();
      const title = element('th', '', local(label));
      title.scope = 'row';
      row.append(title, ...values.map(value => element('td', '', typeof value === 'number'
        ? number(value, { maximumFractionDigits: 2 }) : local(value))));
    });
    const frame = element('div', 'table-frame');
    frame.append(table);
    return frame;
  }

  function comparisonChart(rows) {
    const chart = element('div', 'comparison-chart');
    chart.setAttribute('aria-hidden', 'true');
    const max = Math.max(...rows.map(([, value]) => value), 1);
    rows.forEach(([, value]) => {
      const bar = element('div', 'comparison-bar');
      bar.style.width = (value * 100 / max) + '%';
      chart.append(bar);
    });
    return chart;
  }

  function renderResearch() {
    $('#method-steps').replaceChildren(...content.methodology.map(step => element('li', '', local(step))));
    const example = calculate(defaults('weight'));
    const series = [
      [translation('standalone'), example.standalone],
      [translation('consolidated'), example.consolidated]
    ];
    $('#research-example').replaceChildren(comparisonChart(series), dataTable([translation('scenario'), translation('amount')], series));
    const findings = content.findings.filter(item => item.authorized === true);
    $('#research-findings').replaceChildren(...(findings.length ? findings.map(item => {
      const report = element('article', 'finding');
      report.append(element('h4', '', local(item.title)), element('p', '', local(item.summary)));
      if (item.table?.columns?.length && item.table.rows?.length) {
        const { columns, rows, chart } = item.table;
        if (chart && columns.length === 2 && rows.every(([, value]) => Number.isFinite(value) && value >= 0)) {
          report.append(comparisonChart(rows));
        }
        report.append(dataTable(columns, rows));
      }
      if (item.documents?.length) report.append(documentActions(item.documents));
      return report;
    }) : [element('p', 'empty-copy', translation('findingsEmpty'))]));
  }

  function renderImpact() {
    const records = content.impact.filter(item => item.verified === true && Number.isFinite(item.value) && local(item.evidence?.title));
    const dashboard = $('#impact-dashboard');
    dashboard.className = records.length ? 'metric-grid' : 'impact-empty';
    dashboard.replaceChildren(...(records.length ? records.map(item => {
      const card = element('article', 'metric');
      const value = item.format === 'percent' ? number(item.value / 100, { style: 'percent', maximumFractionDigits: 1 }) : number(item.value);
      card.append(element('h3', '', translation(item.key)), element('strong', '', value));
      if (item.evidence.url) card.append(link(local(item.evidence.title), item.evidence.url, 'text-button', { external: true }));
      else card.append(element('p', 'small', local(item.evidence.title)));
      return card;
    }) : [icon('chart'), element('p', '', translation('impactEmpty'))]));
  }

  function renderPartnership() {
    const partner = content.partner;
    const company = $('#partner-company');
    const documents = $('#partner-documents');
    company.replaceChildren();
    if (partner.authorized !== true) {
      documents.replaceChildren(element('p', 'empty-copy', translation('verificationEmpty')));
      return;
    }
    if (partner.logo) company.append(photo({ src: partner.logo }, partner.name));
    if (partner.name) company.append(element('h3', '', partner.name));
    if (partner.description) company.append(element('p', '', local(partner.description)));
    if (partner.website) company.append(link(translation('companyWebsite'), partner.website, 'text-button', { external: true }));
    company.append(detailList([
      [translation('scope'), local(partner.scope)],
      [translation('implementation'), local(partner.implementation)],
      [translation('authorizedRepresentative'), local(partner.representative)]
    ]));
    const files = authorizedDocuments([partner.letter, ...partner.documents]);
    documents.replaceChildren(files.length ? documentActions(files) : element('p', 'empty-copy', translation('verificationEmpty')));
  }

  const categories = ['galleryAll', 'galleryTrucks', 'galleryWarehouses', 'galleryConsolidation', 'galleryMeetings', 'galleryPresentations', 'galleryProducers'];

  function renderGallery() {
    $('#gallery-filters').replaceChildren(...categories.map(key => {
      const node = button(translation(key), 'filter', () => selectGallery(key));
      node.dataset.category = key;
      node.setAttribute('aria-controls', 'gallery-items');
      return node;
    }));
    selectGallery(category);
  }

  function selectGallery(key) {
    category = key;
    $$('#gallery-filters button').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.category === key)));
    const items = content.gallery.filter(item =>
      (item.illustrative || item.authorized === true) &&
      (key === 'galleryAll' || key === item.category) &&
      (item.src || content.media[item.photo])
    );
    $('#gallery-items').replaceChildren(...(items.length ? items.map(item => {
      const figure = element('figure', 'gallery-figure');
      figure.id = 'fieldwork-' + item.id;
      const caption = element('figcaption');
      const status = translation(item.illustrative ? 'illustrativeImage' : 'verifiedFieldwork');
      const date = formatDate(item.date);
      caption.append(element('p', 'image-status', status + (date ? ' · ' + date : '')), element('h3', '', local(item.title)), element('p', '', local(item.text)));
      const asset = item.src ? { src: item.src, position: item.position } : content.media[item.photo];
      const toggle = button('', 'gallery-image', () => {
        const body = element('div', 'lightbox');
        body.append(photo(asset, local(item.alt) || local(item.title)), caption.cloneNode(true));
        resource(local(item.title), body);
      });
      toggle.setAttribute('aria-label', local(item.title));
      toggle.append(photo(asset, local(item.alt) || local(item.title)));
      figure.append(toggle, caption);
      return figure;
    }) : [element('p', 'gallery-empty', translation('galleryEmpty'))]));
  }

  function renderFounder() {
    const founder = content.founder;
    const media = content.media.founder;
    $('#founder-title').textContent = founder.name;
    $('#founder-photo').replaceChildren(media ? photo(media, local(media.alt) || founder.name) : element('span', 'monogram', founder.name.split(' ').map(part => part[0]).join('')));
    $('#founder-photo').setAttribute('aria-hidden', String(!media));
    $('#founder-bio').replaceChildren(...founder.bio.map(paragraph => element('p', '', local(paragraph))));
  }

  function render() {
    renderStatic();
    renderMission();
    renderSolution();
    renderMap();
    updateSizeLabels();
    updateCalculator();
    renderAcademy();
    renderResearch();
    renderImpact();
    renderPartnership();
    renderGallery();
    renderFounder();
  }

  const toggleMenu = $('#menu-toggle');
  function closeMenu() { toggleMenu.setAttribute('aria-expanded', 'false'); }
  toggleMenu.addEventListener('click', () => {
    toggleMenu.setAttribute('aria-expanded', String(toggleMenu.getAttribute('aria-expanded') !== 'true'));
  });
  $$('#primary-nav a').forEach(node => node.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggleMenu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggleMenu.focus();
    }
  });

  function markActiveSection() {
    let current = 'home';
    $$('#primary-nav a').forEach(node => {
      const id = node.hash.slice(1);
      const target = document.getElementById(id);
      if (target && target.getBoundingClientRect().top <= 150) current = id;
    });
    $$('#primary-nav a').forEach(node => {
      if (node.hash === '#' + current) node.setAttribute('aria-current', 'location');
      else node.removeAttribute('aria-current');
    });
  }

  let navFrame = 0;
  window.addEventListener('scroll', () => {
    if (navFrame) return;
    navFrame = requestAnimationFrame(() => { markActiveSection(); navFrame = 0; });
  }, { passive: true });

  $$('.languages button').forEach(node => node.addEventListener('click', () => {
    language = node.dataset.lang;
    try { localStorage.setItem('tradeveylo-language', language); } catch {}
    const url = new URL(location.href);
    if (language === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', language);
    try { history.replaceState(null, '', url); } catch {}
    render();
    markActiveSection();
  }));

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', event => {
    if (event.target.name === 'basis') {
      basisValues[currentBasis] = Object.fromEntries(sizeInputs.map(name => [name, form.elements[name].value]));
      currentBasis = sizeBasis();
      const values = basisValues[currentBasis] || defaults(currentBasis);
      sizeInputs.forEach(name => { form.elements[name].value = values[name]; });
      updateSizeLabels();
    }
    updateCalculator();
  });
  $('#reset-calculator').addEventListener('click', resetCalculator);
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => $('#resource-body').replaceChildren());
  $('#year').textContent = String(new Date().getFullYear());
  resetCalculator();
  render();
  markActiveSection();
})();
