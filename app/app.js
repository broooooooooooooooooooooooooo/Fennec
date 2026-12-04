const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const APP_VERSION = '1.3.0.1';
const APP_CODENAME = 'Beta';
const BUILD_UPDATE_CHANNEL = 'beta';
const FENDEV_VERSION = '1.4.0';
const FONT_PRESETS = Object.freeze({
  'google-sans': {
    id: 'google-sans',
    label: 'Google Sans',
    stack: '"Google Sans", "Google Sans Text", "Inter", "Segoe UI", Arial, sans-serif'
  },
  inter: {
    id: 'inter',
    label: 'Inter',
    stack: '"Inter", "Google Sans", "Segoe UI", Arial, sans-serif'
  },
  roboto: {
    id: 'roboto',
    label: 'Roboto',
    stack: '"Roboto", "Segoe UI", Arial, sans-serif'
  },
  arial: {
    id: 'arial',
    label: 'Arial',
    stack: 'Arial, "Helvetica Neue", Helvetica, "Liberation Sans", sans-serif'
  }
});
const UPDATE_CHANNELS = Object.freeze({
  star: Object.freeze({
    id: 'star',
    iwaChannel: 'default',
    label: 'Star',
    fullLabel: 'Star (default · Estable)',
    branch: 'main',
    manifestUrl: 'https://raw.githubusercontent.com/broooooooooooooooooooooooooo/Fennec/main/update_manifest.json',
    fallbackUrl: 'https://github.com/broooooooooooooooooooooooooo/Fennec/releases/latest/download/update_manifest.json'
  }),
  beta: Object.freeze({
    id: 'beta',
    iwaChannel: 'beta',
    label: 'Beta',
    fullLabel: 'Beta (beta · Preliminar)',
    branch: 'beta',
    manifestUrl: 'https://raw.githubusercontent.com/broooooooooooooooooooooooooo/Fennec/main/update_manifest.json',
    fallbackUrl: 'https://raw.githubusercontent.com/broooooooooooooooooooooooooo/Fennec/beta/update_manifest.json'
  })
});
const UPDATE_MANIFEST_URL = UPDATE_CHANNELS.star.manifestUrl;
const UPDATE_MANIFEST_FALLBACK_URL = UPDATE_CHANNELS.star.fallbackUrl;
const EASTER_EGG_URL = 'fendev://easter-egg';
const INTERNAL_PAGE_URLS = Object.freeze({
  home: 'fendev://home',
  hub: 'fendev://home',
  calc: 'fendev://calc',
  calculator: 'fendev://calc',
  calculadora: 'fendev://calc',
  extension: 'fendev://extension',
  extensions: 'fendev://extension',
  extensiones: 'fendev://extension',
  theme: 'fendev://theme',
  themes: 'fendev://theme',
  tema: 'fendev://theme',
  temas: 'fendev://theme',
  taskbar: 'fendev://taskbar',
  'barra-de-tareas': 'fendev://taskbar',
  'easter-egg': EASTER_EGG_URL,
  missingno: 'fendev://missingno',
  chat: 'fendev://chat',
  devos: 'fendev://devos',
  account: 'fendev://devos',
  cuenta: 'fendev://devos',
  auth0: 'fendev://devos',
  aircast: 'fendev://aircast',
  airplay: 'fendev://aircast',
  cast: 'fendev://aircast',
  about: 'fendev://about',
  readme: 'fendev://readme',
  viewer: 'fendev://viewer',
  audio: 'fendev://audio',
  vault: 'fendev://vault',
  'carpeta-cifrada': 'fendev://vault'
});
const INTERNAL_PAGE_TITLES = Object.freeze({
  home: 'Fendev Hub', hub: 'Fendev Hub',
  calc: 'Calculadora', calculator: 'Calculadora', calculadora: 'Calculadora',
  extension: 'Estudio de Extensiones', extensions: 'Estudio de Extensiones', extensiones: 'Estudio de Extensiones',
  theme: 'Estudio de Temas Externos', themes: 'Estudio de Temas Externos', tema: 'Estudio de Temas Externos', temas: 'Estudio de Temas Externos',
  taskbar: 'Barra de tareas', 'barra-de-tareas': 'Barra de tareas',
  'easter-egg': 'Easter egg', missingno: 'MissingNo.', chat: 'Fennec Chat',
  devos: 'Cuenta Fennec (Devos)', account: 'Cuenta Fennec (Devos)', cuenta: 'Cuenta Fennec (Devos)', auth0: 'Cuenta Fennec (Devos)',
  aircast: 'AirCast · Apple TV', airplay: 'AirCast · Apple TV', cast: 'AirCast · Apple TV',
  about: 'Acerca de Fennec',
  readme: 'README.md', viewer: 'Visor de archivos', audio: 'Reproductor de audio',
  vault: 'Carpeta cifrada', 'carpeta-cifrada': 'Carpeta cifrada'
});
const INTERNAL_PAGE_PALETTES = Object.freeze({
  home: { topBar: '#1a1f36', canvas: '#121628', accent: '#7c8aff' },
  hub: { topBar: '#1a1f36', canvas: '#121628', accent: '#7c8aff' },
  calc: { topBar: '#13262f', canvas: '#0d1b22', accent: '#35e0a1' },
  calculator: { topBar: '#13262f', canvas: '#0d1b22', accent: '#35e0a1' },
  calculadora: { topBar: '#13262f', canvas: '#0d1b22', accent: '#35e0a1' },
  extension: { topBar: '#221738', canvas: '#160e26', accent: '#ff7b54' },
  extensions: { topBar: '#221738', canvas: '#160e26', accent: '#ff7b54' },
  extensiones: { topBar: '#221738', canvas: '#160e26', accent: '#ff7b54' },
  theme: { topBar: '#211338', canvas: '#120a24', accent: '#e879f9' },
  themes: { topBar: '#211338', canvas: '#120a24', accent: '#e879f9' },
  tema: { topBar: '#211338', canvas: '#120a24', accent: '#e879f9' },
  temas: { topBar: '#211338', canvas: '#120a24', accent: '#e879f9' },
  taskbar: { topBar: '#1b2038', canvas: '#12172a', accent: '#ff7139' },
  'barra-de-tareas': { topBar: '#1b2038', canvas: '#12172a', accent: '#ff7139' },
  'easter-egg': { topBar: '#26182c', canvas: '#1c1222', accent: '#e45e68' },
  missingno: { topBar: '#000000', canvas: '#000000', accent: '#ffffff' },
  chat: { topBar: '#142936', canvas: '#0f1f29', accent: '#39d0c3' },
  devos: { topBar: '#1b1636', canvas: '#110e24', accent: '#a78bfa' },
  account: { topBar: '#1b1636', canvas: '#110e24', accent: '#a78bfa' },
  cuenta: { topBar: '#1b1636', canvas: '#110e24', accent: '#a78bfa' },
  auth0: { topBar: '#1b1636', canvas: '#110e24', accent: '#a78bfa' },
  aircast: { topBar: '#141a38', canvas: '#0c1024', accent: '#60efff' },
  airplay: { topBar: '#141a38', canvas: '#0c1024', accent: '#60efff' },
  cast: { topBar: '#141a38', canvas: '#0c1024', accent: '#60efff' },
  about: { topBar: '#1b2038', canvas: '#131729', accent: '#7c8aff' },
  readme: { topBar: '#192a2e', canvas: '#121f22', accent: '#66d9ef' },
  viewer: { topBar: '#182636', canvas: '#111b27', accent: '#64b5f6' },
  audio: { topBar: '#241a38', canvas: '#191229', accent: '#bd93fa' },
  vault: { topBar: '#151324', canvas: '#0d0b17', accent: '#00ffb3' },
  'carpeta-cifrada': { topBar: '#151324', canvas: '#0d0b17', accent: '#00ffb3' }
});
const tabGroupColors = ['#ff7139', '#64b5f6', '#8bd5c6', '#bd93fa', '#ffd166', '#f28ab2'];
const defaultShortcuts = [];
const formerDefaults = new Set([
  'https://www.mozilla.org/firefox/', 'https://addons.mozilla.org/',
  'https://developer.mozilla.org/', 'https://duckduckgo.com/', 'https://www.pinterest.com/'
]);
const brandMarks = {
  'pinterest.com': ['P', '#e60023', '#fff'], 'youtube.com': ['▶', '#ff0033', '#fff'],
  'youtu.be': ['▶', '#ff0033', '#fff'], 'google.com': ['G', '#4285f4', '#fff'],
  'google.es': ['G', '#4285f4', '#fff'], 'mozilla.org': ['F', '#ff7139', '#fff'],
  'firefox.com': ['F', '#ff7139', '#fff'], 'addons.mozilla.org': ['✦', '#7542e5', '#fff'],
  'duckduckgo.com': ['D', '#de5833', '#fff'], 'developer.mozilla.org': ['M', '#1f70c1', '#fff'],
  'instagram.com': ['◎', '#c13584', '#fff'], 'reddit.com': ['R', '#ff4500', '#fff'],
  'wikipedia.org': ['W', '#555', '#fff'], 'github.com': ['⌘', '#24292f', '#fff'],
  'tiktok.com': ['♪', '#111', '#25f4ee'], 'spotify.com': ['●', '#1db954', '#111']
};
const siteAdaptivePresets = {
  'youtube.com': { topBar: '#0f0f0f', canvas: '#0f0f0f', accent: '#ff0033' },
  'youtu.be': { topBar: '#0f0f0f', canvas: '#0f0f0f', accent: '#ff0033' },
  'github.com': { topBar: '#161b22', canvas: '#0d1117', accent: '#58a6ff' },
  'wikipedia.org': { topBar: '#f8f9fa', canvas: '#ffffff', accent: '#3366cc' },
  'reddit.com': { topBar: '#0e1113', canvas: '#0e1113', accent: '#ff4500' },
  'duckduckgo.com': { topBar: '#1c1c1c', canvas: '#111111', accent: '#de5833' },
  'google.com': { topBar: '#202124', canvas: '#202124', accent: '#8ab4f8' },
  'google.es': { topBar: '#202124', canvas: '#202124', accent: '#8ab4f8' },
  'pinterest.com': { topBar: '#ffffff', canvas: '#ffffff', accent: '#e60023' },
  'mozilla.org': { topBar: '#20123a', canvas: '#171029', accent: '#ff7139' },
  'firefox.com': { topBar: '#20123a', canvas: '#171029', accent: '#ff7139' },
  'addons.mozilla.org': { topBar: '#20123a', canvas: '#18102b', accent: '#7542e5' },
  'developer.mozilla.org': { topBar: '#1b1b1b', canvas: '#15141a', accent: '#5999ff' },
  'spotify.com': { topBar: '#121212', canvas: '#090909', accent: '#1db954' },
  'instagram.com': { topBar: '#121212', canvas: '#000000', accent: '#e1306c' },
  'tiktok.com': { topBar: '#121212', canvas: '#000000', accent: '#25f4ee' },
  'x.com': { topBar: '#000000', canvas: '#000000', accent: '#1d9bf0' },
  'twitter.com': { topBar: '#000000', canvas: '#000000', accent: '#1d9bf0' },
  'twitch.tv': { topBar: '#18181b', canvas: '#0e0e10', accent: '#9147ff' },
  'discord.com': { topBar: '#1e1f22', canvas: '#313338', accent: '#5865f2' },
  'netflix.com': { topBar: '#141414', canvas: '#000000', accent: '#e50914' },
  'amazon.es': { topBar: '#131921', canvas: '#eaeded', accent: '#ff9900' },
  'amazon.com': { topBar: '#131921', canvas: '#eaeded', accent: '#ff9900' },
  'stackoverflow.com': { topBar: '#232629', canvas: '#1c1d1f', accent: '#f48024' },
  'linkedin.com': { topBar: '#1b1f23', canvas: '#000000', accent: '#0a66c2' },
  'chatgpt.com': { topBar: '#212121', canvas: '#212121', accent: '#10a37f' },
  'openai.com': { topBar: '#0d0d0d', canvas: '#0d0d0d', accent: '#10a37f' },
  'claude.ai': { topBar: '#262624', canvas: '#262624', accent: '#d97757' },
  'gemini.google.com': { topBar: '#131314', canvas: '#131314', accent: '#8ab4f8' },
  'mail.google.com': { topBar: '#111111', canvas: '#111111', accent: '#ea4335' },
  'drive.google.com': { topBar: '#1b1b1b', canvas: '#1b1b1b', accent: '#4285f4' },
  'docs.google.com': { topBar: '#f9fbfd', canvas: '#f9fbfd', accent: '#1a73e8' },
  'whatsapp.com': { topBar: '#111b21', canvas: '#0b141a', accent: '#25d366' },
  'telegram.org': { topBar: '#17212b', canvas: '#0e1621', accent: '#2aabee' },
  'notion.so': { topBar: '#191919', canvas: '#191919', accent: '#eb5757' },
  'figma.com': { topBar: '#2c2c2c', canvas: '#1e1e1e', accent: '#a259ff' },
  'canva.com': { topBar: '#18191b', canvas: '#18191b', accent: '#00c4cc' },
  'apple.com': { topBar: '#161617', canvas: '#fbfbfd', accent: '#0071e3' },
  'microsoft.com': { topBar: '#ffffff', canvas: '#ffffff', accent: '#0067b8' },
  'steampowered.com': { topBar: '#171a21', canvas: '#1b2838', accent: '#66c0f4' },
  'roblox.com': { topBar: '#191b1d', canvas: '#232527', accent: '#00b06f' },
  'mercadolibre.com': { topBar: '#ffe600', canvas: '#ebebeb', accent: '#3483fa' }
};
const searchEngines = {
  duckduckgo: query => `https://duckduckgo.com/?q=${encodeURIComponent(query)}`,
  google: query => `https://www.google.com/search?q=${encodeURIComponent(query)}`,
  bing: query => `https://www.bing.com/search?q=${encodeURIComponent(query)}`
};
const OMNIBOX_ENGINES = Object.freeze([
  { id: 'google', prefix: '@g', aliases: ['@g', '@google'], name: 'Google', badge: 'G', buildUrl: query => `https://www.google.com/search?q=${encodeURIComponent(query)}` },
  { id: 'duckduckgo', prefix: '@d', aliases: ['@d', '@ddg'], name: 'DuckDuckGo', badge: 'D', buildUrl: query => `https://duckduckgo.com/?q=${encodeURIComponent(query)}` },
  { id: 'bing', prefix: '@b', aliases: ['@b', '@bing'], name: 'Bing', badge: 'B', buildUrl: query => `https://www.bing.com/search?q=${encodeURIComponent(query)}` },
  { id: 'youtube', prefix: '@yt', aliases: ['@yt', '@youtube'], name: 'YouTube', badge: '▶', buildUrl: query => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}` },
  { id: 'wikipedia', prefix: '@w', aliases: ['@w', '@wiki'], name: 'Wikipedia', badge: 'W', buildUrl: query => `https://es.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(query)}` },
  { id: 'github', prefix: '@gh', aliases: ['@gh', '@github'], name: 'GitHub', badge: '⌘', buildUrl: query => `https://github.com/search?q=${encodeURIComponent(query)}` }
]);
function parseOmniboxEnginePrefix(raw) {
  const trimmed = String(raw || '').trimStart();
  const match = trimmed.match(/^(@[a-z]{1,12})(?:\s+([\s\S]*))?$/i);
  if (!match) return null;
  const tag = match[1].toLowerCase();
  const engine = OMNIBOX_ENGINES.find(item => item.aliases.includes(tag));
  if (!engine) return null;
  return { engine, tag, term: String(match[2] || '').trim() };
}
function readSaved(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function readShortcuts() {
  const saved = readSaved('shortcuts', defaultShortcuts);
  if (!Array.isArray(saved)) return defaultShortcuts;
  const migrated = saved.filter(item => !formerDefaults.has(item.url));
  if (migrated.length !== saved.length) localStorage.setItem('shortcuts', JSON.stringify(migrated));
  return migrated;
}

function readTabGroups() {
  const saved = readSaved('tabGroups', []);
  if (!Array.isArray(saved)) return [];
  const ids = new Set();
  return saved.filter(group => group && typeof group.id === 'string' && typeof group.name === 'string' && !ids.has(group.id) && ids.add(group.id))
    .slice(0, 30)
    .map(group => ({
      id: group.id.slice(0, 64), name: group.name.trim().slice(0, 28) || 'Grupo',
      color: tabGroupColors.includes(group.color) ? group.color : tabGroupColors[0],
      collapsed: Boolean(group.collapsed)
    }));
}

function readHomepageSettings() {
  const saved = readSaved('fennecHomepage', {});
  const validColor = value => /^#[0-9a-f]{6}$/i.test(value || '') ? value : '#171321';
  const image = typeof saved.backgroundImage === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(saved.backgroundImage) && saved.backgroundImage.length <= 1900000
    ? saved.backgroundImage : '';
  const feed = typeof saved.newsFeed === 'string' && /^https:\/\//i.test(saved.newsFeed) ? saved.newsFeed.slice(0, 500) : 'https://news.google.com/rss?hl=es&gl=ES&ceid=ES:es';
  return {
    backgroundColor: validColor(saved.backgroundColor), backgroundImage: image,
    showClock: saved.showClock !== false, showWeather: Boolean(saved.showWeather), showNews: Boolean(saved.showNews),
    weatherCity: String(saved.weatherCity || 'Madrid, España').trim().slice(0, 80), newsFeed: feed
  };
}

const hadSavedDataAtBoot = localStorage.length > 0;

const DEFAULT_TASKBAR_SETTINGS = Object.freeze({
  style: 'theme',
  density: 'normal',
  layout: 'standard',
  shape: 'pill',
  customColors: false,
  bgColor: '#1e1930',
  textColor: '#f7f3ff',
  accentColor: '#ff7139',
  transparency: 92,
  blur: 14,
  showBackForward: true,
  showReload: true,
  showHome: true,
  showLock: true,
  showBookmark: true,
  showExtensions: true,
  showTabGroups: true,
  showNewTab: true,
  showPinnedLabels: false,
  blockOrder: ['nav', 'address', 'pinned', 'extensions', 'menu'],
  pinnedTools: [],
  pinnedCustomLinks: []
});

const TASKBAR_PIN_TOOLS = [
  { id: 'bookmarks', label: 'Marcadores', icon: '/icons/bookmark.svg', run: () => { renderBookmarks(); openChromeDialog('#bookmarksDialog'); } },
  { id: 'history', label: 'Historial', icon: '/icons/clock.svg', run: () => { renderHistory(); openChromeDialog('#historyDialog'); } },
  { id: 'vault', label: 'Carpeta cifrada', icon: '/icons/vault.svg', url: INTERNAL_PAGE_URLS.vault, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.vault) },
  { id: 'calc', label: 'Calculadora', icon: '/icons/calc.svg', url: INTERNAL_PAGE_URLS.calc, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.calc) },
  { id: 'viewer', label: 'Visor', icon: '/icons/viewer.svg', url: INTERNAL_PAGE_URLS.viewer, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.viewer) },
  { id: 'audio', label: 'Audio', icon: '/icons/audio.svg', url: INTERNAL_PAGE_URLS.audio, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.audio) },
  { id: 'chat', label: 'Chat', icon: '/icons/chat.svg', url: INTERNAL_PAGE_URLS.chat, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.chat) },
  { id: 'aircast', label: 'AirCast TV', icon: '/icons/aircast.svg', url: INTERNAL_PAGE_URLS.aircast, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.aircast) },
  { id: 'theme', label: 'Temas .fct', icon: '/icons/theme.svg', url: INTERNAL_PAGE_URLS.theme, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.theme) },
  { id: 'extension', label: 'Extensiones', icon: '/icons/extension.svg', url: INTERNAL_PAGE_URLS.extension, run: () => navigate(activeTab(), INTERNAL_PAGE_URLS.extension) },
  { id: 'tabGroups', label: 'Grupos', icon: '/icons/tabs.svg', run: () => openTabGroupsDialog() },
  { id: 'settings', label: 'Ajustes', icon: '/icons/command.svg', run: () => { openChromeDialog('#settingsDialog'); try { applySettings(); } catch {} renderUpdateStatusUI(); } }
];

const TASKBAR_CONTROL_TOGGLES = [
  { key: 'showBackForward', label: 'Atrás y Adelante' },
  { key: 'showReload', label: 'Botón Recargar' },
  { key: 'showHome', label: 'Botón Inicio' },
  { key: 'showLock', label: 'Escudo de seguridad (en Omnibox)' },
  { key: 'showBookmark', label: 'Botón Marcador ★' },
  { key: 'showTabGroups', label: 'Grupos de pestañas' },
  { key: 'showNewTab', label: 'Botón Nueva pestaña (+)' },
  { key: 'showExtensions', label: 'Botón Extensiones' }
];

const TASKBAR_BLOCK_LABELS = Object.freeze({
  nav: 'Navegación (Atrás · Adelante · Recargar · Inicio)',
  address: 'Barra Omnibox (Dirección y búsqueda)',
  pinned: 'Accesos y herramientas fijadas',
  extensions: 'Botón Extensiones',
  menu: 'Menú principal de Fennec'
});

function normalizeTaskbarSettings(raw, parentSettings = {}) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const validStyles = ['theme', 'glass', 'floating', 'solid', 'minimal'];
  const validDensities = ['compact', 'normal', 'large'];
  const validLayouts = ['standard', 'centered', 'compact-left'];
  const validShapes = ['pill', 'rounded', 'square'];
  const validHex = (val, fallback) => /^#[0-9a-f]{6}$/i.test(String(val || '')) ? String(val) : fallback;
  const defaultOrder = ['nav', 'address', 'pinned', 'extensions', 'menu'];
  const savedOrder = Array.isArray(src.blockOrder) ? src.blockOrder.filter(k => defaultOrder.includes(k)) : [];
  const blockOrder = [...new Set([...savedOrder, ...defaultOrder])];
  const validToolIds = ['bookmarks', 'history', 'vault', 'calc', 'viewer', 'audio', 'chat', 'aircast', 'theme', 'extension', 'tabGroups', 'settings'];
  const pinnedTools = Array.isArray(src.pinnedTools)
    ? [...new Set(src.pinnedTools.filter(id => validToolIds.includes(id)))]
    : [];
  const pinnedCustomLinks = Array.isArray(src.pinnedCustomLinks)
    ? src.pinnedCustomLinks
        .filter(item => item && typeof item === 'object' && typeof item.url === 'string' && /^(https?:\/\/|fendev:\/\/)/i.test(item.url.trim()))
        .slice(0, 12)
        .map((item, idx) => ({
          id: String(item.id || `pin-${idx}`).slice(0, 40),
          title: String(item.title || item.url).trim().slice(0, 24) || 'Acceso',
          url: String(item.url).trim().slice(0, 400)
        }))
    : [];
  return {
    style: validStyles.includes(src.style) ? src.style : 'theme',
    density: validDensities.includes(src.density) ? src.density : 'normal',
    layout: validLayouts.includes(src.layout) ? src.layout : 'standard',
    shape: validShapes.includes(src.shape) ? src.shape : 'pill',
    customColors: Boolean(src.customColors),
    bgColor: validHex(src.bgColor, '#1e1930'),
    textColor: validHex(src.textColor, '#f7f3ff'),
    accentColor: validHex(src.accentColor, '#ff7139'),
    transparency: Math.max(45, Math.min(100, Number(src.transparency ?? 92) || 92)),
    blur: Math.max(0, Math.min(28, Number(src.blur ?? 14) || 0)),
    showBackForward: src.showBackForward !== false,
    showReload: src.showReload !== false,
    showHome: src.showHome !== false,
    showLock: src.showLock !== undefined ? Boolean(src.showLock) : (parentSettings.showAddressLock !== false),
    showBookmark: src.showBookmark !== undefined ? Boolean(src.showBookmark) : (parentSettings.showBookmarkButton !== false),
    showExtensions: src.showExtensions !== false,
    showTabGroups: src.showTabGroups !== false,
    showNewTab: src.showNewTab !== false,
    showPinnedLabels: Boolean(src.showPinnedLabels),
    blockOrder,
    pinnedTools,
    pinnedCustomLinks
  };
}

const defaultSettings = {
  language: 'es',
  searchEngine: 'duckduckgo', compact: false, reduceMotion: false,
  restoreSession: true, showHomeAtStartup: false, searchInNewTab: false, companionExtensionId: '',
  pageZoom: 100, blockPopups: false, showFavorites: true, showShortcuts: true,
  showStartSearch: true, showBookmarkButton: true, showAddressLock: true,
  rememberHistory: true, historyLimit: 250, confirmCloseTab: false,
  focusAddressOnNewTab: false, openPopupInCurrentTab: false,
  openUnsupportedInChrome: false, keyboardShortcuts: true, rememberSiteNames: true,
  blockAds: true, blockTrackers: true, cursorPreset: 'arrow', tabsPosition: 'top',
  designStyle: 'default',
  fontPreset: 'google-sans', updateChannel: BUILD_UPDATE_CHANNEL,
  taskbar: { ...DEFAULT_TASKBAR_SETTINGS, blockOrder: [...DEFAULT_TASKBAR_SETTINGS.blockOrder], pinnedTools: [], pinnedCustomLinks: [] }
};

const state = {
  tabs: [],
  activeId: null,
  theme: localStorage.getItem('theme') || 'firefox',
  automaticFallback: localStorage.getItem('automaticFallback') || '#171321',
  accent: localStorage.getItem('accent') || '#ff7139',
  userThemes: Array.isArray(readSaved('userThemes', [])) ? readSaved('userThemes', []) : [],
  userExtensions: Array.isArray(readSaved('userExtensions', [])) ? readSaved('userExtensions', []) : [],
  chatName: localStorage.getItem('chatName') || 'Invitado',
  settings: { ...defaultSettings, ...readSaved('settings', {}) },
  addons: { reader: false, night: false, clean: false, images: false, ...readSaved('addons', {}) },
  bookmarks: readSaved('bookmarks', []),
  history: readSaved('history', []),
  searchHistory: Array.isArray(readSaved('searchHistory', [])) ? readSaved('searchHistory', []) : [],
  sitePermissions: readSaved('sitePermissions', {}),
  session: readSaved('session', { tabs: [], activeIndex: 0 }),
  tabGroups: readTabGroups(),
  siteMetadata: readSaved('siteMetadata', {}),
  shortcuts: readShortcuts(),
  homepage: readHomepageSettings(),
  spaceAutoCursor: localStorage.getItem('spaceAutoCursor') === '1',
  previousCursorBeforeSpace: localStorage.getItem('previousCursorBeforeSpace') || 'arrow'
};
if (localStorage.getItem('fennecMigratedAutoOpenChrome') !== '1') {
  state.settings.openUnsupportedInChrome = false;
  try {
    localStorage.setItem('settings', JSON.stringify(state.settings));
    localStorage.setItem('fennecMigratedAutoOpenChrome', '1');
  } catch {}
}
state.settings.openUnsupportedInChrome = Boolean(state.settings.openUnsupportedInChrome);
state.settings.taskbar = normalizeTaskbarSettings(state.settings.taskbar, state.settings);
if (!['es', 'en', 'fr', 'pt'].includes(state.settings.language)) state.settings.language = 'es';
if (!['default', 'arrow', 'nova', 'tennis-ball', 'fennec'].includes(state.settings.cursorPreset)) state.settings.cursorPreset = 'arrow';
if (!['default', 'material-you'].includes(state.settings.designStyle)) state.settings.designStyle = 'default';
if (!Object.hasOwn(FONT_PRESETS, state.settings.fontPreset)) state.settings.fontPreset = 'google-sans';
if (state.settings.updateChannel === 'mountain') state.settings.updateChannel = 'star';
if (!['star', 'beta'].includes(state.settings.updateChannel)) state.settings.updateChannel = BUILD_UPDATE_CHANNEL;
document.body.dataset.tabsPosition = ['top', 'bottom'].includes(state.settings.tabsPosition) ? state.settings.tabsPosition : 'top';
document.body.dataset.design = state.settings.designStyle;
document.documentElement.dataset.font = state.settings.fontPreset;
document.body.dataset.font = state.settings.fontPreset;
document.documentElement.style.setProperty('--fennec-font', FONT_PRESETS[state.settings.fontPreset].stack);
const strip = $('#tabStrip');
const frames = $('#frames');
const startPage = $('#startPage');
const address = $('#address');
const menu = $('#browserMenu');
const blockedPage = $('#blockedPage');
const internalPages = new Map($$('.internal-page[data-internal-page]').map(page => [page.dataset.internalPage, page]));
let toastTimer;
let restoringSession = false;
let easterEggShotInProgress = false;
let viewerFiles = [];
let viewerObjectUrl = '';
let viewerRenderToken = 0;
let readmeLoadPromise = null;
let readmeContent = '';
let addonConfigurationVersion = 0;
let pageMetadataPollTimer = null;
let tabContextTarget = null;
let draggedTabId = '';
let audioContext = null;
let audioGain = null;
let audioSource = null;
let audioBuffer = null;
let audioFiles = [];
let audioFileIndex = -1;
let audioOffset = 0;
let audioStartedAt = 0;
let audioTick = null;
let audioLoadToken = 0;
const chatConnections = new Map();
const pendingChatPeers = new Map();
const seenChatMessages = new Set();
const loadingFrames = new Set();
const loadingWatchdogs = new WeakMap();
const popupFrames = new Set();
let tennisBallDataUrl = '';
let arrowCursorDataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB/klEQVR4nO2Wv2taURTHv0lfbE1t0pa0DcnQQEsJGWqKg4OULsU5i0NKA8HBOgb04SI4lSziltU/IR0dJFA6dBMLRREf/kAI8nDw8RC57xF6wpWTIiVpKfE6vS+c+fv5nnvOeQ/9fv+lEOLMdV1XCPGz2+2+B7AKYBnAEoBFqJQQ4mupVKJIJEL5fJ4cx7ENw9gDsAYgoBzCdd2LcDhMACaVzWYlxNgwjA8AnjCETxmE4zgUDAZ/A/wBcQDgqVKI6wCmIESr1TpUCnETgKxMJqMe4m8AsnRdVwvxLwBZyWSShBASIj4FIbdjYS4AshKJhIRwm83mPq+ovBN35gYgq1Ao0Gg0+gZgk4+V79Zd+B+AXC4nAb4D2ALwCMBdpQCapk0uZDqdpmKxKM1/1ev1IwDPlQL4/X5KpVLU6XQmG2Db9o/BYPClWq1+AvAKwAaAFSVPEAqFqFar0Xg8Pm80Gse6rr8DsAtgB8ALfn+Z3j+rIbRisdjEPBqNkmVZZJrmaTwefwvgNSfe4tRrPHzSXJvJGlqW9Xk4HFK5XCbbtqnX650AeANgm9/6GScOsLGPk9/enPWw3W7vm6aZr1QqH6daLRM/BnCfh03j6zcz4ysts9E6v+8Gf4blkN2bddrrtMStDbDpg6lWq/0bYi1wSo1htHmk9uTJkydPnq50CewSUugUz7ciAAAAAElFTkSuQmCC';
let globalCursorElement = null;
let globalCursorListenerAdded = false;
const pendingPermissionRequests = [];
const requestInterceptors = new WeakMap();
const adDomains = [
  'doubleclick.net', 'googlesyndication.com', 'googleadservices.com', 'adservice.google.com',
  'adnxs.com', 'adsrvr.org', ' taboola.com', 'outbrain.com', 'criteo.com', 'pubmatic.com',
  'openx.net', ' rubiconproject.com', 'casalemedia.com', 'adform.net', 'adsafeprotected.com',
  'amazon-adsystem.com', 'adroll.com', 'scorecardresearch.com', 'zedo.com', 'adsterra.com'
].map(domain => domain.trim());
const trackerDomains = [
  'google-analytics.com', 'analytics.google.com', 'googletagmanager.com', 'googletagservices.com',
  'connect.facebook.net', 'facebook.com/tr', 'pixel.facebook.com', 'facebook.net', 'hotjar.com',
  'hotjar.io', 'mixpanel.com', 'segment.io', 'segment.com', 'amplitude.com', 'clarity.ms',
  'bat.bing.com', 'analytics.twitter.com', 'ads-twitter.com', 'snap.licdn.com', 'linkedin.com/px',
  'branch.io', 'adjust.com', 'appsflyer.com', 'newrelic.com', 'nr-data.net', 'quantserve.com',
  'scorecardresearch.com', 'chartbeat.com', 'mouseflow.com', 'fullstory.com', 'pinterest.com/ct'
];

function configureRequestBlocking(frame) {
  if (requestInterceptors.has(frame)) return;
  const requestApi = frame.request;
  if (typeof requestApi?.createWebRequestInterceptor !== 'function') return;
  const domains = [...new Set([...adDomains, ...trackerDomains])];
  if (!domains.length) return;
  const patterns = [...new Set(domains.flatMap(domain => {
    const host = domain.split('/')[0];
    return [`*://${host}/*`, `*://*.${host}/*`];
  }))];
  try {
    const interceptor = requestApi.createWebRequestInterceptor({ urlPatterns: patterns, blocking: true });
    interceptor.addEventListener('beforerequest', event => {
      let url;
      try { url = new URL(event.request?.url || event.url); } catch { return; }
      const matches = domainRule => {
        const [hostRule, pathRule] = domainRule.split('/');
        const host = url.hostname.toLowerCase();
        return (host === hostRule || host.endsWith(`.${hostRule}`)) &&
          (!pathRule || url.pathname.startsWith(`/${pathRule}`));
      };
      if ((state.settings.blockAds && adDomains.some(matches)) ||
          (state.settings.blockTrackers && trackerDomains.some(matches))) event.preventDefault();
    });
    requestInterceptors.set(frame, interceptor);
  } catch (error) {
    console.warn('Fennec no pudo activar el bloqueo de solicitudes en esta versión de ChromeOS.', error);
  }
}

function refreshRequestBlocking() {
  state.tabs.forEach(tab => {
    configureRequestBlocking(tab.frame);
  });
}

function syncLoadingPresentation() {
  const activeFrame = activeTab()?.frame;
  const activeLoading = Boolean(activeFrame && loadingFrames.has(activeFrame));
  const popupLoading = [...popupFrames].some(frame => frame.isConnected && loadingFrames.has(frame));
  const isLoading = activeLoading || popupLoading;
  document.body.dataset.loading = isLoading ? 'true' : 'false';
  if (globalCursorElement) globalCursorElement.dataset.loading = isLoading ? 'true' : 'false';
  $('#loadingBar').hidden = !activeLoading;
}

function ensureCursorOnTop() {
  if (!globalCursorElement) return;
  if (globalCursorElement.parentElement !== document.body) {
    document.body.append(globalCursorElement);
  }
  if (typeof globalCursorElement.showPopover === 'function') {
    try {
      if (globalCursorElement.matches?.(':popover-open')) {
        globalCursorElement.hidePopover();
      }
      globalCursorElement.showPopover();
    } catch {}
  }
}

function createArrowCursorElement(doc = document) {
  const wrapper = doc.createElement('div');
  wrapper.className = 'fennec-arrow-wrapper';
  const img = doc.createElement('img');
  img.className = 'fennec-arrow-img';
  img.alt = '';
  img.src = arrowCursorDataUrl || '/arrow.png';
  const spinner = doc.createElement('div');
  spinner.className = 'fennec-arrow-spinner';
  spinner.setAttribute('aria-hidden', 'true');
  wrapper.append(img, spinner);
  return wrapper;
}

function createNovaCursorElement(doc = document) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = doc.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 32 32');
  svg.setAttribute('aria-hidden', 'true');
  const outer = doc.createElementNS(ns, 'path');
  outer.setAttribute('d', 'M16 1 L19.2 10.6 L26.5 5.5 L21.4 12.8 L31 16 L21.4 19.2 L26.5 26.5 L19.2 21.4 L16 31 L12.8 21.4 L5.5 26.5 L10.6 19.2 L1 16 L10.6 12.8 L5.5 5.5 L12.8 10.6 Z');
  outer.setAttribute('fill', '#050508');
  outer.setAttribute('stroke', '#ffffff');
  outer.setAttribute('stroke-width', '1.85');
  outer.setAttribute('stroke-linejoin', 'round');
  const core = doc.createElementNS(ns, 'circle');
  core.setAttribute('cx', '16');
  core.setAttribute('cy', '16');
  core.setAttribute('r', '2.8');
  core.setAttribute('fill', '#000000');
  core.setAttribute('stroke', '#ffffff');
  core.setAttribute('stroke-width', '1.4');
  svg.append(outer, core);
  return svg;
}

function pageCursorScript(preset, loading, initiallyVisible = false, isAurora = false) {
  const ball = JSON.stringify(tennisBallDataUrl);
  const arrow = JSON.stringify(arrowCursorDataUrl || '/arrow.png');
  const selectedPreset = JSON.stringify(preset);
  const initialLoading = JSON.stringify(Boolean(loading));
  const initialVisible = JSON.stringify(Boolean(initiallyVisible));
  const auroraFlag = JSON.stringify(Boolean(isAurora));
  return `(()=>{
    window.__fennecPointer?.destroy?.();
    document.querySelectorAll('#__fennecPointer,#__fennecPointerStyle').forEach(el=>el.remove());
    document.documentElement.classList.remove('__fennecPointerOn');
    const preset=${selectedPreset};
    if(preset==='default')return;
    const style=document.createElement('style');
    style.id='__fennecPointerStyle';
    style.textContent='html.__fennecPointerOn,html.__fennecPointerOn *{cursor:none!important}'+
      '#__fennecPointer{position:fixed;z-index:2147483647;width:32px;height:32px;display:block;pointer-events:none;will-change:left,top,transform;overflow:visible}'+
      '#__fennecPointer[data-preset=\"tennis-ball\"],#__fennecPointer[data-preset=\"nova\"],#__fennecPointer[data-preset=\"fennec\"]{transform:translate(-50%,-50%);display:grid;place-items:center;filter:drop-shadow(0 2px 3px #0008)}'+
      '#__fennecPointer img{display:block;width:32px;height:32px;object-fit:contain}'+
      '#__fennecPointer[data-preset=\"arrow\"]{filter:drop-shadow(0 2px 5px rgba(0,0,0,.75)) drop-shadow(0 0 3px rgba(255,255,255,.85))}'+
      '#__fennecPointer .__arrowWrap{position:relative;width:32px;height:32px;transform:translate(-2px,-2px);transform-origin:2px 2px;animation:__fennecArrowIdle 3.6s ease-in-out infinite alternate;will-change:transform}'+
      '#__fennecPointer .__arrowWrap img{image-rendering:-webkit-optimize-contrast;image-rendering:crisp-edges}'+
      '#__fennecPointer .__arrowSpinner{position:absolute;left:16px;top:14px;width:14px;height:14px;border:2px solid rgba(255,255,255,.3);border-top-color:#ffffff;border-right-color:#b57cff;border-radius:50%;box-sizing:border-box;opacity:0;transform:scale(.3) rotate(0deg);transition:opacity .2s ease,transform .2s ease;filter:drop-shadow(0 0 4px rgba(181,124,255,.9))}'+
      '#__fennecPointer[data-preset=\"arrow\"][data-loading=\"true\"] .__arrowWrap{animation:__fennecArrowWarp 1s ease-in-out infinite alternate}'+
      '#__fennecPointer[data-preset=\"arrow\"][data-loading=\"true\"] .__arrowSpinner{opacity:1;transform:scale(1);animation:__fennecArrowSpin .75s linear infinite}'+
      '#__fennecPointer[data-preset=\"arrow\"][data-active=\"true\"] .__arrowWrap,html.__fennecPointerOn:active #__fennecPointer[data-preset=\"arrow\"] .__arrowWrap{transform:translate(-1px,-1px) scale(.92)!important;filter:brightness(1.25) drop-shadow(0 0 6px rgba(181,124,255,.9))!important;transition:transform .08s ease,filter .08s ease}'+
      '#__fennecPointer[data-aurora=\"true\"]{filter:drop-shadow(0 0 6px #00ffb3) drop-shadow(0 0 14px rgba(0,255,179,.88)) drop-shadow(0 0 24px rgba(8,217,214,.65))!important}'+
      '#__fennecPointer[data-aurora=\"true\"] .__arrowSpinner{border-top-color:#00ffb3!important;border-right-color:#08d9d6!important;filter:drop-shadow(0 0 6px #00ffb3)!important}'+
      '#__fennecPointer[data-aurora=\"true\"][data-active=\"true\"] .__arrowWrap,html.__fennecPointerOn:active #__fennecPointer[data-aurora=\"true\"] .__arrowWrap{filter:brightness(1.25) drop-shadow(0 0 10px rgba(0,255,179,1))!important}'+
      '#__fennecPointer[data-preset=\"nova\"]{filter:drop-shadow(0 0 4px rgba(255,255,255,.88)) drop-shadow(0 0 10px rgba(157,78,221,.65))}'+
      '#__fennecPointer[data-preset=\"nova\"] svg{width:30px;height:30px;display:block;overflow:visible;animation:__fennecNovaIdle 5.5s linear infinite}'+
      '#__fennecPointer[data-preset=\"nova\"][data-loading=\"true\"] svg{animation:__fennecNovaSpin .8s linear infinite}'+
      '#__fennecPointer[data-preset=\"fennec\"]{width:32px;height:32px;border-radius:50%;background:radial-gradient(circle at 35% 25%,#ffe3a4,#ff7139 58%,#713cff);box-shadow:0 0 0 3px #ff713955,0 5px 14px #0006}'+
      '#__fennecPointer[data-preset=\"fennec\"]:after{content:\"🦊\";font:20px/1 sans-serif}'+
      '#__fennecPointer[data-preset=\"tennis-ball\"][data-loading=\"true\"] img{animation:__fennecBallBounce .54s cubic-bezier(.32,.02,.6,.98) infinite alternate;transform-origin:50% 90%}'+
      '#__fennecPointer[data-preset=\"fennec\"][data-loading=\"true\"]{animation:__fennecFoxPulse .7s ease-in-out infinite alternate}'+
      '#__fennecPointer[hidden]{display:none!important}'+
      '@keyframes __fennecArrowIdle{0%{transform:translate(-2px,-2px) scale(1)}50%{transform:translate(-2px,-3.5px) scale(1.02)}100%{transform:translate(-2px,-2px) scale(1)}}'+
      '@keyframes __fennecArrowWarp{0%{transform:translate(-2px,-2px) scale(1)}50%{transform:translate(-1px,-4px) scale(1.06);filter:drop-shadow(0 0 8px rgba(181,124,255,.9))}100%{transform:translate(-2px,-2px) scale(1)}}'+
      '@keyframes __fennecArrowSpin{from{transform:scale(1) rotate(0deg)}to{transform:scale(1) rotate(360deg)}}'+
      '@keyframes __fennecNovaIdle{0%{transform:rotate(0deg) scale(1)}50%{transform:rotate(180deg) scale(1.08)}100%{transform:rotate(360deg) scale(1)}}'+
      '@keyframes __fennecNovaSpin{from{transform:rotate(0deg) scale(1.12)}to{transform:rotate(360deg) scale(1.12)}}'+
      '@keyframes __fennecBallBounce{from{transform:translateY(3px) rotate(-14deg) scaleX(1.08)}to{transform:translateY(-10px) rotate(18deg) scaleX(.94)}}'+
      '@keyframes __fennecFoxPulse{from{transform:translate(-50%,-50%) scale(.92) rotate(-7deg)}to{transform:translate(-50%,-62%) scale(1.08) rotate(7deg)}}';
    const pointer=document.createElement('div');
    pointer.id='__fennecPointer';pointer.dataset.preset=preset;pointer.dataset.loading=String(${initialLoading});pointer.dataset.aurora=String(${auroraFlag});pointer.setAttribute('aria-hidden','true');
    if(preset==='tennis-ball'){const image=document.createElement('img');image.alt='';image.src=${ball};pointer.append(image)}
    else if(preset==='arrow'){
      const wrap=document.createElement('div');wrap.className='__arrowWrap';
      const image=document.createElement('img');image.alt='';image.src=${arrow};
      const spin=document.createElement('div');spin.className='__arrowSpinner';
      wrap.append(image,spin);pointer.append(wrap);
    }
    else if(preset==='nova'){
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 32 32');
      const outer=document.createElementNS(ns,'path');
      outer.setAttribute('d','M16 1 L19.2 10.6 L26.5 5.5 L21.4 12.8 L31 16 L21.4 19.2 L26.5 26.5 L19.2 21.4 L16 31 L12.8 21.4 L5.5 26.5 L10.6 19.2 L1 16 L10.6 12.8 L5.5 5.5 L12.8 10.6 Z');
      outer.setAttribute('fill','#050508');outer.setAttribute('stroke','#ffffff');outer.setAttribute('stroke-width','1.85');outer.setAttribute('stroke-linejoin','round');
      const core=document.createElementNS(ns,'circle');
      core.setAttribute('cx','16');core.setAttribute('cy','16');core.setAttribute('r','2.8');core.setAttribute('fill','#000000');core.setAttribute('stroke','#ffffff');core.setAttribute('stroke-width','1.4');
      svg.append(outer,core);pointer.append(svg);
    }
    (document.head||document.documentElement).append(style);document.documentElement.append(pointer);document.documentElement.classList.add('__fennecPointerOn');
    const setVisible=value=>{pointer.hidden=!value;document.documentElement.classList.toggle('__fennecPointerOn',Boolean(value))};
    const move=event=>{if(pointer.hidden)setVisible(true);pointer.style.setProperty('left',event.clientX+'px','important');pointer.style.setProperty('top',event.clientY+'px','important')};
    const onDown=()=>{pointer.dataset.active='true'};
    const onUp=()=>{pointer.dataset.active='false'};
    const hidePointer=()=>{setVisible(false)};
    setVisible(${initialVisible});
    window.addEventListener('pointermove',move,true);
    window.addEventListener('pointerdown',onDown,true);
    window.addEventListener('pointerup',onUp,true);
    document.addEventListener('pointerleave',hidePointer,true);
    document.addEventListener('mouseleave',hidePointer,true);
    window.addEventListener('blur',hidePointer,true);
    window.__fennecPointer={setLoading(value){pointer.dataset.loading=String(Boolean(value))},setVisible,destroy(){window.removeEventListener('pointermove',move,true);window.removeEventListener('pointerdown',onDown,true);window.removeEventListener('pointerup',onUp,true);document.removeEventListener('pointerleave',hidePointer,true);document.removeEventListener('mouseleave',hidePointer,true);window.removeEventListener('blur',hidePointer,true);pointer.remove();style.remove();document.documentElement.classList.remove('__fennecPointerOn');delete window.__fennecPointer}};
  })()`;
}

function applyPageCursor(frame, loading = false, visible = frame?.matches?.(':hover')) {
  if (!frame || typeof frame.executeScript !== 'function' || (state.settings.cursorPreset === 'tennis-ball' && !tennisBallDataUrl)) return;
  const isAurora = state.theme === 'aurora';
  try { frame.executeScript({ code: pageCursorScript(state.settings.cursorPreset, loading, visible, isAurora) }).catch(() => {}); } catch {}
}

function hideActivePageCursor() {
  const frame = activeTab()?.frame;
  if (!frame || typeof frame.executeScript !== 'function') return;
  try { frame.executeScript({ code: 'window.__fennecPointer?.setVisible?.(false)' }).catch(() => {}); } catch {}
}

function applyCursorPreset(preset = state.settings.cursorPreset) {
  state.settings.cursorPreset = ['default', 'arrow', 'nova', 'tennis-ball', 'fennec'].includes(preset) ? preset : 'arrow';
  if ($('#cursorPreset')) $('#cursorPreset').value = state.settings.cursorPreset;
  if (state.settings.cursorPreset === 'tennis-ball' && !tennisBallDataUrl) {
    document.body.dataset.cursorPreset = 'default';
    return;
  }
  document.body.dataset.cursorPreset = state.settings.cursorPreset;
  if (state.settings.cursorPreset === 'default') {
    $$('#fennecCursorOverlay').forEach(el => {
      if (typeof el.hidePopover === 'function') {
        try { if (el.matches?.(':popover-open')) el.hidePopover(); } catch {}
      }
      el.remove();
    });
    globalCursorElement = null;
  } else {
    $$('#fennecCursorOverlay').forEach(el => {
      if (el !== globalCursorElement) el.remove();
    });
    if (!globalCursorElement) {
      globalCursorElement = document.createElement('div');
      globalCursorElement.id = 'fennecCursorOverlay';
      globalCursorElement.setAttribute('aria-hidden', 'true');
      try { globalCursorElement.setAttribute('popover', 'manual'); } catch {}
      document.body.append(globalCursorElement);
    }
    try { globalCursorElement.setAttribute('popover', 'manual'); } catch {}
    globalCursorElement.replaceChildren();
    globalCursorElement.dataset.preset = state.settings.cursorPreset;
    globalCursorElement.dataset.loading = document.body.dataset.loading === 'true' ? 'true' : 'false';
    if (state.settings.cursorPreset === 'tennis-ball') {
      const image=document.createElement('img');image.alt='';image.src=tennisBallDataUrl;globalCursorElement.append(image);
    } else if (state.settings.cursorPreset === 'arrow') {
      globalCursorElement.append(createArrowCursorElement(document));
    } else if (state.settings.cursorPreset === 'nova') {
      globalCursorElement.append(createNovaCursorElement(document));
    } else globalCursorElement.textContent='🦊';

    ensureCursorOnTop();

    if (!globalCursorListenerAdded) {
      let lastOverControlledFrame = false;
      const updatePosition = (x, y) => {
        if (!globalCursorElement) return;
        globalCursorElement.style.setProperty('left', `${x}px`, 'important');
        globalCursorElement.style.setProperty('top', `${y}px`, 'important');
      };

      window.addEventListener('pointermove', event => {
        if (state.theme === 'aurora') {
          document.documentElement.style.setProperty('--aurora-mouse-x', `${event.clientX}px`);
          document.documentElement.style.setProperty('--aurora-mouse-y', `${event.clientY}px`);
        }
        if (!globalCursorElement) return;
        const overFrame = Boolean(event.target && (event.target.tagName?.toLowerCase() === 'controlledframe' || event.target.closest?.('controlledframe')));
        if (lastOverControlledFrame && !overFrame) hideActivePageCursor();
        lastOverControlledFrame = overFrame;
        globalCursorElement.hidden = overFrame;
        if (!overFrame) {
          updatePosition(event.clientX, event.clientY);
        }
      }, { capture: true, passive: true });

      window.addEventListener('pointerdown', () => {
        if (!globalCursorElement) return;
        globalCursorElement.dataset.active = 'true';
        ensureCursorOnTop();
      }, { capture: true, passive: true });

      window.addEventListener('pointerup', () => {
        if (!globalCursorElement) return;
        globalCursorElement.dataset.active = 'false';
      }, { capture: true, passive: true });

      const hideHostCursor = () => {
        if (globalCursorElement) globalCursorElement.hidden = true;
        if (state.theme === 'aurora') {
          document.documentElement.style.setProperty('--aurora-mouse-x', '-999px');
          document.documentElement.style.setProperty('--aurora-mouse-y', '-999px');
        }
      };

      window.addEventListener('pointerleave', hideHostCursor, { capture: true, passive: true });
      document.addEventListener('mouseleave', hideHostCursor, { capture: true, passive: true });
      window.addEventListener('blur', hideHostCursor, { capture: true, passive: true });

      window.addEventListener('pointerenter', () => {
        if (globalCursorElement) globalCursorElement.hidden = false;
      }, { capture: true, passive: true });

      globalCursorListenerAdded = true;
    }
  }
  state.tabs.forEach(tab => applyPageCursor(tab.frame, loadingFrames.has(tab.frame)));
  popupFrames.forEach(frame => applyPageCursor(frame, loadingFrames.has(frame)));
}

async function loadTennisBallCursorAsset() {
  try {
    const response=await fetch('/tennis-ball.png');
    if (!response.ok) return;
    const blob=await response.blob();
    tennisBallDataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result||''));reader.onerror=reject;reader.readAsDataURL(blob)});
    if (state.settings.cursorPreset === 'tennis-ball') applyCursorPreset('tennis-ball');
  } catch {}
}

async function loadArrowCursorAsset() {
  try {
    const response=await fetch('/arrow.png');
    if (!response.ok) return;
    const blob=await response.blob();
    arrowCursorDataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result||''));reader.onerror=reject;reader.readAsDataURL(blob)});
    if (state.settings.cursorPreset === 'arrow') applyCursorPreset('arrow');
  } catch {}
}

function trackFrameLoading(frame, loading) {
  clearTimeout(loadingWatchdogs.get(frame));
  if (loading) {
    loadingFrames.add(frame);
    loadingWatchdogs.set(frame, setTimeout(() => trackFrameLoading(frame, false), 30000));
  } else {
    loadingFrames.delete(frame);
    loadingWatchdogs.delete(frame);
  }
  if (state.settings.cursorPreset !== 'default') {
    try { frame.executeScript?.({ code: `window.__fennecPointer?.setLoading?.(${Boolean(loading)})` }).catch(() => {}); } catch {}
  }
  syncLoadingPresentation();
}

let saveSessionScheduled = false;
function saveSession() {
  if (restoringSession || saveSessionScheduled) return;
  saveSessionScheduled = true;
  queueMicrotask(() => {
    saveSessionScheduled = false;
    if (restoringSession) return;
    const tabs = state.tabs.map(tab => {
      const isHiddenMissingno = internalPageKey(tab.url) === 'missingno';
      return {
        url: isHiddenMissingno ? '' : (tab.url || ''),
        title: isHiddenMissingno ? 'Nueva pestaña' : (tab.title || 'Nueva pestaña'),
        groupId: tab.groupId || ''
      };
    });
    try {
      localStorage.setItem('session', JSON.stringify({
        tabs,
        activeIndex: Math.max(0, state.tabs.findIndex(tab => tab.id === state.activeId))
      }));
    } catch {}
  });
}

function recordHistory(url, title) {
  if (!state.settings.rememberHistory || !/^https?:/i.test(url)) return;
  state.history = [{ url, title: title || new URL(url).hostname, visitedAt: Date.now() },
    ...state.history.filter(item => item.url !== url)].slice(0, Number(state.settings.historyLimit) || 250);
  localStorage.setItem('history', JSON.stringify(state.history));
}

function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2400);
}

function createSvgIcon(data, { filled = false, strokeWidth = '2' } = {}) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('fill', filled ? 'currentColor' : 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', String(strokeWidth));
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  if (Array.isArray(data)) {
    data.forEach(item => {
      if (typeof item === 'string') {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', item);
        svg.append(path);
      } else if (item && typeof item === 'object') {
        const el = document.createElementNS('http://www.w3.org/2000/svg', item.tag || 'path');
        Object.entries(item).forEach(([k, v]) => { if (k !== 'tag') el.setAttribute(k, v); });
        svg.append(el);
      }
    });
  } else {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', String(data));
    svg.append(path);
  }
  return svg;
}

const FENNEC_SVG_ICON_NAMES = new Set([
  'calc', 'extension', 'theme', 'vault', 'chat', 'aircast', 'audio', 'viewer', 'readme', 'about', 'fox',
  'shield', 'moon', 'sparkles', 'link', 'arrow-up', 'type', 'video', 'notes', 'chart',
  'inspector', 'search', 'clock', 'tabs', 'bookmark', 'command', 'globe', 'unit',
  'file-image', 'file-pdf'
]);

const FENNEC_ICON_ALIAS_MAP = Object.freeze({
  '🛡️': 'shield', '🛡': 'shield', '🌙': 'moon', '✨': 'sparkles', '🔗': 'link',
  '⬆️': 'arrow-up', '⬆': 'arrow-up', 'Aa': 'type', '🧩': 'extension', '🎨': 'theme',
  '🎬': 'video', '📝': 'notes', '📊': 'chart', '🔍': 'inspector', '🔒': 'vault',
  '∑': 'calc', '=': 'calc', '💬': 'chat', '📺': 'aircast', '🎵': 'audio', '📄': 'viewer',
  '📖': 'readme', 'ℹ': 'about', 'ℹ️': 'about', '🦊': 'fox', '🕒': 'clock',
  '↺': 'clock', '◷': 'clock', '⇄': 'tabs', '★': 'bookmark', '⚡': 'sparkles',
  '⌘': 'command', '🌐': 'globe', '⌕': 'search', '✦': 'sparkles', '🖼️': 'file-image',
  '📅': 'clock'
});

function resolveFennecSvgName(rawIcon, fallback = '') {
  const clean = String(rawIcon || '').trim();
  if (FENNEC_SVG_ICON_NAMES.has(clean)) return clean;
  const aliased = FENNEC_ICON_ALIAS_MAP[clean];
  if (aliased && FENNEC_SVG_ICON_NAMES.has(aliased)) return aliased;
  if (fallback && FENNEC_SVG_ICON_NAMES.has(fallback)) return fallback;
  return '';
}

function createCustomSvgImg(name, className = 'fsvg-img') {
  const img = document.createElement('img');
  img.src = `/icons/${encodeURIComponent(name)}.svg`;
  img.alt = '';
  img.className = className;
  img.decoding = 'async';
  img.setAttribute('aria-hidden', 'true');
  return img;
}

function appendFennecIcon(container, rawIcon, fallback = 'extension') {
  if (!container) return;
  const svgName = resolveFennecSvgName(rawIcon, '');
  if (svgName) {
    container.append(createCustomSvgImg(svgName));
  } else if (rawIcon && !FENNEC_ICON_ALIAS_MAP[String(rawIcon).trim()]) {
    container.textContent = String(rawIcon).trim().slice(0, 4);
  } else if (fallback && FENNEC_SVG_ICON_NAMES.has(fallback)) {
    container.append(createCustomSvgImg(fallback));
  } else {
    container.append(createCustomSvgImg('extension'));
  }
}

function activeTab() {
  if (!state.tabs.length) return undefined;
  const found = state.tabs.find(tab => tab.id === state.activeId);
  if (found) return found;
  const fallback = state.tabs[0];
  state.activeId = fallback.id;
  return fallback;
}

function ensureActiveTab() {
  return activeTab() || makeTab();
}

function safeUrlHostname(url, fallback = 'Nueva pestaña') {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '') || url || fallback;
  } catch {
    return url || fallback;
  }
}

function internalPageKey(value) {
  const trimmed = String(value || '').trim();
  if (/^fendev:\/\/\/?$/i.test(trimmed)) return 'home';
  const match = trimmed.match(/^fendev:\/\/([^/?#]+)\/?$/i);
  const key = match?.[1]?.toLowerCase();
  return key && Object.hasOwn(INTERNAL_PAGE_URLS, key) ? key : '';
}

function canonicalInternalUrl(value) {
  const key = internalPageKey(value);
  return key ? INTERNAL_PAGE_URLS[key] : '';
}

function safeUrl(value) {
  const raw = String(value || '').trim();
  const enginePrefixed = parseOmniboxEnginePrefix(raw);
  if (enginePrefixed) {
    if (enginePrefixed.term) return enginePrefixed.engine.buildUrl(enginePrefixed.term);
    return enginePrefixed.engine.buildUrl('');
  }
  const internalUrl = canonicalInternalUrl(raw);
  if (internalUrl) return internalUrl;
  if (/^fendev:\/\//i.test(raw)) return '';
  if (!raw || /^(javascript|data|file|chrome|isolated-app):/i.test(raw)) return '';
  const hostname = raw.split('/')[0].split('?')[0].split('#')[0];
  if (/^localhost(?::[0-9]+)?$/i.test(hostname)) {
    return 'http://' + raw;
  }
  if (/^[a-z0-9.-]+(?::[0-9]+)?$/i.test(hostname) && hostname.includes('.')) {
    return 'https://' + raw;
  }
  try {
    const parsed = new URL(raw);
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : '';
  } catch {
    return (searchEngines[state.settings.searchEngine] || searchEngines.duckduckgo)(raw);
  }
}

function safePopupTarget(value, baseUrl) {
  const raw = String(value || '').trim();
  if (!raw || /^about:blank(?:[?#].*)?$/i.test(raw)) return { url: 'about:blank', blank: true };
  const hasHostPort = /^[a-z0-9.-]+:\d+(?:[/?#]|$)/i.test(raw);
  if (/^[a-z][a-z\d+.-]*:/i.test(raw) && !/^https?:\/\//i.test(raw) && !hasHostPort) return null;

  let parsed;
  try {
    if (/^https?:\/\//i.test(raw)) {
      parsed = new URL(raw);
    } else if (/^(?:\/|\.\.?\/|\?|#)/.test(raw) && /^https?:\/\//i.test(baseUrl || '')) {
      parsed = new URL(raw, baseUrl);
    } else {
      const host = raw.split(/[/?#]/, 1)[0];
      if (!host.includes('.') || !/^[a-z0-9.-]+(?::\d+)?$/i.test(host)) return null;
      parsed = new URL(`https://${raw}`);
    }
  } catch {
    return null;
  }
  return ['http:', 'https:'].includes(parsed.protocol) ? { url: parsed.href, blank: false } : null;
}

function canonicalWebsite(value) {
  const raw = value.trim();
  if (!raw || /^(javascript|data|file|chrome|isolated-app):/i.test(raw)) return '';
  const candidate = /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
  try {
    const parsed = new URL(candidate);
    return ['http:', 'https:'].includes(parsed.protocol) && parsed.hostname.includes('.')
      ? parsed.href
      : '';
  } catch {
    return '';
  }
}

function showBlocked(tab, reason = '') {
  if (!tab || tab.id !== state.activeId) return;
  blockedPage.hidden = false;
  $('#blockedUrl').textContent = tab.url || '';
  const apiMissing = !controlledFrameAvailable(tab.frame);
  if (apiMissing) {
    $('#blockedMessage').textContent = state.settings.openUnsupportedInChrome
      ? 'Controlled Frame no está disponible aquí. Fennec abre esta dirección en Chrome; la página seguirá sujeta a las reglas y bloqueos de ChromeOS.'
      : 'Controlled Frame no está disponible en este entorno. Fennec mantiene la pestaña aquí; puedes pulsar «Abrir en Chrome» si quieres verla fuera.';
  } else if (/blocked|policy|denied|restricted/i.test(reason)) {
    $('#blockedMessage').textContent =
      'ChromeOS, Chrome o la red rechazó esta dirección. Fennec no puede saltarse una restricción aplicada al dispositivo o a la conexión.';
  } else {
    $('#blockedMessage').textContent =
      'El sitio rechazó la navegación integrada o no pudo completar la carga. Prueba de nuevo o copia la dirección.';
  }
}

function controlledFrameAvailable(frame) {
  if (!frame) return false;
  return (
    typeof frame.reload === 'function' ||
    typeof frame.executeScript === 'function' ||
    typeof frame.stop === 'function' ||
    typeof frame.back === 'function' ||
    typeof frame.go === 'function' ||
    (typeof window.HTMLControlledFrameElement === 'function' && frame instanceof window.HTMLControlledFrameElement)
  );
}

function reloadFrame(frame) {
  try {
    const result = frame?.reload?.();
    if (result && typeof result.catch === 'function') result.catch(() => {});
  } catch {}
}

function frameEventIsTopLevel(event) {
  const info = event.loadInfo || event.loadAbortInfo || event.loadRedirectInfo || event.detail || {};
  return info.isTopLevel ?? event.isTopLevel;
}

function frameEventUrl(event) {
  return event.loadInfo?.url || event.url || event.detail?.url || '';
}

function isGoogleAccountUrl(value) {
  try {
    return new URL(value).hostname === 'accounts.google.com';
  } catch {
    return false;
  }
}

function openInChrome(url) {
  window.open(url, '_blank', 'noopener');
  toast('Abriendo la página en Chrome.');
}

const INTERNAL_PAGE_ICON_MAP = Object.freeze({
  home: 'fox',
  hub: 'fox',
  calc: 'calc',
  calculator: 'calc',
  calculadora: 'calc',
  extension: 'extension',
  extensions: 'extension',
  extensiones: 'extension',
  theme: 'theme',
  themes: 'theme',
  tema: 'theme',
  temas: 'theme',
  taskbar: 'command',
  'barra-de-tareas': 'command',
  vault: 'vault',
  chat: 'chat',
  aircast: 'aircast',
  airplay: 'aircast',
  cast: 'aircast',
  audio: 'audio',
  viewer: 'viewer',
  readme: 'readme',
  about: 'about',
  'easter-egg': 'fox',
  missingno: 'video'
});

function getTabFallbackLetter(url) {
  if (!url) return '';
  try {
    const host = new URL(url).hostname.replace(/^www\./i, '');
    return host ? host.slice(0, 1).toUpperCase() : '';
  } catch {
    return String(url).slice(0, 1).toUpperCase();
  }
}

function getFaviconCandidates(url) {
  const candidates = [];
  const push = candidate => {
    const clean = String(candidate || '').trim();
    if (!clean || candidates.includes(clean)) return;
    if (/^(?:https:|data:image\/)/i.test(clean)) candidates.push(clean);
  };
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return candidates;
    const meta = state.siteMetadata?.[parsed.origin] || state.siteMetadata?.[parsed.hostname];
    if (meta?.iconData) push(meta.iconData);
    if (meta?.icon) {
      const upgraded = meta.icon.startsWith('http://') ? meta.icon.replace(/^http:\/\//i, 'https://') : meta.icon;
      push(upgraded);
    }
    const host = parsed.hostname;
    if (host && host !== 'localhost' && !/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) {
      push(`https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(parsed.origin)}&size=64`);
      push(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`);
      push(`https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico`);
    }
    const directOrigin = parsed.protocol === 'https:' ? parsed.origin : `https://${parsed.host}`;
    push(`${directOrigin}/favicon.ico`);
  } catch {}
  return candidates;
}

function siteIconUrl(url, attempt = 0) {
  const candidates = getFaviconCandidates(url);
  return candidates[attempt] || '';
}

function getFaviconRenderKey(url) {
  if (!url) return 'empty';
  const internalKey = internalPageKey(url);
  if (internalKey) return `internal:${internalKey}`;
  try {
    const parsed = new URL(url);
    const meta = state.siteMetadata?.[parsed.origin];
    return `${parsed.origin}|${meta?.iconData ? 'data:' + meta.iconData.length : ''}|${meta?.icon || ''}`;
  } catch {
    return String(url);
  }
}

function localBrandMark(url) {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    const match = Object.entries(brandMarks).find(([domain]) => hostname === domain || hostname.endsWith('.' + domain));
    return match?.[1] || null;
  } catch { return null; }
}

function attachFavicon(container, url, fallbackClass, letter) {
  container.replaceChildren();
  container.dataset.faviconKey = getFaviconRenderKey(url);
  const internalKey = internalPageKey(url);
  if (internalKey) {
    const iconName = INTERNAL_PAGE_ICON_MAP[internalKey] || 'fox';
    const img = createCustomSvgImg(iconName, fallbackClass + ' fsvg-img');
    container.append(img);
    return;
  }
  if (!url) {
    if (fallbackClass.includes('tab-favicon')) {
      const img = document.createElement('img');
      img.src = '/icon.png';
      img.alt = '';
      img.className = fallbackClass + ' site-favicon';
      img.setAttribute('aria-hidden', 'true');
      container.append(img);
    }
    return;
  }

  const brand = localBrandMark(url);
  const fallback = document.createElement('span');
  fallback.className = fallbackClass + (brand ? ' brand-mark' : '');
  fallback.textContent = brand?.[0] || letter || getTabFallbackLetter(url);
  if (brand) {
    fallback.style.setProperty('--brand-bg', brand[1]);
    fallback.style.setProperty('--brand-fg', brand[2]);
  }
  fallback.setAttribute('aria-hidden', 'true');
  container.append(fallback);

  const candidates = getFaviconCandidates(url);
  if (!candidates.length) return;

  let attemptIdx = 0;
  const image = document.createElement('img');
  image.className = fallbackClass + ' site-favicon';
  image.alt = '';
  image.hidden = true;
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  const tryNext = () => {
    attemptIdx += 1;
    if (attemptIdx < candidates.length) {
      image.src = candidates[attemptIdx];
    } else {
      image.remove();
    }
  };
  image.addEventListener('load', () => {
    if (image.naturalWidth > 0 && image.naturalHeight > 0) {
      fallback.hidden = true;
      image.hidden = false;
    } else {
      tryNext();
    }
  });
  image.addEventListener('error', tryNext);
  image.src = candidates[0];
  container.append(image);
}

function runFrameScript(frame, code, timeoutMs = 2500) {
  if (typeof frame?.executeScript !== 'function') return Promise.resolve(null);
  return new Promise(resolve => {
    let settled = false;
    let timer = 0;
    const unwrap = result => {
      const first = Array.isArray(result) ? result[0] : result;
      if (first && typeof first === 'object' && 'result' in first && Object.keys(first).length <= 2) {
        return first.result;
      }
      return first;
    };
    const finish = result => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      resolve(unwrap(result));
    };
    timer = setTimeout(() => finish(null), timeoutMs);
    try {
      const maybePromise = frame.executeScript({ code });
      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(finish, () => finish(null));
        return;
      }
    } catch {}
    try {
      const legacyResult = frame.executeScript({ code }, result => finish(result));
      if (legacyResult && typeof legacyResult.then === 'function') {
        legacyResult.then(finish, () => finish(null));
      }
    } catch {
      finish(null);
    }
  });
}

function updateMetaThemeColor(hexColor) {
  const meta = $('meta[name="theme-color"]');
  if (meta && /^#[\da-f]{6}$/i.test(hexColor || '')) meta.setAttribute('content', hexColor);
}

function lookupSiteAdaptivePreset(url) {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    const match = Object.entries(siteAdaptivePresets).find(([domain]) => hostname === domain || hostname.endsWith(`.${domain}`));
    if (match) return match[1];
    const brand = localBrandMark(url);
    if (brand) return { topBar: brand[1], canvas: brand[1], accent: brand[1] };
  } catch {}
  return null;
}

function updatePageMetadata(tab) {
  if (!tab?.url || internalPageKey(tab.url) || tab.metadataRequestPending || typeof tab.frame?.executeScript !== 'function') return;
  const requestedUrl = tab.url;
  tab.metadataRequestPending = true;
  const code = `(()=>{
    const pickBestIcon = () => {
      try {
        const links = [...document.querySelectorAll('link[rel*="icon" i]')];
        let bestHref = '';
        let bestScore = -1;
        for (const link of links) {
          const href = (link.href || link.getAttribute('href') || '').trim();
          if (!href) continue;
          const rel = (link.rel || '').toLowerCase();
          const type = (link.type || '').toLowerCase();
          const sizes = (link.getAttribute('sizes') || '').toLowerCase();
          let score = 10;
          if (rel.includes('mask-icon')) score -= 6;
          if (rel.includes('apple-touch-icon')) score += 2;
          if (rel.includes('icon')) score += 4;
          if (type.includes('svg') || href.toLowerCase().includes('.svg')) score += 8;
          if (type.includes('png') || href.toLowerCase().includes('.png')) score += 5;
          const sizeMatch = sizes.match(/(\\d+)\\s*x\\s*(\\d+)/);
          if (sizeMatch) {
            const px = parseInt(sizeMatch[1], 10);
            if (px >= 32 && px <= 192) score += 6;
            else if (px > 192) score += 3;
          }
          if (score > bestScore) {
            bestScore = score;
            bestHref = href;
          }
        }
        if (bestHref) {
          try { return new URL(bestHref, location.href).href; } catch { return bestHref; }
        }
        try { return new URL('/favicon.ico', location.href).href; } catch { return ''; }
      } catch {
        return '';
      }
    };
    const resolvedTitle = (() => {
      try {
        return (document.title || document.querySelector('meta[name="application-name"]')?.content || document.querySelector('meta[property="og:site_name"]')?.content || '').trim();
      } catch {
        return '';
      }
    })();
    const resolvedIcon = pickBestIcon();
    let cachedIconData = '';
    try {
      const cache = window.__fennecFaviconCache;
      if (cache && cache.src === resolvedIcon && typeof cache.dataUrl === 'string' && cache.dataUrl.startsWith('data:image/')) {
        cachedIconData = cache.dataUrl;
      }
    } catch {}
    let background = '';
    let rootBackground = '';
    let topBarColor = '';
    let topBarConfidence = 0;
    let themeColor = '';
    let accentColor = '';
    let prefersDark = false;
    let palette = [];
    try {
      const isTransparent = value => !value || value === 'transparent' || /^rgba\\([^)]*,\\s*0(?:\\.0+)?\\s*\\)$/i.test(value) || /\\/\\s*0(?:\\.0+)?%?\\s*\\)$/i.test(value);
      const probeCanvas = document.createElement('canvas');
      probeCanvas.width = 1;
      probeCanvas.height = 1;
      const probeCtx = probeCanvas.getContext('2d');
      const normalizeColor = value => {
        const raw = String(value || '').trim();
        if (!raw || isTransparent(raw)) return '';
        if (/^#([\\da-f]{3}|[\\da-f]{6})$/i.test(raw) || /^rgba?\\(\\s*\\d+\\s*,\\s*\\d+\\s*,\\s*\\d+(?:\\s*,\\s*[\\d.]+)?\\s*\\)$/i.test(raw)) return raw;
        if (!probeCtx) return raw;
        try {
          probeCtx.clearRect(0, 0, 1, 1);
          probeCtx.fillStyle = 'rgba(0,0,0,0)';
          probeCtx.fillStyle = raw;
          probeCtx.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = probeCtx.getImageData(0, 0, 1, 1).data;
          if (a === 0) return '';
          return a >= 254 ? 'rgb(' + r + ', ' + g + ', ' + b + ')' : 'rgba(' + r + ', ' + g + ', ' + b + ', ' + (a / 255).toFixed(3) + ')';
        } catch {
          return raw;
        }
      };
      const isColorful = color => {
        const normalized = normalizeColor(color);
        const match = normalized.match(/(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)/);
        if (!match) return false;
        const r = Number(match[1]), g = Number(match[2]), b = Number(match[3]);
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        return max - min >= 36 && max >= 55 && min <= 220;
      };
      const extractGradientColor = bgImage => {
        if (!bgImage || bgImage === 'none') return '';
        const match = bgImage.match(/#[\\da-f]{3,8}\\b|(?:rgba?|hsla?|oklch|oklab|color)\\([^)]+\\)/i);
        return match ? normalizeColor(match[0]) : '';
      };
      const effectiveBackground = element => {
        if (!element || element.nodeType !== 1) return '';
        const style = getComputedStyle(element);
        if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return '';
        if (!isTransparent(style.backgroundColor)) return normalizeColor(style.backgroundColor);
        return extractGradientColor(style.backgroundImage);
      };
      const resolvePointColor = (x, y) => {
        const stack = typeof document.elementsFromPoint === 'function'
          ? document.elementsFromPoint(x, y)
          : [document.elementFromPoint(x, y)].filter(Boolean);
        for (const node of stack) {
          if (!node || node.id === '__fennecPointer') continue;
          const color = effectiveBackground(node);
          if (color) return color;
        }
        return '';
      };
      const width = Math.max(1, innerWidth);
      const height = Math.max(1, innerHeight);
      const viewportArea = width * height;
      const sampleXs = [0.06, 0.2, 0.35, 0.5, 0.65, 0.8, 0.94].map(ratio => Math.min(width - 2, Math.max(2, Math.round(width * ratio))));
      const sampleYs = [2, 8, 18, 32].map(y => Math.min(height - 2, y));
      const topHits = new Map();
      let totalWeight = 0;
      for (const y of sampleYs) {
        const rowWeight = y <= 10 ? 2.4 : 1.15;
        for (const x of sampleXs) {
          const color = resolvePointColor(x, y);
          if (color) {
            topHits.set(color, (topHits.get(color) || 0) + rowWeight);
            totalWeight += rowWeight;
          }
        }
      }
      const topWinner = [...topHits.entries()].sort((a, b) => b[1] - a[1])[0];
      topBarColor = topWinner?.[0] || '';
      topBarConfidence = topWinner && totalWeight > 0 ? Number((topWinner[1] / totalWeight).toFixed(2)) : 0;
      const metas = [...document.querySelectorAll('meta[name="theme-color" i]')];
      const matchingMeta = metas.find(meta => meta.content?.trim() && meta.media && window.matchMedia(meta.media).matches)
        || metas.find(meta => meta.content?.trim() && !meta.media)
        || metas[0];
      themeColor = normalizeColor(matchingMeta?.content?.trim() || '');
      palette = [...document.querySelectorAll('header,nav,[role="banner"],[class*="header" i],[class*="navbar" i],[class*="masthead" i],[class*="topbar" i],[class*="toolbar" i],[class*="hero" i],main,article,section,aside')].slice(0, 140).map(element => {
        const rect = element.getBoundingClientRect();
        if (rect.width < 20 || rect.height < 16) return null;
        const color = effectiveBackground(element);
        if (!color) return null;
        const visibleW = Math.max(0, Math.min(width, rect.right) - Math.max(0, rect.left));
        const visibleH = Math.max(0, Math.min(height, rect.bottom) - Math.max(0, rect.top));
        if (visibleW < 20 || visibleH < 14) return null;
        const areaRatio = (visibleW * visibleH) / viewportArea;
        const isTopBanner = rect.top <= 72 && visibleW >= width * 0.45 && rect.height <= 260;
        const weight = isTopBanner ? Math.max(0.45, (visibleW / width) * 0.85) : areaRatio;
        if (weight < 0.025) return null;
        return { color, weight: Math.min(1.5, weight), top: rect.top <= 72 };
      }).filter(Boolean).sort((a, b) => b.weight - a.weight).slice(0, 12);
      accentColor = isColorful(themeColor) ? themeColor : '';
      if (!accentColor) {
        const accentCandidate = [...document.querySelectorAll('button,[role="button"],a[class*="btn" i],a[class*="primary" i],header a,nav a,a,h1')].slice(0, 90).map(el => {
          const bg = effectiveBackground(el);
          if (bg && isColorful(bg)) return bg;
          const st = getComputedStyle(el);
          const fg = normalizeColor(st.color);
          return fg && isColorful(fg) ? fg : '';
        }).find(Boolean);
        if (accentCandidate) accentColor = accentCandidate;
      }
      const docScheme = (getComputedStyle(document.documentElement).colorScheme || getComputedStyle(document.body || document.documentElement).colorScheme || '').toLowerCase();
      prefersDark = docScheme.includes('dark') && !docScheme.includes('light');
      background = document.body ? effectiveBackground(document.body) : '';
      rootBackground = document.documentElement ? effectiveBackground(document.documentElement) : '';
    } catch {}
    return JSON.stringify({
      url: location.href,
      title: resolvedTitle,
      icon: resolvedIcon,
      iconData: cachedIconData,
      background,
      rootBackground,
      topBarColor,
      topBarConfidence,
      themeColor,
      accentColor,
      prefersDark,
      palette
    });
  })()`;
  runFrameScript(tab.frame, code).then(raw => {
    if (!tab.url || internalPageKey(tab.url) || !raw) return;
    let metadata;
    try {
      metadata = typeof raw === 'string' ? JSON.parse(raw) : (typeof raw === 'object' ? raw : null);
    } catch {
      return;
    }
    if (!metadata) return;
    if (typeof metadata.url === 'string' && /^https?:\/\//i.test(metadata.url) && metadata.url !== tab.url) {
      tab.url = metadata.url;
      if (state.activeId === tab.id && document.activeElement !== address) address.value = tab.url;
    }
    const activeUrl = tab.url || requestedUrl;
    tab.pageColors = {
      background: String(metadata.background || ''),
      rootBackground: String(metadata.rootBackground || ''),
      topBarColor: String(metadata.topBarColor || ''),
      topBarConfidence: Number(metadata.topBarConfidence) || 0,
      themeColor: String(metadata.themeColor || ''),
      accentColor: String(metadata.accentColor || ''),
      prefersDark: Boolean(metadata.prefersDark),
      palette: Array.isArray(metadata.palette) ? metadata.palette.slice(0, 12) : []
    };
    if (state.activeId === tab.id && state.theme === 'automatic') applyAutomaticTheme(tab);
    const title = state.settings.rememberSiteNames ? String(metadata.title || '').trim().slice(0, 100) : '';
    const icon = String(metadata.icon || '').trim();
    const inlineFromPage = typeof metadata.iconData === 'string' && metadata.iconData.startsWith('data:image/') && metadata.iconData.length <= 24000 ? metadata.iconData : '';
    let changed = false;
    let originForFavicon = '';
    let shouldInlineFavicon = false;
    try {
      const origin = new URL(activeUrl).origin;
      originForFavicon = origin;
      const previous = state.siteMetadata[origin] || {};
      const inlineReady = inlineFromPage || (icon.startsWith('data:image/') && icon.length <= 24000 ? icon : '');
      const next = {
        ...previous,
        ...(title ? { title } : {}),
        ...(icon ? { icon } : {}),
        ...(inlineReady ? { iconData: inlineReady, iconDataSrc: icon } : {}),
        pageColors: tab.pageColors
      };
      shouldInlineFavicon = Boolean(icon && !inlineReady && previous.iconDataSrc !== icon);
      if (next.title !== previous.title || next.icon !== previous.icon || next.iconData !== previous.iconData || JSON.stringify(next.pageColors) !== JSON.stringify(previous.pageColors)) {
        state.siteMetadata[origin] = next;
        const entries = Object.entries(state.siteMetadata).slice(-120);
        state.siteMetadata = Object.fromEntries(entries);
        try { localStorage.setItem('siteMetadata', JSON.stringify(state.siteMetadata)); } catch {}
        changed = true;
      }
    } catch {}
    if (title && tab.title !== title) {
      tab.title = title;
      changed = true;
      const historyItem = state.history.find(item => item.url === activeUrl || item.url === requestedUrl);
      if (historyItem) {
        historyItem.title = title;
        localStorage.setItem('history', JSON.stringify(state.history));
      }
      const bookmark = state.bookmarks.find(item => item.url === activeUrl || item.url === requestedUrl);
      if (bookmark && bookmark.title !== title) {
        bookmark.title = title;
        localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
        if ($('#bookmarksDialog').open) renderBookmarks();
      }
      if (historyItem && $('#historyDialog').open) renderHistory();
    }
    if (changed) {
      updateTabInStrip(tab);
      if ($('#bookmarksDialog')?.open) renderBookmarks();
      if ($('#historyDialog')?.open) renderHistory();
    }
    if (shouldInlineFavicon && originForFavicon) {
      extractFaviconDataUrl(tab, originForFavicon, icon);
    }
  }).finally(() => { tab.metadataRequestPending = false; });
}

const pendingFaviconInlines = new Set();

function extractFaviconDataUrl(tab, origin, iconUrl) {
  const key = `${origin}|${iconUrl}`;
  if (!tab?.frame || !origin || !iconUrl || pendingFaviconInlines.has(key)) return;
  pendingFaviconInlines.add(key);
  const inlineCode = `(() => {
    try {
      const target = ${JSON.stringify(iconUrl)};
      const existing = window.__fennecFaviconCache;
      if (existing && existing.src === target && (existing.status === 'loading' || existing.status === 'ready')) {
        return existing.status;
      }
      window.__fennecFaviconCache = { src: target, dataUrl: '', status: 'loading' };
      (async () => {
        let dataUrl = '';
        try {
          let res = await fetch(target, { credentials: 'include' }).catch(() => null);
          if (!res || !res.ok) {
            res = await fetch(target, { credentials: 'omit' }).catch(() => null);
          }
          if (res && res.ok) {
            const blob = await res.blob();
            if (blob && blob.size > 0 && blob.size <= 524288) {
              const mime = (blob.type || '').toLowerCase();
              if (mime.includes('svg') && blob.size <= 16384) {
                dataUrl = await new Promise(resolve => {
                  const reader = new FileReader();
                  reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
                  reader.onerror = () => resolve('');
                  reader.readAsDataURL(blob);
                });
              } else {
                const objUrl = URL.createObjectURL(blob);
                try {
                  const img = await new Promise((resolve, reject) => {
                    const el = new Image();
                    el.onload = () => resolve(el);
                    el.onerror = reject;
                    el.src = objUrl;
                  });
                  const w = img.naturalWidth || 32;
                  const h = img.naturalHeight || 32;
                  const size = Math.min(64, Math.max(16, Math.max(w, h)));
                  const canvas = document.createElement('canvas');
                  canvas.width = size;
                  canvas.height = size;
                  const ctx = canvas.getContext('2d');
                  if (ctx) {
                    ctx.drawImage(img, 0, 0, size, size);
                    const png = canvas.toDataURL('image/png');
                    if (png.length <= 24000) dataUrl = png;
                  }
                } finally {
                  URL.revokeObjectURL(objUrl);
                }
              }
            }
          }
        } catch {}
        window.__fennecFaviconCache = {
          src: target,
          dataUrl: typeof dataUrl === 'string' && dataUrl.startsWith('data:image/') && dataUrl.length <= 24000 ? dataUrl : '',
          status: dataUrl ? 'ready' : 'empty'
        };
      })();
      return 'started';
    } catch {
      return '';
    }
  })()`;
  runFrameScript(tab.frame, inlineCode).then(status => {
    if (status === 'ready') {
      updatePageMetadata(tab);
      return;
    }
    if (status === 'started' || status === 'loading') {
      setTimeout(() => updatePageMetadata(tab), 450);
      setTimeout(() => updatePageMetadata(tab), 1300);
    }
  }).finally(() => {
    setTimeout(() => pendingFaviconInlines.delete(key), 15000);
  });
}

function updateTabInStrip(tab) {
  if (!tab) return;
  const button = $(`.tab[data-tab-id="${tab.id}"]`, strip);
  if (!button) {
    renderTabs();
    return;
  }
  const iconWrap = $('.tab-favicon-wrap', button);
  if (iconWrap) {
    const nextKey = getFaviconRenderKey(tab.url);
    if (iconWrap.dataset.faviconKey !== nextKey) {
      attachFavicon(iconWrap, tab.url, 'tab-favicon', getTabFallbackLetter(tab.url));
    }
  }
  const title = $('.tab-title', button);
  if (title && title.textContent !== tab.title) title.textContent = tab.title;
  button.title = tab.title || tab.url || 'Nueva pestaña';
  button.classList.toggle('active', tab.id === state.activeId);
}

function monitorActivePageMetadata() {
  clearInterval(pageMetadataPollTimer);
  pageMetadataPollTimer = null;
  const tab = activeTab();
  if (!tab?.url || internalPageKey(tab.url)) return;
  updatePageMetadata(tab);
  pageMetadataPollTimer = setInterval(() => {
    const current = activeTab();
    if (current?.id === tab.id && current.url && !internalPageKey(current.url)) updatePageMetadata(current);
  }, state.theme === 'automatic' ? 1100 : 2000);
}

function parsePageColor(value) {
  const text = String(value || '').trim();
  const hex = text.match(/^#([\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i);
  if (hex) {
    const raw = hex[1];
    if (raw.length === 3 || raw.length === 4) {
      const [r, g, b, a = 'f'] = [...raw].map(char => parseInt(char + char, 16));
      return { r, g, b, a: a / 255 };
    }
    return {
      r: parseInt(raw.slice(0, 2), 16),
      g: parseInt(raw.slice(2, 4), 16),
      b: parseInt(raw.slice(4, 6), 16),
      a: raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1
    };
  }
  const rgb = text.match(/^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.%]+))?\s*\)$/i);
  if (!rgb) return null;
  let alpha = 1;
  if (rgb[4] !== undefined) {
    alpha = rgb[4].endsWith('%') ? parseFloat(rgb[4]) / 100 : Number(rgb[4]);
  }
  return {
    r: Math.max(0, Math.min(255, Number(rgb[1]))),
    g: Math.max(0, Math.min(255, Number(rgb[2]))),
    b: Math.max(0, Math.min(255, Number(rgb[3]))),
    a: Math.max(0, Math.min(1, Number.isFinite(alpha) ? alpha : 1))
  };
}

function colorHex(color) {
  return `#${[color.r, color.g, color.b].map(value => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, '0')).join('')}`;
}

function mixPageColors(first, second, amount) {
  const ratio = Math.max(0, Math.min(1, amount));
  return {
    r: first.r * (1 - ratio) + second.r * ratio,
    g: first.g * (1 - ratio) + second.g * ratio,
    b: first.b * (1 - ratio) + second.b * ratio,
    a: 1
  };
}

function relativeLuminance(color) {
  const channel = value => {
    const normalized = Math.max(0, Math.min(255, value)) / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}

function colorSaturation(color) {
  const max = Math.max(color.r, color.g, color.b) / 255;
  const min = Math.min(color.r, color.g, color.b) / 255;
  if (max === min) return 0;
  const lightness = (max + min) / 2;
  return (max - min) / (1 - Math.abs(2 * lightness - 1));
}

function tabHasNightMode(tab) {
  if (state.addons.night) return true;
  let host = '';
  try { host = tab?.url ? new URL(tab.url).hostname.toLowerCase() : ''; } catch {}
  return state.userExtensions.some(ext => ext.enabled && ext.features?.darkMode && extensionMatchesHost(ext, host));
}

function adaptColorForNightMode(color) {
  const lum = relativeLuminance(color);
  if (lum <= 0.18) return color;
  return {
    r: Math.round(24 + (255 - color.r) * 0.18),
    g: Math.round(23 + (255 - color.g) * 0.18),
    b: Math.round(29 + (255 - color.b) * 0.22),
    a: 1
  };
}

function contrastRatio(first, second) {
  const l1 = relativeLuminance(first);
  const l2 = relativeLuminance(second);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function ensureAccessibleAccent(accent, base, text, isLight) {
  let candidate = accent;
  const targetAnchor = isLight ? { r: 22, g: 20, b: 32, a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
  for (let step = 0; step < 6; step += 1) {
    if (contrastRatio(candidate, base) >= 4.0) return candidate;
    candidate = mixPageColors(candidate, targetAnchor, 0.22);
  }
  return contrastRatio(candidate, base) >= 3.2 ? candidate : mixPageColors(candidate, text, 0.45);
}

function automaticPagePalette(tab) {
  const defaultAccent = parsePageColor(state.accent) || { r: 255, g: 113, b: 57, a: 1 };
  if (!tab?.url) {
    const customBg = String(state.homepage?.backgroundColor || '').trim().toLowerCase();
    const hasCustomHomeBg = customBg && customBg !== '#171321';
    const prefersLight = Boolean(window.matchMedia?.('(prefers-color-scheme: light)').matches);
    const startBg = hasCustomHomeBg
      ? (parsePageColor(customBg) || { r: 23, g: 19, b: 33, a: 1 })
      : (prefersLight ? { r: 245, g: 247, b: 252, a: 1 } : { r: 22, g: 20, b: 32, a: 1 });
    return { topBar: startBg, canvas: startBg, accent: defaultAccent };
  }
  const internalKey = internalPageKey(tab.url);
  if (internalKey) {
    const preset = INTERNAL_PAGE_PALETTES[internalKey] || { topBar: '#171321', canvas: '#171321', accent: state.accent || '#ff7139' };
    return {
      topBar: parsePageColor(preset.topBar) || { r: 23, g: 19, b: 33, a: 1 },
      canvas: parsePageColor(preset.canvas) || { r: 23, g: 19, b: 33, a: 1 },
      accent: parsePageColor(preset.accent) || defaultAccent
    };
  }
  let pageColors = tab.pageColors;
  if (!pageColors) {
    try {
      const origin = new URL(tab.url).origin;
      if (state.siteMetadata[origin]?.pageColors) pageColors = state.siteMetadata[origin].pageColors;
    } catch {}
  }
  const preset = lookupSiteAdaptivePreset(tab.url);
  if (!pageColors) {
    if (preset) {
      const topBar = parsePageColor(preset.topBar) || { r: 23, g: 19, b: 33, a: 1 };
      const canvas = parsePageColor(preset.canvas) || topBar;
      const accent = parsePageColor(preset.accent) || defaultAccent;
      return {
        topBar: tabHasNightMode(tab) ? adaptColorForNightMode(topBar) : topBar,
        canvas: tabHasNightMode(tab) ? adaptColorForNightMode(canvas) : canvas,
        accent
      };
    }
    const fallback = parsePageColor(state.automaticFallback) || { r: 23, g: 19, b: 33, a: 1 };
    return { topBar: fallback, canvas: fallback, accent: defaultAccent };
  }

  const defaultCanvas = pageColors.prefersDark ? { r: 20, g: 20, b: 24, a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
  const root = parsePageColor(pageColors.rootBackground);
  const body = parsePageColor(pageColors.background);
  const pageRoot = root && root.a > 0 ? mixPageColors(defaultCanvas, root, root.a) : defaultCanvas;
  const canvas = body && body.a > 0 ? mixPageColors(pageRoot, body, body.a) : pageRoot;

  const themeColor = parsePageColor(pageColors.themeColor);
  const topBarSample = parsePageColor(pageColors.topBarColor);
  const topBarConfidence = Number(pageColors.topBarConfidence) || 0;
  const palette = Array.isArray(pageColors.palette) ? pageColors.palette : [];
  const topHeaderItem = palette
    .map(item => ({ color: parsePageColor(item.color), weight: Number(item.weight) || 0, top: Boolean(item.top) }))
    .filter(item => item.color && item.color.a > 0.45)
    .sort((a, b) => (b.top ? b.weight + 0.35 : b.weight) - (a.top ? a.weight + 0.35 : a.weight))[0];

  const resolvedTheme = themeColor && themeColor.a > 0.35 ? mixPageColors(canvas, themeColor, themeColor.a) : null;
  const resolvedTopBar = topBarSample && topBarSample.a > 0.35 ? mixPageColors(canvas, topBarSample, topBarSample.a) : null;
  const canvasIsDark = relativeLuminance(canvas) < 0.28;
  const themeConflictsWithPage = Boolean(
    resolvedTheme && resolvedTopBar && topBarConfidence >= 0.45 &&
    ((canvasIsDark && relativeLuminance(resolvedTheme) > 0.65 && relativeLuminance(resolvedTopBar) < 0.35) ||
     (!canvasIsDark && relativeLuminance(resolvedTheme) < 0.16 && relativeLuminance(resolvedTopBar) > 0.55))
  );

  let topBar = canvas;
  if (resolvedTopBar && (themeConflictsWithPage || !resolvedTheme || topBarConfidence >= 0.72)) {
    topBar = resolvedTopBar;
  } else if (resolvedTheme) {
    topBar = resolvedTheme;
  } else if (topHeaderItem?.color) {
    topBar = mixPageColors(canvas, topHeaderItem.color, topHeaderItem.color.a * (topHeaderItem.top ? 0.96 : 0.72));
  }

  const rawAccent = parsePageColor(pageColors.accentColor)
    || (themeColor && colorSaturation(themeColor) >= 0.2 ? themeColor : null)
    || (preset?.accent ? parsePageColor(preset.accent) : null)
    || (topHeaderItem?.color && colorSaturation(topHeaderItem.color) >= 0.2 ? topHeaderItem.color : null)
    || defaultAccent;

  if (tabHasNightMode(tab)) {
    topBar = adaptColorForNightMode(topBar);
  }
  return {
    topBar,
    canvas: tabHasNightMode(tab) ? adaptColorForNightMode(canvas) : canvas,
    accent: rawAccent || defaultAccent
  };
}

function applyAutomaticTheme(tab = activeTab()) {
  const { topBar: base, canvas, accent: candidateAccent } = automaticPagePalette(tab);
  if (tab?.url && !internalPageKey(tab.url)) {
    state.automaticFallback = colorHex(base);
    localStorage.setItem('automaticFallback', state.automaticFallback);
  }
  const lum = relativeLuminance(base);
  const isLight = lum > 0.35;
  document.body.style.colorScheme = isLight ? 'light' : 'dark';
  const text = isLight ? { r: 22, g: 20, b: 30, a: 1 } : { r: 248, g: 248, b: 252, a: 1 };
  const darkAnchor = { r: 8, g: 8, b: 14, a: 1 };
  const surface = isLight
    ? mixPageColors(base, text, 0.075)
    : (lum < 0.025 ? mixPageColors(base, text, 0.075) : mixPageColors(base, darkAnchor, 0.24));
  const surface2 = mixPageColors(base, text, isLight ? 0.12 : 0.14);
  const inactiveTab = mixPageColors(surface, base, 0.38);
  const line = mixPageColors(base, text, isLight ? 0.16 : 0.19);

  let accent = candidateAccent || parsePageColor(state.accent) || { r: 255, g: 113, b: 57, a: 1 };
  const accentDistance = Math.hypot(accent.r - base.r, accent.g - base.g, accent.b - base.b);
  if (accentDistance < 70 || colorSaturation(accent) < 0.18) {
    const presetAccent = tab?.url ? parsePageColor(lookupSiteAdaptivePreset(tab.url)?.accent) : null;
    accent = presetAccent || parsePageColor(state.accent) || { r: 255, g: 113, b: 57, a: 1 };
  }
  accent = ensureAccessibleAccent(accent, base, text, isLight);
  const properties = {
    '--page': colorHex(canvas || base),
    '--selected': colorHex(base),
    '--surface': colorHex(surface),
    '--surface-2': colorHex(surface2),
    '--tab': colorHex(inactiveTab),
    '--line': colorHex(line),
    '--text': colorHex(text),
    '--muted': colorHex(mixPageColors(base, text, isLight ? 0.62 : 0.66)),
    '--accent': colorHex(accent),
    '--accent-soft': colorHex(mixPageColors(base, accent, isLight ? 0.18 : 0.24))
  };
  Object.entries(properties).forEach(([property, value]) => document.body.style.setProperty(property, value));
  updateMetaThemeColor(properties['--surface']);
}

const permissionLabels = {
  audioCapture: 'micrófono', camera: 'cámara',
  clipboardRead: 'leer el portapapeles', 'clipboard-read': 'leer el portapapeles',
  clipboardWrite: 'copiar al portapapeles', 'clipboard-write': 'copiar al portapapeles',
  clipboardSanitizedWrite: 'copiar al portapapeles',
  download: 'descargas', fullscreen: 'pantalla completa', geolocation: 'ubicación',
  microphone: 'micrófono', midi: 'dispositivos MIDI', notifications: 'notificaciones',
  pointerLock: 'bloqueo del puntero', 'pointer-lock': 'bloqueo del puntero',
  protectedMediaIdentifier: 'contenido multimedia protegido', videoCapture: 'cámara y vídeo'
};

async function copyTextToClipboard(text, successMessage = '') {
  const value = String(text ?? '');
  if (!value) return false;
  let copied = false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {}
  }
  if (!copied) {
    let area;
    try {
      area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none';
      document.body.append(area);
      area.focus({ preventScroll: true });
      area.select();
      area.setSelectionRange(0, value.length);
      copied = Boolean(document.execCommand('copy'));
    } catch {
      copied = false;
    } finally {
      area?.remove();
    }
  }
  if (copied && successMessage) toast(successMessage);
  else if (!copied) toast('No se pudo copiar al portapapeles.');
  return copied;
}

async function copyActiveTabUrl(tab = activeTab()) {
  const targetUrl = String(tab?.url || address?.value || '').trim();
  if (!targetUrl) {
    toast('No hay ninguna URL activa para copiar.');
    return false;
  }
  return copyTextToClipboard(targetUrl, 'URL copiada al portapapeles.');
}

async function copyActiveSelectionOrUrl() {
  const localSelection = String(window.getSelection?.() || '').trim();
  if (localSelection) {
    return copyTextToClipboard(localSelection, 'Texto seleccionado copiado al portapapeles.');
  }
  const tab = activeTab();
  if (tab?.frame && tab.url && !internalPageKey(tab.url) && typeof tab.frame.executeScript === 'function') {
    try {
      const results = await tab.frame.executeScript({
        code: '(function(){try{const s=window.getSelection?String(window.getSelection()):"";if(s)return s;const a=document.activeElement;if(a&&typeof a.value==="string"&&typeof a.selectionStart==="number"&&typeof a.selectionEnd==="number"){return a.value.slice(a.selectionStart,a.selectionEnd);}return "";}catch{return "";}})()'
      });
      const frameSelection = String(Array.isArray(results) ? results[0] || '' : results || '').trim();
      if (frameSelection) {
        return copyTextToClipboard(frameSelection, 'Texto seleccionado copiado al portapapeles.');
      }
    } catch {}
  }
  if (tab?.url || address?.value) {
    return copyActiveTabUrl(tab);
  }
  toast('No hay texto seleccionado para copiar.');
  return false;
}

function permissionLabel(permission) {
  return permissionLabels[permission] || String(permission || 'permiso desconocido').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
}

function handlePermissionRequest(tab, event) {
  const detail = event.permissionRequest || event.detail?.permissionRequest || event.detail || event;
  const permission = detail.permission || event.permission || 'permiso desconocido';
  const request = detail.request || event.request || event.detail?.request;
  if (typeof request?.allow !== 'function' || typeof request?.deny !== 'function') {
    try { request?.deny?.(); } catch {}
    toast(`Fennec bloqueó una solicitud de ${permissionLabel(permission)} que ChromeOS no permite gestionar.`);
    return;
  }

  if (permission === 'download') {
    try {
      request.allow();
      toast('Descarga permitida. Revisa Descargas en ChromeOS.');
      return;
    } catch {}
  }
  if (permission === 'protectedMediaIdentifier') {
    try {
      request.allow();
      return;
    } catch {}
  }
  if (permission === 'clipboardWrite' || permission === 'clipboardSanitizedWrite' || permission === 'clipboard-write') {
    try {
      request.allow();
      return;
    } catch {}
  }

  const requestedUrl = detail.url || detail.requestingUrl || detail.requestingOrigin || event.url || tab?.url || tab?.frame?.src;
  let origin = '';
  try { origin = new URL(requestedUrl).origin; } catch {}
  if (!origin || origin === 'null') {
    try { origin = new URL(tab?.url || tab?.frame?.src || location.origin).origin; } catch {}
  }
  if (!origin || origin === 'null') {
    origin = location.origin;
  }

  const key = `${origin}::${permission}`;
  const savedDecision = state.sitePermissions[key];
  const item = { request, tabId: tab?.id || '', origin, permission, key };
  if (savedDecision === 'allow' || savedDecision === 'deny') {
    resolvePermissionRequest(item, savedDecision);
    return;
  }
  pendingPermissionRequests.push(item);
  showNextPermissionPrompt();
}

function resolvePermissionRequest(item, decision, remember = false) {
  if (!item) return;
  if (remember) {
    state.sitePermissions[item.key] = decision;
    localStorage.setItem('sitePermissions', JSON.stringify(state.sitePermissions));
    renderSitePermissions();
  }
  try {
    if (decision === 'allow') {
      item.request.allow();
      if (item.permission === 'download') toast('Descarga permitida. Revisa Descargas en ChromeOS.');
    } else {
      item.request.deny();
      toast(`Permiso de ${permissionLabel(item.permission)} bloqueado para ${new URL(item.origin).hostname}.`);
    }
  } catch {
    toast('ChromeOS no pudo aplicar la respuesta al permiso solicitado.');
  }
}

function showNextPermissionPrompt() {
  const dialog = $('#permissionPromptDialog');
  if (!dialog || dialog.open || !pendingPermissionRequests.length) return;
  const item = pendingPermissionRequests[0];
  let site = item.origin;
  try { site = new URL(item.origin).hostname; } catch {}
  $('#permissionPromptSite').textContent = site;
  $('#permissionPromptOrigin').textContent = item.origin;
  $('#permissionPromptName').textContent = permissionLabel(item.permission);
  $('#permissionPromptTitle').textContent = `¿Permitir ${permissionLabel(item.permission)}?`;
  dialog.showModal();
  ensureCursorOnTop();
  requestAnimationFrame(() => ensureCursorOnTop());
}

function answerPermissionPrompt(decision, remember = false) {
  const item = pendingPermissionRequests.shift();
  if (item) resolvePermissionRequest(item, decision, remember);
  const dialog = $('#permissionPromptDialog');
  if (dialog.open) dialog.close();
  queueMicrotask(showNextPermissionPrompt);
}

function renderSitePermissions() {
  const list = $('#sitePermissionList');
  if (!list) return;
  list.replaceChildren();
  const permissions = state.sitePermissions && typeof state.sitePermissions === 'object' && !Array.isArray(state.sitePermissions)
    ? state.sitePermissions
    : {};
  state.sitePermissions = permissions;
  const entries = Object.entries(permissions).filter(([, value]) => value === 'allow' || value === 'deny');
  $('#emptySitePermissions').hidden = entries.length > 0;
  entries.sort(([a], [b]) => a.localeCompare(b)).forEach(([key, decision]) => {
    const separator = key.lastIndexOf('::');
    const origin = key.slice(0, separator);
    const permission = key.slice(separator + 2);
    const row = document.createElement('div');
    row.className = 'site-permission-row';
    const info = document.createElement('div');
    info.className = 'site-permission-info';
    const site = document.createElement('strong');
    site.textContent = origin;
    const detail = document.createElement('small');
    detail.textContent = `${permissionLabel(permission)} · ${decision === 'allow' ? 'Permitido' : 'Bloqueado'}`;
    info.append(site, detail);
    const actions = document.createElement('div');
    actions.className = 'site-permission-actions';
    const select = document.createElement('select');
    select.setAttribute('aria-label', `Permiso de ${permissionLabel(permission)} para ${origin}`);
    const allowOption = document.createElement('option');
    allowOption.value = 'allow';
    allowOption.textContent = 'Permitir';
    const denyOption = document.createElement('option');
    denyOption.value = 'deny';
    denyOption.textContent = 'Bloquear';
    select.append(allowOption, denyOption);
    select.value = decision;
    select.addEventListener('change', () => {
      state.sitePermissions[key] = select.value;
      localStorage.setItem('sitePermissions', JSON.stringify(state.sitePermissions));
      renderSitePermissions();
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'site-permission-remove';
    remove.textContent = 'Quitar';
    remove.setAttribute('aria-label', `Volver a preguntar por ${permissionLabel(permission)} en ${origin}`);
    remove.addEventListener('click', () => {
      delete state.sitePermissions[key];
      localStorage.setItem('sitePermissions', JSON.stringify(state.sitePermissions));
      renderSitePermissions();
    });
    actions.append(select, remove);
    row.append(info, actions);
    list.append(row);
  });
}

function makeTab() {
  const id = crypto.randomUUID();
  const frame = document.createElement('controlledframe');
  frame.className = 'browser-frame';
  frame.dataset.id = id;
  frame.setAttribute('allow', 'fullscreen; pointer-lock; geolocation; camera; microphone');
  frame.setAttribute('partition', 'persist:fennec-iwa');
  configureRequestBlocking(frame);
  if (typeof frame.setZoomMode === 'function') frame.setZoomMode('per-view').catch(() => {});
  frame.addEventListener('loadstart', () => {
    trackFrameLoading(frame, true);
  });
  frame.addEventListener('pointerenter', () => {
    if (globalCursorElement) globalCursorElement.hidden = true;
    if (state.settings.cursorPreset !== 'default') {
      try { frame.executeScript?.({ code: 'window.__fennecPointer?.setVisible?.(true)' }).catch(() => {}); } catch {}
    }
  });
  frame.addEventListener('pointerleave', () => {
    if (globalCursorElement) globalCursorElement.hidden = false;
    if (state.settings.cursorPreset !== 'default') {
      try { frame.executeScript?.({ code: 'window.__fennecPointer?.setVisible?.(false)' }).catch(() => {}); } catch {}
    }
  });
  frame.addEventListener('loadcommit', event => {
    const tab = state.tabs.find(item => item.id === id);
    const url = frameEventUrl(event);
    if (!tab || !url || frameEventIsTopLevel(event) === false) return;
    if (url === 'about:blank') return;
    if (url.startsWith('chrome-error:')) {
      trackFrameLoading(frame, false);
      showBlocked(tab, 'blocked');
      return;
    }
    tab.url = url;
    tab.pageColors = null;
    tab.fcxHiddenCount = 0;
    tab.metadataRequestPending = false;
    tab.title = safeUrlHostname(url);
    if (state.activeId === id && state.theme === 'automatic') applyAutomaticTheme(tab);
    if (state.activeId === id) {
      address.value = url;
      frames.classList.add('visible');
      startPage.hidden = true;
      monitorActivePageMetadata();
      renderUserPackages();
      renderToolbarExtensions();
    }
    recordHistory(url, tab.title);
    renderTabs();
    saveSession();
  });
  frame.addEventListener('contentload', () => {
    const tab = state.tabs.find(item => item.id === id);
    if (tab?.url) {
      applyAddons(frame);
      applyUserExtensions(frame);
      tab.addonsVersion = addonConfigurationVersion;
      applyPageZoom(frame);
      applyPageCursor(frame, loadingFrames.has(frame), frame.matches(':hover'));
      updatePageMetadata(tab);
    }
  });
  frame.addEventListener('loadstop', () => {
    trackFrameLoading(frame, false);
    const tab = state.tabs.find(item => item.id === id);
    if (tab) {
      tab.pendingUrl = '';
      if (tab.url && !internalPageKey(tab.url)) {
        applyAddons(frame);
        applyUserExtensions(frame);
        updatePageMetadata(tab);
      }
    }
  });
  frame.addEventListener('loadabort', event => {
    trackFrameLoading(frame, false);
    const tab = state.tabs.find(item => item.id === id);
    const info = event.loadAbortInfo || event.detail || event;
    const reason = info.reason || event.reason || '';
    const code = info.code ?? event.code;
    if (frameEventIsTopLevel(event) === false || /ERR_ABORTED/i.test(reason) || code === -3) return;
    if (tab?.pendingUrl) {
      tab.url = tab.pendingUrl;
      tab.title = safeUrlHostname(tab.pendingUrl);
      tab.pendingUrl = '';
      if (state.activeId === id) address.value = tab.url;
      renderTabs();
    }
    if (tab?.id === state.activeId) {
      showBlocked(tab, reason);
    }
  });
  frame.addEventListener('permissionrequest', event => {
    handlePermissionRequest(tab, event);
  });
  frame.addEventListener('newwindow', event => {
    handleNewWindowRequest(frame, tab, event);
  });
  frame.addEventListener('close', () => {
    closeTab(id);
  });
  frames.append(frame);
  const tab = { id, title: 'Nueva pestaña', url: '', frame, groupId: '', animateOnCreate: !restoringSession };
  state.tabs.push(tab);
  activate(id);
  if (!restoringSession && state.settings.focusAddressOnNewTab) {
    requestAnimationFrame(() => {
      if (state.activeId === id) {
        address.focus();
        address.select();
      }
    });
  }
  saveSession();
  return tab;
}

function handleNewWindowRequest(sourceFrame, sourceTab, event) {
  const popup = event.newWindow || event.detail?.newWindow || {
    window: event.window || event.detail?.window,
    targetUrl: event.targetUrl || event.detail?.targetUrl,
    windowOpenDisposition: event.windowOpenDisposition
  };
  const controller = popup.window;
  if (typeof controller?.attach !== 'function') return;
  if (state.settings.blockPopups) {
    controller.discard?.();
    toast('Ventana emergente bloqueada.');
    return;
  }
  if (['ignore', 'save_to_disk'].includes(popup.windowOpenDisposition)) {
    controller.discard?.();
    return;
  }

  const destination = safePopupTarget(
    popup.targetUrl ?? event.targetUrl ?? event.detail?.targetUrl,
    sourceFrame.src || sourceTab?.url || ''
  );
  if (!destination) {
    controller.discard?.();
    toast('Fennec no pudo abrir esa dirección.');
    return;
  }

  const loginPopup = destination.blank || popup.windowOpenDisposition === 'new_popup' ||
    (!destination.blank && isGoogleAccountUrl(destination.url));
  if (loginPopup) {
    openPopupDialog(sourceFrame, controller, destination.url);
    return;
  }
  if (sourceTab && state.settings.openPopupInCurrentTab) {
    controller.discard?.();
    navigate(sourceTab, destination.url);
    return;
  }

  const next = makeTab();
  next.url = destination.url;
  next.title = safeUrlHostname(destination.url);
  next.pendingUrl = destination.url;
  loadingFrames.add(next.frame);
  controller.attach(next.frame);
  syncLoadingPresentation();
  if (state.activeId === next.id) {
    address.value = next.url;
    frames.classList.add('visible');
    startPage.hidden = true;
  }
  renderTabs();
  saveSession();
}

function openPopupDialog(sourceFrame, controller, targetUrl) {
  const backdrop = document.createElement('div');
  backdrop.className = 'auth-popup-backdrop';
  const dialog = document.createElement('section');
  dialog.className = 'auth-popup-dialog';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', isGoogleAccountUrl(targetUrl) ? 'Inicio de sesión con Google' : 'Ventana emergente');

  const header = document.createElement('header');
  header.className = 'auth-popup-header';
  const title = document.createElement('b');
  title.textContent = isGoogleAccountUrl(targetUrl) ? 'Inicio de sesión con Google' : 'Ventana emergente';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'auth-popup-close';
  close.setAttribute('aria-label', 'Cerrar ventana emergente');
  close.title = 'Cerrar';
  close.append(createSvgIcon('m6 6 12 12M18 6 6 18'));

  const popupFrame = document.createElement('controlledframe');
  popupFrame.className = 'auth-popup-frame';
  popupFrame.setAttribute('partition', sourceFrame.getAttribute('partition') || 'persist:fennec-iwa');
  popupFrame.setAttribute('allow', 'fullscreen; pointer-lock; geolocation; camera; microphone');
  if (typeof popupFrame.setZoomMode === 'function') popupFrame.setZoomMode('per-view').catch(() => {});

  const closeDialog = () => {
    popupFrames.delete(popupFrame);
    loadingFrames.delete(popupFrame);
    syncLoadingPresentation();
    popupFrame.remove();
    backdrop.remove();
  };
  close.addEventListener('click', closeDialog);
  popupFrames.add(popupFrame);
  popupFrame.addEventListener('loadstart', () => trackFrameLoading(popupFrame, true));
  popupFrame.addEventListener('loadstop', () => trackFrameLoading(popupFrame, false));
  popupFrame.addEventListener('loadabort', () => trackFrameLoading(popupFrame, false));
  popupFrame.addEventListener('permissionrequest', nestedEvent => handlePermissionRequest(sourceTab, nestedEvent));
  popupFrame.addEventListener('close', closeDialog);
  popupFrame.addEventListener('newwindow', nestedEvent => handleNewWindowRequest(popupFrame, null, nestedEvent));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeDialog();
  });

  header.append(title, close);
  dialog.append(header, popupFrame);
  backdrop.append(dialog);
  try {
    controller.attach(popupFrame);
    document.body.append(backdrop);
    syncLoadingPresentation();
    close.focus();
    toast('Ventana de inicio de sesión abierta.');
  } catch {
    controller.discard?.();
    popupFrames.delete(popupFrame);
    loadingFrames.delete(popupFrame);
    syncLoadingPresentation();
    backdrop.remove();
    toast('No se pudo mostrar la ventana de inicio de sesión.');
  }
}

function activate(id) {
  if (!state.tabs.length) return makeTab();
  const current = state.tabs.find(tab => tab.id === id) || state.tabs[0];
  state.activeId = current.id;
  if (current.groupId) {
    const activeGroup = state.tabGroups.find(item => item.id === current.groupId);
    if (activeGroup?.collapsed) {
      activeGroup.collapsed = false;
      try { localStorage.setItem('tabGroups', JSON.stringify(state.tabGroups)); } catch {}
    }
  }
  const rawInternalKey = internalPageKey(current.url);
  const canonicalUrl = rawInternalKey ? INTERNAL_PAGE_URLS[rawInternalKey] : '';
  const internalKey = canonicalUrl ? internalPageKey(canonicalUrl) : '';
  $$('.browser-frame').forEach(frame => frame.classList.toggle('active', frame.dataset.id === current.id));
  frames.classList.toggle('visible', Boolean(current.url && !internalKey));
  startPage.hidden = Boolean(current.url);
  internalPages.forEach((page, key) => { page.hidden = key !== internalKey; });
  blockedPage.hidden = true;
  syncLoadingPresentation();
  address.value = current.url || '';
  syncOmniboxInputDecorations(address.value);
  closeOmniboxSuggestions();
  $('#bookmark')?.classList.toggle(
    'saved',
    Boolean(current.url && state.bookmarks.some(item => item.url === current.url))
  );
  const tabButtons = $$('.tab', strip);
  const domSynced = tabButtons.length === state.tabs.length &&
    tabButtons.some(btn => btn.dataset.tabId === current.id) &&
    tabButtons.every((btn, idx) => state.tabs[idx]?.id === btn.dataset.tabId);
  if (domSynced) {
    tabButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.tabId === current.id));
  } else {
    renderTabs();
  }
  try { renderUserPackages(); } catch {}
  try { renderToolbarExtensions(); } catch {}
  if (typeof syncTaskbarPinnedActiveState === 'function') syncTaskbarPinnedActiveState();
  try { monitorActivePageMetadata(); } catch {}
  try {
    if (internalKey === 'home') renderFendevHubPage();
    if (internalKey === 'calc') renderCalcPage();
    if (internalKey === 'extension') renderExtensionStudio();
    if (internalKey === 'theme') renderThemeStudio();
    if (internalKey === 'taskbar' || internalKey === 'barra-de-tareas') renderTaskbarDialogUI();
    if (internalKey === 'about') renderAboutPage();
    if (internalKey === 'readme') loadReadme();
    if (internalKey === 'vault' || internalKey === 'carpeta-cifrada') renderVaultPage();
    if (internalKey === 'chat') {
      if (typeof refreshDirectSocketsChatUI === 'function') refreshDirectSocketsChatUI();
      if (typeof refreshFennecChatUI === 'function') refreshFennecChatUI();
    }
    if (['devos', 'account', 'cuenta', 'auth0'].includes(internalKey) && typeof renderDevosAccountUI === 'function') renderDevosAccountUI();
    if ((internalKey === 'aircast' || internalKey === 'airplay' || internalKey === 'cast') && typeof renderAirCastPage === 'function') renderAirCastPage();
    if (internalKey === 'missingno' && typeof triggerMissingnoMode === 'function') triggerMissingnoMode();
    if (typeof updateStartPagePulse === 'function') updateStartPagePulse();
  } catch (err) {
    console.error('Error al renderizar página interna:', err);
  }
  if (!internalKey && current.url && !current.pendingUrl && current.addonsVersion !== addonConfigurationVersion) {
    applyAddons(current.frame);
    applyUserExtensions(current.frame);
    current.addonsVersion = addonConfigurationVersion;
  }
  if (state.theme === 'automatic') {
    applyAutomaticTheme(current);
    if (!internalKey && current.url) updatePageMetadata(current);
  }
  saveSession();
  return current;
}

function cleanTrackingUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (!/^https?:$/i.test(parsed.protocol)) return rawUrl;
    const host = parsed.hostname.toLowerCase();
    const shouldStrip = state.userExtensions.some(ext => ext.enabled && ext.features?.stripTrackingParams && extensionMatchesHost(ext, host));
    if (!shouldStrip) return rawUrl;
    const trackingParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'fbclid', 'gclid', 'dclid', 'msclkid', 'mc_cid', 'mc_eid', 'igshid', 'ref_src'];
    let modified = false;
    trackingParams.forEach(param => {
      if (parsed.searchParams.has(param)) {
        parsed.searchParams.delete(param);
        modified = true;
      }
    });
    return modified ? parsed.href : rawUrl;
  } catch {
    return rawUrl;
  }
}

function navigate(tab, value) {
  tab = tab || ensureActiveTab();
  if (!tab) return;
  let url = safeUrl(value);
  if (!url) {
    toast('Escribe una dirección web o una búsqueda.');
    return;
  }
  url = cleanTrackingUrl(url);
  recordSearchFromNavigation(value, url);
  const internalKey = internalPageKey(url);
  if (internalKey) {
    if (tab.url !== INTERNAL_PAGE_URLS[internalKey]) tab.beforeInternalUrl = tab.url;
    tab.url = INTERNAL_PAGE_URLS[internalKey];
    tab.title = INTERNAL_PAGE_TITLES[internalKey];
    tab.pageColors = null;
    tab.fcxHiddenCount = 0;
    tab.pendingUrl = '';
    blockedPage.hidden = true;
    loadingFrames.delete(tab.frame);
    syncLoadingPresentation();
    activate(tab.id);
    if (internalKey === 'easter-egg') resetEasterEgg();
    if (internalKey === 'viewer') renderViewerFileList();
    saveSession();
    return;
  }
  if (!controlledFrameAvailable(tab.frame)) {
    tab.beforeInternalUrl = '';
    tab.url = url;
    tab.pageColors = null;
    tab.fcxHiddenCount = 0;
    tab.title = safeUrlHostname(url);
    if (state.theme === 'automatic') applyAutomaticTheme(tab);
    saveSession();
    if (tab.id !== state.activeId) activate(tab.id);
    else {
      address.value = url;
      startPage.hidden = true;
      renderUserPackages();
      renderToolbarExtensions();
    }
    renderTabs();
    showBlocked(tab, 'api-unavailable');
    if (state.settings.openUnsupportedInChrome) openInChrome(url);
    return;
  }
  tab.beforeInternalUrl = '';
  tab.url = url;
  tab.title = safeUrlHostname(url);
  tab.pageColors = null;
  tab.fcxHiddenCount = 0;
  if (state.theme === 'automatic') applyAutomaticTheme(tab);
  tab.pendingUrl = url;
  saveSession();
  blockedPage.hidden = true;
  loadingFrames.add(tab.frame);
  syncLoadingPresentation();
  tab.frame.src = url;
  if (tab.id !== state.activeId) activate(tab.id);
  else {
    address.value = url;
    frames.classList.add('visible');
    startPage.hidden = true;
    renderUserPackages();
    renderToolbarExtensions();
  }
  renderTabs();
}

function resetEasterEgg() {
  easterEggShotInProgress = false;
  $('#pencilArrow').setAttribute('transform', 'translate(205 130) rotate(-9)');
  $('#easterCloseTarget').disabled = false;
  $('#easterCloseTarget').classList.remove('hit');
  $('#easterMessage').textContent = 'Pulsa «Cerrar» para lanzar el lápiz. Al acertar, Fennec intentará cerrarse.';
  $('#easterRetry').hidden = true;
}

function shootEasterEggArrow() {
  if (easterEggShotInProgress) return;
  easterEggShotInProgress = true;
  const arrow = $('#pencilArrow');
  const target = $('#easterCloseTarget');
  const message = $('#easterMessage');
  target.disabled = true;
  $('#easterRetry').hidden = true;
  message.textContent = 'El lápiz va hacia el botón…';

  const angle = -9 * Math.PI / 180;
  const arrowTipLength = 196;
  const deltaX = 720 - (205 + arrowTipLength * Math.cos(angle));
  const deltaY = 46 - (130 + arrowTipLength * Math.sin(angle));
  const duration = state.settings.reduceMotion ? 120 : 1050;
  const startedAt = performance.now();
  const animate = now => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    arrow.setAttribute('transform', `translate(${205 + deltaX * eased} ${130 + deltaY * eased}) rotate(-9)`);
    if (progress < 1) {
      requestAnimationFrame(animate);
      return;
    }

    target.classList.add('hit');
    message.textContent = '¡Impacto! Fennec intenta cerrarse…';
    saveSession();
    try {
      window.close();
    } catch {}
    setTimeout(() => {
      if (!window.closed) {
        message.textContent = 'El lápiz acertó, pero ChromeOS mantuvo abierta la ventana. Ciérrala con el control de la ventana.';
        $('#easterRetry').hidden = false;
        easterEggShotInProgress = false;
      }
    }, 500);
  };
  requestAnimationFrame(animate);
}

function closeTab(id) {
  const index = state.tabs.findIndex(tab => tab.id === id);
  if (index < 0) return;
  if (state.settings.confirmCloseTab && !window.confirm('¿Quieres cerrar esta pestaña?')) return;
  const dismissedActivePrompt = pendingPermissionRequests[0]?.tabId === id;
  for (let requestIndex = pendingPermissionRequests.length - 1; requestIndex >= 0; requestIndex -= 1) {
    if (pendingPermissionRequests[requestIndex].tabId !== id) continue;
    const [item] = pendingPermissionRequests.splice(requestIndex, 1);
    try { item.request.deny(); } catch {}
  }
  if (dismissedActivePrompt) {
    const prompt = $('#permissionPromptDialog');
    if (prompt?.open) prompt.close();
    queueMicrotask(showNextPermissionPrompt);
  }
  const [tab] = state.tabs.splice(index, 1);
  loadingFrames.delete(tab.frame);
  try { tab.frame?.remove(); } catch {}
  if (!state.tabs.length) {
    makeTab();
  } else if (state.activeId === id) {
    activate(state.tabs[Math.max(0, index - 1)].id);
  }
  renderTabs();
  saveSession();
}

function persistTabGroups() {
  localStorage.setItem('tabGroups', JSON.stringify(state.tabGroups));
  saveSession();
  renderTabs();
  renderTabGroupManager();
}

function renderTabGroupManager() {
  const select = $('#tabGroupAssignment');
  const list = $('#tabGroupList');
  if (!select || !list) return;
  select.replaceChildren();
  const ungrouped = document.createElement('option');
  ungrouped.value = '';
  ungrouped.textContent = 'Sin grupo';
  select.append(ungrouped);
  state.tabGroups.forEach(group => {
    const option = document.createElement('option');
    option.value = group.id;
    option.textContent = group.name;
    select.append(option);
  });
  select.value = state.tabGroups.some(group => group.id === activeTab()?.groupId) ? activeTab().groupId : '';
  list.replaceChildren();
  if (!state.tabGroups.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-bookmarks';
    empty.textContent = 'Todavía no hay grupos. Crea uno arriba.';
    list.append(empty);
    return;
  }
  state.tabGroups.forEach(group => {
    const row = document.createElement('div');
    row.className = 'tab-group-row';
    const swatch = document.createElement('span');
    swatch.className = 'tab-group-swatch';
    swatch.style.setProperty('--group-color', group.color);
    const info = document.createElement('span');
    info.className = 'tab-group-row-info';
    const name = document.createElement('b');
    name.textContent = group.name;
    const count = document.createElement('small');
    count.textContent = `${state.tabs.filter(tab => tab.groupId === group.id).length} pestañas`;
    info.append(name, count);
    const addCurrent = document.createElement('button');
    addCurrent.type = 'button';
    addCurrent.className = 'text-button';
    addCurrent.dataset.assignTabGroup = group.id;
    addCurrent.textContent = 'Añadir actual';
    const collapse = document.createElement('button');
    collapse.type = 'button';
    collapse.className = 'text-button';
    collapse.dataset.toggleTabGroup = group.id;
    collapse.textContent = group.collapsed ? 'Desplegar' : 'Plegar';
    const rename = document.createElement('button');
    rename.type = 'button';
    rename.className = 'text-button';
    rename.dataset.renameTabGroup = group.id;
    rename.textContent = 'Renombrar';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'text-button';
    remove.dataset.removeTabGroup = group.id;
    remove.textContent = 'Eliminar';
    row.append(swatch, info, addCurrent, collapse, rename, remove);
    list.append(row);
  });
}

function openTabGroupsDialog() {
  renderTabGroupManager();
  openChromeDialog('#tabGroupsDialog');
}

function closeTabContextMenu() {
  $('#tabContextMenu').hidden = true;
  tabContextTarget = null;
}

function openTabContextMenu(event, target) {
  event.preventDefault();
  event.stopPropagation();
  tabContextTarget = target;
  const menu = $('#tabContextMenu');
  const tab = target.type === 'tab' ? state.tabs.find(item => item.id === target.id) : null;
  const group = target.type === 'group'
    ? state.tabGroups.find(item => item.id === target.id)
    : state.tabGroups.find(item => item.id === tab?.groupId);
  $('#tabContextOpen').hidden = target.type !== 'tab';
  $('#tabContextClose').hidden = target.type !== 'tab';
  const toggle = $('#tabContextToggleGroup');
  toggle.hidden = !group;
  toggle.textContent = group ? (group.collapsed ? `Desplegar «${group.name}»` : `Plegar «${group.name}»`) : '';
  const remove = $('#tabContextRemoveGroup');
  remove.hidden = target.type !== 'tab' || !tab?.groupId;
  const options = $('#tabContextGroupOptions');
  options.replaceChildren();
  state.tabGroups.filter(item => item.id !== tab?.groupId).forEach(item => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'tab-context-group-option';
    option.dataset.contextAssignGroup = item.id;
    const swatch = document.createElement('span');
    swatch.className = 'tab-group-swatch';
    swatch.style.setProperty('--group-color', item.color);
    const label = document.createElement('span');
    label.textContent = item.name;
    option.append(swatch, label);
    options.append(option);
  });
  const groupLabel = $('#tabContextGroupLabel');
  groupLabel.hidden = target.type !== 'tab';
  options.hidden = target.type !== 'tab' || !state.tabGroups.some(item => item.id !== tab?.groupId);
  if (target.type === 'tab' && options.hidden) {
    groupLabel.textContent = state.tabGroups.length ? 'No hay otros grupos disponibles' : 'Crea un grupo desde el botón ▦';
  } else {
    groupLabel.textContent = 'Añadir a un grupo';
  }
  menu.hidden = false;
  const bounds = menu.getBoundingClientRect();
  menu.style.left = `${Math.max(8, Math.min(event.clientX, innerWidth - bounds.width - 8))}px`;
  menu.style.top = `${Math.max(8, Math.min(event.clientY, innerHeight - bounds.height - 8))}px`;
}

function reorderTab(sourceId, targetId, after = false) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  const sourceIndex = state.tabs.findIndex(tab => tab.id === sourceId);
  const targetIndex = state.tabs.findIndex(tab => tab.id === targetId);
  if (sourceIndex < 0 || targetIndex < 0) return;
  const [source] = state.tabs.splice(sourceIndex, 1);
  const target = state.tabs.find(tab => tab.id === targetId);
  source.groupId = target?.groupId || '';
  const adjustedTargetIndex = state.tabs.findIndex(tab => tab.id === targetId);
  state.tabs.splice(adjustedTargetIndex + (after ? 1 : 0), 0, source);
  renderTabs();
  saveSession();
}

function moveTabToGroup(tabId, groupId) {
  const tab = state.tabs.find(item => item.id === tabId);
  const group = state.tabGroups.find(item => item.id === groupId);
  if (!tab || !group) return;
  tab.groupId = group.id;
  group.collapsed = false;
  persistTabGroups();
}

function renderTabs() {
  strip.replaceChildren();
  const appendTab = tab => {
    const button = document.createElement('button');
    button.className = 'tab' + (tab.id === state.activeId ? ' active' : '') + (tab.animateOnCreate ? ' entering' : '');
    button.dataset.tabId = tab.id;
    button.draggable = true;
    button.title = tab.title || tab.url || 'Nueva pestaña';
    const icon = document.createElement('span');
    icon.className = 'tab-favicon-wrap';
    attachFavicon(icon, tab.url, 'tab-favicon', getTabFallbackLetter(tab.url));
    const title = document.createElement('span');
    title.className = 'tab-title';
    title.textContent = tab.title;
    const group = state.tabGroups.find(item => item.id === tab.groupId);
    if (group) {
      const marker = document.createElement('span');
      marker.className = 'tab-group-mark';
      marker.style.setProperty('--group-color', group.color);
      marker.title = group.name;
      marker.setAttribute('aria-label', `Grupo: ${group.name}`);
      button.append(icon, marker, title);
    } else {
      button.append(icon, title);
    }
    const close = document.createElement('span');
    close.className = 'tab-close';
    close.append(createSvgIcon('M18 6 6 18M6 6l12 12'));
    close.setAttribute('role', 'button');
    close.setAttribute('aria-label', 'Cerrar pestaña');
    close.addEventListener('click', event => {
      event.stopPropagation();
      closeTab(tab.id);
    });
    button.append(close);
    button.addEventListener('click', () => activate(tab.id));
    button.addEventListener('contextmenu', event => openTabContextMenu(event, { type: 'tab', id: tab.id }));
    button.addEventListener('dragstart', event => {
      draggedTabId = tab.id;
      button.classList.add('dragging');
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', tab.id);
    });
    button.addEventListener('dragend', () => {
      draggedTabId = '';
      button.classList.remove('dragging');
      $$('.tab.drop-before, .tab.drop-after').forEach(item => item.classList.remove('drop-before', 'drop-after'));
    });
    button.addEventListener('dragover', event => {
      if (!draggedTabId || draggedTabId === tab.id) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      button.classList.toggle('drop-before', event.offsetX < button.clientWidth / 2);
      button.classList.toggle('drop-after', event.offsetX >= button.clientWidth / 2);
    });
    button.addEventListener('dragleave', () => button.classList.remove('drop-before', 'drop-after'));
    button.addEventListener('drop', event => {
      event.preventDefault();
      const after = event.offsetX >= button.clientWidth / 2;
      reorderTab(event.dataTransfer.getData('text/plain') || draggedTabId, tab.id, after);
    });
    strip.append(button);
    tab.animateOnCreate = false;
  };
  const knownGroups = state.tabGroups.filter(group => group && group.id && group.name);
  state.tabs.filter(tab => !knownGroups.some(group => group.id === tab.groupId)).forEach(appendTab);
  knownGroups.forEach(group => {
    const tabs = state.tabs.filter(tab => tab.groupId === group.id);
    if (!tabs.length) return;
    const heading = document.createElement('button');
    heading.type = 'button';
    heading.className = 'tab-group-heading';
    heading.style.setProperty('--group-color', group.color);
    heading.title = `${group.name} · ${tabs.length} pestaña(s). Pulsa para plegar o desplegar.`;
    heading.textContent = group.name;
    heading.dataset.groupId = group.id;
    const collapsed = Boolean(group.collapsed);
    heading.setAttribute('aria-expanded', String(!collapsed));
    heading.addEventListener('click', () => {
      group.collapsed = !group.collapsed;
      if (group.collapsed && activeTab()?.groupId === group.id) {
        const visibleCandidate = state.tabs.find(t => {
          if (t.id === state.activeId) return false;
          if (!t.groupId) return true;
          const g = state.tabGroups.find(gr => gr.id === t.groupId);
          return g && !g.collapsed;
        });
        if (visibleCandidate) {
          localStorage.setItem('tabGroups', JSON.stringify(state.tabGroups));
          activate(visibleCandidate.id);
          return;
        }
        group.collapsed = false;
        localStorage.setItem('tabGroups', JSON.stringify(state.tabGroups));
        makeTab();
        return;
      }
      localStorage.setItem('tabGroups', JSON.stringify(state.tabGroups));
      renderTabs();
    });
    heading.addEventListener('contextmenu', event => openTabContextMenu(event, { type: 'group', id: group.id }));
    heading.addEventListener('dragover', event => {
      if (!draggedTabId) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
    });
    heading.addEventListener('drop', event => {
      event.preventDefault();
      moveTabToGroup(event.dataTransfer.getData('text/plain') || draggedTabId, group.id);
    });
    strip.append(heading);
    if (!collapsed) tabs.forEach(appendTab);
  });
}

function syncInternalAddonsState() {
  document.body.dataset.addonReader = state.addons.reader ? 'true' : 'false';
  document.body.dataset.addonNight = state.addons.night ? 'true' : 'false';
  document.body.dataset.addonClean = state.addons.clean ? 'true' : 'false';
  document.body.dataset.addonImages = state.addons.images ? 'true' : 'false';
}

function buildAddonCss(tab) {
  const styles = [];
  let host = '';
  try { host = tab?.url ? new URL(tab.url).hostname.toLowerCase() : ''; } catch {}
  const fcxReader = state.userExtensions.some(ext => ext.enabled && ext.features?.reader && extensionMatchesHost(ext, host));
  const fcxNight = state.userExtensions.some(ext => ext.enabled && ext.features?.darkMode && extensionMatchesHost(ext, host));

  if (state.addons.reader || fcxReader) {
    styles.push('article, main, [role="main"], .content, #content { max-width: 76ch !important; margin-left: auto !important; margin-right: auto !important; line-height: 1.75 !important; } body { font-size: 17px !important; }');
  }
  if (state.addons.night || fcxNight) {
    styles.push('html { background: #18171b !important; filter: invert(.88) hue-rotate(180deg) !important; } img, video, picture, canvas, svg, [style*="background-image"] { filter: invert(1) hue-rotate(180deg) !important; }');
  }
  if (state.addons.clean) {
    styles.push('aside, [role="complementary"], .sidebar, .advertisement, [id*="cookie" i], [class*="cookie" i], [id*="newsletter" i], [class*="popup" i], [id*="banner" i] { display: none !important; }');
  }
  if (state.addons.images) {
    styles.push('img, picture, video, [style*="background-image"] { display: none !important; }');
  }
  const activeFct = String(state.theme).startsWith('fct:')
    ? state.userThemes.find(item => item.id === String(state.theme).slice(4))
    : null;
  const accentHex = getComputedStyle(document.body).getPropertyValue('--accent').trim() || state.accent || '#ff7139';
  if (/^#[\da-f]{6}$/i.test(accentHex)) {
    styles.push(`::selection { background: ${accentHex}44 !important; }`);
  }
  if (activeFct?.pageCss) {
    styles.push(activeFct.pageCss);
  }
  return styles.join('\n');
}

function applyAddons(frame) {
  syncInternalAddonsState();
  if (!frame) return;
  const tab = state.tabs.find(item => item.frame === frame);
  const cssText = buildAddonCss(tab);
  if (cssText && typeof frame.insertCSS === 'function') {
    try { frame.insertCSS({ code: cssText }).catch(() => {}); } catch {}
  }
  const script = `(() => {
    const css = ${JSON.stringify(cssText)};
    let style = document.getElementById('__fennecAddonStyle');
    if (!css) {
      style?.remove();
      return;
    }
    if (!style) {
      style = document.createElement('style');
      style.id = '__fennecAddonStyle';
      (document.head || document.documentElement)?.append(style);
    }
    if (style.textContent !== css) style.textContent = css;
  })()`;
  runFrameScript(frame, script);
}

function buildGuestExtensionRunnerScript(extension) {
  const manifestSnapshot = {
    manifest_version: 3,
    name: extension.name,
    version: extension.version || '1.0.0',
    description: extension.description || '',
    id: extension.id,
    content_scripts: [{
      matches: extension.sites?.length ? extension.sites : ['*://*/*'],
      run_at: extension.runAt || 'document_idle'
    }]
  };
  return `(() => {
    const extId = ${JSON.stringify(extension.id)};
    const extName = ${JSON.stringify(extension.name)};
    const manifestData = ${JSON.stringify(manifestSnapshot)};
    const userCode = ${JSON.stringify(extension.features?.script || '')};
    window.__fennecExtCleanups = window.__fennecExtCleanups || {};
    if (Array.isArray(window.__fennecExtCleanups[extId])) {
      window.__fennecExtCleanups[extId].forEach(fn => { try { fn(); } catch {} });
    }
    const cleanups = [];
    window.__fennecExtCleanups[extId] = cleanups;
    const onCleanup = fn => { if (typeof fn === 'function') cleanups.push(fn); };

    const createEl = (tag, props = null, ...children) => {
      const el = document.createElement(tag);
      if (props && typeof props === 'object') {
        Object.entries(props).forEach(([k, v]) => {
          if (k === 'style' && v && typeof v === 'object') Object.assign(el.style, v);
          else if (k === 'className') el.className = String(v);
          else if (k === 'text') el.textContent = String(v);
          else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
          else if (v !== undefined && v !== null && k !== 'innerHTML') el.setAttribute(k, String(v));
        });
      }
      children.flat(Infinity).forEach(child => {
        if (child === null || child === undefined || child === false) return;
        el.append(typeof child === 'string' || typeof child === 'number' ? document.createTextNode(String(child)) : child);
      });
      return el;
    };

    const addStyle = cssText => {
      const style = document.createElement('style');
      style.dataset.fennecExtStyle = extId;
      style.textContent = String(cssText || '');
      (document.head || document.documentElement)?.append(style);
      onCleanup(() => style.remove());
      return style;
    };

    const toast = message => {
      const host = document.body || document.documentElement;
      if (!host) return;
      const pill = createEl('div', {
        style: {
          position: 'fixed', left: '50%', bottom: '24px', transform: 'translateX(-50%)',
          zIndex: '2147483647', padding: '9px 15px', borderRadius: '999px',
          background: 'rgba(18,14,28,.94)', color: '#fff', border: '1px solid rgba(255,113,57,.55)',
          font: '600 12px/1.2 system-ui, sans-serif', boxShadow: '0 10px 30px rgba(0,0,0,.45)'
        },
        text: extName + ': ' + String(message || '')
      });
      host.append(pill);
      setTimeout(() => pill.remove(), 2600);
    };

    const mountWidget = ({ id = extId + '-widget', position = 'bottom-right', title = extName, onRender } = {}) => {
      const host = document.body || document.documentElement;
      if (!host) return null;
      document.getElementById(id)?.remove();
      const posStyles = position === 'top-left' ? { top: '16px', left: '16px' }
        : position === 'top-right' ? { top: '16px', right: '16px' }
        : position === 'bottom-left' ? { bottom: '16px', left: '16px' }
        : { bottom: '16px', right: '16px' };
      const bodyWrap = createEl('div', { style: { display: 'grid', gap: '8px' } });
      const card = createEl('aside', {
        id,
        style: Object.assign({
          position: 'fixed', zIndex: '2147483645', minWidth: '210px', maxWidth: '300px',
          padding: '10px 12px', borderRadius: '14px',
          background: 'rgba(19, 15, 31, 0.94)', color: '#f7f3ff',
          border: '1px solid rgba(255, 113, 57, 0.45)',
          boxShadow: '0 14px 36px rgba(0,0,0,.42)',
          fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '12px',
          backdropFilter: 'blur(12px)'
        }, posStyles)
      },
        createEl('div', {
          style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', paddingBottom: '6px', borderBottom: '1px solid rgba(255,255,255,.12)' }
        },
          createEl('strong', { style: { fontSize: '11.5px', color: '#ff9b70' }, text: title }),
          createEl('button', {
            type: 'button',
            text: '✕',
            style: { border: '0', background: 'transparent', color: '#b8afc9', cursor: 'pointer', fontSize: '12px', padding: '0 2px' },
            onClick: () => card.remove()
          })
        ),
        bodyWrap
      );
      host.append(card);
      onCleanup(() => card.remove());
      if (typeof onRender === 'function') {
        try { onRender(bodyWrap, card); } catch (err) { toast('Widget error: ' + err.message); }
      }
      return { card, body: bodyWrap };
    };

    const observe = (selector, callback) => {
      const seen = new WeakSet();
      const scan = () => {
        try {
          document.querySelectorAll(selector).forEach(el => {
            if (seen.has(el)) return;
            seen.add(el);
            try { callback(el); } catch {}
          });
        } catch {}
      };
      scan();
      if (document.documentElement) {
        const obs = new MutationObserver(() => scan());
        obs.observe(document.documentElement, { childList: true, subtree: true });
        onCleanup(() => obs.disconnect());
      }
    };

    const storageKey = '__fennec_ext_store_' + extId;
    const readStore = () => {
      try { return JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch { return {}; }
    };
    const writeStore = obj => {
      try { localStorage.setItem(storageKey, JSON.stringify(obj)); } catch {}
    };
    const storageLocal = {
      get(keys, cb) {
        const current = readStore();
        let out = {};
        if (!keys) out = { ...current };
        else if (typeof keys === 'string') out = keys in current ? { [keys]: current[keys] } : {};
        else if (Array.isArray(keys)) keys.forEach(k => { if (k in current) out[k] = current[k]; });
        else if (typeof keys === 'object') Object.entries(keys).forEach(([k, def]) => { out[k] = k in current ? current[k] : def; });
        if (typeof cb === 'function') cb(out);
        return Promise.resolve(out);
      },
      set(items, cb) {
        const current = readStore();
        Object.assign(current, items || {});
        writeStore(current);
        if (typeof cb === 'function') cb();
        return Promise.resolve();
      },
      remove(keys, cb) {
        const current = readStore();
        (Array.isArray(keys) ? keys : [keys]).forEach(k => delete current[k]);
        writeStore(current);
        if (typeof cb === 'function') cb();
        return Promise.resolve();
      }
    };

    const fennec = { extId, extName, version: manifestData.version, createEl, mountWidget, addStyle, observe, onCleanup, toast };
    const chrome = { runtime: { id: extId, getManifest: () => ({ ...manifestData }) }, storage: { local: storageLocal } };
    const browser = chrome;

    try {
      const runner = new Function('fennec', 'chrome', 'browser', userCode);
      const out = runner(fennec, chrome, browser);
      if (out && typeof out.then === 'function') out.catch(() => {});
      return { ok: true, id: extId, name: extName };
    } catch (err) {
      return { ok: false, id: extId, name: extName, error: String(err?.message || err) };
    }
  })()`;
}

function applyUserExtensions(frame, { onScriptResult } = {}) {
  if (!frame) return;
  const tab = state.tabs.find(item => item.frame === frame);
  let host = '';
  const pageUrl = tab?.url || '';
  try { host = pageUrl ? new URL(pageUrl).hostname.toLowerCase() : ''; } catch {}
  const activeMatching = state.userExtensions.filter(extension => extension.enabled && extensionMatchesHost(extension, host, pageUrl));
  const hideSelectors = [...new Set(activeMatching.flatMap(extension => extension.features?.hideSelectors || []))];
  const removeSelectors = [...new Set(activeMatching.flatMap(extension => extension.features?.removeSelectors || []))];
  const autoClickSelectors = [...new Set(activeMatching.flatMap(extension => extension.features?.autoClick || []))];
  const customCssList = activeMatching.map(extension => extension.features?.css || '').filter(Boolean);
  const wantTopBtn = activeMatching.some(extension => extension.features?.floatingTopButton);
  const activeScriptIds = activeMatching.filter(ext => ext.features?.script).map(ext => ext.id);

  const combinedCss = [
    hideSelectors.length ? `${hideSelectors.join(', ')} { display: none !important; }` : '',
    ...customCssList
  ].filter(Boolean).join('\n');

  if (combinedCss && typeof frame.insertCSS === 'function') {
    try { frame.insertCSS({ code: combinedCss }).catch(() => {}); } catch {}
  }

  const cleanupAndDeclarativeCode = `(() => {
    const hideSelectors = ${JSON.stringify(hideSelectors)};
    const removeSelectors = ${JSON.stringify(removeSelectors)};
    const autoClickSelectors = ${JSON.stringify(autoClickSelectors)};
    const cssText = ${JSON.stringify(combinedCss)};
    const wantTopBtn = ${JSON.stringify(wantTopBtn)};
    const activeScriptIds = new Set(${JSON.stringify(activeScriptIds)});

    if (window.__fennecExtCleanups) {
      Object.entries(window.__fennecExtCleanups).forEach(([id, fns]) => {
        if (!activeScriptIds.has(id) && Array.isArray(fns)) {
          fns.forEach(fn => { try { fn(); } catch {} });
          delete window.__fennecExtCleanups[id];
        }
      });
    }

    window.__fennecFcxObserver?.disconnect();
    delete window.__fennecFcxObserver;

    if (!wantTopBtn) {
      document.getElementById('__fennecTopBtn')?.remove();
    } else if (!document.getElementById('__fennecTopBtn') && document.body) {
      const topBtn = document.createElement('button');
      topBtn.id = '__fennecTopBtn';
      topBtn.type = 'button';
      topBtn.textContent = '↑ Subir';
      topBtn.setAttribute('aria-label', 'Volver arriba');
      topBtn.style.cssText = 'position:fixed!important;right:18px!important;bottom:18px!important;z-index:2147483640!important;padding:8px 13px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.22)!important;background:rgba(28,22,42,.88)!important;color:#fff!important;font:600 12px/1 system-ui,sans-serif!important;box-shadow:0 6px 20px rgba(0,0,0,.35)!important;cursor:pointer!important;backdrop-filter:blur(8px)!important;';
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.append(topBtn);
    }

    let style = document.getElementById('__fennecFcxStyle');
    if (!cssText) {
      style?.remove();
    } else {
      if (!style) {
        style = document.createElement('style');
        style.id = '__fennecFcxStyle';
        (document.head || document.documentElement)?.append(style);
      }
      if (style.textContent !== cssText) style.textContent = cssText;
    }

    document.querySelectorAll('[data-fennec-fcx-hidden]').forEach(element => {
      if (!hideSelectors.length || !hideSelectors.some(sel => { try { return element.matches(sel); } catch { return false; } })) {
        element.style.removeProperty('display');
        delete element.dataset.fennecFcxHidden;
      }
    });

    if (!hideSelectors.length && !removeSelectors.length && !autoClickSelectors.length) {
      return 0;
    }

    const applyRules = () => {
      let matchedCount = 0;
      hideSelectors.forEach(selector => {
        try {
          document.querySelectorAll(selector).forEach(element => {
            element.dataset.fennecFcxHidden = 'true';
            element.style.setProperty('display', 'none', 'important');
            matchedCount += 1;
          });
        } catch {}
      });
      removeSelectors.forEach(selector => {
        try {
          document.querySelectorAll(selector).forEach(element => {
            element.remove();
            matchedCount += 1;
          });
        } catch {}
      });
      if (removeSelectors.length && document.body) {
        if (getComputedStyle(document.body).overflow === 'hidden') document.body.style.setProperty('overflow', 'auto', 'important');
        if (getComputedStyle(document.documentElement).overflow === 'hidden') document.documentElement.style.setProperty('overflow', 'auto', 'important');
      }
      autoClickSelectors.forEach(selector => {
        try {
          document.querySelectorAll(selector).forEach(element => {
            if (!element.dataset.fennecAutoClicked) {
              element.dataset.fennecAutoClicked = 'true';
              element.click?.();
              matchedCount += 1;
            }
          });
        } catch {}
      });
      return matchedCount;
    };

    const count = applyRules();
    if (document.documentElement) {
      window.__fennecFcxObserver = new MutationObserver(() => { applyRules(); });
      window.__fennecFcxObserver.observe(document.documentElement, { childList: true, subtree: true });
    }
    return count;
  })()`;

  runFrameScript(frame, cleanupAndDeclarativeCode).then(count => {
    if (tab) {
      tab.fcxHiddenCount = Number(count) || 0;
      if (tab.id === state.activeId) renderToolbarExtensions();
    }
  });

  // Execute real WebExtension content scripts inside the target page
  activeMatching.filter(ext => ext.features?.script).forEach(ext => {
    const runnerCode = buildGuestExtensionRunnerScript(ext);
    runFrameScript(frame, runnerCode).then(result => {
      if (typeof onScriptResult === 'function') onScriptResult(ext, result, tab);
    });
  });
}

function applyPageZoom(frame) {
  if (typeof frame?.setZoom !== 'function') return;
  const zoomModeReady = typeof frame.setZoomMode === 'function'
    ? frame.setZoomMode('per-view')
    : Promise.resolve();
  zoomModeReady.then(() => frame.setZoom(Number(state.settings.pageZoom || 100) / 100)).catch(() => {});
}

const THEME_ICON_SLOTS = Object.freeze({
  back: '#back',
  forward: '#forward',
  reload: '#reload',
  home: '#home',
  newTab: '#newTab',
  tabGroups: '#tabGroupsButton',
  bookmark: '#bookmark',
  extensions: '#extensionsButton',
  menu: '#menuButton',
  lock: '.site-lock',
  search: '#searchForm > span',
  homeHero: '.home-brand-logo'
});

const ALLOWED_SVG_TAGS = new Set([
  'svg', 'g', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon',
  'ellipse', 'defs', 'lineargradient', 'radialgradient', 'stop', 'title', 'desc'
]);

const ALLOWED_SVG_ATTRS = new Set([
  'viewbox', 'width', 'height', 'fill', 'fill-opacity', 'fill-rule', 'clip-rule',
  'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray',
  'stroke-dashoffset', 'stroke-opacity', 'opacity', 'd', 'cx', 'cy', 'r', 'rx', 'ry',
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'points', 'transform', 'class', 'id', 'offset',
  'stop-color', 'stop-opacity', 'gradientunits', 'gradienttransform', 'spreadmethod',
  'xmlns', 'aria-hidden'
]);

const defaultUiIconSnapshots = new Map();

function captureDefaultUiIcons() {
  if (defaultUiIconSnapshots.size > 0) return;
  Object.entries(THEME_ICON_SLOTS).forEach(([slot, selector]) => {
    const el = $(selector);
    if (!el) return;
    if (el.tagName === 'IMG') {
      defaultUiIconSnapshots.set(slot, { kind: 'img', src: el.getAttribute('src') || '/icon.png', className: el.className });
      return;
    }
    const svg = el.querySelector('svg');
    if (svg) {
      defaultUiIconSnapshots.set(slot, { kind: 'svg', node: svg.cloneNode(true) });
    }
  });
}

function cloneSafeSvgNode(sourceNode) {
  if (!sourceNode || sourceNode.nodeType !== 1) return null;
  const tagLower = sourceNode.tagName.toLowerCase();
  if (!ALLOWED_SVG_TAGS.has(tagLower)) return null;
  const canonicalTag = tagLower === 'lineargradient' ? 'linearGradient' : (tagLower === 'radialgradient' ? 'radialGradient' : tagLower);
  const target = document.createElementNS('http://www.w3.org/2000/svg', canonicalTag);
  for (const attr of [...sourceNode.attributes]) {
    const nameLower = attr.name.toLowerCase();
    if (nameLower.startsWith('on')) continue;
    const val = String(attr.value || '').trim();
    if (/javascript:|vbscript:|expression\s*\(|data:text\/html/i.test(val)) continue;
    if ((nameLower === 'href' || nameLower === 'xlink:href') && !val.startsWith('#')) continue;
    if (nameLower === 'style' && /url\s*\(|expression\s*\(/i.test(val)) continue;
    if (ALLOWED_SVG_ATTRS.has(nameLower) || nameLower === 'style') {
      target.setAttribute(attr.name, val);
    }
  }
  for (const child of [...sourceNode.children]) {
    const clonedChild = cloneSafeSvgNode(child);
    if (clonedChild) target.append(clonedChild);
  }
  return target;
}

function buildSafeSvgElementFromMarkup(rawSvg, extraClass = 'fsvg-ui fct-custom-svg') {
  try {
    const doc = new DOMParser().parseFromString(String(rawSvg || ''), 'image/svg+xml');
    const root = doc.documentElement;
    if (!root || root.tagName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) return null;
    const safeSvg = cloneSafeSvgNode(root);
    if (!safeSvg) return null;
    if (!safeSvg.getAttribute('viewBox')) safeSvg.setAttribute('viewBox', '0 0 24 24');
    safeSvg.setAttribute('aria-hidden', 'true');
    const existingClass = safeSvg.getAttribute('class') || '';
    const mergedClass = [...new Set([...existingClass.split(/\s+/), ...extraClass.split(/\s+/)].filter(Boolean))].join(' ');
    safeSvg.setAttribute('class', mergedClass);
    return safeSvg;
  } catch {
    return null;
  }
}

function sanitizeFennecSvgMarkup(rawSvg) {
  const el = buildSafeSvgElementFromMarkup(rawSvg, 'fsvg-ui fct-custom-svg');
  if (!el) return '';
  try {
    el.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    return new XMLSerializer().serializeToString(el);
  } catch {
    return '';
  }
}

function createThemeIconVisualNode(rawValue, { imgClass = 'fct-custom-icon-img', svgClass = 'fsvg-ui fct-custom-svg' } = {}) {
  const val = String(rawValue || '').trim();
  if (!val) return null;
  if (val.startsWith('<svg')) {
    const svgEl = buildSafeSvgElementFromMarkup(val, svgClass);
    if (svgEl) return svgEl;
  }
  const svgName = resolveFennecSvgName(val, '');
  const src = svgName
    ? `/icons/${encodeURIComponent(svgName)}.svg`
    : ((val.startsWith('/icons/') && /^\/icons\/[a-z0-9-]+\.svg$/i.test(val)) || /^(?:https:|data:image\/)/i.test(val) ? val : '');
  if (!src) return null;
  const img = document.createElement('img');
  img.src = src;
  img.alt = '';
  img.className = imgClass;
  img.decoding = 'async';
  img.setAttribute('aria-hidden', 'true');
  return img;
}

function applyThemeUiIcons(iconsMap = {}) {
  captureDefaultUiIcons();
  Object.entries(THEME_ICON_SLOTS).forEach(([slot, selector]) => {
    const host = $(selector);
    const snap = defaultUiIconSnapshots.get(slot);
    if (!host || !snap) return;
    const rawCustom = iconsMap?.[slot];
    if (snap.kind === 'img') {
      const val = String(rawCustom || '').trim();
      if (!val) {
        host.src = snap.src;
        host.className = snap.className;
        return;
      }
      if (val.startsWith('<svg')) {
        const cleanSvg = sanitizeFennecSvgMarkup(val);
        if (cleanSvg) {
          host.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleanSvg)}`;
          host.className = `${snap.className} fct-custom-icon-img`;
          return;
        }
      }
      const svgName = resolveFennecSvgName(val, '');
      const src = svgName ? `/icons/${encodeURIComponent(svgName)}.svg` : (/^(?:\/icons\/[a-z0-9-]+\.svg|https:|data:image\/)/i.test(val) ? val : '');
      if (src) {
        host.src = src;
        host.className = `${snap.className} fct-custom-icon-img`;
      } else {
        host.src = snap.src;
        host.className = snap.className;
      }
      return;
    }
    const existingIcon = host.querySelector('.fsvg-ui, .fct-custom-svg, .fct-custom-icon-img, svg');
    const customNode = rawCustom ? createThemeIconVisualNode(rawCustom) : null;
    const replacement = customNode || snap.node.cloneNode(true);
    if (existingIcon) existingIcon.replaceWith(replacement);
    else host.prepend(replacement);
  });
}

function restoreDefaultUiIcons() {
  applyThemeUiIcons({});
}

function sanitizeFennecThemeCss(rawCss, maxLen = 16000) {
  const clean = String(rawCss || '').trim().slice(0, maxLen);
  if (!clean) return '';
  if (/[<>]/.test(clean)) return '';
  return clean
    .replace(/@import\b[^;]*;?/gi, '')
    .replace(/expression\s*\(/gi, 'invalid(')
    .replace(/javascript\s*:/gi, 'invalid:')
    .replace(/-moz-binding\s*:/gi, 'invalid:')
    .replace(/behavior\s*:/gi, 'invalid:')
    .replace(/url\(\s*(?!['"]?\s*(?:https:|data:image\/|\/icons\/|\/fonts\/))[^)]+\)/gi, 'none');
}

function ensureFctDynamicThemeStyleEl() {
  let el = $('#fctDynamicThemeStyle');
  if (!el) {
    el = document.createElement('style');
    el.id = 'fctDynamicThemeStyle';
    document.head.append(el);
  }
  return el;
}

function buildFctThemeDynamicCss(imported, derived) {
  if (!imported) return '';
  const chunks = [];
  const colors = imported.colors || {};
  const alpha = Math.min(1, Math.max(0.45, Number(imported.surfaceAlpha ?? 1)));
  if (alpha < 0.99) {
    const pct = Math.round(alpha * 100);
    chunks.push(
      `body[data-fct-custom=true] .panel-dialog,body[data-fct-custom=true] .browser-menu,body[data-fct-custom=true] .omnibox-dropdown,body[data-fct-custom=true] .shortcut,body[data-fct-custom=true] .home-brand-card,body[data-fct-custom=true] .home-widgets-section,body[data-fct-custom=true] .shortcuts-section{background:color-mix(in srgb,var(--surface) ${pct}%,transparent)!important;}`
    );
  }
  if (colors.chromeBg) {
    chunks.push(`body[data-fct-custom=true] .chrome{background:${colors.chromeBg}!important;}`);
  }
  if (colors.toolbarBg) {
    chunks.push(`body[data-fct-custom=true] .toolbar{background:${colors.toolbarBg}!important;}`);
  }
  if (colors.omniboxBg) {
    chunks.push(`body[data-fct-custom=true] .address-wrap{background:${colors.omniboxBg}!important;}`);
  }
  if (colors.cardBg) {
    chunks.push(`body[data-fct-custom=true] .shortcut,body[data-fct-custom=true] .home-brand-card,body[data-fct-custom=true] .home-widget,body[data-fct-custom=true] .fendev-hub-card{background:${colors.cardBg}!important;}`);
  }
  if (imported.background?.css) chunks.push(sanitizeFennecThemeCss(imported.background.css, 8000));
  if (imported.iconAnimation?.css) chunks.push(sanitizeFennecThemeCss(imported.iconAnimation.css, 8000));
  if (imported.uiCss) chunks.push(sanitizeFennecThemeCss(imported.uiCss, 16000));
  if (imported.pageCss) chunks.push(sanitizeFennecThemeCss(imported.pageCss, 8000));
  return chunks.filter(Boolean).join('\n');
}

function renderThemeGrid() {
  const grid = $('#themeGrid');
  if (!grid) return;
  $$('[data-fct-card="true"]', grid).forEach(card => card.remove());
  const customCard = $('.custom-theme', grid);
  state.userThemes.forEach(item => {
    const choice = `fct:${item.id}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.themeChoice = choice;
    button.dataset.fctCard = 'true';
    button.className = 'theme-card' + (state.theme === choice ? ' selected' : '');
    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    const pageCol = item.colors?.page || '#171321';
    const surfaceCol = item.colors?.surface || pageCol;
    const accentCol = item.colors?.accent || '#ff7139';
    const g1 = item.background?.gradientColors?.[0] || accentCol;
    const g2 = item.background?.gradientColors?.[1] || surfaceCol;
    swatch.style.background = item.background?.image
      ? `linear-gradient(125deg, ${pageCol}88, ${accentCol}77), url("${item.background.image.replace(/"/g, '')}") center/cover no-repeat`
      : `linear-gradient(120deg, ${pageCol} 0%, ${g2} 45%, ${g1} 72%, ${accentCol} 100%)`;
    const title = document.createElement('b');
    title.textContent = item.name;
    const subtitle = document.createElement('small');
    const customBadges = [];
    if (item.background?.animation && item.background.animation !== 'none') customBadges.push('Animado');
    if (item.icons && Object.keys(item.icons).length) customBadges.push('Iconos');
    subtitle.textContent = item.description
      ? item.description.slice(0, 26)
      : (customBadges.length ? `Tema .fct · ${customBadges.join('+')}` : 'Tema .fct');
    button.append(swatch, title, subtitle);
    if (customCard) grid.insertBefore(button, customCard);
    else grid.append(button);
  });
  $$('.theme-card[data-theme-choice]', grid).forEach(button => {
    button.classList.toggle('selected', button.dataset.themeChoice === state.theme);
  });
}

const AERO_THEME_IDS = new Set(['frutiger-aero', 'frutiger-aero-dark']);
let aeroBubbleAudioCtx = null;

function playAeroBubblePopSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!aeroBubbleAudioCtx) aeroBubbleAudioCtx = new AudioCtx();
    if (aeroBubbleAudioCtx.state === 'suspended') aeroBubbleAudioCtx.resume().catch(() => {});
    const now = aeroBubbleAudioCtx.currentTime;
    const osc = aeroBubbleAudioCtx.createOscillator();
    const gain = aeroBubbleAudioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520 + Math.random() * 220, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.085);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(aeroBubbleAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  } catch {}
}

function spawnAeroBubble(container, startRandomProgress = false) {
  if (!container || !AERO_THEME_IDS.has(document.body.dataset.theme)) return;
  const bubble = document.createElement('button');
  bubble.type = 'button';
  bubble.className = 'aero-bubble';
  bubble.tabIndex = -1;
  bubble.setAttribute('aria-hidden', 'true');
  const size = Math.round(28 + Math.random() * 48);
  const left = 2 + Math.random() * 94;
  const duration = 10 + Math.random() * 9;
  const sway = Math.round((Math.random() - 0.5) * 70);
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `${left}%`;
  bubble.style.setProperty('--aero-dur', `${duration.toFixed(1)}s`);
  bubble.style.setProperty('--aero-sway', `${sway}px`);
  if (startRandomProgress) {
    bubble.style.animationDelay = `${-(Math.random() * duration).toFixed(2)}s`;
  }
  bubble.addEventListener('pointerdown', event => {
    event.stopPropagation();
    if (bubble.classList.contains('popping')) return;
    const rect = bubble.getBoundingClientRect();
    const parentRect = container.getBoundingClientRect();
    const cx = rect.left - parentRect.left + rect.width / 2;
    const cy = rect.top - parentRect.top + rect.height / 2;
    bubble.classList.add('popping');
    playAeroBubblePopSound();
    for (let i = 0; i < 6; i += 1) {
      const droplet = document.createElement('span');
      droplet.className = 'aero-droplet';
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.45;
      const dist = 18 + Math.random() * 24;
      droplet.style.left = `${cx - 3.5}px`;
      droplet.style.top = `${cy - 3.5}px`;
      droplet.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
      droplet.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist)}px`);
      container.append(droplet);
      setTimeout(() => droplet.remove(), 500);
    }
    setTimeout(() => {
      bubble.remove();
      if (AERO_THEME_IDS.has(document.body.dataset.theme)) {
        spawnAeroBubble(container, false);
      }
    }, 240);
  });
  container.append(bubble);
}

function syncAeroInteractiveBubbles(activeTheme) {
  const container = $('#aeroInteractiveBubbles');
  if (!container) return;
  container.replaceChildren();
  if (!AERO_THEME_IDS.has(activeTheme)) return;
  const count = 16;
  for (let i = 0; i < count; i += 1) {
    spawnAeroBubble(container, true);
  }
}

function clearCustomFctPresentation() {
  delete document.body.dataset.fctCustom;
  delete document.body.dataset.fctBgAnim;
  delete document.body.dataset.fctChromeFx;
  delete document.body.dataset.fctIconIdle;
  delete document.body.dataset.fctIconHover;
  delete document.body.dataset.fctIconLoad;
  [
    '--fct-radius', '--fct-blur', '--fct-surface-alpha', '--fct-bg-speed',
    '--fct-g1', '--fct-g2', '--fct-g3', '--fct-user-bg-img', '--fct-bg-size',
    '--fct-bg-position', '--fct-bg-opacity', '--fct-icon-speed', '--fct-icon-color',
    '--fct-icon-glow'
  ].forEach(prop => document.body.style.removeProperty(prop));
  const styleEl = $('#fctDynamicThemeStyle');
  if (styleEl) styleEl.textContent = '';
  restoreDefaultUiIcons();
}

function setTheme(theme, { preserveCursor = false } = {}) {
  const previousTheme = state.theme;
  const previousPageColor = getComputedStyle(document.body).getPropertyValue('--page').trim();
  const removedLegacyThemes = new Set(['midnight', 'ocean', 'forest', 'rose', 'graphite', 'sunset']);
  if (removedLegacyThemes.has(theme)) theme = 'firefox';
  const imported = String(theme).startsWith('fct:')
    ? state.userThemes.find(item => item.id === String(theme).slice(4))
    : null;
  if (String(theme).startsWith('fct:') && !imported) theme = 'firefox';
  state.theme = theme;
  localStorage.setItem('theme', theme);
  ['--custom-accent', '--accent', '--accent-soft', '--page', '--surface', '--surface-2', '--line', '--text', '--muted', '--tab', '--selected']
    .forEach(property => document.body.style.removeProperty(property));
  document.body.style.removeProperty('color-scheme');
  clearCustomFctPresentation();
  const wasSpaceTheme = previousTheme === 'space' || previousTheme === 'fct:espacio';
  const isSpaceTheme = theme === 'space' || imported?.id === 'espacio';
  document.body.dataset.theme = isSpaceTheme ? 'space' : (imported ? 'custom' : theme);
  if (isSpaceTheme) {
    if (!preserveCursor && !wasSpaceTheme && state.settings.cursorPreset !== 'arrow') {
      state.previousCursorBeforeSpace = state.settings.cursorPreset || 'default';
      localStorage.setItem('previousCursorBeforeSpace', state.previousCursorBeforeSpace);
      state.spaceAutoCursor = true;
      localStorage.setItem('spaceAutoCursor', '1');
      state.settings.cursorPreset = 'arrow';
      persistSettings();
      applyCursorPreset('arrow');
    }
  } else if (!preserveCursor && state.spaceAutoCursor && state.settings.cursorPreset === 'arrow') {
    state.spaceAutoCursor = false;
    localStorage.setItem('spaceAutoCursor', '0');
    state.settings.cursorPreset = ['default', 'arrow', 'nova', 'tennis-ball', 'fennec'].includes(state.previousCursorBeforeSpace)
      ? state.previousCursorBeforeSpace
      : 'default';
    persistSettings();
    applyCursorPreset(state.settings.cursorPreset);
  }
  if (imported) {
    const palette = imported.colors || {};
    const pageColor = parsePageColor(palette.page) || { r: 23, g: 19, b: 33, a: 1 };
    const surfaceColor = parsePageColor(palette.surface) || mixPageColors(pageColor, { r: 255, g: 255, b: 255, a: 1 }, 0.08);
    const forcedScheme = imported.colorScheme === 'light' ? true : (imported.colorScheme === 'dark' ? false : null);
    const isLight = forcedScheme !== null ? forcedScheme : relativeLuminance(pageColor) > 0.35;
    const textColor = parsePageColor(palette.text) || (isLight ? { r: 26, g: 24, b: 33, a: 1 } : { r: 245, g: 247, b: 250, a: 1 });
    const accentColor = parsePageColor(palette.accent) || { r: 255, g: 113, b: 57, a: 1 };
    const surface2Color = parsePageColor(palette.surface2) || mixPageColors(surfaceColor, textColor, 0.11);
    const lineColor = parsePageColor(palette.line) || mixPageColors(surfaceColor, textColor, 0.2);
    const mutedColor = parsePageColor(palette.muted) || mixPageColors(surfaceColor, textColor, 0.62);
    const tabColor = parsePageColor(palette.tab) || surface2Color;
    const selectedColor = parsePageColor(palette.selected) || pageColor;
    const accentSoftColor = parsePageColor(palette.accentSoft) || mixPageColors(pageColor, accentColor, isLight ? 0.18 : 0.24);

    document.body.style.colorScheme = isLight ? 'light' : 'dark';
    const derived = {
      '--custom-accent': colorHex(accentColor),
      '--accent': colorHex(accentColor),
      '--accent-soft': colorHex(accentSoftColor),
      '--page': colorHex(pageColor),
      '--surface': colorHex(surfaceColor),
      '--surface-2': colorHex(surface2Color),
      '--line': colorHex(lineColor),
      '--text': colorHex(textColor),
      '--muted': colorHex(mutedColor),
      '--tab': colorHex(tabColor),
      '--selected': colorHex(selectedColor)
    };
    Object.entries(derived).forEach(([property, value]) => document.body.style.setProperty(property, value));
    updateMetaThemeColor(palette.chromeBg || derived['--surface']);

    if (imported.fontPreset && Object.hasOwn(FONT_PRESETS, imported.fontPreset)) {
      const info = FONT_PRESETS[imported.fontPreset];
      document.documentElement.dataset.font = info.id;
      document.body.dataset.font = info.id;
      document.documentElement.style.setProperty('--fennec-font', info.stack);
    } else if (typeof applyFontPreset === 'function') {
      applyFontPreset(state.settings.fontPreset);
    }

    document.body.dataset.fctCustom = 'true';
    const bg = imported.background || {};
    const iconAnim = imported.iconAnimation || {};
    document.body.dataset.fctBgAnim = bg.animation || 'none';
    document.body.dataset.fctChromeFx = bg.applyToChrome === false ? 'false' : 'true';
    document.body.dataset.fctIconIdle = iconAnim.idle || 'none';
    document.body.dataset.fctIconHover = iconAnim.hover || 'default';
    document.body.dataset.fctIconLoad = iconAnim.loading || 'default';

    document.body.style.setProperty('--fct-radius', `${Math.max(0, Math.min(28, Number(imported.radius ?? 14)))}px`);
    document.body.style.setProperty('--fct-blur', `${Math.max(0, Math.min(32, Number(imported.blur ?? 0)))}px`);
    document.body.style.setProperty('--fct-bg-speed', `${Math.max(2, Math.min(30, Number(bg.animationSpeed || 10)))}s`);
    document.body.style.setProperty('--fct-g1', bg.gradientColors?.[0] || derived['--accent']);
    document.body.style.setProperty('--fct-g2', bg.gradientColors?.[1] || derived['--accent-soft']);
    document.body.style.setProperty('--fct-g3', bg.gradientColors?.[2] || derived['--surface']);
    document.body.style.setProperty('--fct-user-bg-img', bg.image ? `url("${bg.image.replace(/"/g, '%22')}")` : 'none');
    document.body.style.setProperty('--fct-bg-size', bg.imageSize || 'cover');
    document.body.style.setProperty('--fct-bg-position', bg.imagePosition || 'center center');
    document.body.style.setProperty('--fct-bg-opacity', String(Math.max(0.1, Math.min(1, Number(bg.imageOpacity ?? 0.9)))));
    document.body.style.setProperty('--fct-icon-speed', String(Math.max(0.4, Math.min(3, Number(iconAnim.speed || 1)))));
    if (palette.iconColor) document.body.style.setProperty('--fct-icon-color', palette.iconColor);
    if (palette.iconAccent || iconAnim.glowColor) document.body.style.setProperty('--fct-icon-glow', iconAnim.glowColor || palette.iconAccent);

    ensureFctDynamicThemeStyleEl().textContent = buildFctThemeDynamicCss(imported, derived);
    applyThemeUiIcons(imported.icons || {});
  } else {
    if (typeof applyFontPreset === 'function') applyFontPreset(state.settings.fontPreset);
    if (theme === 'custom') {
      document.body.style.setProperty('--custom-accent', state.accent);
      document.body.style.colorScheme = 'dark';
      updateMetaThemeColor('#241d31');
    } else if (theme === 'automatic') {
      if (previousTheme !== 'automatic' && parsePageColor(previousPageColor)) {
        state.automaticFallback = colorHex(parsePageColor(previousPageColor));
        localStorage.setItem('automaticFallback', state.automaticFallback);
      }
      applyAutomaticTheme(activeTab());
      const current = activeTab();
      if (current?.url && !internalPageKey(current.url)) updatePageMetadata(current);
      monitorActivePageMetadata();
    } else {
      document.body.style.colorScheme = ['light', 'frutiger-aero', 'sakura', 'material-you'].includes(theme) ? 'light' : 'dark';
      requestAnimationFrame(() => {
        const surfaceHex = getComputedStyle(document.body).getPropertyValue('--surface').trim();
        if (surfaceHex) updateMetaThemeColor(surfaceHex);
      });
    }
  }
  syncAeroInteractiveBubbles(document.body.dataset.theme);
  renderThemeGrid();
  state.tabs.forEach(tab => {
    if (tab.url && !internalPageKey(tab.url)) applyAddons(tab.frame);
    applyPageCursor(tab.frame, loadingFrames.has(tab.frame));
  });
  popupFrames.forEach(frame => applyPageCursor(frame, loadingFrames.has(frame)));
}

function validatePackageId(id) {
  return typeof id === 'string' && /^[a-z0-9][a-z0-9._-]{1,63}$/i.test(id);
}

function matchSingleSitePattern(pattern, host, fullUrl = '') {
  const pat = String(pattern || '').trim().toLowerCase();
  const normalizedHost = String(host || '').toLowerCase();
  if (!pat) return false;
  if (pat === '<all_urls>' || pat === '*://*/*' || pat === '*') return true;
  if (/^(?:https?|\*):\/\//.test(pat)) {
    const schemeEnd = pat.indexOf('://');
    const schemePat = pat.slice(0, schemeEnd);
    const rest = pat.slice(schemeEnd + 3);
    const slashIdx = rest.indexOf('/');
    const hostPat = slashIdx === -1 ? rest : rest.slice(0, slashIdx);
    const pathPat = slashIdx === -1 ? '/*' : rest.slice(slashIdx);
    let urlScheme = 'https';
    let urlPath = '/';
    try {
      const parsed = new URL(fullUrl || `https://${normalizedHost}/`);
      urlScheme = parsed.protocol.replace(':', '').toLowerCase();
      urlPath = parsed.pathname + parsed.search;
    } catch {}
    if (schemePat !== '*' && schemePat !== urlScheme) return false;
    if (hostPat !== '*') {
      if (hostPat.startsWith('*.')) {
        const base = hostPat.slice(2);
        if (normalizedHost !== base && !normalizedHost.endsWith(`.${base}`)) return false;
      } else if (normalizedHost !== hostPat) {
        return false;
      }
    }
    if (!pathPat || pathPat === '/*') return true;
    const escaped = pathPat.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
    return new RegExp(`^${escaped}$`, 'i').test(urlPath);
  }
  if (!normalizedHost) return false;
  if (pat.startsWith('*.')) {
    const base = pat.slice(2);
    return normalizedHost === base || normalizedHost.endsWith(`.${base}`);
  }
  return normalizedHost === pat || normalizedHost.endsWith(`.${pat}`);
}

function hostMatchesPatternList(patterns, host, fullUrl = '') {
  if (!Array.isArray(patterns) || !patterns.length) return false;
  return patterns.some(site => matchSingleSitePattern(site, host, fullUrl));
}

function extensionMatchesRule(extension, host, fullUrl = '') {
  const sites = extension?.sites || [];
  if (!sites.length) return true;
  return hostMatchesPatternList(sites, host, fullUrl);
}

function extensionMatchesHost(extension, host, fullUrl = '') {
  if (!extensionMatchesRule(extension, host, fullUrl)) return false;
  if (host && hostMatchesPatternList(extension?.pausedSites || [], host, fullUrl)) return false;
  return true;
}

function convertExternalThemeManifest(data) {
  const themeColors = data?.theme?.colors;
  if (!themeColors || typeof themeColors !== 'object') return null;
  const pickColor = (...keys) => {
    for (const key of keys) {
      const raw = themeColors[key];
      if (Array.isArray(raw) && raw.length >= 3) {
        const a = raw.length >= 4 && Number(raw[3]) <= 1 ? `, ${raw[3]}` : '';
        const parsed = parsePageColor(a ? `rgba(${raw[0]}, ${raw[1]}, ${raw[2]}${a})` : `rgb(${raw[0]}, ${raw[1]}, ${raw[2]})`);
        if (parsed) return colorHex(parsed);
      } else if (typeof raw === 'string') {
        const parsed = parsePageColor(raw);
        if (parsed) return colorHex(parsed);
      }
    }
    return '';
  };
  const page = pickColor('ntp_background', 'toolbar', 'frame') || '#171321';
  const surface = pickColor('toolbar', 'frame', 'ntp_background') || page;
  const text = pickColor('tab_text', 'toolbar_text', 'ntp_text', 'bookmark_text') || '#f7f3ff';
  const accent = pickColor('tab_line', 'toolbar_button_icon', 'tab_background_separator', 'ntp_link', 'bookmark_text') || '#ff7139';
  const line = pickColor('toolbar_top_separator', 'toolbar_vertical_separator', 'frame_inactive') || '';
  return {
    format: 'fennec-theme',
    version: 1,
    name: String(data.name || 'Tema importado').slice(0, 60),
    description: String(data.description || 'Tema importado desde Chrome / Firefox manifest.json').slice(0, 180),
    colors: {
      accent,
      page,
      surface,
      text,
      ...(line ? { line } : {})
    }
  };
}

function parseFennecThemePackage(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('El archivo de tema debe ser un objeto JSON.');
  if (data.theme?.colors && typeof data.theme.colors === 'object') data = convertExternalThemeManifest(data);
  if (data.format && data.format !== 'fennec-theme') throw new Error('Formato de tema no compatible.');
  if (data.version !== undefined && ![1, 2].includes(data.version)) throw new Error('Versión de tema no compatible.');
  if (typeof data.name !== 'string' || !data.name.trim() || data.name.length > 60) throw new Error('El tema necesita un nombre de hasta 60 caracteres.');
  const generatedId = data.name.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  const id = data.id || generatedId;
  if (!validatePackageId(id)) throw new Error('El tema necesita un id corto con letras, números, punto o guion.');
  const sourceColors = (data.colors && typeof data.colors === 'object') ? data.colors : data;
  const keyAliases = {
    accent: ['accent', 'primary'],
    page: ['page', 'background', 'bg'],
    surface: ['surface', 'toolbar', 'header'],
    surface2: ['surface2', 'surface-2', 'surface_2'],
    line: ['line', 'border'],
    text: ['text', 'foreground', 'fg'],
    muted: ['muted', 'secondaryText'],
    tab: ['tab'],
    selected: ['selected'],
    accentSoft: ['accentSoft', 'accent-soft', 'accent_soft'],
    chromeBg: ['chromeBg', 'chrome', 'chrome_bg'],
    toolbarBg: ['toolbarBg', 'toolbar_bg'],
    omniboxBg: ['omniboxBg', 'omnibox_bg'],
    cardBg: ['cardBg', 'card_bg'],
    iconColor: ['iconColor', 'icon_color'],
    iconAccent: ['iconAccent', 'icon_accent']
  };
  const colors = {};
  Object.entries(keyAliases).forEach(([canonicalKey, aliases]) => {
    const rawValue = aliases.map(alias => sourceColors?.[alias]).find(val => val !== undefined && val !== '');
    if (rawValue === undefined) return;
    const parsed = parsePageColor(rawValue);
    if (!parsed) throw new Error(`Color no válido: ${canonicalKey}. Usa #RRGGBB.`);
    colors[canonicalKey] = colorHex(parsed);
  });
  if (!colors.accent || !colors.page) throw new Error('El tema debe declarar al menos accent y page (en #RRGGBB).');
  const pageCol = parsePageColor(colors.page);
  const isLight = relativeLuminance(pageCol) > 0.35;
  if (!colors.text) colors.text = isLight ? '#1a1821' : '#f2fafc';
  if (!colors.surface) {
    const textCol = parsePageColor(colors.text);
    colors.surface = colorHex(mixPageColors(pageCol, textCol, 0.09));
  }

  const colorScheme = ['auto', 'dark', 'light'].includes(data.colorScheme) ? data.colorScheme : 'auto';
  const fontPreset = typeof data.fontPreset === 'string' && Object.hasOwn(FONT_PRESETS, data.fontPreset) ? data.fontPreset : '';
  const radius = data.radius !== undefined ? Math.max(0, Math.min(28, Number(data.radius) || 0)) : undefined;
  const blur = data.blur !== undefined ? Math.max(0, Math.min(32, Number(data.blur) || 0)) : undefined;
  const surfaceAlpha = data.surfaceAlpha !== undefined ? Math.max(0.45, Math.min(1, Number(data.surfaceAlpha) || 1)) : undefined;

  let background;
  if (data.background && typeof data.background === 'object' && !Array.isArray(data.background)) {
    const rawBg = data.background;
    const validAnims = ['none', 'gradient-wave', 'aurora-drift', 'synth-grid', 'starfield', 'neon-pulse', 'custom'];
    const animation = validAnims.includes(rawBg.animation) ? rawBg.animation : 'none';
    const animationSpeed = Math.max(2, Math.min(30, Number(rawBg.animationSpeed) || 10));
    const gradientColors = Array.isArray(rawBg.gradientColors)
      ? rawBg.gradientColors.slice(0, 4).map(c => parsePageColor(c)).filter(Boolean).map(c => colorHex(c))
      : [];
    const rawImg = String(rawBg.image || '').trim();
    const image = (/^(?:https:|data:image\/)/i.test(rawImg) && rawImg.length <= 1800000) ? rawImg : '';
    const imageSize = ['cover', 'contain', 'auto', '100% 100%'].includes(rawBg.imageSize) ? rawBg.imageSize : 'cover';
    const imagePosition = typeof rawBg.imagePosition === 'string' ? rawBg.imagePosition.replace(/[;<>{}]/g, '').slice(0, 40) : 'center center';
    const imageOpacity = rawBg.imageOpacity !== undefined ? Math.max(0.1, Math.min(1, Number(rawBg.imageOpacity) || 0.9)) : 0.9;
    const bgCss = typeof rawBg.css === 'string' ? sanitizeFennecThemeCss(rawBg.css, 8000) : '';
    background = {
      animation,
      animationSpeed,
      ...(gradientColors.length ? { gradientColors } : {}),
      ...(image ? { image } : {}),
      imageSize,
      imagePosition: imagePosition || 'center center',
      imageOpacity,
      applyToChrome: rawBg.applyToChrome !== false,
      ...(bgCss ? { css: bgCss } : {})
    };
  }

  let icons;
  if (data.icons && typeof data.icons === 'object' && !Array.isArray(data.icons)) {
    const parsedIcons = {};
    Object.entries(data.icons).forEach(([slot, rawVal]) => {
      if (!Object.hasOwn(THEME_ICON_SLOTS, slot)) return;
      const val = String(rawVal || '').trim();
      if (!val || val.length > 64000) return;
      if (val.startsWith('<svg')) {
        const cleanSvg = sanitizeFennecSvgMarkup(val);
        if (cleanSvg) parsedIcons[slot] = cleanSvg;
        return;
      }
      const svgName = resolveFennecSvgName(val, '');
      if (svgName) {
        parsedIcons[slot] = svgName;
        return;
      }
      if (/^(?:\/icons\/[a-z0-9-]+\.svg|https:|data:image\/)/i.test(val)) {
        parsedIcons[slot] = val;
      }
    });
    if (Object.keys(parsedIcons).length) icons = parsedIcons;
  }

  let iconAnimation;
  if (data.iconAnimation && typeof data.iconAnimation === 'object' && !Array.isArray(data.iconAnimation)) {
    const ia = data.iconAnimation;
    const idle = ['none', 'pulse', 'float', 'glow-breathe', 'swing', 'spin-slow', 'neon-flicker'].includes(ia.idle) ? ia.idle : 'none';
    const hover = ['default', 'scale-pop', 'bounce', 'spin-360', 'wobble', 'shake-fun', 'neon-burst', 'flip-y'].includes(ia.hover) ? ia.hover : 'default';
    const loading = ['default', 'spin', 'pulse-fast', 'bounce'].includes(ia.loading) ? ia.loading : 'default';
    const speed = Math.max(0.4, Math.min(3, Number(ia.speed) || 1));
    const glowParsed = ia.glowColor ? parsePageColor(ia.glowColor) : null;
    const css = typeof ia.css === 'string' ? sanitizeFennecThemeCss(ia.css, 8000) : '';
    iconAnimation = {
      idle,
      hover,
      loading,
      speed,
      ...(glowParsed ? { glowColor: colorHex(glowParsed) } : {}),
      ...(css ? { css } : {})
    };
  }

  const pageCss = typeof data.pageCss === 'string' ? sanitizeFennecThemeCss(data.pageCss, 8000) : '';
  const uiCss = typeof data.uiCss === 'string' ? sanitizeFennecThemeCss(data.uiCss, 16000) : '';

  return {
    id,
    version: data.version === 2 || background || icons || iconAnimation || uiCss || fontPreset ? 2 : 1,
    name: data.name.trim(),
    description: String(data.description || '').slice(0, 180),
    colorScheme,
    ...(fontPreset ? { fontPreset } : {}),
    ...(radius !== undefined ? { radius } : {}),
    ...(blur !== undefined ? { blur } : {}),
    ...(surfaceAlpha !== undefined ? { surfaceAlpha } : {}),
    colors,
    ...(background ? { background } : {}),
    ...(icons ? { icons } : {}),
    ...(iconAnimation ? { iconAnimation } : {}),
    ...(uiCss ? { uiCss } : {}),
    ...(pageCss ? { pageCss } : {})
  };
}

function convertChromeManifestToExtensionData(manifestObj, fileMap = new Map()) {
  if (!manifestObj || typeof manifestObj !== 'object' || !Array.isArray(manifestObj.content_scripts)) return null;
  const firstCs = manifestObj.content_scripts.find(cs => cs && (Array.isArray(cs.js) || Array.isArray(cs.css)));
  const matches = [...new Set(manifestObj.content_scripts.flatMap(cs => Array.isArray(cs?.matches) ? cs.matches : []))];
  const runAt = ['document_start', 'document_end', 'document_idle'].includes(firstCs?.run_at) ? firstCs.run_at : 'document_idle';
  const jsParts = [];
  const cssParts = [];
  manifestObj.content_scripts.forEach(cs => {
    (cs?.js || []).forEach(relPath => {
      const baseName = String(relPath || '').split('/').pop().toLowerCase();
      const matched = fileMap.get(String(relPath).toLowerCase()) || fileMap.get(baseName);
      if (matched) jsParts.push(`// ${relPath}\n${matched}`);
    });
    (cs?.css || []).forEach(relPath => {
      const baseName = String(relPath || '').split('/').pop().toLowerCase();
      const matched = fileMap.get(String(relPath).toLowerCase()) || fileMap.get(baseName);
      if (matched) cssParts.push(`/* ${relPath} */\n${matched}`);
    });
  });
  return {
    format: 'fennec-extension',
    version: 3,
    name: String(manifestObj.name || 'Extensión WebExtension').slice(0, 60),
    description: String(manifestObj.description || 'Extensión importada desde manifest.json').slice(0, 180),
    extVersion: String(manifestObj.version || '1.0.0').slice(0, 20),
    runAt,
    sites: matches,
    script: jsParts.join('\n\n'),
    css: cssParts.join('\n\n')
  };
}

function parseFennecExtensionPackage(data, fileMap = null) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('El archivo debe contener un objeto JSON.');
  if (data.manifest_version && Array.isArray(data.content_scripts)) {
    data = convertChromeManifestToExtensionData(data, fileMap || new Map()) || data;
  }
  const supported = data.format === 'fennec-extension' && (data.version === undefined || data.version === 1 || data.version === 2 || data.version === 3);
  if (data.format && !supported) throw new Error('Formato de extensión no compatible.');
  if (typeof data.name !== 'string' || !data.name.trim() || data.name.length > 60) throw new Error('La extensión necesita un nombre de hasta 60 caracteres.');
  const generatedId = data.name.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  const id = data.id || generatedId;
  if (!validatePackageId(id)) throw new Error('El id debe tener al menos 2 caracteres: letras, números, punto o guion.');

  const normalizeSelectorList = (raw, label) => {
    const list = typeof raw === 'string' ? [raw] : (raw ?? []);
    if (!Array.isArray(list) || list.length > 80) throw new Error(`${label} debe ser una lista de hasta 80 selectores CSS.`);
    return list.map(selector => {
      if (typeof selector !== 'string' || !selector.trim() || selector.length > 220 || /[{};<>]/.test(selector)) {
        throw new Error(`Hay un selector vacío o no permitido en ${label}.`);
      }
      return selector.trim();
    });
  };

  const hideSelectors = normalizeSelectorList(data.hide ?? data.selectors ?? data.features?.hideSelectors, 'hide');
  const removeSelectors = normalizeSelectorList(data.remove ?? data.removeSelectors ?? data.features?.removeSelectors, 'remove');
  const autoClick = normalizeSelectorList(data.autoClick ?? data.click ?? data.features?.autoClick, 'autoClick');
  const rawCss = data.css ?? data.style ?? data.styles ?? data.features?.css ?? '';
  if (typeof rawCss !== 'string' || rawCss.length > 32000) {
    throw new Error('La propiedad css supera el límite permitido.');
  }
  const css = rawCss.trim();
  const rawScript = data.script ?? data.js ?? data.features?.script ?? '';
  if (typeof rawScript !== 'string' || rawScript.length > 65000) {
    throw new Error('El script JavaScript supera el límite de 65 KB.');
  }
  const script = rawScript.trim();
  const summarize = data.summarize === true || data.features?.summarize === true;
  const darkMode = data.darkMode === true || data.night === true || data.features?.darkMode === true;
  const reader = data.reader === true || data.features?.reader === true;
  const stripTrackingParams = data.stripTrackingParams === true || data.features?.stripTrackingParams === true;
  const floatingTopButton = data.floatingTopButton === true || data.features?.floatingTopButton === true;

  if (!script && !hideSelectors.length && !removeSelectors.length && !autoClick.length && !css && !summarize && !darkMode && !reader && !stripTrackingParams && !floatingTopButton) {
    throw new Error('Añade JavaScript (content.js), CSS o alguna función para la extensión.');
  }
  const normalizeDomainList = (list, label) => {
    const arr = Array.isArray(list) ? list : [];
    if (arr.length > 40) throw new Error(`${label} debe tener como máximo 40 patrones.`);
    return arr.map(site => {
      const clean = String(site || '').trim().toLowerCase();
      const validSimple = /^(\*\.)?[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(clean);
      const validPattern = clean === '<all_urls>' || clean === '*' || /^(?:https?|\*):\/\/[^\s]+$/i.test(clean);
      if (!validSimple && !validPattern) {
        throw new Error('Usa dominios (ej: youtube.com) o patrones URL (ej: *://*/*, https://*.github.com/*).');
      }
      return clean;
    });
  };
  const sites = normalizeDomainList(data.sites ?? data.matches ?? [], 'sites');
  const pausedSites = normalizeDomainList(data.pausedSites ?? [], 'pausedSites');
  const runAt = ['document_start', 'document_end', 'document_idle'].includes(data.runAt) ? data.runAt : 'document_idle';
  const extVersion = typeof data.extVersion === 'string' && data.extVersion.trim() ? data.extVersion.trim().slice(0, 20) : '1.0.0';
  return {
    id,
    name: data.name.trim(),
    version: extVersion,
    runAt,
    description: String(data.description || '').slice(0, 180),
    icon: typeof data.icon === 'string' && data.icon.trim()
      ? (resolveFennecSvgName(data.icon) || data.icon.trim().slice(0, 24))
      : 'extension',
    sites,
    pausedSites,
    features: {
      hideSelectors,
      ...(removeSelectors.length ? { removeSelectors } : {}),
      ...(autoClick.length ? { autoClick } : {}),
      ...(css ? { css } : {}),
      ...(script ? { script } : {}),
      summarize,
      ...(darkMode ? { darkMode: true } : {}),
      ...(reader ? { reader: true } : {}),
      ...(stripTrackingParams ? { stripTrackingParams: true } : {}),
      ...(floatingTopButton ? { floatingTopButton: true } : {})
    },
    enabled: data.enabled !== false
  };
}

function detectPackageKind(fileName, data) {
  const lower = String(fileName || '').toLowerCase();
  if (lower.endsWith('.fct') || lower.endsWith('.fct.json') || lower.endsWith('.fct.txt')) return 'fct';
  if (lower.endsWith('.fcx') || lower.endsWith('.fcx.json') || lower.endsWith('.fcx.txt')) return 'fcx';
  if (data?.theme?.colors && typeof data.theme.colors === 'object') return 'fct';
  if (data?.format === 'fennec-theme' || (data?.colors && typeof data.colors === 'object')) return 'fct';
  if (data?.manifest_version && Array.isArray(data?.content_scripts)) return 'fcx';
  if (data?.format === 'fennec-extension' || data?.script || data?.js || data?.hide || data?.selectors || data?.summarize || data?.css || data?.remove || data?.darkMode || data?.reader || data?.stripTrackingParams || data?.floatingTopButton || data?.features) return 'fcx';
  if (data?.accent && data?.page) return 'fct';
  return '';
}

const EXTENSION_STORE_CATALOG = [
  {
    id: 'oculta-anuncios',
    icon: 'shield',
    tag: 'Privacidad',
    name: 'uClean Ad & Banner Blocker',
    description: 'Oculta contenedores publicitarios, anuncios patrocinados y avisos molestos en tiempo real.',
    hide: ['.advertisement', '[class*="advertisement" i]', '[id*="ad-container" i]', 'iframe[src*="doubleclick" i]', 'iframe[src*="googlesyndication" i]', 'iframe[src*="adservice" i]', 'ins.adsbygoogle', '.adsbygoogle', '[id^="div-gpt-ad" i]', '[id^="google_ads" i]', '[class*="ad-banner" i]', '[class*="ad-slot" i]', '[class*="ad-wrapper" i]', '[class*="ad-unit" i]', '[data-ad]', '[data-ad-slot]', '[data-ad-unit]', '[data-testid*="ad-" i]', '[data-testid*="sponsor" i]', '[class*="sponsor" i]', '[aria-label*="advertisement" i]', '[aria-label*="publicidad" i]', '[class*="taboola" i]', '[class*="outbrain" i]']
  },
  {
    id: 'dark-reader-pro',
    icon: 'moon',
    tag: 'Apariencia',
    name: 'Dark Reader Pro',
    description: 'Aplica un modo oscuro inteligente a páginas claras conservando fotos y vídeos naturales.',
    darkMode: true
  },
  {
    id: 'resumen-local',
    icon: 'sparkles',
    tag: 'Productividad',
    name: 'Resumen IA & Lectura Local',
    description: 'Activa resumen extractivo en tu dispositivo y mejora la legibilidad de artículos largos.',
    summarize: true,
    reader: true
  },
  {
    id: 'clean-url-guard',
    icon: 'link',
    tag: 'Privacidad',
    name: 'Clean URL & Anti-Rastreo',
    description: 'Elimina automáticamente parámetros de rastreo (utm_*, fbclid, gclid, igshid) al navegar.',
    stripTrackingParams: true
  },
  {
    id: 'focus-scroll-helper',
    icon: 'arrow-up',
    tag: 'Navegación',
    name: 'Volver Arriba & Enfoque',
    description: 'Añade un botón flotante «Subir» en páginas largas y resalta los controles enfocados.',
    floatingTopButton: true,
    css: ':focus-visible { outline: 2px solid #ff7139 !important; outline-offset: 2px !important; }'
  },
  {
    id: 'accessible-reading',
    icon: 'type',
    tag: 'Accesibilidad',
    name: 'Lectura Clara (Espaciado Plus)',
    description: 'Aumenta el interlineado y la separación entre letras para reducir la fatiga visual.',
    css: 'p, li, article, main { line-height: 1.75 !important; letter-spacing: 0.02em !important; word-spacing: 0.06em !important; }'
  }
];

function persistUserPackages() {
  localStorage.setItem('userThemes', JSON.stringify(state.userThemes));
  localStorage.setItem('userExtensions', JSON.stringify(state.userExtensions));
}

function refreshActivePageExtensions(onScriptResult = null) {
  addonConfigurationVersion += 1;
  syncInternalAddonsState();
  state.tabs.forEach(tab => {
    if (tab.url && !internalPageKey(tab.url)) {
      applyAddons(tab.frame);
      applyUserExtensions(tab.frame, { onScriptResult });
      tab.addonsVersion = addonConfigurationVersion;
    }
  });
  if (state.theme === 'automatic') applyAutomaticTheme(activeTab());
  renderToolbarExtensions();
}

function importSinglePackageObject(data, fileName = '', { autoApplyTheme = true, fileMap = null } = {}) {
  const kind = detectPackageKind(fileName, data);
  if (kind === 'fct') {
    const theme = parseFennecThemePackage(data);
    if (state.userExtensions.some(item => item.id === theme.id)) throw new Error('Ese id ya pertenece a una extensión .fcx.');
    state.userThemes = [...state.userThemes.filter(item => item.id !== theme.id), theme];
    if (autoApplyTheme || state.theme === `fct:${theme.id}`) setTheme(`fct:${theme.id}`);
    else renderThemeGrid();
    return { kind: 'fct', item: theme };
  }
  if (kind === 'fcx') {
    const addon = parseFennecExtensionPackage(data, fileMap);
    if (state.userThemes.some(item => item.id === addon.id)) throw new Error('Ese id ya pertenece a un tema .fct.');
    state.userExtensions = [...state.userExtensions.filter(item => item.id !== addon.id), addon];
    refreshActivePageExtensions();
    return { kind: 'fcx', item: addon };
  }
  throw new Error('El archivo debe ser .fct, .fcx o manifest.json de Chrome/Firefox.');
}

async function importFennecPackages(files) {
  const fileArray = [...files];
  let imported = 0;
  let lastImportedName = '';
  const failures = [];
  const rawTextMap = new Map();
  for (const f of fileArray) {
    if (/\.(js|css)$/i.test(f.name) && f.size <= 256 * 1024) {
      try { rawTextMap.set(f.name.toLowerCase(), await f.text()); } catch {}
    }
  }
  const hasManifest = fileArray.some(f => f.name.toLowerCase().endsWith('manifest.json') || f.name.toLowerCase().endsWith('.fcx') || f.name.toLowerCase().endsWith('.fct'));
  for (const file of fileArray) {
    const lower = file.name.toLowerCase();
    if (hasManifest && /\.(js|css)$/i.test(lower)) continue;
    try {
      const maxBytes = lower.endsWith('.fct') || lower.endsWith('.fct.json') ? 2 * 1024 * 1024 : 256 * 1024;
      if (file.size > maxBytes) throw new Error(`El archivo supera el límite de ${maxBytes >= 1024 * 1024 ? '2 MB' : '256 KB'}.`);
      const text = await file.text();
      if (!hasManifest && lower.endsWith('.js')) {
        const cleanName = file.name.replace(/\.js$/i, '').slice(0, 60) || 'Script WebExtension';
        const result = importSinglePackageObject({
          format: 'fennec-extension',
          version: 3,
          name: cleanName,
          description: `Content script importado (${file.name})`,
          sites: ['*://*/*'],
          script: text
        }, file.name);
        lastImportedName = result.item.name;
        imported += 1;
        continue;
      }
      const data = JSON.parse(text);
      const result = importSinglePackageObject(data, file.name, { autoApplyTheme: true, fileMap: rawTextMap });
      lastImportedName = result.item.name;
      imported += 1;
    } catch (error) {
      failures.push(`${file.name}: ${error.message || 'no se pudo importar'}`);
    }
  }
  persistUserPackages();
  renderExtensionCatalog();
  renderUserPackages();
  renderExtensionStudio?.();
  renderThemeStudio?.();
  renderThemeGrid();
  renderToolbarExtensions();
  if ($('#fennecPackageFiles')) $('#fennecPackageFiles').value = '';
  if ($('#extStudioImportFiles')) $('#extStudioImportFiles').value = '';
  if ($('#themeStudioImportFile')) $('#themeStudioImportFile').value = '';
  if (failures.length) toast(failures[0]);
  else if (imported === 1) toast(`Paquete «${lastImportedName}» importado y activado.`);
  else if (imported > 1) toast(`${imported} paquetes importados y activados.`);
}

async function installSamplePackage(samplePath, { silent = false, autoApplyTheme = true } = {}) {
  try {
    const response = await fetch(samplePath, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const result = importSinglePackageObject(data, samplePath, { autoApplyTheme });
    persistUserPackages();
    renderExtensionCatalog();
    renderUserPackages();
    renderThemeGrid();
    renderToolbarExtensions();
    if (!silent) {
      toast(result.kind === 'fct'
        ? `Tema «${result.item.name}» instalado y aplicado.`
        : `Extensión «${result.item.name}» instalada y activada.`);
    }
    return result;
  } catch (error) {
    if (!silent) toast(error.message || 'No se pudo cargar el paquete de ejemplo.');
    return null;
  }
}

function installCatalogExtension(catalogId) {
  const entry = EXTENSION_STORE_CATALOG.find(item => item.id === catalogId);
  if (!entry) return;
  const existing = state.userExtensions.find(item => item.id === entry.id);
  if (existing) {
    existing.enabled = !existing.enabled;
    persistUserPackages();
    refreshActivePageExtensions();
    renderExtensionCatalog();
    renderUserPackages();
    renderExtensionStudio?.();
    toast(existing.enabled ? `«${existing.name}» activada.` : `«${existing.name}» desactivada.`);
    return;
  }
  const addon = parseFennecExtensionPackage({ ...entry, format: 'fennec-extension', version: 2 });
  state.userExtensions = [...state.userExtensions, addon];
  persistUserPackages();
  refreshActivePageExtensions();
  renderExtensionCatalog();
  renderUserPackages();
  renderExtensionStudio?.();
  toast(`Extensión «${addon.name}» instalada y activada.`);
}

function renderExtensionCatalog() {
  const grid = $('#extensionCatalogGrid');
  if (!grid) return;
  grid.replaceChildren();
  EXTENSION_STORE_CATALOG.forEach(item => {
    const installed = state.userExtensions.find(ext => ext.id === item.id);
    const card = document.createElement('article');
    card.className = 'extension-catalog-card';
    const top = document.createElement('div');
    top.className = 'extension-catalog-top';
    const icon = document.createElement('span');
    icon.className = 'extension-catalog-icon';
    appendFennecIcon(icon, item.icon, 'extension');
    const meta = document.createElement('div');
    meta.className = 'extension-catalog-meta';
    const title = document.createElement('b');
    title.textContent = item.name;
    const desc = document.createElement('small');
    desc.textContent = item.description;
    meta.append(title, desc);
    top.append(icon, meta);

    const footer = document.createElement('div');
    footer.className = 'extension-catalog-footer';
    const tag = document.createElement('span');
    tag.className = 'extension-catalog-tag';
    tag.textContent = item.tag;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `extension-catalog-install${installed ? ' installed' : ''}`;
    btn.dataset.catalogInstall = item.id;
    btn.textContent = installed ? (installed.enabled ? 'Activa ✓' : 'Reactivar') : 'Instalar';
    footer.append(tag, btn);

    card.append(top, footer);
    grid.append(card);
  });
}

let pendingStudioEditId = '';
function openExtensionInStudio(packageId = '') {
  pendingStudioEditId = packageId || '';
  $('#customizeDialog')?.close?.();
  const existingStudioTab = state.tabs.find(tab => internalPageKey(tab.url) === 'extension');
  const tab = existingStudioTab || (activeTab()?.url ? makeTab() : ensureActiveTab());
  if (tab) {
    if (tab.url !== INTERNAL_PAGE_URLS.extension) navigate(tab, INTERNAL_PAGE_URLS.extension);
    else {
      activate(tab.id);
      renderExtensionStudio?.();
    }
  }
}

let pendingThemeStudioEditId = '';
function openThemeInStudio(themeId = '') {
  pendingThemeStudioEditId = themeId || '';
  $('#customizeDialog')?.close?.();
  const existingStudioTab = state.tabs.find(tab => internalPageKey(tab.url) === 'theme');
  const tab = existingStudioTab || (activeTab()?.url ? makeTab() : ensureActiveTab());
  if (tab) {
    if (tab.url !== INTERNAL_PAGE_URLS.theme) navigate(tab, INTERNAL_PAGE_URLS.theme);
    else {
      activate(tab.id);
      renderThemeStudio?.();
    }
  }
}

function buildExportableThemeObject(theme) {
  return {
    format: 'fennec-theme',
    version: theme.version || 2,
    id: theme.id,
    name: theme.name,
    description: theme.description || '',
    colorScheme: theme.colorScheme || 'auto',
    ...(theme.fontPreset ? { fontPreset: theme.fontPreset } : {}),
    ...(theme.radius !== undefined ? { radius: theme.radius } : {}),
    ...(theme.blur !== undefined ? { blur: theme.blur } : {}),
    ...(theme.surfaceAlpha !== undefined ? { surfaceAlpha: theme.surfaceAlpha } : {}),
    colors: theme.colors || {},
    ...(theme.background ? { background: theme.background } : {}),
    ...(theme.icons && Object.keys(theme.icons).length ? { icons: theme.icons } : {}),
    ...(theme.iconAnimation ? { iconAnimation: theme.iconAnimation } : {}),
    ...(theme.uiCss ? { uiCss: theme.uiCss } : {}),
    ...(theme.pageCss ? { pageCss: theme.pageCss } : {})
  };
}

function exportUserTheme(themeId) {
  const theme = state.userThemes.find(item => item.id === themeId);
  if (!theme) return;
  const exported = buildExportableThemeObject(theme);
  const blob = new Blob([JSON.stringify(exported, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${theme.id}.fct`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Archivo ${theme.id}.fct exportado.`);
}

function editExtensionInBuilder(packageId) {
  openExtensionInStudio(packageId);
}

function exportUserExtension(packageId) {
  const ext = state.userExtensions.find(item => item.id === packageId);
  if (!ext) return;
  const exported = {
    format: 'fennec-extension',
    version: ext.features?.script ? 3 : 2,
    id: ext.id,
    name: ext.name,
    extVersion: ext.version || '1.0.0',
    runAt: ext.runAt || 'document_idle',
    description: ext.description || '',
    icon: ext.icon || 'extension',
    ...(ext.sites?.length ? { sites: ext.sites } : {}),
    ...(ext.features?.hideSelectors?.length ? { hide: ext.features.hideSelectors } : {}),
    ...(ext.features?.removeSelectors?.length ? { remove: ext.features.removeSelectors } : {}),
    ...(ext.features?.autoClick?.length ? { autoClick: ext.features.autoClick } : {}),
    ...(ext.features?.css ? { css: ext.features.css } : {}),
    ...(ext.features?.script ? { script: ext.features.script } : {}),
    ...(ext.features?.summarize ? { summarize: true } : {}),
    ...(ext.features?.darkMode ? { darkMode: true } : {}),
    ...(ext.features?.reader ? { reader: true } : {}),
    ...(ext.features?.stripTrackingParams ? { stripTrackingParams: true } : {}),
    ...(ext.features?.floatingTopButton ? { floatingTopButton: true } : {})
  };
  const blob = new Blob([JSON.stringify(exported, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ext.id}.fcx`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Archivo ${ext.id}.fcx exportado.`);
}

async function seedDefaultPackages() {
  if (localStorage.getItem('fennecPackagesSeeded') === '1') return;
  localStorage.setItem('fennecPackagesSeeded', '1');
  if (!state.userThemes.length && !state.userExtensions.length) {
    await installSamplePackage('/examples/aurora.fct', { silent: true, autoApplyTheme: false });
    await installSamplePackage('/examples/oculta-anuncios.fcx', { silent: true, autoApplyTheme: false });
    await installSamplePackage('/examples/resumen-local.fcx', { silent: true, autoApplyTheme: false });
    renderExtensionCatalog();
  }
}

function describeExtensionCapabilities(item) {
  const parts = [];
  if (item.features?.hideSelectors?.length) parts.push(`${item.features.hideSelectors.length} selectores ocultos`);
  if (item.features?.removeSelectors?.length) parts.push(`${item.features.removeSelectors.length} eliminados`);
  if (item.features?.css) parts.push('CSS propio');
  if (item.features?.summarize) parts.push('Resumidor IA');
  if (item.features?.darkMode) parts.push('Modo oscuro');
  if (item.features?.reader) parts.push('Lectura');
  if (item.features?.stripTrackingParams) parts.push('Anti-rastreo URL');
  if (item.features?.floatingTopButton) parts.push('Subir arriba');
  if (item.features?.autoClick?.length) parts.push('Auto-clic');
  return parts.join(' · ');
}

function renderUserPackages() {
  const root = $('#userPackageList');
  if (!root) return;
  root.replaceChildren();
  const packages = [
    ...state.userThemes.map(item => ({ ...item, packageType: 'theme' })),
    ...state.userExtensions.map(item => ({ ...item, packageType: 'extension' }))
  ];
  $('#emptyUserPackages').hidden = packages.length > 0;
  let currentHost = '';
  try {
    const url = activeTab()?.url || '';
    if (url && !internalPageKey(url)) currentHost = new URL(url).hostname;
  } catch {}
  packages.forEach(item => {
    const row = document.createElement('div');
    row.className = 'user-package-row';
    const info = document.createElement('span');
    info.className = 'user-package-info';
    const name = document.createElement('b');
    name.className = 'user-package-title-row';
    const iconBadge = document.createElement('span');
    iconBadge.className = 'fsvg-inline-badge';
    appendFennecIcon(iconBadge, item.packageType === 'theme' ? 'theme' : item.icon, item.packageType === 'theme' ? 'theme' : 'extension');
    name.append(iconBadge, document.createTextNode(item.name));
    const detail = document.createElement('small');
    const siteInfo = item.packageType === 'extension' && item.sites?.length ? ` · Sitios: ${item.sites.join(', ')}` : '';
    const pausedInfo = item.packageType === 'extension' && item.pausedSites?.length ? ` · Pausada en: ${item.pausedSites.join(', ')}` : '';
    const capabilities = item.packageType === 'extension' ? describeExtensionCapabilities(item) : '';
    const descText = item.description || capabilities;
    detail.textContent = `${item.packageType === 'theme' ? '.fct · Tema' : '.fcx · Extensión'}${descText ? ` · ${descText}` : ''}${siteInfo}${pausedInfo}`;
    info.append(name, detail);
    const actions = document.createElement('span');
    actions.className = 'user-package-actions';
    const makeAction = (action, label, active = false) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.userPackageAction = action;
      button.dataset.packageId = item.id;
      button.textContent = label;
      if (active) button.classList.add('active');
      actions.append(button);
    };
    if (item.packageType === 'theme') {
      makeAction('apply-theme', state.theme === `fct:${item.id}` ? 'Aplicado' : 'Usar tema', state.theme === `fct:${item.id}`);
      makeAction('edit-theme', 'Editar');
      makeAction('export-theme', 'Exportar .fct');
    } else {
      makeAction('toggle-extension', item.enabled ? 'Activada' : 'Desactivada', item.enabled);
      if (item.enabled && item.features?.summarize && (!item.sites?.length || extensionMatchesHost(item, currentHost))) {
        makeAction('summarize', 'Resumir');
      }
      makeAction('edit-extension', 'Editar');
      makeAction('export-extension', 'Exportar .fcx');
    }
    makeAction('remove-package', 'Eliminar');
    row.append(info, actions);
    root.append(row);
  });
}

function renderToolbarExtensions() {
  const list = $('#toolbarExtensionsList');
  const badge = $('#extensionsBadge');
  const siteLabel = $('#extensionsMenuSite');
  if (!list || !badge || !siteLabel) return;

  const tab = activeTab();
  const internalKey = internalPageKey(tab?.url);
  let host = '';
  let fullHost = '';
  try {
    if (tab?.url && !internalKey) {
      fullHost = new URL(tab.url).hostname.toLowerCase();
      host = fullHost.replace(/^www\./, '');
    }
  } catch {}
  siteLabel.textContent = host ? `Permisos en ${host}` : (internalKey ? `Página interna (${INTERNAL_PAGE_TITLES[internalKey]})` : 'Página de inicio');

  const activeExtCount = state.userExtensions.filter(ext => ext.enabled && (!fullHost || extensionMatchesHost(ext, fullHost))).length;
  const activeBuiltinCount = Object.values(state.addons).filter(Boolean).length;
  const hiddenCount = Number(tab?.fcxHiddenCount) || 0;
  const totalActive = activeExtCount + activeBuiltinCount;

  badge.hidden = totalActive === 0;
  badge.textContent = hiddenCount > 0 ? String(hiddenCount) : String(totalActive);
  $('#extensionsButton')?.setAttribute(
    'title',
    hiddenCount > 0
      ? `Extensiones (${totalActive} activas · ${hiddenCount} elementos filtrados en esta página)`
      : `Extensiones y complementos (${totalActive} activos)`
  );

  list.replaceChildren();
  state.userExtensions.forEach(item => {
    const row = document.createElement('div');
    row.className = 'toolbar-extension-row';
    const info = document.createElement('div');
    info.className = 'toolbar-extension-info';
    const title = document.createElement('b');
    title.className = 'toolbar-ext-title-row';
    const extBadge = document.createElement('span');
    extBadge.className = 'fsvg-inline-badge';
    appendFennecIcon(extBadge, item.icon, 'extension');
    title.append(extBadge, document.createTextNode(item.name));
    const sub = document.createElement('small');
    const ruleAllowed = !fullHost || extensionMatchesRule(item, fullHost);
    const isPausedOnSite = Boolean(fullHost && hostMatchesPatternList(item.pausedSites || [], fullHost));
    const matchesCurrent = ruleAllowed && !isPausedOnSite;
    const hiddenNote = item.enabled && matchesCurrent && item.features?.hideSelectors?.length && hiddenCount > 0
      ? ` · ${hiddenCount} ocultos`
      : '';
    const scopeNote = isPausedOnSite ? `Pausada en ${host}` : (ruleAllowed ? (describeExtensionCapabilities(item) || 'Extensión .fcx') : `No aplica en ${host}`);
    sub.textContent = `${scopeNote}${hiddenNote}`;
    info.append(title, sub);

    const actions = document.createElement('div');
    actions.className = 'toolbar-extension-actions';
    if (item.enabled && item.features?.summarize && matchesCurrent) {
      const sumBtn = document.createElement('button');
      sumBtn.type = 'button';
      sumBtn.className = 'action-btn';
      sumBtn.dataset.userPackageAction = 'summarize';
      sumBtn.dataset.packageId = item.id;
      sumBtn.textContent = 'Resumir';
      actions.append(sumBtn);
    }
    if (fullHost && ruleAllowed && item.enabled) {
      const scopeBtn = document.createElement('button');
      scopeBtn.type = 'button';
      scopeBtn.className = `toolbar-extension-scope-btn${isPausedOnSite ? ' paused' : ''}`;
      scopeBtn.dataset.userPackageAction = 'toggle-site-pause';
      scopeBtn.dataset.packageId = item.id;
      scopeBtn.dataset.siteHost = host;
      scopeBtn.textContent = isPausedOnSite ? 'Permitir aquí' : 'Pausar aquí';
      actions.append(scopeBtn);
    }
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = item.enabled ? 'active' : '';
    toggleBtn.dataset.userPackageAction = 'toggle-extension';
    toggleBtn.dataset.packageId = item.id;
    toggleBtn.textContent = item.enabled ? 'Activa' : 'Inactiva';
    actions.append(toggleBtn);

    row.append(info, actions);
    list.append(row);
  });

  const builtinNames = [
    ['reader', 'Lectura cómoda', 'Ancho y letra de artículo'],
    ['night', 'Tono nocturno', 'Colores oscuros en la página'],
    ['clean', 'Sin distracciones', 'Oculta avisos y laterales'],
    ['images', 'Ocultar multimedia', 'Esconde imágenes y vídeos']
  ];
  builtinNames.forEach(([key, label, desc]) => {
    const row = document.createElement('div');
    row.className = 'toolbar-extension-row';
    const info = document.createElement('div');
    info.className = 'toolbar-extension-info';
    const title = document.createElement('b');
    title.textContent = label;
    const sub = document.createElement('small');
    sub.textContent = `Integrado · ${desc}`;
    info.append(title, sub);
    const actions = document.createElement('div');
    actions.className = 'toolbar-extension-actions';
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = state.addons[key] ? 'active' : '';
    toggleBtn.dataset.toolbarAddon = key;
    toggleBtn.textContent = state.addons[key] ? 'Activo' : 'Activar';
    actions.append(toggleBtn);
    row.append(info, actions);
    list.append(row);
  });
}

/* Fennec update_manifest.json checker (Star & Beta branches) */
const updateState = {
  checking: false,
  checked: false,
  error: '',
  channel: state.settings.updateChannel || BUILD_UPDATE_CHANNEL,
  latestVersion: '',
  latestChannel: BUILD_UPDATE_CHANNEL,
  downloadUrl: '',
  manifestUrl: UPDATE_MANIFEST_URL,
  updateAvailable: false
};

function getUpdateChannelConfig(channelId = state.settings.updateChannel) {
  return UPDATE_CHANNELS[channelId === 'beta' ? 'beta' : 'star'];
}

function parseVersionParts(version) {
  const cleaned = String(version || '').trim().replace(/^v/i, '');
  const [corePart = '', prePart = ''] = cleaned.split('-', 2);
  const core = corePart.split('.').map(n => parseInt(n, 10) || 0);
  const pre = prePart ? prePart.split('.').map(seg => (/^\d+$/.test(seg) ? parseInt(seg, 10) : seg.toLowerCase())) : [];
  return { core, pre };
}

function compareVersions(a, b) {
  const pa = parseVersionParts(a);
  const pb = parseVersionParts(b);
  const len = Math.max(pa.core.length, pb.core.length);
  for (let i = 0; i < len; i += 1) {
    const da = pa.core[i] || 0;
    const db = pb.core[i] || 0;
    if (da !== db) return da > db ? 1 : -1;
  }
  if (pa.pre.length === 0 && pb.pre.length === 0) return 0;
  if (pa.pre.length === 0) return 1;
  if (pb.pre.length === 0) return -1;
  const preLen = Math.max(pa.pre.length, pb.pre.length);
  for (let i = 0; i < preLen; i += 1) {
    const sa = pa.pre[i];
    const sb = pb.pre[i];
    if (sa === undefined) return -1;
    if (sb === undefined) return 1;
    if (sa !== sb) return sa > sb ? 1 : -1;
  }
  return 0;
}

function renderUpdateStatusUI() {
  const channelCfg = getUpdateChannelConfig();
  const dot = $('#menuUpdateDot');
  const menuItem = $('#menuUpdateItem');
  const menuLabel = $('#menuUpdateLabel');
  const banner = $('#updateBanner');
  const bannerText = $('#updateBannerText');
  const cardTitle = $('#updateCardTitle');
  const statusText = $('#updateStatusText');
  const downloadBtn = $('#downloadUpdateBtn');
  const checkBtn = $('#checkUpdatesBtn');
  const channelSelect = $('#updateChannelSelect');
  const channelBadge = $('#updateChannelBadge');
  const channelNameLabel = $('#updateChannelNameLabel');
  const urlCode = $('#updateManifestUrlCode');

  if (channelSelect) channelSelect.value = channelCfg.id;
  if (channelBadge) {
    channelBadge.textContent = channelCfg.label;
    channelBadge.classList.toggle('is-beta', channelCfg.id === 'beta');
  }
  if (channelNameLabel) channelNameLabel.textContent = channelCfg.label;
  if (urlCode) urlCode.textContent = channelCfg.manifestUrl;

  if (checkBtn) checkBtn.disabled = updateState.checking;
  if (checkBtn) checkBtn.textContent = updateState.checking ? 'Buscando…' : 'Buscar ahora';

  const latestChannelCfg = getUpdateChannelConfig(updateState.latestChannel || channelCfg.id);
  const hasUpdate = Boolean(updateState.updateAvailable && updateState.latestVersion);
  if (dot) dot.hidden = !hasUpdate;
  if (menuItem) menuItem.hidden = !hasUpdate;
  if (menuLabel && hasUpdate) menuLabel.textContent = `Actualizar a v${updateState.latestVersion} (${latestChannelCfg.label})`;

  let dismissedKey = '';
  const updateKey = `${latestChannelCfg.id}:${updateState.latestVersion}`;
  try { dismissedKey = sessionStorage.getItem('fennecDismissedUpdateVersion') || ''; } catch {}
  if (banner) banner.hidden = !hasUpdate || dismissedKey === updateKey;
  if (bannerText && hasUpdate) {
    bannerText.textContent = `Fennec v${updateState.latestVersion} (${latestChannelCfg.label}) disponible · tienes v${APP_VERSION}`;
  }

  if (downloadBtn) {
    downloadBtn.hidden = !hasUpdate;
    if (hasUpdate) downloadBtn.textContent = `Descargar v${updateState.latestVersion} (${latestChannelCfg.label}) (.swbn)`;
  }
  if (cardTitle) {
    cardTitle.textContent = hasUpdate
      ? `Actualización disponible: v${updateState.latestVersion} (${latestChannelCfg.label})`
      : (updateState.checked && !updateState.error ? `Rama ${channelCfg.label} actualizada` : `Comprobar actualizaciones (${channelCfg.label})`);
  }
  if (statusText) {
    if (updateState.checking) {
      statusText.textContent = `Consultando rama ${channelCfg.label} (${channelCfg.branch})…`;
    } else if (updateState.error) {
      statusText.textContent = updateState.error;
    } else if (hasUpdate) {
      statusText.textContent = `Rama ${latestChannelCfg.label}: v${APP_VERSION} → disponible v${updateState.latestVersion}.`;
    } else if (updateState.checked) {
      statusText.textContent = `Tienes la última versión publicada en ${channelCfg.label} (v${APP_VERSION}).`;
    } else {
      statusText.textContent = `Versión instalada v${APP_VERSION} · Rama ${channelCfg.fullLabel}.`;
    }
  }
  if (internalPageKey(activeTab()?.url) === 'about') renderAboutPage();
}

function collectChannelEntries(data, channelId) {
  if (!data || typeof data !== 'object') return [];
  const channelCfg = getUpdateChannelConfig(channelId);
  const rawList = [];
  if (Array.isArray(data.versions)) {
    data.versions.forEach(entry => {
      if (!entry || typeof entry !== 'object') return;
      const entryChannels = Array.isArray(entry.channels) && entry.channels.length
        ? entry.channels.map(ch => String(ch).trim().toLowerCase())
        : [entry.channel ? String(entry.channel).trim().toLowerCase() : 'default'];
      const matchesTarget = channelCfg.id === 'beta'
        ? entryChannels.includes('beta')
        : (entryChannels.includes('default') || entryChannels.includes('star') || entryChannels.includes('mountain'));
      if (!matchesTarget) return;
      rawList.push({ ...entry, channel: channelCfg.id, iwaChannels: entryChannels });
    });
  }
  if (!rawList.length && data.channels?.[channelCfg.id]?.versions && Array.isArray(data.channels[channelCfg.id].versions)) {
    data.channels[channelCfg.id].versions.forEach(entry => rawList.push({ ...entry, channel: channelCfg.id }));
  }
  return rawList.filter(entry => entry && typeof entry.version === 'string' && typeof entry.src === 'string' && /^https:\/\//i.test(entry.src));
}

async function fetchUpdateManifest(channelId = state.settings.updateChannel) {
  const channelCfg = getUpdateChannelConfig(channelId);
  const urls = [...new Set([channelCfg.manifestUrl, channelCfg.fallbackUrl, UPDATE_CHANNELS.star.fallbackUrl])];
  let lastError = null;
  for (const baseUrl of urls) {
    try {
      const response = await fetch(`${baseUrl}?t=${Date.now()}`, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      let entries = collectChannelEntries(data, channelCfg.id);
      if (!entries.length && channelCfg.id === 'beta') {
        entries = collectChannelEntries(data, 'star');
      }
      if (entries.length) {
        return { manifestUrl: baseUrl, entries };
      }
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error(`No se pudo leer update_manifest.json de ${channelCfg.label}.`);
}

async function checkForUpdates({ manual = false } = {}) {
  if (updateState.checking) return;
  const channelCfg = getUpdateChannelConfig();
  updateState.checking = true;
  updateState.error = '';
  updateState.channel = channelCfg.id;
  updateState.manifestUrl = channelCfg.manifestUrl;
  renderUpdateStatusUI();
  try {
    const { manifestUrl, entries } = await fetchUpdateManifest(channelCfg.id);
    const candidates = [...entries].sort((a, b) => compareVersions(b.version, a.version));
    const latest = candidates[0];
    if (!latest) throw new Error('update_manifest.json no contiene versiones válidas.');
    updateState.latestVersion = latest.version.replace(/^v/i, '');
    updateState.latestChannel = latest.channel || channelCfg.id;
    updateState.manifestUrl = manifestUrl;
    updateState.downloadUrl = latest.src;
    const versionDiff = compareVersions(updateState.latestVersion, APP_VERSION);
    updateState.updateAvailable = versionDiff > 0 || (
      channelCfg.id === 'beta' && updateState.latestChannel === 'beta' && BUILD_UPDATE_CHANNEL !== 'beta' && versionDiff >= 0
    );
    updateState.checked = true;
    if (manual) {
      const targetLabel = getUpdateChannelConfig(updateState.latestChannel).label;
      toast(updateState.updateAvailable
        ? `Nueva versión v${updateState.latestVersion} (${targetLabel}) disponible.`
        : `Fennec v${APP_VERSION} está al día en ${channelCfg.label}.`);
    }
  } catch (error) {
    updateState.checked = true;
    updateState.error = `Sin conexión con la rama ${channelCfg.label} en este momento.`;
    if (manual) toast(`No se pudo consultar la rama ${channelCfg.label}.`);
  } finally {
    updateState.checking = false;
    renderUpdateStatusUI();
  }
}

function downloadAvailableUpdate() {
  if (!updateState.downloadUrl) {
    toast('Primero busca actualizaciones para obtener el enlace .swbn.');
    return;
  }
  const link = document.createElement('a');
  link.href = updateState.downloadUrl;
  link.target = '_blank';
  link.rel = 'noopener';
  link.download = 'fennec-chromeos.swbn';
  document.body.append(link);
  link.click();
  link.remove();
  const targetLabel = getUpdateChannelConfig(updateState.latestChannel).label;
  toast(`Descargando Fennec v${updateState.latestVersion} (${targetLabel}) (.swbn)…`);
}

async function copyUpdateManifestUrl() {
  const url = getUpdateChannelConfig().manifestUrl;
  try {
    await navigator.clipboard.writeText(url);
    toast(`URL de update_manifest.json (${getUpdateChannelConfig().label}) copiada.`);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = url;
    document.body.append(temp);
    temp.select();
    const ok = document.execCommand('copy');
    temp.remove();
    toast(ok ? `URL de update_manifest.json (${getUpdateChannelConfig().label}) copiada.` : url);
  }
}

async function extractActivePageText(tab) {
  if (!tab?.url) {
    return {
      title: 'Página de inicio de Fennec',
      text: ($('#startPage')?.innerText || '').trim()
    };
  }
  const internalKey = internalPageKey(tab.url);
  if (internalKey) {
    const pageEl = internalPages.get(internalKey);
    return {
      title: INTERNAL_PAGE_TITLES[internalKey] || tab.title,
      text: (pageEl?.innerText || '').trim()
    };
  }
  if (typeof tab.frame?.executeScript !== 'function') return { title: tab.title || '', text: '' };
  const raw = await runFrameScript(tab.frame, `(() => {
    const root = document.querySelector('article, main, [role="main"], #content, .content') || document.body;
    if (!root) return JSON.stringify({ title: document.title || '', text: '' });
    const blocks = [...root.querySelectorAll('h1, h2, h3, p, li, blockquote, pre')].map(el => (el.innerText || '').trim()).filter(t => t.length > 25);
    const text = (blocks.length >= 3 ? blocks.join('\\n') : (root.innerText || '')).slice(0, 50000);
    return JSON.stringify({ title: document.title || '', text });
  })()`);
  if (!raw) return { title: tab.title || '', text: '' };
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return { title: String(parsed?.title || tab.title || ''), text: String(parsed?.text || '') };
  } catch {
    return { title: tab.title || '', text: String(raw || '') };
  }
}

async function summarizeActivePage(extensionId) {
  const extension = state.userExtensions.find(item => item.id === extensionId && item.enabled && item.features?.summarize);
  const tab = activeTab();
  if (!extension) return toast('Activa una extensión con función de resumen local.');
  let host = '';
  try {
    if (tab?.url && !internalPageKey(tab.url)) host = new URL(tab.url).hostname;
  } catch {}
  if (host && !extensionMatchesHost(extension, host)) return toast('Esta extensión no está activada para este dominio.');
  try {
    const { title, text: sourceText } = await extractActivePageText(tab);
    const summary = summarizeText(sourceText, title);
    if (!summary) return toast('No se encontró texto suficiente en esta pestaña para resumir.');
    if ($('#customizeDialog')?.open) $('#customizeDialog').close();
    $('#extensionsMenu').hidden = true;
    $('#extensionsButton')?.setAttribute('aria-expanded', 'false');
    $('#extensionActionTitle').textContent = `${extension.name}: ${title || 'Resumen'}`.slice(0, 72);
    const wordCount = sourceText.trim().split(/\s+/).filter(Boolean).length;
    const readMinutes = Math.max(1, Math.round(wordCount / 200));
    $('#extensionActionStatus').textContent = `Resumen extractivo generado en este dispositivo (${wordCount.toLocaleString('es-ES')} palabras · ~${readMinutes} min de lectura).`;
    $('#extensionActionText').textContent = summary;
    openChromeDialog('#extensionActionDialog');
  } catch {
    toast('No se pudo leer esta página para generar el resumen.');
  }
}

function summarizeText(value, pageTitle = '') {
  const rawLines = String(value || '')
    .split(/\r?\n+/)
    .map(line => line.replace(/\s+/g, ' ').trim())
    .filter(line => line.length > 20);
  const fullText = rawLines.join('\n');
  if (fullText.length < 80) return '';

  const candidates = [];
  rawLines.forEach(line => {
    const parts = line.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(item => item.trim()) || [line];
    parts.forEach(part => {
      if (part.length >= 35 && part.length <= 460) candidates.push(part);
    });
  });
  if (!candidates.length) return fullText.slice(0, 1000);

  const stopWords = new Set('para como pero porque donde cuando desde hasta sobre entre esta este estos estas esto esos esas una uno unas unos del las los con sin por más muy también sus son fue han hay al que quien quienes cuyo cuya the and for with that this from are was you your have has into their they them then than what which will would could should about after before'.split(' '));
  const counts = new Map();
  candidates.forEach(sentence => sentence.toLowerCase().match(/[a-záéíóúüñ0-9]{3,}/g)?.forEach(word => {
    if (!stopWords.has(word)) counts.set(word, (counts.get(word) || 0) + 1);
  }));
  const seen = new Set();
  const ranked = [];
  candidates.forEach((sentence, index) => {
    const key = sentence.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    const words = key.match(/[a-záéíóúüñ0-9]{3,}/g) || [];
    const score = words.reduce((total, word) => total + (stopWords.has(word) ? 0 : counts.get(word) || 0), 0) / Math.max(words.length, 1);
    ranked.push({ sentence, index, score: score + (index < 3 ? 0.25 : 0) });
  });
  const selected = ranked
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .sort((a, b) => a.index - b.index)
    .map(item => `• ${item.sentence}`);
  return (pageTitle ? `${pageTitle}\n${'─'.repeat(Math.min(48, pageTitle.length))}\n\n` : '') + selected.join('\n\n');
}

let homepageClockTimer = null;
let homepageWeatherCache = null;
let homepageNewsCache = null;
let searchSuggestionTimer = null;
let searchSuggestionController = null;
let activeSearchSuggestion = -1;
let omniboxTimer = null;
let omniboxController = null;
let activeOmniboxIndex = -1;
let omniboxItemsCache = [];
let searchItemsCache = [];

const OMNIBOX_COMMANDS = Object.freeze([
  { id: 'fendev-home', label: 'Fendev Hub (fendev://)', detail: 'fendev://home · Todas las herramientas internas', url: INTERNAL_PAGE_URLS.home, keywords: 'fendev hub home tools herramientas' },
  { id: 'calc', label: 'Calculadora Científica y Programador', detail: 'fendev://calc · Trigonometría, bases HEX/BIN y conversor', url: INTERNAL_PAGE_URLS.calc, keywords: 'calc calculadora cientifica matematicas hex bin conversor' },
  { id: 'extension-studio', label: 'Estudio de Extensiones Reales (MV3)', detail: 'fendev://extension · Crear/importar scripts JS y widgets DOM', url: INTERNAL_PAGE_URLS.extension, keywords: 'extension extensiones studio js manifest chrome firefox script' },
  { id: 'theme-studio', label: 'Estudio de Temas Externos (.fct v2)', detail: 'fendev://theme · Crear temas con animaciones, fondo e iconos SVG propios', url: INTERNAL_PAGE_URLS.theme, keywords: 'tema temas theme fct animaciones fondo iconos studio' },
  { id: 'about', label: 'Acerca de Fennec', detail: 'fendev://about · Versión, canal e IWA', url: INTERNAL_PAGE_URLS.about, keywords: 'about acerca version iwa star mountain beta' },
  { id: 'vault', label: 'Carpeta cifrada', detail: 'fendev://vault · Bóveda local protegida', url: INTERNAL_PAGE_URLS.vault, keywords: 'vault boveda cifrada privada archivos' },
  { id: 'chat', label: 'Fennec Chat (Supabase · Multimedia · LAN)', detail: 'fendev://chat · Chat en vivo con Supabase, imágenes, vídeos y Direct Sockets', url: INTERNAL_PAGE_URLS.chat, keywords: 'chat supabase realtime imagenes videos direct sockets tcp udp lan webrtc mensajes' },
  { id: 'devos', label: 'Cuenta Fennec (Devos) · Auth0', detail: 'fendev://devos · Iniciar sesión o crear cuenta Fennec (Devos)', url: INTERNAL_PAGE_URLS.devos, keywords: 'devos cuenta account auth0 login signup sesion registro perfil' },
  { id: 'aircast', label: 'AirCast · Duplicar pantalla a Apple TV', detail: 'fendev://aircast · AirPlay mDNS, código PIN y espejo en directo', url: INTERNAL_PAGE_URLS.aircast, keywords: 'aircast airplay apple tv cast duplicar pantalla pin mirror' },
  { id: 'audio', label: 'Reproductor de audio', detail: 'fendev://audio · Música y archivos locales', url: INTERNAL_PAGE_URLS.audio, keywords: 'audio musica reproductor mp3' },
  { id: 'viewer', label: 'Visor de archivos', detail: 'fendev://viewer · PDF, SVG, vídeo y código', url: INTERNAL_PAGE_URLS.viewer, keywords: 'viewer visor archivos pdf imagen' },
  { id: 'readme', label: 'Guía y notas de versión (README)', detail: 'fendev://readme · Historial de cambios', url: INTERNAL_PAGE_URLS.readme, keywords: 'readme guia ayuda cambios' },
  { id: 'easter-egg', label: 'Minijuego del Zorro (Easter Egg)', detail: 'fendev://easter-egg · Sorpresa secreta', url: INTERNAL_PAGE_URLS['easter-egg'], keywords: 'easter egg juego zorro fennec' },
  { id: 'settings', label: 'Abrir Configuración', detail: 'Idioma, buscador, rama de actualizaciones y privacidad', action: 'settings', keywords: 'ajustes configuracion settings idioma rama canal' },
  { id: 'taskbar', label: 'Personalizar barra de tareas', detail: 'fendev://taskbar · Botones, orden, accesos fijados y colores', action: 'taskbar', keywords: 'barra tareas taskbar dock toolbar botones colores pinned' },
  { id: 'customize', label: 'Temas y Tienda de Extensiones', detail: 'Material You, Frutiger Aero, Nyan Cat, GTA VI, Mountain y tienda 1-clic', action: 'customize', keywords: 'temas themes apariencia colores cursor material you aero nyan gta tienda' },
  { id: 'bookmarks', label: 'Ver Marcadores', detail: 'Páginas guardadas en Fennec', action: 'bookmarks', keywords: 'marcadores bookmarks estrellas favoritos' },
  { id: 'history', label: 'Ver Historial', detail: 'Páginas visitadas recientemente', action: 'history', keywords: 'historial history recientes' },
  { id: 'updates', label: 'Buscar actualizaciones', detail: 'Comprobar update_manifest.json (Star / Beta)', action: 'check-updates', keywords: 'actualizar actualizacion update manifest beta star mountain' },
  { id: 'newtab', label: 'Nueva pestaña', detail: 'Abrir una pestaña limpia de inicio', action: 'newtab', keywords: 'nueva pestaña new tab' }
]);

function looksLikeDirectUrl(raw) {
  const value = String(raw || '').trim();
  if (!value || value.includes(' ')) return false;
  if (/^https?:\/\//i.test(value) || /^fendev:\/\//i.test(value)) return true;
  const host = value.split('/')[0].split('?')[0].split('#')[0];
  if (/^localhost(?::\d+)?$/i.test(host)) return true;
  if (/^\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?$/.test(host)) return true;
  return /^[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?$/i.test(host) && !/\.$/.test(host);
}

function evaluateOmniboxMath(rawInput) {
  let raw = String(rawInput || '').trim();
  if (!raw) return null;
  if (raw.startsWith('=')) raw = raw.slice(1).trim();
  if (!raw || raw.length > 90) return null;
  // Support natural percentage phrase like "15% de 240"
  raw = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/,/g, '.')
    .replace(/(\d+(?:\.\d+)?)\s*%\s*(?:de|of)\s*(\d+(?:\.\d+)?)/gi, '(($1/100)*$2)')
    .replace(/(\d+(?:\.\d+)?)\s*%/g, '($1/100)');
  if (!/[+\-*/^%]|sqrt\(/i.test(raw) && !/^\(?[\d.]+\s*\)/.test(raw)) return null;
  if (/[^0-9+\-*/^().\s pieqsrtPIE]/i.test(raw)) return null;
  try {
    const tokens = [];
    let i = 0;
    while (i < raw.length) {
      const ch = raw[i];
      if (/\s/.test(ch)) { i += 1; continue; }
      if (/[0-9.]/.test(ch)) {
        let num = '';
        while (i < raw.length && /[0-9.]/.test(raw[i])) { num += raw[i]; i += 1; }
        const val = Number(num);
        if (!Number.isFinite(val)) return null;
        tokens.push({ type: 'num', value: val });
        continue;
      }
      if (/[a-z]/i.test(ch)) {
        let word = '';
        while (i < raw.length && /[a-z]/i.test(raw[i])) { word += raw[i]; i += 1; }
        const lower = word.toLowerCase();
        if (lower === 'pi') tokens.push({ type: 'num', value: Math.PI });
        else if (lower === 'e') tokens.push({ type: 'num', value: Math.E });
        else if (lower === 'sqrt') tokens.push({ type: 'fn', value: 'sqrt' });
        else return null;
        continue;
      }
      if ('+-*/^%()'.includes(ch)) {
        tokens.push({ type: 'op', value: ch });
        i += 1;
        continue;
      }
      return null;
    }
    if (!tokens.length) return null;
    let pos = 0;
    const peek = () => tokens[pos];
    const next = () => tokens[pos++];
    const parseExpr = () => {
      let left = parseTerm();
      while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = next().value;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    };
    const parseTerm = () => {
      let left = parsePower();
      while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
        const op = next().value;
        const right = parsePower();
        if ((op === '/' || op === '%') && right === 0) throw new Error('div0');
        if (op === '*') left *= right;
        else if (op === '/') left /= right;
        else left %= right;
      }
      return left;
    };
    const parsePower = () => {
      const base = parseUnary();
      if (peek()?.type === 'op' && peek().value === '^') {
        next();
        return Math.pow(base, parsePower());
      }
      return base;
    };
    const parseUnary = () => {
      if (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = next().value;
        const val = parseUnary();
        return op === '-' ? -val : val;
      }
      return parsePrimary();
    };
    const parsePrimary = () => {
      const tok = next();
      if (!tok) throw new Error('eof');
      if (tok.type === 'num') return tok.value;
      if (tok.type === 'fn' && tok.value === 'sqrt') {
        const open = next();
        if (open?.type !== 'op' || open.value !== '(') throw new Error('paren');
        const val = parseExpr();
        const close = next();
        if (close?.type !== 'op' || close.value !== ')') throw new Error('paren');
        if (val < 0) throw new Error('sqrt');
        return Math.sqrt(val);
      }
      if (tok.type === 'op' && tok.value === '(') {
        const val = parseExpr();
        const close = next();
        if (close?.type !== 'op' || close.value !== ')') throw new Error('paren');
        return val;
      }
      throw new Error('token');
    };
    const result = parseExpr();
    if (pos !== tokens.length || !Number.isFinite(result)) return null;
    const rounded = Math.round((result + Number.EPSILON) * 1e9) / 1e9;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  } catch {
    return null;
  }
}

const omniboxRemoteCache = new Map();
const OMNIBOX_CACHE_TTL_MS = 5 * 60 * 1000;

function saveSearchHistory() {
  try {
    localStorage.setItem('searchHistory', JSON.stringify(state.searchHistory.slice(0, 60)));
  } catch {}
}

function extractSearchQueryFromUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if ((host === 'google.com' || host.endsWith('.google.com')) && parsed.pathname === '/search') {
      return { query: (parsed.searchParams.get('q') || '').trim(), engineId: 'google' };
    }
    if (host === 'duckduckgo.com' && parsed.searchParams.get('q')) {
      return { query: (parsed.searchParams.get('q') || '').trim(), engineId: 'duckduckgo' };
    }
    if ((host === 'bing.com' || host.endsWith('.bing.com')) && parsed.pathname === '/search') {
      return { query: (parsed.searchParams.get('q') || '').trim(), engineId: 'bing' };
    }
    if ((host === 'youtube.com' || host === 'm.youtube.com') && parsed.pathname === '/results') {
      return { query: (parsed.searchParams.get('search_query') || '').trim(), engineId: 'youtube' };
    }
    if (host.endsWith('.wikipedia.org') && parsed.pathname.toLowerCase().includes('special:search')) {
      return { query: (parsed.searchParams.get('search') || '').trim(), engineId: 'wikipedia' };
    }
    if (host === 'github.com' && parsed.pathname === '/search') {
      return { query: (parsed.searchParams.get('q') || '').trim(), engineId: 'github' };
    }
  } catch {}
  return null;
}

function recordSearchHistory(rawQuery, engineId = '') {
  const query = String(rawQuery || '').trim().replace(/\s+/g, ' ');
  if (!query || query.length < 2 || query.length > 140) return;
  if (looksLikeDirectUrl(query) || query.startsWith('>') || query.startsWith('=')) return;
  const eng = engineId || state.settings.searchEngine || 'duckduckgo';
  const lower = query.toLocaleLowerCase('es');
  state.searchHistory = [
    { query, engineId: eng, time: Date.now() },
    ...state.searchHistory.filter(entry => String(entry?.query || '').toLocaleLowerCase('es') !== lower)
  ].slice(0, 60);
  saveSearchHistory();
}

function recordSearchFromNavigation(rawInput, resolvedUrl) {
  const extracted = extractSearchQueryFromUrl(resolvedUrl);
  if (extracted?.query) {
    recordSearchHistory(extracted.query, extracted.engineId);
    return;
  }
  const trimmed = String(rawInput || '').trim();
  const prefixed = parseOmniboxEnginePrefix(trimmed);
  if (prefixed?.term) {
    recordSearchHistory(prefixed.term, prefixed.engine.id);
    return;
  }
  if (trimmed && !looksLikeDirectUrl(trimmed) && !internalPageKey(trimmed)) {
    recordSearchHistory(trimmed, state.settings.searchEngine);
  }
}

function removeSearchHistoryItem(query) {
  const lower = String(query || '').trim().toLocaleLowerCase('es');
  if (!lower) return;
  state.searchHistory = state.searchHistory.filter(entry => String(entry?.query || '').toLocaleLowerCase('es') !== lower);
  saveSearchHistory();
}

function clearSearchHistory() {
  state.searchHistory = [];
  saveSearchHistory();
}

function seedSearchHistoryFromBrowsingHistory() {
  if (state.searchHistory.length || !Array.isArray(state.history) || !state.history.length) return;
  const seen = new Set();
  const seeded = [];
  for (const item of state.history) {
    const extracted = extractSearchQueryFromUrl(item?.url || '');
    if (!extracted?.query) continue;
    const key = extracted.query.toLocaleLowerCase('es');
    if (seen.has(key)) continue;
    seen.add(key);
    seeded.push({ query: extracted.query, engineId: extracted.engineId, time: item.time || Date.now() });
    if (seeded.length >= 25) break;
  }
  if (seeded.length) {
    state.searchHistory = seeded;
    saveSearchHistory();
  }
}

const OMNIBOX_UNIT_FACTORS = Object.freeze({
  // Length -> meters
  mm: { cat: 'len', label: 'mm', factor: 0.001 },
  cm: { cat: 'len', label: 'cm', factor: 0.01 },
  m: { cat: 'len', label: 'm', factor: 1 },
  metros: { cat: 'len', label: 'm', factor: 1 },
  km: { cat: 'len', label: 'km', factor: 1000 },
  in: { cat: 'len', label: 'in', factor: 0.0254 },
  pulgadas: { cat: 'len', label: 'in', factor: 0.0254 },
  ft: { cat: 'len', label: 'ft', factor: 0.3048 },
  pies: { cat: 'len', label: 'ft', factor: 0.3048 },
  yd: { cat: 'len', label: 'yd', factor: 0.9144 },
  mi: { cat: 'len', label: 'mi', factor: 1609.344 },
  millas: { cat: 'len', label: 'mi', factor: 1609.344 },
  // Mass -> grams
  mg: { cat: 'mass', label: 'mg', factor: 0.001 },
  g: { cat: 'mass', label: 'g', factor: 1 },
  kg: { cat: 'mass', label: 'kg', factor: 1000 },
  oz: { cat: 'mass', label: 'oz', factor: 28.349523 },
  lb: { cat: 'mass', label: 'lb', factor: 453.59237 },
  libras: { cat: 'mass', label: 'lb', factor: 453.59237 },
  // Data -> bytes
  b: { cat: 'data', label: 'B', factor: 1 },
  kb: { cat: 'data', label: 'KB', factor: 1024 },
  mb: { cat: 'data', label: 'MB', factor: 1024 ** 2 },
  gb: { cat: 'data', label: 'GB', factor: 1024 ** 3 },
  tb: { cat: 'data', label: 'TB', factor: 1024 ** 4 },
  // Speed -> m/s
  'km/h': { cat: 'speed', label: 'km/h', factor: 1 / 3.6 },
  kmh: { cat: 'speed', label: 'km/h', factor: 1 / 3.6 },
  'm/s': { cat: 'speed', label: 'm/s', factor: 1 },
  mph: { cat: 'speed', label: 'mph', factor: 0.44704 },
  nudos: { cat: 'speed', label: 'kn', factor: 0.514444 },
  // Temperature
  c: { cat: 'temp', label: '°C' },
  celsius: { cat: 'temp', label: '°C' },
  f: { cat: 'temp', label: '°F' },
  fahrenheit: { cat: 'temp', label: '°F' },
  k: { cat: 'temp', label: 'K' },
  kelvin: { cat: 'temp', label: 'K' }
});

function evaluateOmniboxInstantAnswer(rawInput) {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed || trimmed.length > 96) return null;

  // 1. Hex color preview (#rrggbb or #rgb)
  const hexMatch = trimmed.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    let hex = hexMatch[1].toLowerCase();
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const fullHex = `#${hex.toUpperCase()}`;
    return {
      kind: 'calc',
      section: 'Respuesta instantánea',
      colorSwatch: fullHex,
      label: `${fullHex} · rgb(${r}, ${g}, ${b})`,
      detail: 'Vista previa de color · Haz clic para copiar',
      badge: 'Color',
      calcValue: fullHex,
      completeText: fullHex,
      dedupKey: `color:${fullHex}`
    };
  }

  // 2. Local clock & date queries
  const lower = trimmed.toLocaleLowerCase('es').replace(/[¿?¡!]/g, '').trim();
  if (lower === 'hora' || lower === 'que hora es' || lower === 'qué hora es' || lower === 'hora actual') {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return {
      kind: 'calc',
      section: 'Respuesta instantánea',
      icon: '◷',
      label: timeStr,
      detail: `${dateStr} · Hora local (clic para copiar)`,
      badge: 'Hora',
      calcValue: timeStr,
      completeText: timeStr,
      dedupKey: 'instant:time'
    };
  }
  if (lower === 'fecha' || lower === 'hoy' || lower === 'que dia es hoy' || lower === 'qué día es hoy') {
    const dateStr = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const pretty = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    return {
      kind: 'calc',
      section: 'Respuesta instantánea',
      icon: '📅',
      label: pretty,
      detail: 'Fecha local actual · Haz clic para copiar',
      badge: 'Fecha',
      calcValue: pretty,
      completeText: pretty,
      dedupKey: 'instant:date'
    };
  }

  // 3. Unit conversion (e.g. "100 km a millas", "30 c a f", "2048 mb en gb")
  const convMatch = trimmed.match(/^(-?\d+(?:[.,]\d+)?)\s*([a-záéíóú/]+)\s+(?:a|en|to|in)\s+([a-záéíóú/]+)$/i);
  if (convMatch) {
    const amount = parseFloat(convMatch[1].replace(',', '.'));
    const fromKey = convMatch[2].toLowerCase().replace(/^°/, '');
    const toKey = convMatch[3].toLowerCase().replace(/^°/, '');
    const uFrom = OMNIBOX_UNIT_FACTORS[fromKey];
    const uTo = OMNIBOX_UNIT_FACTORS[toKey];
    if (Number.isFinite(amount) && uFrom && uTo && uFrom.cat === uTo.cat) {
      let converted = amount;
      if (uFrom.cat === 'temp') {
        const cVal = uFrom.label === '°C' ? amount : (uFrom.label === '°F' ? (amount - 32) * (5 / 9) : amount - 273.15);
        converted = uTo.label === '°C' ? cVal : (uTo.label === '°F' ? cVal * (9 / 5) + 32 : cVal + 273.15);
      } else {
        converted = (amount * uFrom.factor) / uTo.factor;
      }
      const rounded = Math.round((converted + Number.EPSILON) * 1e4) / 1e4;
      const resultText = `${rounded} ${uTo.label}`;
      return {
        kind: 'calc',
        section: 'Respuesta instantánea',
        icon: 'unit',
        label: `= ${resultText}`,
        detail: `${amount} ${uFrom.label} → ${resultText} · Clic para copiar`,
        badge: 'Conversor',
        calcValue: resultText,
        completeText: resultText,
        dedupKey: `conv:${amount}:${fromKey}:${toKey}`
      };
    }
  }

  // 4. Math expression
  const mathResult = evaluateOmniboxMath(trimmed);
  if (mathResult !== null) {
    return {
      kind: 'calc',
      section: 'Respuesta instantánea',
      icon: '=',
      label: `= ${mathResult}`,
      detail: `${trimmed.replace(/^=\s*/, '')} · Haz clic para copiar resultado`,
      badge: 'Copiar',
      calcValue: mathResult,
      completeText: mathResult,
      dedupKey: `calc:${mathResult}`
    };
  }
  return null;
}

function appendOmniboxHighlightedText(parent, text, needle, { chromeSuffix = false } = {}) {
  const source = String(text || '');
  const query = String(needle || '').trim();
  if (!query || query.length < 1) {
    parent.append(document.createTextNode(source));
    return;
  }
  const lowerSrc = source.toLocaleLowerCase('es');
  const lowerNeedle = query.toLocaleLowerCase('es');
  if (chromeSuffix && lowerSrc.startsWith(lowerNeedle) && source.length > query.length) {
    parent.append(document.createTextNode(source.slice(0, query.length)));
    const rest = document.createElement('strong');
    rest.className = 'omnibox-completion-rest';
    rest.textContent = source.slice(query.length);
    parent.append(rest);
    return;
  }
  const idx = lowerSrc.indexOf(lowerNeedle);
  if (idx === -1) {
    parent.append(document.createTextNode(source));
    return;
  }
  if (idx > 0) parent.append(document.createTextNode(source.slice(0, idx)));
  const mark = document.createElement('mark');
  mark.className = 'omnibox-match';
  mark.textContent = source.slice(idx, idx + query.length);
  parent.append(mark);
  if (idx + query.length < source.length) {
    parent.append(document.createTextNode(source.slice(idx + query.length)));
  }
}

function runOmniboxCommandAction(actionId) {
  if (actionId === 'settings') openChromeDialog('#settingsDialog');
  else if (actionId === 'taskbar') openTaskbarCustomizer();
  else if (actionId === 'customize') openChromeDialog('#customizeDialog');
  else if (actionId === 'bookmarks') openChromeDialog('#bookmarksDialog');
  else if (actionId === 'history') openChromeDialog('#historyDialog');
  else if (actionId === 'newtab') makeTab();
  else if (actionId === 'check-updates') {
    openChromeDialog('#settingsDialog');
    requestAnimationFrame(() => $('#updatesHeading')?.scrollIntoView({ block: 'start' }));
    checkForUpdates({ manual: true });
  }
}

function syncOmniboxInputDecorations(rawValue = address.value) {
  const value = String(rawValue || '');
  const clearBtn = $('#omniboxClearBtn');
  const chip = $('#omniboxScopeChip');
  if (clearBtn) clearBtn.hidden = !value.length;
  if (chip) {
    const prefixed = parseOmniboxEnginePrefix(value);
    const instant = !prefixed && !value.trimStart().startsWith('>') ? evaluateOmniboxInstantAnswer(value) : null;
    if (prefixed) {
      chip.textContent = prefixed.engine.name;
      chip.hidden = false;
    } else if (value.trimStart().startsWith('>')) {
      chip.textContent = 'Acción';
      chip.hidden = false;
    } else if (instant) {
      chip.textContent = instant.badge === 'Copiar' ? 'Calc' : instant.badge;
      chip.hidden = false;
    } else {
      chip.hidden = true;
    }
  }
}

function parseAutocompletePayload(data, providerId = 'google') {
  const suggestions = [];
  const entities = [];
  if (!data) return { suggestions, entities };

  // Format A: DuckDuckGo object array [{ phrase: "..." }]
  if (Array.isArray(data) && data.length && typeof data[0] === 'object' && data[0] !== null && 'phrase' in data[0]) {
    data.forEach(item => {
      if (typeof item?.phrase === 'string' && item.phrase.trim()) suggestions.push(item.phrase.trim());
    });
    return { suggestions, entities };
  }

  // Format B: OpenSearch / Chrome-Omni / DuckDuckGo type=list / Bing / Wikipedia:
  // [query, [strings], [descriptions], [urls], { "google:suggestdetail": [...] }]
  if (Array.isArray(data) && Array.isArray(data[1])) {
    const list = data[1];
    const descs = Array.isArray(data[2]) ? data[2] : [];
    const urls = Array.isArray(data[3]) ? data[3] : [];
    const meta = data[4] && typeof data[4] === 'object' ? data[4] : null;
    const details = Array.isArray(meta?.['google:suggestdetail']) ? meta['google:suggestdetail'] : [];

    list.forEach((entry, idx) => {
      const text = typeof entry === 'string' ? entry.trim() : '';
      if (!text) return;
      const detailObj = details[idx];
      if (detailObj && (detailObj.a || detailObj.i)) {
        entities.push({
          title: text,
          description: String(detailObj.a || '').trim(),
          thumbnail: typeof detailObj.i === 'string' && /^https?:\/\//i.test(detailObj.i) ? detailObj.i : '',
          url: ''
        });
      } else if (providerId === 'wikipedia' && urls[idx]) {
        suggestions.push(text);
        if (idx === 0 && descs[idx]) {
          entities.push({
            title: text,
            description: String(descs[idx] || '').trim(),
            thumbnail: '',
            url: String(urls[idx] || '')
          });
        }
      } else {
        suggestions.push(text);
      }
    });
  }
  return { suggestions, entities };
}

function searchSuggestionUrl(query, engineOverride = '') {
  const encoded = encodeURIComponent(query);
  const engine = ['google', 'bing', 'duckduckgo', 'youtube', 'wikipedia'].includes(engineOverride)
    ? engineOverride
    : state.settings.searchEngine;
  if (engine === 'google') return `https://suggestqueries.google.com/complete/search?client=chrome-omni&hl=es&q=${encoded}`;
  if (engine === 'youtube') return `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=es&q=${encoded}`;
  if (engine === 'bing') return `https://api.bing.com/osjson.aspx?query=${encoded}`;
  if (engine === 'wikipedia') return `https://es.wikipedia.org/w/api.php?action=opensearch&origin=*&limit=8&format=json&search=${encoded}`;
  return `https://ac.duckduckgo.com/ac/?q=${encoded}&type=list&kl=es-es`;
}

async function fetchWikipediaRichSuggestions(query, signal) {
  const lang = ['en', 'fr', 'pt'].includes(state.settings.language) ? state.settings.language : 'es';
  const encoded = encodeURIComponent(query);
  const url = `https://${lang}.wikipedia.org/w/api.php?action=query&origin=*&format=json&formatversion=2&generator=prefixsearch&gpssearch=${encoded}&gpslimit=7&prop=pageimages|description|info&inprop=url&piprop=thumbnail&pithumbsize=96&pilimit=7`;
  const response = await fetch(url, { signal, credentials: 'omit' });
  if (!response.ok) return { suggestions: [], entities: [] };
  const payload = await response.json();
  const pages = Array.isArray(payload?.query?.pages) ? payload.query.pages : [];
  pages.sort((a, b) => (a.index ?? 99) - (b.index ?? 99));
  const suggestions = [];
  const entities = [];
  pages.forEach((page, idx) => {
    const title = String(page?.title || '').trim();
    if (!title) return;
    suggestions.push(title);
    if (idx < 2 && (page.description || page.thumbnail?.source)) {
      entities.push({
        title,
        description: String(page.description || 'Artículo de Wikipedia').trim(),
        thumbnail: page.thumbnail?.source || '',
        url: page.fullurl || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/\s+/g, '_'))}`
      });
    }
  });
  return { suggestions, entities };
}

async function fetchGithubRepoSuggestions(query, signal) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&per_page=5&sort=stars`;
  const response = await fetch(url, { signal, credentials: 'omit', headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) return { suggestions: [], entities: [] };
  const data = await response.json();
  const items = Array.isArray(data?.items) ? data.items : [];
  const entities = items.slice(0, 4).map(repo => ({
    title: repo.full_name,
    description: `${repo.description ? repo.description.slice(0, 72) + ' · ' : ''}★ ${repo.stargazers_count}`,
    thumbnail: repo.owner?.avatar_url || '',
    url: repo.html_url
  }));
  return { suggestions: items.map(r => r.full_name), entities };
}

async function fetchOmniboxRemoteBundle(query, engineOverride = '', signal) {
  const providerId = ['google', 'bing', 'duckduckgo', 'youtube', 'wikipedia', 'github'].includes(engineOverride)
    ? engineOverride
    : (state.settings.searchEngine || 'duckduckgo');
  const cacheKey = `${providerId}:${query.toLocaleLowerCase('es')}`;
  const cached = omniboxRemoteCache.get(cacheKey);
  if (cached && (Date.now() - cached.ts) < OMNIBOX_CACHE_TTL_MS) {
    return cached.bundle;
  }

  const tasks = [];
  if (providerId === 'github') {
    tasks.push(fetchGithubRepoSuggestions(query, signal).catch(() => ({ suggestions: [], entities: [] })));
  } else {
    tasks.push(
      fetch(searchSuggestionUrl(query, providerId), { signal, credentials: 'omit' })
        .then(res => (res.ok ? res.json() : null))
        .then(data => parseAutocompletePayload(data, providerId))
        .catch(() => ({ suggestions: [], entities: [] }))
    );
    // Always fetch CORS-friendly Wikipedia prefixsearch + rich entity cards in parallel
    tasks.push(fetchWikipediaRichSuggestions(query, signal).catch(() => ({ suggestions: [], entities: [] })));
  }

  const results = await Promise.all(tasks);
  const primary = results[0] || { suggestions: [], entities: [] };
  const wiki = results[1] || { suggestions: [], entities: [] };

  const seenSug = new Set();
  const mergedSuggestions = [];
  const addSug = s => {
    const clean = String(s || '').trim();
    if (!clean) return;
    const key = clean.toLocaleLowerCase('es');
    if (seenSug.has(key)) return;
    seenSug.add(key);
    mergedSuggestions.push(clean);
  };
  primary.suggestions.forEach(addSug);
  // Fill remaining slots with Wikipedia live suggestions if primary was blocked by CORS or returned few results
  if (mergedSuggestions.length < 6) {
    wiki.suggestions.forEach(addSug);
  }

  const seenEnt = new Set();
  const mergedEntities = [];
  [...primary.entities, ...wiki.entities].forEach(ent => {
    const key = String(ent?.title || '').toLocaleLowerCase('es');
    if (!key || seenEnt.has(key)) return;
    seenEnt.add(key);
    mergedEntities.push(ent);
  });

  const bundle = {
    suggestions: mergedSuggestions.slice(0, 8),
    entities: mergedEntities.slice(0, 2)
  };
  if (bundle.suggestions.length || bundle.entities.length) {
    if (omniboxRemoteCache.size >= 80) {
      const oldestKey = omniboxRemoteCache.keys().next().value;
      if (oldestKey !== undefined) omniboxRemoteCache.delete(oldestKey);
    }
    omniboxRemoteCache.set(cacheKey, { ts: Date.now(), bundle });
  }
  return bundle;
}

function getOmniboxFaviconUrl(url) {
  return getFaviconCandidates(url)[0] || '';
}

function buildOmniboxItems(rawInput, remoteData = null, { zeroQuery = false } = {}) {
  const raw = String(rawInput || '');
  const typed = raw.trim();
  const remoteSuggestions = Array.isArray(remoteData) ? remoteData : (Array.isArray(remoteData?.suggestions) ? remoteData.suggestions : []);
  const remoteEntities = Array.isArray(remoteData?.entities) ? remoteData.entities : [];
  const engineNames = { duckduckgo: 'DuckDuckGo', google: 'Google', bing: 'Bing' };
  const defaultEngineName = engineNames[state.settings.searchEngine] || 'DuckDuckGo';
  const items = [];
  const seen = new Set();
  const pushItem = item => {
    const key = String(item.dedupKey || item.url || item.action || item.query || item.label).toLocaleLowerCase('es');
    if (!item.label || seen.has(key) || items.length >= 12) return;
    seen.add(key);
    items.push(item);
  };

  if (zeroQuery || !typed) {
    // 1. Recent searches (just like Chrome!)
    state.searchHistory.slice(0, 5).forEach(entry => {
      const q = String(entry?.query || '').trim();
      if (!q) return;
      const engObj = OMNIBOX_ENGINES.find(e => e.id === entry.engineId);
      const isCustomEng = engObj && !['google', 'duckduckgo', 'bing'].includes(engObj.id);
      pushItem({
        kind: 'recent-search',
        section: 'Búsquedas recientes',
        icon: '🕒',
        label: q,
        detail: engObj ? `Búsqueda reciente en ${engObj.name}` : `Búsqueda reciente`,
        query: isCustomEng ? `${engObj.prefix} ${q}` : q,
        url: isCustomEng ? engObj.buildUrl(q) : '',
        rawQuery: q,
        completeText: isCustomEng ? `${engObj.prefix} ${q}` : q,
        removable: true,
        dedupKey: `recent:${q}`
      });
    });
    // 2. Open tabs
    const activeId = activeTab()?.id;
    state.tabs.filter(tab => tab.id !== activeId && tab.url).slice(0, 3).forEach(tab => {
      pushItem({
        kind: 'tab',
        section: 'Pestañas abiertas',
        icon: '⇄',
        favicon: getOmniboxFaviconUrl(tab.url),
        label: tab.title || tab.url,
        detail: tab.url,
        badge: 'Cambiar a pestaña',
        tabId: tab.id,
        completeText: tab.url,
        dedupKey: `tab:${tab.id}`
      });
    });
    // 3. Saved shortcuts & bookmarks
    [...state.shortcuts, ...state.bookmarks].slice(0, 3).forEach(entry => {
      const url = String(entry.url || '').trim();
      if (!url) return;
      pushItem({
        kind: 'page',
        section: 'Sitios guardados',
        icon: '★',
        favicon: getOmniboxFaviconUrl(url),
        label: entry.name || entry.title || url,
        detail: url,
        badge: 'Guardado',
        url,
        completeText: url,
        dedupKey: `url:${url}`
      });
    });
    // 4. Recent pages from history (non-search)
    state.history.slice(0, 6).forEach(entry => {
      const url = String(entry.url || '').trim();
      if (!url || extractSearchQueryFromUrl(url)) return;
      pushItem({
        kind: 'page',
        section: 'Historial reciente',
        icon: '↺',
        favicon: getOmniboxFaviconUrl(url),
        label: entry.title || url,
        detail: url,
        badge: 'Historial',
        url,
        completeText: url,
        dedupKey: `url:${url}`
      });
    });
    return items;
  }

  const prefixed = parseOmniboxEnginePrefix(typed);
  const instantAnswer = !prefixed && !typed.startsWith('>') ? evaluateOmniboxInstantAnswer(typed) : null;
  const isCommandPrefix = typed.startsWith('>');
  const searchNeedle = (isCommandPrefix ? typed.slice(1) : (prefixed ? prefixed.term : typed)).trim();
  const needleLower = searchNeedle.toLocaleLowerCase('es');

  // 1. Engine selector autocomplete if typing "@..."
  if (typed.startsWith('@') && !prefixed?.term) {
    const engineNeedle = typed.toLowerCase();
    OMNIBOX_ENGINES
      .filter(eng => eng.aliases.some(al => al.startsWith(engineNeedle)) || eng.name.toLowerCase().includes(engineNeedle.slice(1)))
      .forEach((eng, idx) => {
        pushItem({
          kind: 'engine-hint',
          section: 'Motores de búsqueda',
          primary: idx === 0 && Boolean(prefixed),
          icon: eng.badge,
          label: `Buscar con ${eng.name}`,
          detail: `Escribe «${eng.prefix} tu búsqueda»`,
          badge: eng.prefix,
          completeText: `${eng.prefix} `,
          dedupKey: `eng:${eng.id}`
        });
      });
  }

  // 2. Primary action row
  if (prefixed && prefixed.term) {
    pushItem({
      kind: 'search',
      primary: true,
      icon: prefixed.engine.badge,
      label: `${prefixed.term} — Buscar en ${prefixed.engine.name}`,
      detail: prefixed.engine.buildUrl(prefixed.term),
      badge: prefixed.engine.prefix,
      url: prefixed.engine.buildUrl(prefixed.term),
      rawQuery: prefixed.term,
      engineId: prefixed.engine.id,
      completeText: `${prefixed.engine.prefix} ${prefixed.term}`,
      dedupKey: `primary-eng:${prefixed.engine.id}:${prefixed.term}`
    });
  } else if (!isCommandPrefix && looksLikeDirectUrl(typed)) {
    const resolved = canonicalInternalUrl(typed) || safeUrl(typed);
    if (resolved) {
      pushItem({
        kind: 'url',
        primary: true,
        icon: '🌐',
        favicon: getOmniboxFaviconUrl(resolved),
        label: resolved,
        detail: `Ir directamente al sitio web`,
        badge: 'Abrir URL',
        url: resolved,
        completeText: resolved,
        dedupKey: `primary-url:${resolved}`
      });
    }
  } else if (!isCommandPrefix && typed && !(typed.startsWith('@') && !prefixed)) {
    pushItem({
      kind: 'search',
      primary: true,
      icon: '⌕',
      label: `${typed} — Buscar con ${defaultEngineName}`,
      detail: (searchEngines[state.settings.searchEngine] || searchEngines.duckduckgo)(typed),
      badge: 'Enter ↵',
      query: typed,
      rawQuery: typed,
      engineId: state.settings.searchEngine,
      completeText: typed,
      dedupKey: `primary-search:${typed}`
    });
  }

  // 3. Instant Answer (Calculator, Unit Converter, Color Swatch, Clock/Date)
  if (instantAnswer) {
    pushItem(instantAnswer);
  }

  // 4. Chrome-style Rich Entity Cards (Thumbnail + Title + Description)
  if (!isCommandPrefix && remoteEntities.length) {
    const targetEng = prefixed?.engine;
    remoteEntities.slice(0, 2).forEach(ent => {
      const title = String(ent?.title || '').trim();
      if (!title) return;
      const openDirect = targetEng?.id === 'wikipedia' || targetEng?.id === 'github';
      pushItem({
        kind: 'entity',
        section: 'Resultado enriquecido',
        icon: targetEng ? targetEng.badge : '✦',
        thumbnail: ent.thumbnail || '',
        label: title,
        detail: ent.description || (ent.url ? ent.url : `Explorar sobre ${title}`),
        badge: targetEng?.id === 'github' ? 'Repo' : 'Entidad',
        query: targetEng ? `${targetEng.prefix} ${title}` : title,
        url: openDirect && ent.url ? ent.url : (targetEng ? targetEng.buildUrl(title) : ''),
        rawQuery: title,
        engineId: targetEng?.id || state.settings.searchEngine,
        completeText: targetEng ? `${targetEng.prefix} ${title}` : title,
        fillable: true,
        dedupKey: `sug:${targetEng?.id || 'def'}:${title}`
      });
    });
  }

  // 5. Matching Recent Searches (Chrome clock icon + removable)
  if (!isCommandPrefix && needleLower.length >= 1 && state.searchHistory.length) {
    const targetEng = prefixed?.engine;
    let addedRecent = 0;
    for (const entry of state.searchHistory) {
      const q = String(entry?.query || '').trim();
      if (!q) continue;
      const lq = q.toLocaleLowerCase('es');
      if (lq === needleLower || !lq.includes(needleLower)) continue;
      pushItem({
        kind: 'recent-search',
        section: 'Búsquedas recientes',
        icon: '🕒',
        label: q,
        detail: `Búsqueda reciente`,
        query: targetEng ? `${targetEng.prefix} ${q}` : q,
        url: targetEng ? targetEng.buildUrl(q) : '',
        rawQuery: q,
        engineId: targetEng?.id || entry.engineId || state.settings.searchEngine,
        completeText: targetEng ? `${targetEng.prefix} ${q}` : q,
        chromeSuffix: true,
        removable: true,
        dedupKey: `sug:${targetEng?.id || 'def'}:${q}`
      });
      addedRecent += 1;
      if (addedRecent >= 3) break;
    }
  }

  // 6. Live Autocomplete Search Suggestions (Chrome-style bold suffix + ↖ fill button)
  if (!isCommandPrefix && remoteSuggestions.length) {
    const targetEng = prefixed?.engine;
    let addedSug = 0;
    for (const sug of remoteSuggestions) {
      const clean = String(sug || '').trim();
      if (!clean || clean.toLocaleLowerCase('es') === needleLower) continue;
      pushItem({
        kind: 'search-suggestion',
        section: 'Sugerencias de búsqueda',
        icon: targetEng ? targetEng.badge : '⌕',
        label: clean,
        detail: targetEng ? `Buscar en ${targetEng.name}` : `Sugerencia de ${defaultEngineName}`,
        query: targetEng ? `${targetEng.prefix} ${clean}` : clean,
        url: targetEng ? targetEng.buildUrl(clean) : '',
        rawQuery: clean,
        engineId: targetEng?.id || state.settings.searchEngine,
        completeText: targetEng ? `${targetEng.prefix} ${clean}` : clean,
        chromeSuffix: true,
        fillable: true,
        dedupKey: `sug:${targetEng?.id || 'def'}:${clean}`
      });
      addedSug += 1;
      if (addedSug >= 6) break;
    }
  }

  // 7. Open Tabs Switcher ("Switch to tab")
  if (needleLower.length >= 1) {
    const currentId = activeTab()?.id;
    state.tabs.forEach(tab => {
      if (!tab.url || tab.id === currentId) return;
      const title = String(tab.title || '').toLocaleLowerCase('es');
      const url = String(tab.url || '').toLocaleLowerCase('es');
      if (title.includes(needleLower) || url.includes(needleLower)) {
        pushItem({
          kind: 'tab',
          section: 'Pestañas abiertas',
          icon: '⇄',
          favicon: getOmniboxFaviconUrl(tab.url),
          label: tab.title || tab.url,
          detail: tab.url,
          badge: 'Cambiar a pestaña',
          tabId: tab.id,
          completeText: tab.url,
          dedupKey: `tab:${tab.id}`
        });
      }
    });
  }

  // 8. Bookmarks, Shortcuts & History ranked matches (with favicons)
  if (!isCommandPrefix && needleLower.length >= 1) {
    const localPool = [];
    const seenUrls = new Set();
    const collectSaved = (sourceList, sourceTag, baseBoost) => {
      sourceList.forEach(entry => {
        const label = String(entry.title || entry.name || entry.url || '').trim();
        const url = String(entry.url || '').trim();
        if (!label || !url) return;
        const lLabel = label.toLocaleLowerCase('es');
        const lUrl = url.toLocaleLowerCase('es');
        if (!lLabel.includes(needleLower) && !lUrl.includes(needleLower)) return;
        try {
          const parsed = new URL(url);
          if (extractSearchQueryFromUrl(url)) return;
          const normKey = parsed.href.replace(/\/$/, '').toLocaleLowerCase('es');
          if (seenUrls.has(normKey)) return;
          seenUrls.add(normKey);
          const host = parsed.hostname.replace(/^www\./, '');
          let score = baseBoost;
          if (lLabel.startsWith(needleLower) || host.startsWith(needleLower)) score += 3;
          localPool.push({
            score,
            kind: 'page',
            section: 'Sitios y marcadores',
            icon: sourceTag === 'Marcador' ? '★' : (sourceTag === 'Acceso rápido' ? '⚡' : '↺'),
            favicon: getOmniboxFaviconUrl(url),
            label,
            detail: `${host} · ${url}`,
            badge: sourceTag,
            url,
            completeText: url,
            dedupKey: `url:${normKey}`
          });
        } catch {}
      });
    };
    collectSaved(state.bookmarks, 'Marcador', 6);
    collectSaved(state.shortcuts, 'Acceso rápido', 5);
    collectSaved(state.history, 'Historial', 3);
    localPool.sort((a, b) => b.score - a.score).slice(0, 4).forEach(entry => pushItem(entry));
  }

  // 9. Internal commands & fendev:// pages
  const explicitCommand = isCommandPrefix || /^fendev:/i.test(typed);
  if (explicitCommand || needleLower.length >= 3) {
    let addedCmd = 0;
    const maxCmd = explicitCommand ? 10 : 2;
    for (const cmd of OMNIBOX_COMMANDS) {
      const hay = `${cmd.label} ${cmd.detail} ${cmd.keywords || ''}`.toLocaleLowerCase('es');
      const matches = (isCommandPrefix && !needleLower) || hay.includes(needleLower) || (cmd.url && cmd.url.toLowerCase().includes(needleLower));
      if (!matches) continue;
      pushItem({
        kind: 'command',
        section: 'Fendev y acciones',
        icon: '⌘',
        label: cmd.label,
        detail: cmd.detail,
        badge: cmd.url ? 'Fendev' : 'Acción',
        url: cmd.url || '',
        action: cmd.action || '',
        completeText: cmd.url || cmd.label,
        dedupKey: `cmd:${cmd.id}`
      });
      addedCmd += 1;
      if (addedCmd >= maxCmd) break;
    }
  }

  return items;
}

function executeOmniboxItem(item, { surface = 'address' } = {}) {
  if (!item) return;
  if (item.kind === 'engine-hint' && item.completeText) {
    const targetInput = surface === 'search' ? $('#search') : address;
    if (targetInput) {
      targetInput.value = item.completeText;
      targetInput.focus();
      if (surface === 'search') scheduleSearchSuggestions(targetInput.value);
      else scheduleOmniboxSuggestions(targetInput.value);
    }
    return;
  }
  if (item.kind === 'calc' && item.calcValue !== undefined) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(item.calcValue).catch(() => {});
    }
    toast(`Resultado copiado: ${item.calcValue}`);
    if (surface === 'search') closeSearchSuggestions();
    else closeOmniboxSuggestions();
    return;
  }
  if (item.kind === 'tab' && item.tabId) {
    if (surface === 'search') closeSearchSuggestions();
    else closeOmniboxSuggestions();
    activate(item.tabId);
    toast('Cambiado a pestaña abierta.');
    return;
  }
  if (item.action) {
    if (surface === 'search') closeSearchSuggestions();
    else closeOmniboxSuggestions();
    runOmniboxCommandAction(item.action);
    return;
  }
  if (item.rawQuery) {
    recordSearchHistory(item.rawQuery, item.engineId || state.settings.searchEngine);
  }
  if (surface === 'search') {
    const input = $('#search');
    if (input) input.value = item.url ? '' : (item.query || '');
    closeSearchSuggestions();
  } else {
    closeOmniboxSuggestions();
  }
  const tab = state.settings.searchInNewTab ? makeTab() : ensureActiveTab();
  if (tab) navigate(tab, item.url || item.query);
}

function renderOmniboxList(listEl, inputEl, items, highlightNeedle, { surface = 'address', includeShell = true, loading = false } = {}) {
  listEl.replaceChildren();
  const isAddress = surface === 'address';
  if (isAddress && includeShell) {
    const chipsBar = document.createElement('div');
    chipsBar.className = 'omnibox-chips';
    const label = document.createElement('span');
    label.className = 'omnibox-chips-label';
    label.textContent = 'Buscar rápido:';
    chipsBar.append(label);
    OMNIBOX_ENGINES.forEach(eng => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'omnibox-chip-btn';
      const code = document.createElement('code');
      code.textContent = eng.prefix;
      chip.append(code, document.createTextNode(eng.name));
      chip.addEventListener('pointerdown', event => event.preventDefault());
      chip.addEventListener('click', () => {
        const existing = parseOmniboxEnginePrefix(address.value)?.term || (looksLikeDirectUrl(address.value) ? '' : address.value.trim());
        address.value = existing ? `${eng.prefix} ${existing}` : `${eng.prefix} `;
        address.focus();
        syncOmniboxInputDecorations(address.value);
        scheduleOmniboxSuggestions(address.value);
      });
      chipsBar.append(chip);
    });
    listEl.append(chipsBar);
  }

  let lastSection = '';
  items.forEach((item, index) => {
    if (item.section && item.section !== lastSection) {
      lastSection = item.section;
      const secRow = document.createElement('div');
      secRow.className = 'omnibox-section-row';
      const secLabel = document.createElement('span');
      secLabel.className = 'omnibox-section-label';
      secLabel.textContent = item.section;
      secRow.append(secLabel);
      if (item.section === 'Búsquedas recientes' && state.searchHistory.length) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'omnibox-section-clear';
        clearBtn.textContent = 'Borrar historial';
        clearBtn.addEventListener('pointerdown', event => event.preventDefault());
        clearBtn.addEventListener('click', () => {
          clearSearchHistory();
          toast('Historial de búsquedas borrado.');
          if (isAddress) scheduleOmniboxSuggestions(address.value, { onFocus: !address.value.trim() });
          else scheduleSearchSuggestions($('#search')?.value || '', { onFocus: !($('#search')?.value || '').trim() });
        });
        secRow.append(clearBtn);
      }
      listEl.append(secRow);
    }

    const row = document.createElement('div');
    row.className = `omnibox-row${item.primary ? ' omnibox-row-primary' : ''}${item.kind === 'calc' ? ' omnibox-row-calc' : ''}${item.kind === 'tab' ? ' omnibox-row-tab' : ''}${item.kind === 'entity' ? ' omnibox-row-entity' : ''}${item.kind === 'recent-search' ? ' omnibox-row-recent' : ''}`;
    row.setAttribute('role', 'option');
    row.setAttribute('aria-selected', 'false');
    row.dataset.omniboxIndex = String(index);

    const option = document.createElement('button');
    option.type = 'button';
    option.className = isAddress ? 'omnibox-item' : 'search-suggestion';

    const icon = document.createElement('span');
    icon.className = `omnibox-item-icon${item.thumbnail ? ' has-thumb' : ''}`;
    icon.setAttribute('aria-hidden', 'true');
    if (item.thumbnail) {
      const img = document.createElement('img');
      img.className = 'omnibox-item-thumb';
      img.src = item.thumbnail;
      img.alt = '';
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', () => {
        icon.classList.remove('has-thumb');
        icon.replaceChildren();
        appendFennecIcon(icon, item.icon, 'sparkles');
      });
      icon.append(img);
    } else if (item.colorSwatch) {
      const swatch = document.createElement('span');
      swatch.className = 'omnibox-color-swatch';
      swatch.style.background = item.colorSwatch;
      icon.append(swatch);
    } else if (item.favicon) {
      const fav = document.createElement('img');
      fav.className = 'omnibox-item-favicon';
      fav.src = item.favicon;
      fav.alt = '';
      fav.loading = 'lazy';
      fav.referrerPolicy = 'no-referrer';
      fav.addEventListener('error', () => {
        icon.replaceChildren();
        appendFennecIcon(icon, item.icon, 'globe');
      });
      icon.append(fav);
    } else {
      appendFennecIcon(icon, item.icon, 'search');
    }

    const copy = document.createElement('span');
    copy.className = 'omnibox-item-copy';
    const title = document.createElement('span');
    title.className = 'omnibox-item-title';
    appendOmniboxHighlightedText(title, item.label, highlightNeedle, { chromeSuffix: Boolean(item.chromeSuffix) });
    copy.append(title);
    if (item.detail) {
      const detail = document.createElement('span');
      detail.className = 'omnibox-item-detail';
      appendOmniboxHighlightedText(detail, item.detail, highlightNeedle);
      copy.append(detail);
    }

    option.append(icon, copy);
    if (item.badge) {
      const badge = document.createElement('span');
      badge.className = 'omnibox-item-badge';
      badge.textContent = item.badge;
      option.append(badge);
    }
    option.addEventListener('pointerdown', event => event.preventDefault());
    option.addEventListener('click', () => executeOmniboxItem(item, { surface }));
    row.append(option);

    if (item.fillable && item.completeText) {
      const fillBtn = document.createElement('button');
      fillBtn.type = 'button';
      fillBtn.className = 'omnibox-action-btn';
      fillBtn.title = 'Insertar en la barra para refinar búsqueda';
      fillBtn.setAttribute('aria-label', `Insertar ${item.label}`);
      fillBtn.textContent = '↖';
      fillBtn.addEventListener('pointerdown', event => event.preventDefault());
      fillBtn.addEventListener('click', event => {
        event.stopPropagation();
        if (inputEl) {
          inputEl.value = item.completeText;
          inputEl.focus();
          if (isAddress) {
            syncOmniboxInputDecorations(inputEl.value);
            scheduleOmniboxSuggestions(inputEl.value);
          } else {
            scheduleSearchSuggestions(inputEl.value);
          }
        }
      });
      row.append(fillBtn);
    }

    if (item.removable && item.rawQuery) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'omnibox-action-btn is-remove';
      delBtn.title = 'Quitar del historial de búsqueda (Shift+Supr)';
      delBtn.setAttribute('aria-label', `Quitar ${item.rawQuery} del historial`);
      delBtn.textContent = '✕';
      delBtn.addEventListener('pointerdown', event => event.preventDefault());
      delBtn.addEventListener('click', event => {
        event.stopPropagation();
        removeSearchHistoryItem(item.rawQuery);
        if (isAddress) scheduleOmniboxSuggestions(address.value, { onFocus: !address.value.trim() });
        else scheduleSearchSuggestions($('#search')?.value || '', { onFocus: !($('#search')?.value || '').trim() });
      });
      row.append(delBtn);
    }

    listEl.append(row);
  });

  if (isAddress && includeShell && (items.length || loading)) {
    const footer = document.createElement('div');
    footer.className = 'omnibox-footer';
    const left = document.createElement('span');
    const k1 = document.createElement('kbd'); k1.textContent = '↑↓';
    const k2 = document.createElement('kbd'); k2.textContent = 'Tab';
    const k3 = document.createElement('kbd'); k3.textContent = 'Enter';
    left.append(k1, document.createTextNode(' Elegir · '), k2, document.createTextNode(' Completar · '), k3, document.createTextNode(' Abrir'));
    const right = document.createElement('span');
    if (loading) {
      right.className = 'omnibox-loading-pill';
      right.textContent = '● Buscando sugerencias…';
    } else {
      right.textContent = '= Calc · 10 km a mi · #hex · > Acciones';
    }
    footer.append(left, right);
    listEl.append(footer);
  }

  listEl.hidden = !items.length && !loading;
  inputEl?.setAttribute('aria-expanded', String(!listEl.hidden));
}

function closeOmniboxSuggestions() {
  clearTimeout(omniboxTimer);
  omniboxController?.abort();
  omniboxController = null;
  const list = $('#omniboxDropdown');
  if (list) {
    list.replaceChildren();
    list.hidden = true;
  }
  address?.setAttribute('aria-expanded', 'false');
  activeOmniboxIndex = -1;
  omniboxItemsCache = [];
}

function updateActiveOmniboxItem(index) {
  const list = $('#omniboxDropdown');
  const options = list ? $$('[data-omnibox-index]', list) : [];
  if (!options.length) return;
  activeOmniboxIndex = (index + options.length) % options.length;
  options.forEach((opt, optIdx) => opt.setAttribute('aria-selected', String(optIdx === activeOmniboxIndex)));
  options[activeOmniboxIndex].scrollIntoView({ block: 'nearest' });
}

function renderOmniboxOptions(rawInput, remoteData = null, { zeroQuery = false, loading = false } = {}) {
  const list = $('#omniboxDropdown');
  if (!list) return;
  const trimmed = String(rawInput || '').trim();
  const prefixed = parseOmniboxEnginePrefix(trimmed);
  const highlight = prefixed ? prefixed.term : (trimmed.startsWith('>') ? trimmed.slice(1).trim() : trimmed);
  const items = buildOmniboxItems(trimmed, remoteData, { zeroQuery });
  omniboxItemsCache = items;
  activeOmniboxIndex = -1;
  renderOmniboxList(list, address, items, zeroQuery ? '' : highlight, { surface: 'address', includeShell: true, loading });
}

async function loadOmniboxRemoteSuggestions(rawInput) {
  const trimmed = String(rawInput || '').trim();
  const prefixed = parseOmniboxEnginePrefix(trimmed);
  const query = prefixed ? prefixed.term : trimmed;
  if (query.length < 1 || trimmed.startsWith('>') || (trimmed.startsWith('@') && !prefixed?.term) || looksLikeDirectUrl(query)) {
    return;
  }
  omniboxController?.abort();
  const controller = new AbortController();
  omniboxController = controller;
  try {
    const bundle = await fetchOmniboxRemoteBundle(query, prefixed?.engine?.id || '', controller.signal);
    if (controller !== omniboxController || address.value.trim() !== trimmed) return;
    renderOmniboxOptions(trimmed, bundle, { loading: false });
  } catch {
    if (controller === omniboxController && address.value.trim() === trimmed) {
      renderOmniboxOptions(trimmed, null, { loading: false });
    }
  }
}

function scheduleOmniboxSuggestions(rawValue, { onFocus = false } = {}) {
  clearTimeout(omniboxTimer);
  omniboxController?.abort();
  syncOmniboxInputDecorations(rawValue);
  const trimmed = String(rawValue || '').trim();
  if (onFocus && (!trimmed || trimmed === (activeTab()?.url || ''))) {
    renderOmniboxOptions('', null, { zeroQuery: true });
    return;
  }
  if (!trimmed) {
    renderOmniboxOptions('', null, { zeroQuery: true });
    return;
  }
  const prefixed = parseOmniboxEnginePrefix(trimmed);
  const query = prefixed ? prefixed.term : trimmed;
  const shouldFetch = query.length >= 1 && !trimmed.startsWith('>') && !(trimmed.startsWith('@') && !prefixed?.term) && !looksLikeDirectUrl(query);
  const providerId = prefixed?.engine?.id || state.settings.searchEngine || 'duckduckgo';
  const cached = shouldFetch ? omniboxRemoteCache.get(`${providerId}:${query.toLocaleLowerCase('es')}`) : null;
  if (cached && (Date.now() - cached.ts) < OMNIBOX_CACHE_TTL_MS) {
    renderOmniboxOptions(trimmed, cached.bundle, { loading: false });
    return;
  }
  renderOmniboxOptions(trimmed, null, { loading: shouldFetch });
  if (shouldFetch) {
    omniboxTimer = setTimeout(() => loadOmniboxRemoteSuggestions(trimmed), 130);
  }
}

function closeSearchSuggestions() {
  clearTimeout(searchSuggestionTimer);
  searchSuggestionController?.abort();
  searchSuggestionController = null;
  const list = $('#searchSuggestions');
  list.replaceChildren();
  list.hidden = true;
  $('#search').setAttribute('aria-expanded', 'false');
  activeSearchSuggestion = -1;
  searchItemsCache = [];
}

function updateActiveSearchSuggestion(index) {
  const items = $$('[data-omnibox-index]', $('#searchSuggestions'));
  if (!items.length) return;
  activeSearchSuggestion = (index + items.length) % items.length;
  items.forEach((item, itemIndex) => item.setAttribute('aria-selected', String(itemIndex === activeSearchSuggestion)));
  items[activeSearchSuggestion].scrollIntoView({ block: 'nearest' });
}

function renderSearchSuggestionOptions(query, remoteData = null, { zeroQuery = false, loading = false } = {}) {
  const list = $('#searchSuggestions');
  const trimmed = String(query || '').trim();
  const prefixed = parseOmniboxEnginePrefix(trimmed);
  const highlight = prefixed ? prefixed.term : (trimmed.startsWith('>') ? trimmed.slice(1).trim() : trimmed);
  const items = buildOmniboxItems(trimmed, remoteData, { zeroQuery });
  searchItemsCache = items;
  activeSearchSuggestion = -1;
  renderOmniboxList(list, $('#search'), items, zeroQuery ? '' : highlight, { surface: 'search', includeShell: false, loading });
}

async function loadSearchSuggestions(rawQuery) {
  const trimmed = String(rawQuery || '').trim();
  const prefixed = parseOmniboxEnginePrefix(trimmed);
  const query = prefixed ? prefixed.term : trimmed;
  if (query.length < 1 || trimmed.startsWith('>') || (trimmed.startsWith('@') && !prefixed?.term) || looksLikeDirectUrl(query)) {
    return;
  }
  searchSuggestionController?.abort();
  const controller = new AbortController();
  searchSuggestionController = controller;
  try {
    const bundle = await fetchOmniboxRemoteBundle(query, prefixed?.engine?.id || '', controller.signal);
    if (controller !== searchSuggestionController || $('#search').value.trim() !== trimmed) return;
    renderSearchSuggestionOptions(trimmed, bundle, { loading: false });
  } catch {
    // Keep local Omnibox suggestions visible if autocomplete is unreachable.
  }
}

function scheduleSearchSuggestions(query, { onFocus = false } = {}) {
  clearTimeout(searchSuggestionTimer);
  searchSuggestionController?.abort();
  const trimmed = String(query || '').trim();
  if (!trimmed) {
    if (onFocus && (state.searchHistory.length || state.shortcuts.length)) {
      renderSearchSuggestionOptions('', null, { zeroQuery: true });
    } else {
      closeSearchSuggestions();
    }
    return;
  }
  const prefixed = parseOmniboxEnginePrefix(trimmed);
  const q = prefixed ? prefixed.term : trimmed;
  const shouldFetch = q.length >= 1 && !trimmed.startsWith('>') && !(trimmed.startsWith('@') && !prefixed?.term) && !looksLikeDirectUrl(q);
  const providerId = prefixed?.engine?.id || state.settings.searchEngine || 'duckduckgo';
  const cached = shouldFetch ? omniboxRemoteCache.get(`${providerId}:${q.toLocaleLowerCase('es')}`) : null;
  if (cached && (Date.now() - cached.ts) < OMNIBOX_CACHE_TTL_MS) {
    renderSearchSuggestionOptions(trimmed, cached.bundle, { loading: false });
    return;
  }
  renderSearchSuggestionOptions(trimmed, null, { loading: shouldFetch });
  if (shouldFetch) {
    searchSuggestionTimer = setTimeout(() => loadSearchSuggestions(trimmed), 130);
  }
}

function saveHomepageSettings() {
  try {
    localStorage.setItem('fennecHomepage', JSON.stringify(state.homepage));
  } catch {
    toast('No hay espacio disponible para guardar los ajustes de la página de inicio.');
    return;
  }
  applyHomepageAppearance();
  renderHomeWidgets();
}

function applyHomepageAppearance() {
  startPage.style.setProperty('--home-background-color', state.homepage.backgroundColor);
  if (state.homepage.backgroundImage) {
    startPage.dataset.homeImage = 'true';
    startPage.style.setProperty('--home-background-image', `url("${state.homepage.backgroundImage}")`);
  } else {
    delete startPage.dataset.homeImage;
    startPage.style.removeProperty('--home-background-image');
  }
  $('#homeBackgroundColor').value = state.homepage.backgroundColor;
  $('#homeClockEnabled').checked = state.homepage.showClock;
  $('#homeWeatherEnabled').checked = state.homepage.showWeather;
  $('#homeNewsEnabled').checked = state.homepage.showNews;
  $('#homeWeatherCity').value = state.homepage.weatherCity;
  $('#homeNewsFeed').value = state.homepage.newsFeed;
}

function makeHomeWidget(icon, title, className = '') {
  const card = document.createElement('article');
  card.className = `home-widget${className ? ` ${className}` : ''}`;
  const head = document.createElement('div');
  head.className = 'home-widget-head';
  const label = document.createElement('div');
  label.className = 'home-widget-label';
  const mark = document.createElement('span');
  mark.className = 'home-widget-icon';
  mark.setAttribute('aria-hidden', 'true');
  if (icon instanceof Node) {
    mark.append(icon);
  } else if (icon === 'clock') {
    mark.append(createSvgIcon([
      { tag: 'circle', cx: '12', cy: '12', r: '9' },
      { tag: 'polyline', points: '12 6 12 12 16 14' }
    ]));
  } else if (icon === 'weather') {
    mark.append(createSvgIcon('M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z'));
  } else if (icon === 'news') {
    mark.append(createSvgIcon('M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2M18 14h-8M15 18h-5M10 6h8v4h-8z'));
  } else {
    mark.textContent = String(icon);
  }
  const heading = document.createElement('h3');
  heading.textContent = title;
  label.append(mark, heading);
  head.append(label);
  card.append(head);
  return { card, head };
}

function refreshHomeWidgetButton(head, widget) {
  const button = document.createElement('button');
  button.className = 'home-widget-refresh';
  button.type = 'button';
  button.dataset.refreshHomeWidget = widget;
  button.setAttribute('aria-label', 'Actualizar widget');
  button.title = 'Actualizar';
  button.append(createSvgIcon('M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4'));
  head.append(button);
}

function renderHomeWidgets() {
  const container = $('#homeWidgets');
  container.replaceChildren();
  $('#homeWidgetsSection').hidden = false;
  if (homepageClockTimer) clearInterval(homepageClockTimer);

  const widgets = [];
  if (state.homepage.showClock) {
    const { card } = makeHomeWidget('clock', t('widget.clock'), 'home-clock-widget');
    const time = document.createElement('strong');
    time.className = 'home-clock-time';
    const date = document.createElement('span');
    date.className = 'home-clock-date';
    const update = () => {
      const now = new Date();
      const loc = getCurrentLocaleTag();
      time.textContent = new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit' }).format(now);
      date.textContent = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
    };
    update();
    card.append(time, date);
    widgets.push(card);
    homepageClockTimer = setInterval(update, 30000);
  }

  if (state.homepage.showWeather) {
    const { card, head } = makeHomeWidget('weather', t('widget.weather'), 'home-weather-widget');
    refreshHomeWidgetButton(head, 'weather');
    const body = document.createElement('div');
    body.className = 'home-widget-body';
    body.textContent = t('widget.weatherLoading');
    card.append(body);
    widgets.push(card);
    loadHomepageWeather(body, state.homepage.weatherCity);
  }

  if (state.homepage.showNews) {
    const { card, head } = makeHomeWidget('news', t('widget.news'), 'home-news-widget');
    refreshHomeWidgetButton(head, 'news');
    const body = document.createElement('div');
    body.className = 'home-widget-body home-news-list';
    body.textContent = t('widget.newsLoading');
    card.append(body);
    widgets.push(card);
    loadHomepageNews(body, state.homepage.newsFeed);
  }

  if (!widgets.length) {
    const empty = document.createElement('div');
    empty.className = 'home-widgets-empty';
    empty.textContent = t('widget.empty');
    widgets.push(empty);
  }
  container.append(...widgets);
}

function weatherDescription(code) {
  const lang = ['es', 'en', 'fr', 'pt'].includes(state.settings.language) ? state.settings.language : 'es';
  const labels = {
    es: ['Despejado', 'Parcialmente nuboso', 'Niebla', 'Llovizna', 'Lluvia', 'Nieve', 'Chubascos', 'Nieve intensa', 'Tormenta'],
    en: ['Clear', 'Partly cloudy', 'Fog', 'Drizzle', 'Rain', 'Snow', 'Showers', 'Heavy snow', 'Thunderstorm'],
    fr: ['Dégagé', 'Partiellement nuageux', 'Brouillard', 'Bruine', 'Pluie', 'Neige', 'Averses', 'Neige forte', 'Orage'],
    pt: ['Céu limpo', 'Parcialmente nublado', 'Nevoeiro', 'Chuvisco', 'Chuva', 'Neve', 'Aguaceiros', 'Neve intensa', 'Trovoada']
  }[lang];
  if (code === 0) return labels[0];
  if (code <= 3) return labels[1];
  if (code <= 48) return labels[2];
  if (code <= 57) return labels[3];
  if (code <= 67) return labels[4];
  if (code <= 77) return labels[5];
  if (code <= 82) return labels[6];
  if (code <= 86) return labels[7];
  return labels[8];
}

async function loadHomepageWeather(target, city, force = false) {
  const place = String(city || '').trim();
  if (!place) { target.textContent = 'Escribe una ciudad en Configuración.'; return; }
  try {
    let data = !force && homepageWeatherCache?.place === place && Date.now() - homepageWeatherCache.savedAt < 15 * 60 * 1000 ? homepageWeatherCache.data : null;
    if (!data) {
      const searchUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
      searchUrl.search = new URLSearchParams({ name: place, count: '1', language: state.settings.language || 'es', format: 'json' });
      const geocoding = await fetch(searchUrl);
      if (!geocoding.ok) throw new Error('No se pudo buscar esa ciudad.');
      const location = (await geocoding.json()).results?.[0];
      if (!location) throw new Error('No se encontró esa ciudad.');
      const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
      forecastUrl.search = new URLSearchParams({ latitude: String(location.latitude), longitude: String(location.longitude), current: 'temperature_2m,weather_code,wind_speed_10m', timezone: 'auto' });
      const response = await fetch(forecastUrl);
      if (!response.ok) throw new Error('El servicio del tiempo no responde.');
      const forecast = await response.json();
      data = { place: location.name, country: location.country || '', current: forecast.current };
      homepageWeatherCache = { place, data, savedAt: Date.now() };
    }
    if (!target.isConnected) return;
    const current = data.current;
    target.replaceChildren();
    const temp = document.createElement('strong');
    temp.className = 'home-weather-temp';
    temp.textContent = `${Math.round(current.temperature_2m)}°`;
    const details = document.createElement('div');
    details.className = 'home-weather-details';
    const condition = document.createElement('span');
    condition.textContent = weatherDescription(Number(current.weather_code));
    const locationLabel = document.createElement('small');
    locationLabel.textContent = `${data.place}${data.country ? `, ${data.country}` : ''} · ${t('widget.wind')} ${Math.round(current.wind_speed_10m)} km/h`;
    const attribution = document.createElement('a');
    attribution.href = 'https://open-meteo.com/';
    attribution.target = '_blank';
    attribution.rel = 'noreferrer';
    attribution.textContent = 'Open-Meteo';
    details.append(condition, locationLabel, attribution);
    target.append(temp, details);
  } catch (error) {
    if (target.isConnected) target.textContent = error.message || 'No se pudo cargar el tiempo.';
  }
}

async function loadHomepageNews(target, feed, force = false) {
  try {
    let items = !force && homepageNewsCache?.feed === feed && Date.now() - homepageNewsCache.savedAt < 15 * 60 * 1000 ? homepageNewsCache.items : null;
    if (!items) {
      const endpoint = new URL('https://api.rss2json.com/v1/api.json');
      endpoint.searchParams.set('rss_url', feed);
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('No se pudieron descargar las noticias.');
      const result = await response.json();
      if (result.status !== 'ok' || !Array.isArray(result.items)) throw new Error('El canal RSS no se pudo leer.');
      items = result.items.slice(0, 5).map(item => ({ title: String(item.title || '').slice(0, 180), link: String(item.link || ''), date: String(item.pubDate || '') }));
      homepageNewsCache = { feed, items, savedAt: Date.now() };
    }
    if (!target.isConnected) return;
    target.replaceChildren();
    const validItems = items.filter(item => {
      try { return ['https:', 'http:'].includes(new URL(item.link).protocol); } catch { return false; }
    });
    if (!validItems.length) { target.textContent = 'Este canal no tiene titulares disponibles.'; return; }
    validItems.forEach(item => {
      const link = new URL(item.link);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'home-news-item';
      button.dataset.homeNewsUrl = link.href;
      const title = document.createElement('span');
      title.textContent = item.title || link.hostname;
      button.append(title);
      target.append(button);
    });
  } catch (error) {
    if (target.isConnected) target.textContent = error.message || 'No se pudieron cargar las noticias.';
  }
}

function applySettings() {
  const validLang = ['es', 'en', 'fr', 'pt'].includes(state.settings.language) ? state.settings.language : 'es';
  state.settings.language = validLang;
  applyLanguage(validLang);
  document.body.dataset.density = state.settings.compact ? 'compact' : 'comfortable';
  document.body.dataset.reduceMotion = state.settings.reduceMotion ? 'true' : 'false';
  const validTabsPositions = ['top', 'bottom'];
  state.settings.tabsPosition = validTabsPositions.includes(state.settings.tabsPosition) ? state.settings.tabsPosition : 'top';
  document.body.dataset.tabsPosition = state.settings.tabsPosition;
  if ($('#tabsPosition')) $('#tabsPosition').value = state.settings.tabsPosition;
  if ($('#tabsPositionSettings')) $('#tabsPositionSettings').value = state.settings.tabsPosition;
  state.settings.designStyle = ['default', 'material-you'].includes(state.settings.designStyle) ? state.settings.designStyle : 'default';
  document.body.dataset.design = state.settings.designStyle;
  if ($('#designStyle')) $('#designStyle').value = state.settings.designStyle;
  applyFontPreset(state.settings.fontPreset);
  if ($('#uiLanguage')) $('#uiLanguage').value = validLang;
  applyHomepageAppearance();
  const search = $('#search');
  const engineNames = { duckduckgo: 'DuckDuckGo', google: 'Google', bing: 'Bing' };
  const engine = engineNames[state.settings.searchEngine] || 'DuckDuckGo';
  search.placeholder = t('home.searchPlaceholder').replace('{engine}', engine);
  $('#homeVersion').textContent = `v${APP_VERSION} · ${APP_CODENAME}`;
  $('#searchEngine').value = state.settings.searchEngine;
  $('#cursorPreset').value = state.settings.cursorPreset;
  if (state.settings.updateChannel === 'mountain') state.settings.updateChannel = 'star';
  state.settings.updateChannel = ['star', 'beta'].includes(state.settings.updateChannel) ? state.settings.updateChannel : BUILD_UPDATE_CHANNEL;
  if ($('#updateChannelSelect')) $('#updateChannelSelect').value = state.settings.updateChannel;
  $('#pageZoom').value = String(state.settings.pageZoom || 100);
  $('#blockAds').checked = Boolean(state.settings.blockAds);
  $('#blockTrackers').checked = Boolean(state.settings.blockTrackers);
  $('#blockPopups').checked = Boolean(state.settings.blockPopups);
  $('#accentPicker').value = state.accent;
  $('#companionExtensionId').value = state.settings.companionExtensionId || '';
  $('#compactMode').checked = state.settings.compact;
  $('#reduceMotion').checked = state.settings.reduceMotion;
  $('#restoreSession').checked = state.settings.restoreSession;
  $('#showHomeAtStartup').checked = state.settings.showHomeAtStartup;
  $('#searchInNewTab').checked = state.settings.searchInNewTab;
  if ($('#openUnsupportedInChrome')) $('#openUnsupportedInChrome').checked = Boolean(state.settings.openUnsupportedInChrome);
  $('#searchForm').hidden = !state.settings.showStartSearch;
  $('#shortcutsSection').hidden = !state.settings.showShortcuts;
  $('#bookmark').hidden = !state.settings.showBookmarkButton;
  $('.site-lock').hidden = !state.settings.showAddressLock;
  $('#historyMenuItem').hidden = !state.settings.rememberHistory;
  $('#favoritesSection').hidden = !state.settings.showFavorites || !state.shortcuts.some(item => item.favorite);
  try {
    if (typeof applyTaskbarCustomization === 'function') applyTaskbarCustomization();
  } catch (err) {
    console.error('Error aplicando personalización de barra de tareas:', err);
  }
}

function persistSettings() {
  localStorage.setItem('settings', JSON.stringify(state.settings));
}

function saveSettings() {
  persistSettings();
  applySettings();
}

function applyFontPreset(preset = state.settings.fontPreset) {
  const valid = Object.hasOwn(FONT_PRESETS, preset) ? preset : 'google-sans';
  state.settings.fontPreset = valid;
  const info = FONT_PRESETS[valid];
  document.documentElement.dataset.font = valid;
  document.body.dataset.font = valid;
  document.documentElement.style.setProperty('--fennec-font', info.stack);
  if ($('#fontPreset')) $('#fontPreset').value = valid;
  if ($('#fontPresetSettings')) $('#fontPresetSettings').value = valid;
  const preview = $('#fontPreviewSample');
  if (preview) {
    preview.textContent = `Vista previa activa: Fennec usa ${info.label} en pestañas, barras y menús.`;
  }
}

function setFontPreset(preset, notify = true) {
  applyFontPreset(preset);
  persistSettings();
  if (notify) {
    const info = FONT_PRESETS[state.settings.fontPreset] || FONT_PRESETS['google-sans'];
    toast(`Tipografía cambiada a ${info.label}.`);
  }
}

function setTabsPosition(pos, notify = true) {
  const valid = ['top', 'bottom'];
  state.settings.tabsPosition = valid.includes(pos) ? pos : 'top';
  document.body.dataset.tabsPosition = state.settings.tabsPosition;
  if ($('#tabsPosition')) $('#tabsPosition').value = state.settings.tabsPosition;
  if ($('#tabsPositionSettings')) $('#tabsPositionSettings').value = state.settings.tabsPosition;
  if ($('#tbTabsPosition')) $('#tbTabsPosition').value = state.settings.tabsPosition;
  persistSettings();
  if (notify) {
    const labels = { top: 'arriba', bottom: 'abajo' };
    toast(`Pestañas colocadas ${labels[state.settings.tabsPosition] || 'arriba'}.`);
  }
}

function setPageZoom(value, notify = false) {
  const availableZooms = [75, 90, 100, 110, 125, 150];
  const zoom = availableZooms.includes(Number(value)) ? Number(value) : 100;
  state.settings.pageZoom = zoom;
  saveSettings();
  state.tabs.forEach(tab => {
    if (tab.url && !internalPageKey(tab.url)) applyPageZoom(tab.frame);
  });
  if (notify) toast(`Zoom de página: ${zoom}%.`);
}

async function clearBrowsingData() {
  const accepted = window.confirm('Se borrarán el historial de Fennec y los datos de los sitios, incluidas las cookies. Es posible que se cierre tu sesión en páginas web. Los marcadores y las preferencias de Fennec se conservarán.');
  if (!accepted) return;

  state.history = [];
  localStorage.setItem('history', JSON.stringify(state.history));
  renderHistory();

  const frame = state.tabs.find(tab => typeof tab.frame?.clearData === 'function')?.frame;
  if (!frame) {
    toast('Historial borrado. Este ChromeOS no permite borrar los datos de los sitios desde Fennec.');
    return;
  }
  try {
    await frame.clearData({}, {
      cache: true,
      cookies: true,
      fileSystems: true,
      indexedDB: true,
      localStorage: true,
      persistentCookies: true,
      sessionCookies: true
    });
    toast('Historial y datos de navegación borrados.');
  } catch {
    toast('Historial borrado. ChromeOS no permitió borrar los datos de los sitios.');
  }
}

function renderAboutPage() {
  const root = $('#aboutDetails');
  if (!root) return;
  root.replaceChildren();
  const userAgent = navigator.userAgent || 'No disponible';
  const chromium = userAgent.match(/(?:Chrome|Chromium)\/([\d.]+)/)?.[1] || 'Versión no expuesta';
  const controlledFrame = typeof document.createElement('controlledframe').reload === 'function';
  const channelCfg = getUpdateChannelConfig();
  const targetCfg = getUpdateChannelConfig(updateState.latestChannel || channelCfg.id);
  const updateSummary = updateState.updateAvailable
    ? `Nueva versión v${updateState.latestVersion} (${targetCfg.label}) disponible`
    : (updateState.checked ? `Actualizado en ${channelCfg.label} (v${APP_VERSION})` : `v${APP_VERSION} · Rama ${channelCfg.fullLabel}`);
  const rows = [
    ['Fennec', `${APP_VERSION} ("${APP_CODENAME}")`, `Rama de esta compilación: ${getUpdateChannelConfig(BUILD_UPDATE_CHANNEL).fullLabel}.`],
    ['Actualizaciones', updateSummary, `Rama activa: ${channelCfg.fullLabel} · Fuente: ${channelCfg.manifestUrl}`],
    ['Fendev', FENDEV_VERSION, 'Versión de las páginas internas y sus herramientas.'],
    ['Chromium', chromium, 'Motor usado por el entorno de ChromeOS.'],
    ['Navegación integrada', controlledFrame ? 'Controlled Frame disponible' : 'Controlled Frame no disponible', 'Permite cargar sitios dentro de las pestañas de Fennec.'],
    ['Protección web', 'Anuncios y rastreadores conocidos', 'Bloqueo de solicitudes a dominios seleccionados; la disponibilidad depende de WebRequest en Controlled Frame.'],
    ['Configuración', 'Menú de Fennec', 'Buscador, zoom, ventanas emergentes, interfaz y privacidad.'],
    ['Chat', 'WebRTC directo', 'Admite códigos de invitación; esta IWA no puede anunciarse ni descubrir usuarios por Bluetooth.'],
    ['Paquetes y extensiones', '.fcx, .fct y Catálogo Fennec', 'Extensiones declarativas con bloqueo, CSS propio, limpieza de rastreo, permisos por sitio y resumen local.'],
    ['Datos de sitios', 'persist:fennec-iwa', 'Partición persistente compartida por las pestañas de Fennec.'],
    ['Origen de esta IWA', location.origin, 'Identificador de origen del bundle instalado.'],
    ['Visor de archivos', 'Imágenes, SVG, PDF, vídeo, audio y texto', 'Los archivos se abren localmente y el código HTML se muestra como texto.'],
    ['Páginas Fendev', Object.values(INTERNAL_PAGE_URLS).filter(u => u !== 'fendev://missingno').join(' · '), 'Escribe una dirección interna en la barra de Fennec.'],
    ['User agent', userAgent, 'Identificación que entrega el entorno de Chromium.']
  ];
  rows.forEach(([label, value, description], index) => {
    const row = document.createElement('div');
    row.className = 'about-row';
    const name = document.createElement('b');
    name.textContent = label;
    const detail = document.createElement('span');
    detail.textContent = value;
    const note = document.createElement('small');
    note.textContent = description;
    row.append(name, detail, note);
    if (index === 1) {
      const actions = document.createElement('div');
      actions.className = 'update-actions-row';
      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'secondary-button';
      checkBtn.textContent = updateState.checking ? 'Comprobando…' : 'Buscar actualizaciones';
      checkBtn.addEventListener('click', () => checkForUpdates({ manual: true }));
      const toggleBranchBtn = document.createElement('button');
      toggleBranchBtn.type = 'button';
      toggleBranchBtn.className = 'secondary-button';
      const nextBranch = channelCfg.id === 'beta' ? 'star' : 'beta';
      toggleBranchBtn.textContent = `Cambiar a rama ${getUpdateChannelConfig(nextBranch).label}`;
      toggleBranchBtn.addEventListener('click', () => {
        setUpdateChannel(nextBranch);
      });
      actions.append(checkBtn, toggleBranchBtn);
      if (updateState.updateAvailable) {
        const dlBtn = document.createElement('button');
        dlBtn.type = 'button';
        dlBtn.className = 'primary-button';
        dlBtn.textContent = `Descargar v${updateState.latestVersion} (${targetCfg.label})`;
        dlBtn.addEventListener('click', downloadAvailableUpdate);
        actions.append(dlBtn);
      }
      row.append(actions);
    }
    root.append(row);
  });
}

async function loadReadme(force = false) {
  const output = $('#readmeText');
  const status = $('#readmeStatus');
  if (!output) return;
  if ($('#loadDevGuide').dataset.showingGuide === 'true') {
    $('#loadDevGuide').textContent = 'Ver guía de extensiones y temas (.fcx/.fct)';
    delete $('#loadDevGuide').dataset.showingGuide;
  }
  if (force) {
    readmeLoadPromise = null;
    readmeContent = '';
    $('#loadDevGuide').textContent = 'Ver guía de extensiones y temas (.fcx/.fct)';
    delete $('#loadDevGuide').dataset.showingGuide;
  }
  if (!readmeLoadPromise) {
    status.textContent = 'Cargando README.md…';
    readmeLoadPromise = fetch('/README.md', { cache: 'no-store' }).then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    }).then(content => {
      readmeContent = content;
      return content;
    }).catch(() => {
      output.textContent = 'No se pudo cargar README.md desde este bundle.';
      status.textContent = 'El archivo README.md no está disponible.';
      readmeLoadPromise = null;
      return '';
    });
  }
  await readmeLoadPromise;
  if (readmeContent) {
    output.textContent = readmeContent;
    status.textContent = `${readmeContent.length.toLocaleString('es-ES')} caracteres del README.md completo.`;
  }
}

async function loadReadmeDevGuide() {
  const output = $('#readmeText');
  const status = $('#readmeStatus');
  status.textContent = 'Cargando READMEIFDEV.md…';
  try {
    const response = await fetch('/READMEIFDEV.md', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const content = await response.text();
    output.textContent = content;
    status.textContent = `${content.length.toLocaleString('es-ES')} caracteres de READMEIFDEV.md.`;
    $('#loadDevGuide').textContent = 'Volver a README.md';
    $('#loadDevGuide').dataset.showingGuide = 'true';
  } catch {
    status.textContent = 'READMEIFDEV.md no está disponible en este bundle.';
  }
}

function setChatStatus(message) {
  $('#chatStatus').textContent = message;
}

function isChatPeerOpen(peer) {
  return Boolean(peer && (peer.tcpOpen === true || peer.channel?.readyState === 'open'));
}

function renderChatPeers() {
  const root = $('#chatPeerList');
  if (!root) return;
  root.replaceChildren();
  const countBadge = $('#chatPeerCountBadge');
  if (countBadge) countBadge.textContent = String(chatConnections.size);
  const composer = $('#chatComposer');
  if (composer) composer.hidden = false;
  if (!chatConnections.size) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = 'Todavía no hay conexiones activas.';
    root.append(empty);
    return;
  }
  chatConnections.forEach(peer => {
    const row = document.createElement('div');
    row.className = 'chat-peer';
    const info = document.createElement('span');
    const name = document.createElement('b');
    name.textContent = peer.name || 'Persona Fennec';
    const proto = document.createElement('span');
    proto.className = 'chat-proto-tag';
    proto.textContent = peer.transport === 'tcp'
      ? `TCP${typeof peer.rttMs === 'number' ? ` · ${peer.rttMs} ms` : ''}`
      : 'WebRTC';
    name.append(proto);
    const status = document.createElement('small');
    status.textContent = peer.status || 'Esperando conexión';
    info.append(name, status);
    const disconnect = document.createElement('button');
    disconnect.type = 'button';
    disconnect.dataset.chatDisconnect = peer.id;
    disconnect.textContent = 'Desconectar';
    row.append(info, disconnect);
    root.append(row);
  });
}

function isSafeChatMediaUrl(rawUrl, kind = '') {
  const url = String(rawUrl || '').trim();
  if (!url) return false;
  if (url.startsWith('blob:')) return true;
  if (/^data:image\/(?:png|jpeg|jpg|webp|gif|avif);base64,[a-z0-9+/=]+$/i.test(url)) {
    return kind !== 'video';
  }
  if (/^data:video\/(?:mp4|webm|ogg|quicktime);base64,[a-z0-9+/=]+$/i.test(url)) {
    return kind === 'video' || !kind;
  }
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:') return true;
    if (parsed.protocol === 'http:' && /^(127\.0\.0\.1|localhost)$/i.test(parsed.hostname)) return true;
  } catch {}
  return false;
}

function sanitizeChatRoomName(rawRoom) {
  const cleaned = String(rawRoom || 'general').toLowerCase().trim().replace(/^#/, '').replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
  return cleaned || 'general';
}

function getChatRoomLabel(roomKey) {
  const key = sanitizeChatRoomName(roomKey);
  if (typeof findFennecChannelByRoom === 'function') {
    const found = findFennecChannelByRoom(key);
    if (found?.channel?.name) return `#${found.channel.name}`;
  }
  return `#${key}`;
}

function sanitizeChatAttachments(rawAttachments) {
  if (!Array.isArray(rawAttachments)) return [];
  const safe = [];
  for (const item of rawAttachments.slice(0, 4)) {
    if (!item || typeof item !== 'object') continue;
    const kind = item.kind === 'video' ? 'video' : (item.kind === 'image' ? 'image' : '');
    if (!kind || !isSafeChatMediaUrl(item.url, kind)) continue;
    safe.push({
      id: typeof item.id === 'string' && item.id ? item.id.slice(0, 64) : crypto.randomUUID(),
      kind,
      name: String(item.name || (kind === 'video' ? 'video.mp4' : 'imagen.png')).slice(0, 120),
      mime: String(item.mime || (kind === 'video' ? 'video/mp4' : 'image/png')).slice(0, 80),
      size: Number(item.size) > 0 ? Number(item.size) : 0,
      url: String(item.url).trim()
    });
  }
  return safe;
}

function renderChatEmptyState(roomName) {
  const box = document.createElement('div');
  box.className = 'chat-empty-state chat-empty';
  const title = document.createElement('strong');
  title.textContent = `¡Bienvenido a ${getChatRoomLabel(roomName)}!`;
  const desc = document.createElement('p');
  const found = typeof findFennecChannelByRoom === 'function' ? findFennecChannelByRoom(roomName) : null;
  desc.textContent = found?.channel?.topic
    ? `${found.channel.topic} · Este es el principio del canal.`
    : 'Este es el principio del canal. Escribe un mensaje o arrastra una imagen o un vídeo aquí.';
  box.append(title, desc);
  return box;
}

function buildChatMessageNode(message) {
  const devosMe = typeof getCurrentDevosIdentity === 'function' ? getCurrentDevosIdentity() : null;
  const isOwn = Boolean(message.local || (devosMe && message.userId && message.userId === devosMe.id));
  const row = document.createElement('article');
  row.className = `chat-message${isOwn ? ' own' : ''}`;
  if (message.id) row.dataset.chatMsgId = message.id;

  const avatar = typeof createDevosAvatarNode === 'function'
    ? createDevosAvatarNode({
      name: message.name || 'Persona Fennec',
      avatarUrl: isSafeChatMediaUrl(message.avatarUrl, 'image') ? message.avatarUrl : '',
      avatarColor: message.avatarColor || '#6b5ce7',
      sizeClass: 'chat-avatar-msg'
    })
    : (() => {
      const span = document.createElement('span');
      span.className = 'chat-avatar chat-avatar-msg';
      span.textContent = (String(message.name || 'F').trim()[0] || 'F').toUpperCase();
      return span;
    })();

  const content = document.createElement('div');
  content.className = 'chat-message-content';

  const meta = document.createElement('div');
  meta.className = 'chat-message-meta';

  const authorWrap = document.createElement('div');
  authorWrap.className = 'chat-message-author';
  const name = document.createElement('b');
  name.textContent = message.name || 'Persona Fennec';
  authorWrap.append(name);

  if (message.handle) {
    const handle = document.createElement('span');
    handle.className = 'chat-message-handle';
    handle.textContent = `@${String(message.handle).replace(/^@+/, '').slice(0, 28)}`;
    authorWrap.append(handle);
  }
  const providerBadges = {
    auth0: ['Auth0 · Devos', ' verified'],
    fennec: ['Cuenta Fennec', ' verified'],
    guest: ['Invitado', ''],
    'devos-local': ['Devos', '']
  };
  if (providerBadges[message.authProvider]) {
    const [label, extra] = providerBadges[message.authProvider];
    const badge = document.createElement('span');
    badge.className = `chat-devos-tag${extra}`;
    badge.textContent = label;
    authorWrap.append(badge);
  }
  const transportLabels = { supabase: 'Supabase', tcp: 'TCP LAN', webrtc: 'WebRTC', local: 'Vista local' };
  if (message.transport && transportLabels[message.transport]) {
    const tBadge = document.createElement('span');
    tBadge.className = 'chat-proto-tag';
    tBadge.textContent = transportLabels[message.transport];
    authorWrap.append(tBadge);
  }

  const right = document.createElement('div');
  right.className = 'chat-message-right';
  const time = document.createElement('time');
  time.textContent = new Date(message.sentAt || Date.now()).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  right.append(time);

  if (isOwn && message.transport === 'supabase' && message.dbId && typeof deleteSupabaseChatMessage === 'function') {
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'chat-msg-delete-btn';
    delBtn.title = 'Eliminar mensaje en Supabase';
    delBtn.setAttribute('aria-label', 'Eliminar mensaje');
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => deleteSupabaseChatMessage(message.dbId, message.id));
    right.append(delBtn);
  }

  meta.append(authorWrap, right);
  content.append(meta);

  const cleanText = String(message.text || '').slice(0, 2000).trim();
  if (cleanText) {
    const body = document.createElement('p');
    body.textContent = cleanText;
    content.append(body);
  }

  const attachments = sanitizeChatAttachments(message.attachments);
  if (attachments.length) {
    const grid = document.createElement('div');
    grid.className = 'chat-media-grid';
    attachments.forEach(att => {
      const card = document.createElement('div');
      card.className = 'chat-media-item';
      if (att.kind === 'image') {
        const imgBtn = document.createElement('button');
        imgBtn.type = 'button';
        imgBtn.className = 'chat-media-img-btn';
        imgBtn.title = `Ampliar ${att.name}`;
        const img = document.createElement('img');
        img.className = 'chat-media-image';
        img.loading = 'lazy';
        img.alt = att.name || 'Imagen compartida';
        img.src = att.url;
        imgBtn.append(img);
        imgBtn.addEventListener('click', () => {
          if (typeof openChatMediaLightbox === 'function') openChatMediaLightbox(att.url, att.name);
        });
        card.append(imgBtn);
      } else {
        const video = document.createElement('video');
        video.className = 'chat-media-video';
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.src = att.url;
        card.append(video);
      }
      const cap = document.createElement('div');
      cap.className = 'chat-media-caption';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = att.name;
      cap.append(titleSpan);
      if (att.size > 0) {
        const sizeSpan = document.createElement('small');
        sizeSpan.textContent = att.size >= 1048576
          ? `${(att.size / 1048576).toFixed(1)} MB`
          : `${Math.max(1, Math.round(att.size / 1024))} KB`;
        cap.append(sizeSpan);
      }
      card.append(cap);
      grid.append(card);
    });
    content.append(grid);
  }

  row.append(avatar, content);
  return row;
}

function renderActiveChatRoomMessages() {
  const root = $('#chatMessages');
  if (!root) return;
  const activeRoom = typeof fennecSupabaseState !== 'undefined' ? fennecSupabaseState.activeRoom : 'general';
  const list = typeof fennecSupabaseState !== 'undefined'
    ? (fennecSupabaseState.messagesByRoom.get(activeRoom) || [])
    : [];
  root.replaceChildren();
  if (!list.length) {
    root.append(renderChatEmptyState(activeRoom));
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach(item => frag.append(buildChatMessageNode(item)));
  root.append(frag);
  root.scrollTop = root.scrollHeight;
}

function addChatMessage(message, { local = false } = {}) {
  const activeRoom = typeof fennecSupabaseState !== 'undefined' ? fennecSupabaseState.activeRoom : 'general';
  const targetRoom = sanitizeChatRoomName(message.room || activeRoom);
  const normalized = {
    id: String(message.id || crypto.randomUUID()),
    dbId: message.dbId ? String(message.dbId) : '',
    room: targetRoom,
    userId: String(message.userId || ''),
    name: String(message.name || 'Persona Fennec').slice(0, 48),
    handle: String(message.handle || '').slice(0, 32),
    avatarColor: String(message.avatarColor || '#6b5ce7'),
    avatarUrl: isSafeChatMediaUrl(message.avatarUrl, 'image') ? String(message.avatarUrl) : '',
    authProvider: String(message.authProvider || 'devos-local'),
    transport: String(message.transport || (local ? 'local' : 'tcp')),
    text: String(message.text || '').slice(0, 2000),
    attachments: sanitizeChatAttachments(message.attachments),
    sentAt: message.sentAt || Date.now(),
    local: Boolean(local || message.local)
  };

  if (typeof fennecSupabaseState !== 'undefined') {
    const bucket = fennecSupabaseState.messagesByRoom.get(targetRoom) || [];
    const existingIdx = bucket.findIndex(m => m.id === normalized.id);
    if (existingIdx !== -1) {
      bucket[existingIdx] = normalized;
    } else {
      bucket.push(normalized);
      if (bucket.length > 200) bucket.splice(0, bucket.length - 200);
    }
    fennecSupabaseState.messagesByRoom.set(targetRoom, bucket);
  }

  if (targetRoom !== activeRoom) return;
  const root = $('#chatMessages');
  if (!root) return;
  root.querySelector('.chat-empty')?.remove();
  const existingEl = normalized.id
    ? [...root.children].find(el => el.dataset?.chatMsgId === normalized.id)
    : null;
  const node = buildChatMessageNode(normalized);
  if (existingEl) existingEl.replaceWith(node);
  else root.append(node);
  while (root.children.length > 200) root.firstElementChild.remove();
  root.scrollTop = root.scrollHeight;
}

function broadcastChatMessage(message, exceptId = '') {
  const payload = { type: 'chat-message', message };
  const packet = JSON.stringify(payload);
  chatConnections.forEach(peer => {
    if (peer.id === exceptId) return;
    if (peer.transport === 'tcp' && peer.tcpOpen && typeof peer.sendJson === 'function') {
      try { peer.sendJson(payload); } catch {}
    } else if (peer.channel?.readyState === 'open') {
      try { peer.channel.send(packet); } catch {}
    }
  });
}

function receiveChatMessage(sourceId, raw) {
  if (typeof raw !== 'string' || raw.length > 4500000) return;
  try {
    const packet = JSON.parse(raw);
    const message = packet?.message;
    const hasText = typeof message?.text === 'string' && message.text.trim().length > 0;
    const hasMedia = Array.isArray(message?.attachments) && message.attachments.length > 0;
    if (packet?.type !== 'chat-message' || !message || typeof message.id !== 'string' || (!hasText && !hasMedia) || seenChatMessages.has(message.id)) return;
    seenChatMessages.add(message.id);
    if (seenChatMessages.size > 1000) seenChatMessages.delete(seenChatMessages.values().next().value);
    const sourcePeer = chatConnections.get(sourceId);
    addChatMessage({
      ...message,
      transport: message.transport || (sourcePeer?.transport === 'tcp' ? 'tcp' : 'webrtc')
    });
    broadcastChatMessage(message, sourceId);
  } catch {}
}

function registerChatPeer(peerId, connection, remoteName, channel = null) {
  const peer = {
    id: peerId, pc: connection, channel, name: remoteName || 'Persona Fennec',
    status: 'Esperando conexión'
  };
  chatConnections.set(peerId, peer);
  const attachChannel = dataChannel => {
    peer.channel = dataChannel;
    dataChannel.onopen = () => {
      peer.status = 'Conectado';
      setChatStatus(`Conectado con ${peer.name}. Puedes añadir más personas creando otras invitaciones.`);
      renderChatPeers();
    };
    dataChannel.onclose = () => {
      peer.status = 'Desconectado';
      renderChatPeers();
    };
    dataChannel.onmessage = event => receiveChatMessage(peerId, event.data);
    renderChatPeers();
  };
  if (channel) attachChannel(channel);
  else connection.ondatachannel = event => attachChannel(event.channel);
  connection.onconnectionstatechange = () => {
    const status = connection.connectionState || connection.iceConnectionState;
    if (status === 'connected') peer.status = 'Conectado';
    else if (['failed', 'disconnected', 'closed'].includes(status)) peer.status = 'Desconectado';
    renderChatPeers();
  };
  renderChatPeers();
  return peer;
}

function waitForIceGathering(connection) {
  return new Promise(resolve => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timeout);
      connection.removeEventListener('icegatheringstatechange', check);
      resolve();
    };
    const check = () => {
      if (connection.iceGatheringState === 'complete') finish();
    };
    const timeout = setTimeout(finish, 12000);
    connection.addEventListener('icegatheringstatechange', check);
    check();
  });
}

function parseChatSignal(text, phase) {
  if (typeof text !== 'string' || text.length > 150000) throw new Error('El código está vacío o supera el tamaño permitido.');
  let signal;
  try { signal = JSON.parse(text); } catch { throw new Error('El código no tiene formato JSON válido.'); }
  if (signal?.app !== 'fennec-chat' || signal.version !== 1 || signal.phase !== phase ||
      typeof signal.peerId !== 'string' || !/^[a-z0-9-]{8,64}$/i.test(signal.peerId) ||
      typeof signal.sdp !== 'string' || signal.sdp.length > 140000 ||
      typeof signal.from !== 'string' || !signal.from.trim()) {
    throw new Error('El código no es una invitación de Fennec válida.');
  }
  return { ...signal, from: signal.from.trim().slice(0, 32) };
}

async function createChatInvite() {
  if (typeof RTCPeerConnection !== 'function') return toast('Este entorno no incluye conexiones WebRTC.');
  try {
    const peerId = crypto.randomUUID();
    const connection = new RTCPeerConnection({ iceServers: [] });
    const channel = connection.createDataChannel('fennec-chat');
    const peer = registerChatPeer(peerId, connection, 'Esperando respuesta', channel);
    peer.status = 'Esperando respuesta al código';
    pendingChatPeers.set(peerId, peer);
    const offer = await connection.createOffer();
    await connection.setLocalDescription(offer);
    await waitForIceGathering(connection);
    $('#chatInviteCode').value = JSON.stringify({
      app: 'fennec-chat', version: 1, phase: 'offer', peerId,
      from: state.chatName, sdp: connection.localDescription.sdp
    });
    renderChatPeers();
    setChatStatus('Invitación creada. Envíala a alguien conectado a tu misma red y luego pega aquí su respuesta.');
  } catch {
    setChatStatus('No se pudo crear la invitación en este entorno.');
  }
}

async function acceptChatInvite() {
  if (typeof RTCPeerConnection !== 'function') return toast('Este entorno no incluye conexiones WebRTC.');
  try {
    const signal = parseChatSignal($('#chatIncomingInvite').value.trim(), 'offer');
    if (chatConnections.has(signal.peerId)) throw new Error('Ya existe una conexión para esta invitación.');
    const connection = new RTCPeerConnection({ iceServers: [] });
    registerChatPeer(signal.peerId, connection, signal.from);
    await connection.setRemoteDescription({ type: 'offer', sdp: signal.sdp });
    const answer = await connection.createAnswer();
    await connection.setLocalDescription(answer);
    await waitForIceGathering(connection);
    $('#chatAnswerCode').value = JSON.stringify({
      app: 'fennec-chat', version: 1, phase: 'answer', peerId: signal.peerId,
      from: state.chatName, sdp: connection.localDescription.sdp
    });
    setChatStatus(`Respuesta creada para ${signal.from}. Cópiala y devuélvesela.`);
  } catch (error) {
    setChatStatus(error.message || 'No se pudo aceptar la invitación.');
  }
}

async function completeChatConnection() {
  try {
    const signal = parseChatSignal($('#chatIncomingAnswer').value.trim(), 'answer');
    const peer = pendingChatPeers.get(signal.peerId);
    if (!peer) throw new Error('No encuentro una invitación pendiente con ese código.');
    await peer.pc.setRemoteDescription({ type: 'answer', sdp: signal.sdp });
    peer.name = signal.from;
    peer.status = 'Conectando';
    pendingChatPeers.delete(signal.peerId);
    renderChatPeers();
    setChatStatus(`Respuesta recibida de ${peer.name}. Esperando la conexión directa…`);
  } catch (error) {
    setChatStatus(error.message || 'No se pudo completar la conexión.');
  }
}

async function copyChatCode(fieldId, label) {
  const value = $(`#${fieldId}`).value.trim();
  if (!value) return toast('Todavía no hay un código para copiar.');
  try {
    await navigator.clipboard.writeText(value);
    toast(`${label} copiada.`);
  } catch {
    const field = $(`#${fieldId}`);
    field.focus();
    field.select();
    toast('No se pudo copiar automáticamente; el código está seleccionado.');
  }
}

function readChatFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo multimedia.'));
    reader.readAsDataURL(file);
  });
}

async function sendChatMessage(value, { includeAttachments = true } = {}) {
  const text = String(value || '').trim().slice(0, 2000);
  const queued = includeAttachments && typeof fennecSupabaseState !== 'undefined'
    ? fennecSupabaseState.pendingAttachments.slice(0, 4)
    : [];
  if (!text && !queued.length) return;

  const devos = typeof getCurrentDevosIdentity === 'function'
    ? getCurrentDevosIdentity()
    : { id: dsChatServer.nodeId, name: state.chatName, handle: '', avatarColor: '#6b5ce7', avatarUrl: '', authProvider: 'devos-local' };
  const room = typeof fennecSupabaseState !== 'undefined' ? fennecSupabaseState.activeRoom : 'general';
  const supaConnected = typeof fennecSupabaseState !== 'undefined' && Boolean(fennecSupabaseState.client && fennecSupabaseState.connected);
  const hasTcpOrRtcPeer = [...chatConnections.values()].some(isChatPeerOpen);
  const hasTcpServer = typeof dsChatServer !== 'undefined' && Boolean(dsChatServer.server);

  if (queued.length && typeof fennecSupabaseState !== 'undefined') {
    fennecSupabaseState.pendingAttachments = [];
    if (typeof renderChatAttachmentStrip === 'function') renderChatAttachmentStrip();
  }

  let finalAttachments = [];
  let transportLabel = 'local';

  try {
    if (supaConnected && typeof sendSupabaseChatMessage === 'function') {
      const result = await sendSupabaseChatMessage({ text, queuedAttachments: queued, room, devos });
      if (result?.sent) {
        finalAttachments = result.attachments || [];
        transportLabel = 'supabase';
      }
    }
  } catch (err) {
    setChatStatus(`Error enviando por Supabase: ${err?.message || err}`);
    toast(err?.message || 'Error al enviar a Supabase.');
  }

  if (transportLabel !== 'supabase') {
    finalAttachments = queued.map(item => ({
      id: item.id,
      kind: item.kind,
      name: item.name,
      mime: item.mime,
      size: item.size,
      url: item.previewUrl,
      file: item.file
    }));
    if (hasTcpOrRtcPeer) transportLabel = [...chatConnections.values()].some(p => p.transport === 'tcp' && p.tcpOpen) ? 'tcp' : 'webrtc';
    else if (hasTcpServer) transportLabel = 'tcp';
  }

  // Always show locally if Supabase Postgres INSERT didn't already render it via local echo
  if (transportLabel !== 'supabase') {
    const localMessage = {
      id: crypto.randomUUID(),
      room,
      userId: devos.id,
      name: devos.name,
      handle: devos.handle,
      avatarColor: devos.avatarColor,
      avatarUrl: devos.avatarUrl,
      authProvider: devos.authProvider,
      transport: transportLabel,
      text,
      attachments: finalAttachments.map(({ file, ...rest }) => rest),
      sentAt: Date.now()
    };
    seenChatMessages.add(localMessage.id);
    addChatMessage(localMessage, { local: true });

    if (hasTcpOrRtcPeer || hasTcpServer) {
      const wireAttachments = [];
      let skippedLargeForLan = 0;
      for (const att of finalAttachments) {
        if (att.url.startsWith('https://')) {
          wireAttachments.push({ id: att.id, kind: att.kind, name: att.name, mime: att.mime, size: att.size, url: att.url });
        } else if (att.file && att.file.size <= 2200000) {
          try {
            const dataUrl = await readChatFileAsDataUrl(att.file);
            if (isSafeChatMediaUrl(dataUrl, att.kind)) {
              wireAttachments.push({ id: att.id, kind: att.kind, name: att.name, mime: att.mime, size: att.size, url: dataUrl });
            }
          } catch {}
        } else if (att.file) {
          skippedLargeForLan++;
        }
      }
      broadcastChatMessage({ ...localMessage, attachments: wireAttachments });
      if (skippedLargeForLan) {
        setChatStatus(`Adjunto > 2,2 MB mostrado localmente. Conecta Supabase Storage para compartir vídeos o imágenes grandes en la nube.`);
      }
    } else if (!supaConnected) {
      setChatStatus(`Mostrado en #${room} (vista previa local). Conecta Supabase Cloud o Direct Sockets LAN para sincronizar con otras personas.`);
    }
  } else if (hasTcpOrRtcPeer) {
    // Also mirror already-uploaded Supabase URLs to active LAN/WebRTC peers
    const wireMessage = {
      id: `lan-${crypto.randomUUID()}`,
      room,
      userId: devos.id,
      name: devos.name,
      handle: devos.handle,
      avatarColor: devos.avatarColor,
      avatarUrl: devos.avatarUrl,
      authProvider: devos.authProvider,
      transport: 'supabase',
      text,
      attachments: finalAttachments,
      sentAt: Date.now()
    };
    seenChatMessages.add(wireMessage.id);
    broadcastChatMessage(wireMessage);
  }
}

function disconnectChatPeer(peerId) {
  const peer = chatConnections.get(peerId);
  if (!peer) return;
  try { peer.closeTcp?.(); } catch {}
  try { peer.channel?.close(); } catch {}
  try { peer.pc?.close(); } catch {}
  chatConnections.delete(peerId);
  pendingChatPeers.delete(peerId);
  renderChatPeers();
}

function guessedFileType(file) {
  if (file.type && file.type !== 'application/octet-stream') return file.type;
  const extension = file.name.split('.').pop().toLowerCase();
  const types = {
    svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
    webp: 'image/webp', avif: 'image/avif', bmp: 'image/bmp', ico: 'image/x-icon', pdf: 'application/pdf',
    mp4: 'video/mp4', webm: 'video/webm', ogv: 'video/ogg', mov: 'video/quicktime', mp3: 'audio/mpeg',
    m4a: 'audio/mp4', ogg: 'audio/ogg', wav: 'audio/wav', flac: 'audio/flac', aac: 'audio/aac'
  };
  return types[extension] || '';
}

function renderViewerFileList() {
  const list = $('#viewerFileList');
  if (!list) return;
  list.replaceChildren();
  viewerFiles.forEach((file, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'viewer-file' + (index === 0 ? ' selected' : '');
    button.dataset.viewerIndex = String(index);
    const name = document.createElement('b');
    name.textContent = file.name;
    const meta = document.createElement('small');
    meta.textContent = `${guessedFileType(file) || 'Formato desconocido'} · ${(file.size / 1024).toLocaleString('es-ES', { maximumFractionDigits: 1 })} KB`;
    button.append(name, meta);
    button.addEventListener('click', () => {
      $$('.viewer-file', list).forEach(item => item.classList.toggle('selected', item === button));
      showViewerFile(file);
    });
    list.append(button);
  });
}

async function showViewerFile(file) {
  const preview = $('#viewerPreview');
  if (!preview) return;
  const renderToken = ++viewerRenderToken;
  if (viewerObjectUrl) URL.revokeObjectURL(viewerObjectUrl);
  viewerObjectUrl = URL.createObjectURL(file);
  preview.replaceChildren();
  const header = document.createElement('div');
  header.className = 'viewer-preview-head';
  const title = document.createElement('b');
  title.textContent = file.name;
  const actions = document.createElement('div');
  actions.className = 'user-package-actions';
  const type = guessedFileType(file);
  const extension = file.name.split('.').pop().toLowerCase();
  if (extension === 'fct' || extension === 'fcx') {
    const install = document.createElement('button');
    install.type = 'button';
    install.textContent = extension === 'fct' ? 'Instalar tema (.fct)' : 'Instalar extensión (.fcx)';
    install.addEventListener('click', () => importFennecPackages([file]));
    actions.append(install);
  }
  const download = document.createElement('a');
  download.href = viewerObjectUrl;
  download.download = file.name;
  download.textContent = 'Descargar';
  actions.append(download);
  header.append(title, actions);
  preview.append(header);

  if (type.startsWith('image/')) {
    const image = document.createElement('img');
    image.className = 'viewer-image';
    image.alt = file.name;
    image.src = viewerObjectUrl;
    preview.append(image);
    if (extension === 'svg') {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Ver código SVG';
      const source = document.createElement('pre');
      const content = await file.text();
      if (renderToken !== viewerRenderToken) return;
      source.textContent = content;
      details.append(summary, source);
      preview.append(details);
    }
  } else if (type.startsWith('video/')) {
    const video = document.createElement('video');
    video.className = 'viewer-media';
    video.src = viewerObjectUrl;
    video.controls = true;
    video.preload = 'metadata';
    preview.append(video);
  } else if (type.startsWith('audio/')) {
    const audio = document.createElement('audio');
    audio.className = 'viewer-audio';
    audio.src = viewerObjectUrl;
    audio.controls = true;
    audio.preload = 'metadata';
    preview.append(audio);
  } else if (type === 'application/pdf' || extension === 'pdf') {
    const pdf = document.createElement('iframe');
    pdf.className = 'viewer-pdf';
    pdf.title = `Vista previa de ${file.name}`;
    pdf.src = viewerObjectUrl;
    preview.append(pdf);
  } else if (type.startsWith('text/') || /^(json|xml|javascript|yaml|toml)$/.test(type.split('/').pop()) || /\.(txt|md|markdown|csv|json|fct|fcx|xml|html?|css|js|mjs|ts|tsx|jsx|py|sh|log|ya?ml|toml|ini|conf|sql|svg)$/i.test(file.name)) {
    const source = document.createElement('pre');
    source.className = 'viewer-text';
    const content = await file.text();
    if (renderToken !== viewerRenderToken) return;
    source.textContent = content;
    preview.append(source);
  } else {
    const message = document.createElement('p');
    message.className = 'viewer-unsupported';
    message.textContent = 'Fennec no tiene una vista previa integrada para este formato. Puedes descargar el archivo o abrirlo con otra aplicación.';
    preview.append(message);
  }
}

function clearViewerSelection() {
  viewerRenderToken += 1;
  viewerFiles = [];
  if (viewerObjectUrl) URL.revokeObjectURL(viewerObjectUrl);
  viewerObjectUrl = '';
  $('#viewerFiles').value = '';
  renderViewerFileList();
  $('#viewerPreview').replaceChildren();
  const empty = document.createElement('p');
  empty.className = 'viewer-empty';
  empty.textContent = 'Selecciona o arrastra un archivo para verlo aquí.';
  $('#viewerPreview').append(empty);
}

async function acceptViewerFiles(files) {
  viewerFiles = [...files];
  if (!viewerFiles.length) return;
  renderViewerFileList();
  await showViewerFile(viewerFiles[0]);
}

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function updateAudioProgress() {
  const duration = audioBuffer?.duration || 0;
  const current = audioSource && audioContext
    ? Math.min(duration, audioOffset + audioContext.currentTime - audioStartedAt)
    : Math.min(duration, audioOffset);
  $('#audioSeek').value = duration ? String(Math.round(current / duration * 1000)) : '0';
  $('#audioCurrentTime').textContent = formatAudioTime(current);
  $('#audioDuration').textContent = formatAudioTime(duration);
  $('#audioPlayPause').textContent = audioSource ? 'Pausar' : 'Reproducir';
}

function stopAudioPlayback() {
  clearInterval(audioTick);
  audioTick = null;
  if (audioSource) {
    const source = audioSource;
    audioSource = null;
    source.onended = null;
    try { source.stop(); } catch {}
    try { source.disconnect(); } catch {}
  }
  audioStartedAt = 0;
  updateAudioProgress();
}

function pauseAudioPlayback() {
  if (audioSource && audioContext) {
    audioOffset = Math.min(audioBuffer?.duration || 0, audioOffset + audioContext.currentTime - audioStartedAt);
  }
  stopAudioPlayback();
}

async function startAudioPlayback() {
  if (!audioBuffer || !audioContext || audioSource) return;
  try {
    if (audioContext.state === 'suspended') await audioContext.resume();
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioGain);
    const offset = Math.min(audioOffset, Math.max(0, audioBuffer.duration - 0.01));
    audioStartedAt = audioContext.currentTime;
    audioSource = source;
    source.onended = () => {
      if (audioSource !== source) return;
      audioSource = null;
      audioOffset = 0;
      clearInterval(audioTick);
      audioTick = null;
      if (audioFileIndex >= 0 && audioFileIndex < audioFiles.length - 1) {
        loadAudioTrack(audioFileIndex + 1, true);
      } else {
        updateAudioProgress();
      }
    };
    source.start(0, offset);
    audioTick = setInterval(updateAudioProgress, 200);
    updateAudioProgress();
  } catch (error) {
    $('#audioStatus').textContent = `No se pudo iniciar la reproducción: ${error.message || 'error de audio'}`;
  }
}

async function loadAudioTrack(index, autoplay = false) {
  const file = audioFiles[index];
  if (!file) return;
  const loadToken = ++audioLoadToken;
  stopAudioPlayback();
  audioFileIndex = index;
  audioBuffer = null;
  audioOffset = 0;
  $('#audioTrackTitle').textContent = file.name;
  $('#audioPrevious').disabled = index <= 0;
  $('#audioNext').disabled = index >= audioFiles.length - 1;
  $('#audioStatus').textContent = 'Cargando y decodificando audio local…';
  $('#audioPlayPause').disabled = true;
  $('#audioSeek').disabled = true;
  renderAudioPlaylist();
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error('Web Audio no está disponible en este dispositivo.');
    if (!audioContext || audioContext.state === 'closed') {
      audioContext = new AudioContextClass();
      audioGain = audioContext.createGain();
      audioGain.gain.value = Number($('#audioVolume').value);
      audioGain.connect(audioContext.destination);
    }
    if (autoplay && audioContext.state === 'suspended') await audioContext.resume();
    const data = await file.arrayBuffer();
    const decoded = await audioContext.decodeAudioData(data);
    if (loadToken !== audioLoadToken) return;
    audioBuffer = decoded;
    $('#audioPlayPause').disabled = false;
    $('#audioSeek').disabled = false;
    $('#audioStatus').textContent = `${decoded.numberOfChannels} canal(es) · ${decoded.sampleRate.toLocaleString('es-ES')} Hz · reproducción local en Fennec`;
    updateAudioProgress();
    if (autoplay) await startAudioPlayback();
  } catch (error) {
    if (loadToken !== audioLoadToken) return;
    $('#audioStatus').textContent = `No se pudo reproducir este archivo en ChromeOS: ${error.message || 'formato o códec no compatible'}`;
  }
}

function renderAudioPlaylist() {
  const list = $('#audioPlaylist');
  list.replaceChildren();
  if (!audioFiles.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-bookmarks';
    empty.textContent = 'Selecciona archivos .ogg, .mp3 o .wav para empezar.';
    list.append(empty);
    return;
  }
  audioFiles.forEach((file, index) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'audio-playlist-item' + (index === audioFileIndex ? ' selected' : '');
    row.dataset.audioIndex = String(index);
    const title = document.createElement('b');
    title.textContent = file.name;
    const detail = document.createElement('small');
    detail.textContent = `${(file.size / 1024).toLocaleString('es-ES', { maximumFractionDigits: 1 })} KB${index === audioFileIndex && audioBuffer ? ` · ${formatAudioTime(audioBuffer.duration)}` : ''}`;
    row.append(title, detail);
    list.append(row);
  });
}

function acceptAudioFiles(files) {
  const selected = [...files];
  audioFiles = selected.filter(file => /\.(ogg|mp3|wav)$/i.test(file.name));
  audioFileIndex = -1;
  audioBuffer = null;
  audioOffset = 0;
  audioLoadToken += 1;
  stopAudioPlayback();
  $('#audioFiles').value = '';
  renderAudioPlaylist();
  $('#audioPrevious').disabled = true;
  $('#audioNext').disabled = audioFiles.length < 2;
  $('#audioPlayPause').disabled = true;
  $('#audioSeek').disabled = true;
  $('#audioTrackTitle').textContent = 'Ningún archivo seleccionado';
  $('#audioStatus').textContent = selected.length === audioFiles.length
    ? 'Elige una pista de la lista para cargarla.'
    : 'Se han añadido solo los archivos .ogg, .mp3 y .wav.';
  if (audioFiles.length) loadAudioTrack(0);
}

function clearAudioSelection() {
  audioLoadToken += 1;
  stopAudioPlayback();
  audioFiles = [];
  audioFileIndex = -1;
  audioBuffer = null;
  $('#audioPrevious').disabled = true;
  $('#audioNext').disabled = true;
  $('#audioPlayPause').disabled = true;
  $('#audioSeek').disabled = true;
  $('#audioTrackTitle').textContent = 'Ningún archivo seleccionado';
  $('#audioStatus').textContent = 'La reproducción ocurre dentro de Fennec.';
  renderAudioPlaylist();
}

// ==================== BÓVEDA / CARPETA CIFRADA DE FENNEC (AES-GCM 256 + PBKDF2) ====================
let vaultDbPromise = null;
let vaultActiveKey = null;
let vaultCachedItems = [];
let vaultPreviewObjectUrl = null;

function getVaultDb() {
  if (!vaultDbPromise) {
    vaultDbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open('fennec_encrypted_vault', 1);
      request.onupgradeneeded = event => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
        if (!db.objectStoreNames.contains('items')) db.createObjectStore('items', { keyPath: 'id' });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  return vaultDbPromise;
}

async function deriveVaultCryptoKey(password, salt) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );
  return await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 120000,
      hash: 'SHA-256'
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

async function encryptVaultPayload(cryptoKey, arrayBuffer) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    cryptoKey,
    arrayBuffer
  );
  return { iv, ciphertext };
}

async function decryptVaultPayload(cryptoKey, iv, ciphertext) {
  return await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    cryptoKey,
    ciphertext
  );
}

async function getVaultMeta() {
  const db = await getVaultDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('meta', 'readonly');
    const req = tx.objectStore('meta').get('vault_auth');
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function setVaultMeta(meta) {
  const db = await getVaultDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('meta', 'readwrite');
    tx.objectStore('meta').put({ key: 'vault_auth', ...meta });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function renderVaultPage() {
  const page = $('#vaultPage');
  if (!page || page.hidden) return;
  const meta = await getVaultMeta();
  const setupBox = $('#vaultSetupBox');
  const loginBox = $('#vaultLoginBox');
  const lockedView = $('#vaultLockedView');
  const unlockedView = $('#vaultUnlockedView');
  const headerControls = $('#vaultHeaderControls');
  const loginError = $('#vaultLoginError');
  if (loginError) loginError.hidden = true;

  if (!meta) {
    lockedView.hidden = false;
    unlockedView.hidden = true;
    headerControls.hidden = true;
    setupBox.hidden = false;
    loginBox.hidden = true;
  } else if (!vaultActiveKey) {
    lockedView.hidden = false;
    unlockedView.hidden = true;
    headerControls.hidden = true;
    setupBox.hidden = true;
    loginBox.hidden = false;
    $('#vaultLoginPass')?.focus();
  } else {
    lockedView.hidden = true;
    unlockedView.hidden = false;
    headerControls.hidden = false;
    await refreshVaultItems();
  }
}

async function unlockVault(password) {
  const meta = await getVaultMeta();
  if (!meta) return false;
  try {
    const key = await deriveVaultCryptoKey(password, meta.salt);
    const decryptedCheck = await decryptVaultPayload(key, meta.checkIv, meta.checkCiphertext);
    const checkStr = new TextDecoder().decode(decryptedCheck);
    if (checkStr === 'FENNEC_VAULT_OK') {
      vaultActiveKey = key;
      renderVaultPage();
      toast('Carpeta cifrada desbloqueada.');
      return true;
    }
  } catch {}
  return false;
}

function lockVault(notify = true) {
  vaultActiveKey = null;
  vaultCachedItems = [];
  if (vaultPreviewObjectUrl) {
    URL.revokeObjectURL(vaultPreviewObjectUrl);
    vaultPreviewObjectUrl = null;
  }
  renderVaultPage();
  if (notify) toast('Carpeta cifrada bloqueada.');
}

async function setupVaultMasterPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveVaultCryptoKey(password, salt);
  const enc = new TextEncoder();
  const { iv: checkIv, ciphertext: checkCiphertext } = await encryptVaultPayload(key, enc.encode('FENNEC_VAULT_OK'));
  await setVaultMeta({ salt, checkIv, checkCiphertext, createdAt: Date.now() });
  vaultActiveKey = key;
  renderVaultPage();
  toast('Contraseña maestra configurada y carpeta cifrada lista.');
}

async function refreshVaultItems() {
  if (!vaultActiveKey) return;
  const db = await getVaultDb();
  const rawItems = await new Promise((resolve, reject) => {
    const tx = db.transaction('items', 'readonly');
    const req = tx.objectStore('items').getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });

  const enc = new TextDecoder();
  const decryptedItems = [];
  for (const item of rawItems) {
    try {
      const nameBuf = await decryptVaultPayload(vaultActiveKey, item.nameIv, item.nameCiphertext);
      const mimeBuf = await decryptVaultPayload(vaultActiveKey, item.mimeIv, item.mimeCiphertext);
      decryptedItems.push({
        id: item.id,
        type: item.type,
        name: enc.decode(nameBuf),
        mime: enc.decode(mimeBuf),
        size: item.size,
        createdAt: item.createdAt,
        raw: item
      });
    } catch {
      decryptedItems.push({
        id: item.id,
        type: item.type,
        name: 'Archivo cifrado (clave no coincide)',
        mime: 'application/octet-stream',
        size: item.size,
        createdAt: item.createdAt,
        raw: item
      });
    }
  }

  decryptedItems.sort((a, b) => b.createdAt - a.createdAt);
  vaultCachedItems = decryptedItems;
  renderVaultItemsList(decryptedItems);
}

function renderVaultItemsList(items) {
  const container = $('#vaultItemsContainer');
  if (!container) return;
  container.replaceChildren();
  const query = $('#vaultSearchInput')?.value.trim().toLowerCase();
  const filtered = query ? items.filter(it => it.name.toLowerCase().includes(query)) : items;

  if (!filtered.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-bookmarks';
    empty.textContent = query ? 'No se encontraron archivos cifrados con ese nombre.' : 'Tu carpeta cifrada está vacía. Guarda archivos o notas secretas para protegerlos.';
    container.append(empty);
    return;
  }

  filtered.forEach(item => {
    const row = document.createElement('div');
    row.className = 'vault-item-row';
    const icon = document.createElement('span');
    icon.className = 'vault-item-icon';
    if (item.type === 'note') appendFennecIcon(icon, 'notes');
    else if (item.mime.startsWith('image/')) appendFennecIcon(icon, 'file-image');
    else if (item.mime.startsWith('video/')) appendFennecIcon(icon, 'video');
    else if (item.mime.startsWith('audio/')) appendFennecIcon(icon, 'audio');
    else if (item.mime.includes('pdf')) appendFennecIcon(icon, 'file-pdf');
    else appendFennecIcon(icon, 'vault');

    const info = document.createElement('div');
    info.className = 'vault-item-info';
    const name = document.createElement('span');
    name.className = 'vault-item-name';
    name.textContent = item.name;
    const meta = document.createElement('span');
    meta.className = 'vault-item-meta';
    const sizeStr = item.size > 1048576
      ? `${(item.size / 1048576).toLocaleString('es-ES', { maximumFractionDigits: 1 })} MB`
      : `${Math.max(1, Math.round(item.size / 1024))} KB`;
    const dateStr = new Date(item.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
    meta.textContent = `${sizeStr} · ${dateStr}`;
    info.append(name, meta);

    const actions = document.createElement('div');
    actions.className = 'vault-item-actions';

    const openBtn = document.createElement('button');
    openBtn.className = 'primary-button';
    openBtn.type = 'button';
    openBtn.textContent = 'Abrir';
    openBtn.addEventListener('click', () => openVaultItemPreview(item));

    const exportBtn = document.createElement('button');
    exportBtn.className = 'secondary-button';
    exportBtn.type = 'button';
    exportBtn.textContent = 'Exportar';
    exportBtn.addEventListener('click', () => exportVaultItem(item));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'secondary-button';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.addEventListener('click', () => deleteVaultItem(item));

    actions.append(openBtn, exportBtn, deleteBtn);
    row.append(icon, info, actions);
    container.append(row);
  });
}

async function saveVaultFile(file) {
  if (!vaultActiveKey) return;
  const buffer = await file.arrayBuffer();
  const enc = new TextEncoder();
  const { iv: nameIv, ciphertext: nameCiphertext } = await encryptVaultPayload(vaultActiveKey, enc.encode(file.name));
  const { iv: mimeIv, ciphertext: mimeCiphertext } = await encryptVaultPayload(vaultActiveKey, enc.encode(file.type || 'application/octet-stream'));
  const { iv: dataIv, ciphertext: dataCiphertext } = await encryptVaultPayload(vaultActiveKey, buffer);

  const entry = {
    id: crypto.randomUUID(),
    type: 'file',
    nameIv,
    nameCiphertext,
    mimeIv,
    mimeCiphertext,
    size: file.size,
    createdAt: Date.now(),
    dataIv,
    dataCiphertext
  };

  const db = await getVaultDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('items', 'readwrite');
    tx.objectStore('items').put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function saveVaultNote(title, content) {
  if (!vaultActiveKey) return;
  const enc = new TextEncoder();
  const nameBuffer = enc.encode(title.trim() || 'Nota secreta');
  const contentBuffer = enc.encode(content);
  const mimeBuffer = enc.encode('text/plain');

  const { iv: nameIv, ciphertext: nameCiphertext } = await encryptVaultPayload(vaultActiveKey, nameBuffer);
  const { iv: mimeIv, ciphertext: mimeCiphertext } = await encryptVaultPayload(vaultActiveKey, mimeBuffer);
  const { iv: dataIv, ciphertext: dataCiphertext } = await encryptVaultPayload(vaultActiveKey, contentBuffer);

  const entry = {
    id: crypto.randomUUID(),
    type: 'note',
    nameIv,
    nameCiphertext,
    mimeIv,
    mimeCiphertext,
    size: contentBuffer.byteLength,
    createdAt: Date.now(),
    dataIv,
    dataCiphertext
  };

  const db = await getVaultDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('items', 'readwrite');
    tx.objectStore('items').put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  await refreshVaultItems();
  toast('Nota cifrada y guardada en la bóveda.');
}

async function deleteVaultItem(item) {
  if (!confirm(`¿Eliminar «${item.name}» de la carpeta cifrada permanentemente?`)) return;
  const db = await getVaultDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('items', 'readwrite');
    tx.objectStore('items').delete(item.id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  await refreshVaultItems();
  toast('Elemento eliminado de la carpeta cifrada.');
}

async function openVaultItemPreview(item) {
  if (!vaultActiveKey) return;
  try {
    const decryptedData = await decryptVaultPayload(vaultActiveKey, item.raw.dataIv, item.raw.dataCiphertext);
    const dialog = $('#vaultPreviewDialog');
    const body = $('#vaultPreviewBody');
    const title = $('#vaultPreviewTitle');
    const exportBtn = $('#vaultPreviewExport');
    title.textContent = item.name;
    body.replaceChildren();

    if (vaultPreviewObjectUrl) {
      URL.revokeObjectURL(vaultPreviewObjectUrl);
      vaultPreviewObjectUrl = null;
    }

    const blob = new Blob([decryptedData], { type: item.mime });
    vaultPreviewObjectUrl = URL.createObjectURL(blob);

    if (item.mime.startsWith('image/')) {
      const img = document.createElement('img');
      img.src = vaultPreviewObjectUrl;
      img.alt = item.name;
      body.append(img);
    } else if (item.mime.startsWith('video/')) {
      const video = document.createElement('video');
      video.src = vaultPreviewObjectUrl;
      video.controls = true;
      video.autoplay = true;
      body.append(video);
    } else if (item.mime.startsWith('audio/')) {
      const audio = document.createElement('audio');
      audio.src = vaultPreviewObjectUrl;
      audio.controls = true;
      audio.autoplay = true;
      body.append(audio);
    } else if (item.type === 'note' || item.mime.startsWith('text/') || /\.(txt|md|js|json|html|css|py|sh)$/i.test(item.name)) {
      const pre = document.createElement('pre');
      pre.textContent = new TextDecoder().decode(decryptedData);
      body.append(pre);
    } else if (item.mime.includes('pdf')) {
      const iframe = document.createElement('iframe');
      iframe.src = vaultPreviewObjectUrl;
      iframe.style.width = '100%';
      iframe.style.height = '60vh';
      iframe.style.border = 'none';
      body.append(iframe);
    } else {
      const p = document.createElement('p');
      p.className = 'empty-bookmarks';
      p.textContent = `Archivo binario cifrado (${item.mime}). Puedes exportarlo para abrirlo.`;
      body.append(p);
    }

    exportBtn.onclick = () => exportVaultItem(item);
    dialog.showModal();
  } catch {
    toast('Error al descifrar el archivo.');
  }
}

async function exportVaultItem(item) {
  if (!vaultActiveKey) return;
  try {
    const decryptedData = await decryptVaultPayload(vaultActiveKey, item.raw.dataIv, item.raw.dataCiphertext);
    const blob = new Blob([decryptedData], { type: item.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast(`Exportando «${item.name}»…`);
  } catch {
    toast('No se pudo exportar el archivo.');
  }
}

function initVaultUI() {
  $('#vaultSetupForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const pass = $('#vaultSetupPass').value;
    const confirmPass = $('#vaultSetupPassConfirm').value;
    if (pass !== confirmPass) {
      toast('Las contraseñas no coinciden.');
      return;
    }
    if (pass.length < 4) {
      toast('La contraseña debe tener al menos 4 caracteres.');
      return;
    }
    await setupVaultMasterPassword(pass);
    $('#vaultSetupPass').value = '';
    $('#vaultSetupPassConfirm').value = '';
  });

  $('#vaultLoginForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const pass = $('#vaultLoginPass').value;
    const ok = await unlockVault(pass);
    if (!ok) {
      $('#vaultLoginError').hidden = false;
      $('#vaultLoginPass').select();
    } else {
      $('#vaultLoginError').hidden = true;
      $('#vaultLoginPass').value = '';
    }
  });

  $('#vaultLockBtn')?.addEventListener('click', () => lockVault(true));

  $('#vaultChangePassBtn')?.addEventListener('click', () => {
    $('#vaultCurrentPass').value = '';
    $('#vaultNewPass').value = '';
    $('#vaultNewPassConfirm').value = '';
    $('#vaultChangePassDialog').showModal();
  });

  $('#vaultChangePassClose')?.addEventListener('click', () => $('#vaultChangePassDialog').close());
  $('#vaultChangePassCancel')?.addEventListener('click', () => $('#vaultChangePassDialog').close());

  $('#vaultChangePassForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const current = $('#vaultCurrentPass').value;
    const newPass = $('#vaultNewPass').value;
    const confirmPass = $('#vaultNewPassConfirm').value;
    if (newPass !== confirmPass) {
      toast('Las nuevas contraseñas no coinciden.');
      return;
    }
    const meta = await getVaultMeta();
    if (!meta) return;
    try {
      const curKey = await deriveVaultCryptoKey(current, meta.salt);
      const dec = await decryptVaultPayload(curKey, meta.checkIv, meta.checkCiphertext);
      if (new TextDecoder().decode(dec) !== 'FENNEC_VAULT_OK') throw new Error('Bad password');
    } catch {
      toast('La contraseña actual es incorrecta.');
      return;
    }

    const salt = crypto.getRandomValues(new Uint8Array(16));
    const newKey = await deriveVaultCryptoKey(newPass, salt);
    const enc = new TextEncoder();
    const { iv: checkIv, ciphertext: checkCiphertext } = await encryptVaultPayload(newKey, enc.encode('FENNEC_VAULT_OK'));

    const db = await getVaultDb();
    const rawItems = await new Promise((resolve, reject) => {
      const tx = db.transaction('items', 'readonly');
      const req = tx.objectStore('items').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });

    for (const item of rawItems) {
      try {
        const nameData = await decryptVaultPayload(vaultActiveKey, item.nameIv, item.nameCiphertext);
        const mimeData = await decryptVaultPayload(vaultActiveKey, item.mimeIv, item.mimeCiphertext);
        const payloadData = await decryptVaultPayload(vaultActiveKey, item.dataIv, item.dataCiphertext);

        const { iv: nameIv, ciphertext: nameCiphertext } = await encryptVaultPayload(newKey, nameData);
        const { iv: mimeIv, ciphertext: mimeCiphertext } = await encryptVaultPayload(newKey, mimeData);
        const { iv: dataIv, ciphertext: dataCiphertext } = await encryptVaultPayload(newKey, payloadData);

        item.nameIv = nameIv;
        item.nameCiphertext = nameCiphertext;
        item.mimeIv = mimeIv;
        item.mimeCiphertext = mimeCiphertext;
        item.dataIv = dataIv;
        item.dataCiphertext = dataCiphertext;

        await new Promise((resolve, reject) => {
          const tx = db.transaction('items', 'readwrite');
          tx.objectStore('items').put(item);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch {}
    }

    await setVaultMeta({ salt, checkIv, checkCiphertext, createdAt: Date.now() });
    vaultActiveKey = newKey;
    $('#vaultChangePassDialog').close();
    toast('Contraseña maestra cambiada y bóveda recifrada con éxito.');
  });

  $('#vaultFileInput')?.addEventListener('change', async event => {
    const files = [...(event.target.files || [])];
    if (!files.length) return;
    toast(`Cifrando y guardando ${files.length} archivo(s)…`);
    for (const file of files) {
      await saveVaultFile(file);
    }
    event.target.value = '';
    await refreshVaultItems();
    toast('Archivos cifrados y guardados en la carpeta.');
  });

  $('#vaultNewNoteBtn')?.addEventListener('click', () => {
    $('#vaultNoteTitle').value = '';
    $('#vaultNoteContent').value = '';
    $('#vaultNoteDialog').showModal();
  });

  $('#vaultNoteClose')?.addEventListener('click', () => $('#vaultNoteDialog').close());
  $('#vaultNoteCancel')?.addEventListener('click', () => $('#vaultNoteDialog').close());

  $('#vaultNoteForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const title = $('#vaultNoteTitle').value;
    const content = $('#vaultNoteContent').value;
    await saveVaultNote(title, content);
    $('#vaultNoteDialog').close();
  });

  $('#vaultSearchInput')?.addEventListener('input', () => {
    renderVaultItemsList(vaultCachedItems);
  });

  $('#vaultPreviewClose')?.addEventListener('click', () => {
    if (vaultPreviewObjectUrl) {
      URL.revokeObjectURL(vaultPreviewObjectUrl);
      vaultPreviewObjectUrl = null;
    }
    $('#vaultPreviewDialog').close();
  });
}

// ==================== COPIA DE SEGURIDAD Y MIGRACIÓN ENTRE VERSIONES ====================
const BACKUP_FORMAT_ID = 'fennec-browser-backup';
const BACKUP_SCHEMA_VERSION = 1;

function bytesToBase64(input) {
  const bytes = input instanceof ArrayBuffer
    ? new Uint8Array(input)
    : new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function serializeIdbValue(value) {
  if (value instanceof ArrayBuffer) {
    return { __fennecBytes: bytesToBase64(value), kind: 'ArrayBuffer' };
  }
  if (ArrayBuffer.isView(value)) {
    return { __fennecBytes: bytesToBase64(value), kind: 'Uint8Array' };
  }
  if (Array.isArray(value)) {
    return value.map(serializeIdbValue);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, val] of Object.entries(value)) {
      out[key] = serializeIdbValue(val);
    }
    return out;
  }
  return value;
}

function deserializeIdbValue(value) {
  if (Array.isArray(value)) {
    return value.map(deserializeIdbValue);
  }
  if (value && typeof value === 'object') {
    if (typeof value.__fennecBytes === 'string') {
      const bytes = base64ToUint8Array(value.__fennecBytes);
      return value.kind === 'ArrayBuffer' ? bytes.buffer : bytes;
    }
    const out = {};
    for (const [key, val] of Object.entries(value)) {
      out[key] = deserializeIdbValue(val);
    }
    return out;
  }
  return value;
}

function setBackupStatus(message, stateName = '') {
  const el = $('#backupStatus');
  if (!el) return;
  el.textContent = message;
  if (stateName) el.dataset.state = stateName;
  else delete el.dataset.state;
}

function flushCurrentSessionSnapshot() {
  const tabs = state.tabs.map(tab => ({
    url: tab.url || '',
    title: tab.title || 'Nueva pestaña',
    groupId: tab.groupId || ''
  }));
  try {
    localStorage.setItem('session', JSON.stringify({
      tabs,
      activeIndex: Math.max(0, state.tabs.findIndex(tab => tab.id === state.activeId))
    }));
  } catch {}
}

async function readAllVaultRecords() {
  const db = await getVaultDb();
  const readStore = storeName => new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
  const [meta, items] = await Promise.all([readStore('meta'), readStore('items')]);
  return {
    dbName: 'fennec_encrypted_vault',
    version: 1,
    meta: meta.map(serializeIdbValue),
    items: items.map(serializeIdbValue)
  };
}

async function replaceVaultRecords(vaultBackup) {
  const metaRecords = Array.isArray(vaultBackup?.meta) ? vaultBackup.meta.map(deserializeIdbValue) : [];
  const itemRecords = Array.isArray(vaultBackup?.items) ? vaultBackup.items.map(deserializeIdbValue) : [];
  const db = await getVaultDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(['meta', 'items'], 'readwrite');
    const metaStore = tx.objectStore('meta');
    const itemsStore = tx.objectStore('items');
    metaStore.clear();
    itemsStore.clear();
    metaRecords.forEach(record => {
      if (record && typeof record === 'object' && typeof record.key === 'string') metaStore.put(record);
    });
    itemRecords.forEach(record => {
      if (record && typeof record === 'object' && typeof record.id === 'string') itemsStore.put(record);
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  lockVault(false);
}

function parseJsonCount(raw, fallback = 0) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : fallback;
  } catch {
    return fallback;
  }
}

async function exportAllBrowserData() {
  const btn = $('#exportBrowserData');
  if (btn) btn.disabled = true;
  setBackupStatus('Preparando copia de seguridad…', 'pending');
  try {
    flushCurrentSessionSnapshot();
    const storageSnapshot = {};
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key !== null) {
        const value = localStorage.getItem(key);
        if (value !== null) storageSnapshot[key] = value;
      }
    }
    const vault = await readAllVaultRecords();
    const payload = {
      format: BACKUP_FORMAT_ID,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      appVersion: APP_VERSION,
      appCodename: APP_CODENAME,
      origin: location.origin,
      localStorage: storageSnapshot,
      vault
    };
    const json = JSON.stringify(payload);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fennec-backup-${dateStamp}.fennec-backup`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);

    const summary = `${Object.keys(storageSnapshot).length} claves de navegador y ${vault.items.length} elemento(s) cifrado(s)`;
    setBackupStatus(`Copia exportada (${summary}).`, 'success');
    toast('Copia de seguridad exportada.');
  } catch (error) {
    setBackupStatus(`No se pudo exportar la copia: ${error?.message || 'error inesperado'}.`, 'error');
    toast('No se pudo exportar la copia de seguridad.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function hydrateStateFromLocalStorage() {
  state.theme = localStorage.getItem('theme') || 'firefox';
  state.automaticFallback = localStorage.getItem('automaticFallback') || '#171321';
  state.accent = localStorage.getItem('accent') || '#ff7139';
  state.userThemes = Array.isArray(readSaved('userThemes', [])) ? readSaved('userThemes', []) : [];
  state.userExtensions = Array.isArray(readSaved('userExtensions', [])) ? readSaved('userExtensions', []) : [];
  state.chatName = localStorage.getItem('chatName') || 'Invitado';
  state.settings = { ...defaultSettings, ...readSaved('settings', {}) };
  state.settings.taskbar = normalizeTaskbarSettings(state.settings.taskbar, state.settings);
  if (!['arrow', 'nova', 'tennis-ball', 'fennec', 'default'].includes(state.settings.cursorPreset)) {
    state.settings.cursorPreset = 'arrow';
  }
  if (!Object.hasOwn(FONT_PRESETS, state.settings.fontPreset)) {
    state.settings.fontPreset = 'google-sans';
  }
  if (state.settings.updateChannel === 'mountain') state.settings.updateChannel = 'star';
  if (!['star', 'beta'].includes(state.settings.updateChannel)) {
    state.settings.updateChannel = BUILD_UPDATE_CHANNEL;
  }
  state.addons = { reader: false, night: false, clean: false, images: false, ...readSaved('addons', {}) };
  state.bookmarks = readSaved('bookmarks', []);
  state.history = readSaved('history', []);
  state.sitePermissions = readSaved('sitePermissions', {});
  state.session = readSaved('session', { tabs: [], activeIndex: 0 });
  state.tabGroups = readTabGroups();
  state.siteMetadata = readSaved('siteMetadata', {});
  state.shortcuts = readShortcuts();
  state.homepage = readHomepageSettings();
  state.spaceAutoCursor = localStorage.getItem('spaceAutoCursor') === '1';
  state.previousCursorBeforeSpace = localStorage.getItem('previousCursorBeforeSpace') || 'arrow';

  syncInternalAddonsState();
  setTheme(state.theme, { preserveCursor: true });
  applySettings();
  applyCursorPreset(state.settings.cursorPreset);
  renderHomeWidgets();
  renderUserPackages();
  renderShortcuts();
  renderBookmarks();
  renderHistory();
  renderSitePermissions();
}

async function importAllBrowserData(file) {
  if (!file) return;
  setBackupStatus('Leyendo archivo de copia de seguridad…', 'pending');
  try {
    const rawText = await file.text();
    const data = JSON.parse(rawText);
    if (!data || data.format !== BACKUP_FORMAT_ID || !data.localStorage || typeof data.localStorage !== 'object' || Array.isArray(data.localStorage)) {
      throw new Error('El archivo no es una copia de seguridad válida de Fennec.');
    }

    const storageEntries = Object.entries(data.localStorage).filter(
      ([key, value]) => typeof key === 'string' && key.length > 0 && typeof value === 'string'
    );
    const vaultMeta = Array.isArray(data.vault?.meta) ? data.vault.meta : [];
    const vaultItems = Array.isArray(data.vault?.items) ? data.vault.items : [];
    const backupHasVault = vaultMeta.length > 0 || vaultItems.length > 0;

    const bookmarkCount = parseJsonCount(data.localStorage.bookmarks);
    const historyCount = parseJsonCount(data.localStorage.history);
    const shortcutCount = parseJsonCount(data.localStorage.shortcuts);
    const packageCount = parseJsonCount(data.localStorage.userThemes) + parseJsonCount(data.localStorage.userExtensions);
    const sourceVersion = data.appVersion ? `v${data.appVersion}` : 'versión desconocida';
    const exportDate = data.exportedAt ? new Date(data.exportedAt).toLocaleString('es-ES') : 'fecha desconocida';

    const currentVault = await readAllVaultRecords().catch(() => ({ meta: [], items: [] }));
    const localHasVault = currentVault.meta.length > 0 || currentVault.items.length > 0;

    const vaultNote = backupHasVault
      ? `• Carpeta cifrada: ${vaultItems.length} elemento(s) (mantendrá su contraseña maestra original)`
      : (localHasVault
        ? '• Carpeta cifrada: la copia no contiene bóveda; se conservará tu carpeta cifrada actual'
        : '• Carpeta cifrada: vacía');

    const confirmed = window.confirm(
      `¿Restaurar esta copia de seguridad de Fennec (${sourceVersion}, ${exportDate})?\n\n` +
      `• Marcadores: ${bookmarkCount}\n` +
      `• Historial: ${historyCount}\n` +
      `• Accesos rápidos: ${shortcutCount}\n` +
      `• Paquetes (.fct/.fcx): ${packageCount}\n` +
      `${vaultNote}\n\n` +
      `Se reemplazarán los ajustes y datos actuales del navegador y Fennec se recargará.`
    );
    if (!confirmed) {
      setBackupStatus('Importación cancelada.', '');
      return;
    }

    const previousSnapshot = {};
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key !== null) {
        const value = localStorage.getItem(key);
        if (value !== null) previousSnapshot[key] = value;
      }
    }

    try {
      localStorage.clear();
      for (const [key, value] of storageEntries) {
        localStorage.setItem(key, value);
      }
    } catch (storageError) {
      localStorage.clear();
      for (const [key, value] of Object.entries(previousSnapshot)) {
        try { localStorage.setItem(key, value); } catch {}
      }
      throw new Error(`Error al guardar en localStorage: ${storageError?.message || 'espacio insuficiente'}`);
    }

    if (backupHasVault) {
      await replaceVaultRecords({ meta: vaultMeta, items: vaultItems });
    }
    localStorage.setItem('fennecSetupCompleted', '1');

    hydrateStateFromLocalStorage();
    setBackupStatus('Copia restaurada correctamente. Recargando Fennec…', 'success');
    toast('Datos importados. Recargando Fennec…');
    setTimeout(() => {
      try { window.location.reload(); } catch {}
    }, 600);
  } catch (error) {
    setBackupStatus(`Error al importar: ${error?.message || 'archivo inválido'}.`, 'error');
    toast(error?.message || 'No se pudo importar la copia de seguridad.');
  }
}

// ==================== IDIOMA Y ASISTENTE DE INICIO (PRIMERA INSTALACIÓN) ====================
const LOCALE_TAGS = Object.freeze({ es: 'es-ES', en: 'en-US', fr: 'fr-FR', pt: 'pt-PT' });

const I18N_UI = Object.freeze({
  es: {
    'address.placeholder': 'Busca o escribe una dirección',
    'menu.newTab': 'Nueva pestaña',
    'menu.bookmarks': 'Marcadores',
    'menu.history': 'Historial',
    'menu.vault': 'Carpeta cifrada',
    'menu.tabGroups': 'Grupos de pestañas',
    'menu.googleAccounts': 'Cuentas de Google',
    'menu.shortcuts': 'Accesos rápidos',
    'menu.audio': 'Reproductor de audio',
    'menu.customize': 'Extensiones y temas',
    'menu.settings': 'Configuración',
    'home.eyebrow': 'TU ESPACIO, A TU MANERA',
    'home.subtitle': 'Tu punto de partida para explorar la web.',
    'home.searchPlaceholder': 'Busca con {engine} o escribe una dirección',
    'home.favorites': 'Favoritos',
    'home.shortcuts': 'Accesos rápidos',
    'common.edit': 'Editar',
    'home.emptyTitle': 'Tu web, a un toque',
    'home.emptyCopy': 'Añade tus sitios favoritos para tenerlos siempre a mano.',
    'home.addShortcut': 'Añadir acceso',
    'home.yourDay': 'Tu día',
    'home.widgets': 'Widgets',
    'widget.clock': 'Ahora',
    'widget.weather': 'Tiempo',
    'widget.news': 'Noticias',
    'widget.weatherLoading': 'Consultando el tiempo…',
    'widget.newsLoading': 'Cargando titulares…',
    'widget.empty': 'Añade un reloj, el tiempo o noticias desde Personalizar.',
    'widget.wind': 'Viento',
    'settings.eyebrow': 'PREFERENCIAS',
    'settings.title': 'Configuración',
    'settings.subtitle': 'Configura el idioma, la búsqueda, el contenido de las páginas y la privacidad.',
    'settings.languageHeading': 'Idioma',
    'settings.languageLabel': 'Idioma de la interfaz',
    'settings.homeHeading': 'Página de inicio',
    'settings.searchHeading': 'Buscador',
    'settings.contentHeading': 'Contenido',
    'settings.shieldHeading': 'Protección web',
    'settings.permissionsHeading': 'Permisos por sitio',
    'settings.backupHeading': 'Copia de seguridad y migración',
    'settings.backupCopy': 'Exporta todos los datos guardados en Fennec (ajustes, temas y extensiones .fct/.fcx, marcadores, historial, accesos rápidos, grupos, pestañas, permisos, widgets y carpeta cifrada) para pasarlos a otra versión o dispositivo.',
    'settings.exportBtn': 'Exportar todos los datos',
    'settings.importBtn': 'Importar datos de otra versión',
    'settings.reopenSetup': 'Abrir asistente de bienvenida',
    'settings.privacyHeading': 'Privacidad',
    'settings.clearData': 'Borrar datos de navegación',
    'setup.eyebrow': 'BIENVENIDO A FENNEC',
    'setup.title': 'Configuración inicial',
    'setup.step1Short': 'Temas',
    'setup.step2Short': 'Idioma',
    'setup.step3Short': 'Copia',
    'setup.themesHeading': '1. Elige un tema',
    'setup.themesCopy': 'Personaliza la apariencia de Fennec desde el primer momento. Podrás cambiarlo o añadir más temas cuando quieras.',
    'setup.themeFirefox': 'Por defecto',
    'setup.themeFirefoxSub': 'Firefox · Violeta y coral',
    'setup.themeAero': 'Frutiger Aero',
    'setup.themeAeroSub': 'Cristal, cielo y burbujas',
    'setup.themeSpace': 'Espacio',
    'setup.themeSpaceSub': 'Cosmos animado',
    'setup.themeAurora': 'Aurora',
    'setup.themeAuroraSub': 'Aurora boreal animada',
    'setup.themeCyberpunk': 'Cyberpunk',
    'setup.themeCyberpunkSub': 'Neón y rejilla synth',
    'setup.themeLight': 'Claro',
    'setup.themeLightSub': 'Lavanda suave',
    'setup.langHeading': '2. Selecciona tu idioma',
    'setup.langCopy': 'Elige el idioma principal de la interfaz, los widgets de inicio y las fechas.',
    'setup.backupHeading': '3. Archivo exportado (si tienes uno)',
    'setup.backupCopy': 'Si exportaste tus datos desde otra versión de Fennec (.fennec-backup), selecciónalo aquí para restaurar marcadores, historial, ajustes, paquetes y tu Carpeta cifrada. Si es tu primera vez, puedes omitir este paso.',
    'setup.backupPick': 'Seleccionar archivo exportado',
    'setup.backupClear': 'Quitar archivo',
    'setup.skip': 'Omitir',
    'setup.back': 'Atrás',
    'setup.next': 'Siguiente',
    'setup.finish': 'Empezar a usar Fennec',
    'setup.importFinish': 'Importar y empezar'
  },
  en: {
    'address.placeholder': 'Search or enter address',
    'menu.newTab': 'New tab',
    'menu.bookmarks': 'Bookmarks',
    'menu.history': 'History',
    'menu.vault': 'Encrypted Vault',
    'menu.tabGroups': 'Tab groups',
    'menu.googleAccounts': 'Google Accounts',
    'menu.shortcuts': 'Shortcuts',
    'menu.audio': 'Audio player',
    'menu.customize': 'Extensions & themes',
    'menu.settings': 'Settings',
    'home.eyebrow': 'YOUR SPACE, YOUR WAY',
    'home.subtitle': 'Your starting point to explore the web.',
    'home.searchPlaceholder': 'Search with {engine} or enter address',
    'home.favorites': 'Favorites',
    'home.shortcuts': 'Shortcuts',
    'common.edit': 'Edit',
    'home.emptyTitle': 'Your web, one tap away',
    'home.emptyCopy': 'Add your favorite sites to keep them always at hand.',
    'home.addShortcut': 'Add shortcut',
    'home.yourDay': 'Your day',
    'home.widgets': 'Widgets',
    'widget.clock': 'Now',
    'widget.weather': 'Weather',
    'widget.news': 'News',
    'widget.weatherLoading': 'Checking weather…',
    'widget.newsLoading': 'Loading headlines…',
    'widget.empty': 'Add a clock, weather or news from Customize.',
    'widget.wind': 'Wind',
    'settings.eyebrow': 'PREFERENCES',
    'settings.title': 'Settings',
    'settings.subtitle': 'Configure language, search, page content and privacy.',
    'settings.languageHeading': 'Language',
    'settings.languageLabel': 'Interface language',
    'settings.homeHeading': 'Home page',
    'settings.searchHeading': 'Search engine',
    'settings.contentHeading': 'Content',
    'settings.shieldHeading': 'Web shield',
    'settings.permissionsHeading': 'Site permissions',
    'settings.backupHeading': 'Backup & migration',
    'settings.backupCopy': 'Export all data saved in Fennec (settings, .fct/.fcx themes and extensions, bookmarks, history, shortcuts, groups, open tabs, permissions, widgets and encrypted vault) to move them to another version or device.',
    'settings.exportBtn': 'Export all data',
    'settings.importBtn': 'Import data from another version',
    'settings.reopenSetup': 'Open welcome setup',
    'settings.privacyHeading': 'Privacy',
    'settings.clearData': 'Clear browsing data',
    'setup.eyebrow': 'WELCOME TO FENNEC',
    'setup.title': 'Initial setup',
    'setup.step1Short': 'Themes',
    'setup.step2Short': 'Language',
    'setup.step3Short': 'Backup',
    'setup.themesHeading': '1. Choose a theme',
    'setup.themesCopy': 'Customize Fennec’s look right away. You can change it or add more themes anytime.',
    'setup.themeFirefox': 'Default',
    'setup.themeFirefoxSub': 'Firefox · Violet & coral',
    'setup.themeAero': 'Frutiger Aero',
    'setup.themeAeroSub': 'Glass, sky & bubbles',
    'setup.themeSpace': 'Space',
    'setup.themeSpaceSub': 'Animated cosmos',
    'setup.themeAurora': 'Aurora',
    'setup.themeAuroraSub': 'Animated northern lights',
    'setup.themeCyberpunk': 'Cyberpunk',
    'setup.themeCyberpunkSub': 'Neon & synth grid',
    'setup.themeLight': 'Light',
    'setup.themeLightSub': 'Soft lavender',
    'setup.langHeading': '2. Select your language',
    'setup.langCopy': 'Choose the main language for the interface, home widgets and dates.',
    'setup.backupHeading': '3. Exported file (if you have one)',
    'setup.backupCopy': 'If you exported your data from another version of Fennec (.fennec-backup), choose it here to restore bookmarks, history, settings, packages and your Encrypted Vault. If this is your first time, you can skip this step.',
    'setup.backupPick': 'Select exported file',
    'setup.backupClear': 'Remove file',
    'setup.skip': 'Skip',
    'setup.back': 'Back',
    'setup.next': 'Next',
    'setup.finish': 'Start using Fennec',
    'setup.importFinish': 'Import and start'
  },
  fr: {
    'address.placeholder': 'Rechercher ou saisir une adresse',
    'menu.newTab': 'Nouvel onglet',
    'menu.bookmarks': 'Marque-pages',
    'menu.history': 'Historique',
    'menu.vault': 'Coffre chiffré',
    'menu.tabGroups': 'Groupes d’onglets',
    'menu.googleAccounts': 'Comptes Google',
    'menu.shortcuts': 'Raccourcis',
    'menu.audio': 'Lecteur audio',
    'menu.customize': 'Extensions et thèmes',
    'menu.settings': 'Paramètres',
    'home.eyebrow': 'VOTRE ESPACE, À VOTRE FAÇON',
    'home.subtitle': 'Votre point de départ pour explorer le web.',
    'home.searchPlaceholder': 'Rechercher avec {engine} ou saisir une adresse',
    'home.favorites': 'Favoris',
    'home.shortcuts': 'Raccourcis',
    'common.edit': 'Modifier',
    'home.emptyTitle': 'Votre web en un clic',
    'home.emptyCopy': 'Ajoutez vos sites préférés pour les garder à portée de main.',
    'home.addShortcut': 'Ajouter un raccourci',
    'home.yourDay': 'Votre journée',
    'home.widgets': 'Widgets',
    'widget.clock': 'Maintenant',
    'widget.weather': 'Météo',
    'widget.news': 'Actualités',
    'widget.weatherLoading': 'Chargement de la météo…',
    'widget.newsLoading': 'Chargement des titres…',
    'widget.empty': 'Ajoutez une horloge, la météo ou les actualités depuis Personnaliser.',
    'widget.wind': 'Vent',
    'settings.eyebrow': 'PRÉFÉRENCES',
    'settings.title': 'Paramètres',
    'settings.subtitle': 'Configurez la langue, la recherche, le contenu et la confidentialité.',
    'settings.languageHeading': 'Langue',
    'settings.languageLabel': 'Langue de l’interface',
    'settings.homeHeading': 'Page d’accueil',
    'settings.searchHeading': 'Moteur de recherche',
    'settings.contentHeading': 'Contenu',
    'settings.shieldHeading': 'Protection web',
    'settings.permissionsHeading': 'Autorisations par site',
    'settings.backupHeading': 'Sauvegarde et migration',
    'settings.backupCopy': 'Exportez toutes les données enregistrées dans Fennec (paramètres, thèmes et extensions .fct/.fcx, marque-pages, historique, raccourcis, groupes, onglets, autorisations, widgets et coffre chiffré) vers une autre version.',
    'settings.exportBtn': 'Exporter toutes les données',
    'settings.importBtn': 'Importer depuis une autre version',
    'settings.reopenSetup': 'Ouvrir l’assistant de bienvenue',
    'settings.privacyHeading': 'Confidentialité',
    'settings.clearData': 'Effacer les données de navigation',
    'setup.eyebrow': 'BIENVENUE DANS FENNEC',
    'setup.title': 'Configuration initiale',
    'setup.step1Short': 'Thèmes',
    'setup.step2Short': 'Langue',
    'setup.step3Short': 'Copie',
    'setup.themesHeading': '1. Choisissez un thème',
    'setup.themesCopy': 'Personnalisez l’apparence de Fennec dès le départ. Vous pourrez la modifier à tout moment.',
    'setup.themeFirefox': 'Par défaut',
    'setup.themeFirefoxSub': 'Firefox · Violet et corail',
    'setup.themeAero': 'Frutiger Aero',
    'setup.themeAeroSub': 'Verre, ciel et bulles',
    'setup.themeSpace': 'Espace',
    'setup.themeSpaceSub': 'Cosmos animé',
    'setup.themeAurora': 'Aurore',
    'setup.themeAuroraSub': 'Aurore boréale animée',
    'setup.themeCyberpunk': 'Cyberpunk',
    'setup.themeCyberpunkSub': 'Néon et grille synth',
    'setup.themeLight': 'Clair',
    'setup.themeLightSub': 'Lavande douce',
    'setup.langHeading': '2. Sélectionnez votre langue',
    'setup.langCopy': 'Choisissez la langue principale de l’interface, des widgets et des dates.',
    'setup.backupHeading': '3. Fichier exporté (si vous en avez un)',
    'setup.backupCopy': 'Si vous avez exporté vos données depuis une autre version (.fennec-backup), sélectionnez le fichier ici pour tout restaurer. Sinon, passez cette étape.',
    'setup.backupPick': 'Choisir un fichier exporté',
    'setup.backupClear': 'Retirer le fichier',
    'setup.skip': 'Ignorer',
    'setup.back': 'Retour',
    'setup.next': 'Suivant',
    'setup.finish': 'Commencer à utiliser Fennec',
    'setup.importFinish': 'Importer et commencer'
  },
  pt: {
    'address.placeholder': 'Pesquise ou digite um endereço',
    'menu.newTab': 'Novo separador',
    'menu.bookmarks': 'Marcadores',
    'menu.history': 'Histórico',
    'menu.vault': 'Pasta cifrada',
    'menu.tabGroups': 'Grupos de separadores',
    'menu.googleAccounts': 'Contas Google',
    'menu.shortcuts': 'Atalhos',
    'menu.audio': 'Leitor de áudio',
    'menu.customize': 'Extensões e temas',
    'menu.settings': 'Definições',
    'home.eyebrow': 'O SEU ESPAÇO, À SUA MANEIRA',
    'home.subtitle': 'O seu ponto de partida para explorar a web.',
    'home.searchPlaceholder': 'Pesquise com {engine} ou digite um endereço',
    'home.favorites': 'Favoritos',
    'home.shortcuts': 'Atalhos',
    'common.edit': 'Editar',
    'home.emptyTitle': 'A sua web, a um toque',
    'home.emptyCopy': 'Adicione os seus sites favoritos para os ter sempre à mão.',
    'home.addShortcut': 'Adicionar atalho',
    'home.yourDay': 'O seu dia',
    'home.widgets': 'Widgets',
    'widget.clock': 'Agora',
    'widget.weather': 'Tempo',
    'widget.news': 'Notícias',
    'widget.weatherLoading': 'A consultar o tempo…',
    'widget.newsLoading': 'A carregar notícias…',
    'widget.empty': 'Adicione um relógio, o tempo ou notícias em Personalizar.',
    'widget.wind': 'Vento',
    'settings.eyebrow': 'PREFERÊNCIAS',
    'settings.title': 'Definições',
    'settings.subtitle': 'Configure o idioma, a pesquisa, o conteúdo e a privacidade.',
    'settings.languageHeading': 'Idioma',
    'settings.languageLabel': 'Idioma da interface',
    'settings.homeHeading': 'Página inicial',
    'settings.searchHeading': 'Motor de pesquisa',
    'settings.contentHeading': 'Conteúdo',
    'settings.shieldHeading': 'Proteção web',
    'settings.permissionsHeading': 'Permissões por site',
    'settings.backupHeading': 'Cópia de segurança e migração',
    'settings.backupCopy': 'Exporte todos os dados guardados no Fennec (definições, temas e extensões .fct/.fcx, marcadores, histórico, atalhos, grupos, separadores, permissões, widgets e pasta cifrada) para outra versão ou dispositivo.',
    'settings.exportBtn': 'Exportar todos os dados',
    'settings.importBtn': 'Importar dados de outra versão',
    'settings.reopenSetup': 'Abrir assistente inicial',
    'settings.privacyHeading': 'Privacidade',
    'settings.clearData': 'Limpar dados de navegação',
    'setup.eyebrow': 'BEM-VINDO AO FENNEC',
    'setup.title': 'Configuração inicial',
    'setup.step1Short': 'Temas',
    'setup.step2Short': 'Idioma',
    'setup.step3Short': 'Cópia',
    'setup.themesHeading': '1. Escolha um tema',
    'setup.themesCopy': 'Personalize o aspeto do Fennec desde o início. Pode alterá-lo quando quiser.',
    'setup.themeFirefox': 'Predefinido',
    'setup.themeFirefoxSub': 'Firefox · Violeta e coral',
    'setup.themeAero': 'Frutiger Aero',
    'setup.themeAeroSub': 'Vidro, céu e bolhas',
    'setup.themeSpace': 'Espaço',
    'setup.themeSpaceSub': 'Cosmos animado',
    'setup.themeAurora': 'Aurora',
    'setup.themeAuroraSub': 'Aurora boreal animada',
    'setup.themeCyberpunk': 'Cyberpunk',
    'setup.themeCyberpunkSub': 'Néons e grelha synth',
    'setup.themeLight': 'Claro',
    'setup.themeLightSub': 'Lavanda suave',
    'setup.langHeading': '2. Selecione o seu idioma',
    'setup.langCopy': 'Escolha o idioma principal da interface, dos widgets e das datas.',
    'setup.backupHeading': '3. Ficheiro exportado (se tiver um)',
    'setup.backupCopy': 'Se exportou os seus dados de outra versão (.fennec-backup), selecione-o aqui para restaurar tudo. Caso contrário, avance para concluir.',
    'setup.backupPick': 'Selecionar ficheiro exportado',
    'setup.backupClear': 'Remover ficheiro',
    'setup.skip': 'Ignorar',
    'setup.back': 'Voltar',
    'setup.next': 'Seguinte',
    'setup.finish': 'Começar a usar o Fennec',
    'setup.importFinish': 'Importar e começar'
  }
});

function getCurrentLocaleTag() {
  return LOCALE_TAGS[state.settings.language] || 'es-ES';
}

function t(key) {
  const lang = I18N_UI[state.settings.language] ? state.settings.language : 'es';
  return I18N_UI[lang][key] ?? I18N_UI.es[key] ?? key;
}

function applyLanguage(lang) {
  const validLang = I18N_UI[lang] ? lang : 'es';
  document.documentElement.lang = validLang;
  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });
  if (address) address.placeholder = t('address.placeholder');
  if (typeof setupState !== 'undefined' && $('#firstRunSetupDialog')?.open) {
    renderSetupStep();
  }
}

const setupState = {
  step: 1,
  backupData: null,
  backupMetaText: ''
};

function syncSetupSelections() {
  $$('[data-setup-theme]').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.setupTheme === state.theme);
  });
  $$('[data-setup-lang]').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.setupLang === state.settings.language);
  });
}

function renderSetupStep() {
  const step = Math.min(3, Math.max(1, setupState.step));
  setupState.step = step;
  const counter = $('#setupStepCounter');
  if (counter) counter.textContent = `${step} / 3`;
  $$('[data-setup-pill]').forEach(pill => {
    const num = Number(pill.dataset.setupPill);
    pill.classList.toggle('active', num === step);
    pill.classList.toggle('done', num < step);
  });
  $$('[data-setup-panel]').forEach(panel => {
    panel.hidden = Number(panel.dataset.setupPanel) !== step;
  });
  const backBtn = $('#setupBackBtn');
  const nextBtn = $('#setupNextBtn');
  if (backBtn) backBtn.hidden = step === 1;
  if (nextBtn) {
    if (step < 3) {
      nextBtn.textContent = t('setup.next');
    } else {
      nextBtn.textContent = setupState.backupData ? t('setup.importFinish') : t('setup.finish');
    }
  }
  syncSetupSelections();
}

function clearSetupBackupSelection() {
  setupState.backupData = null;
  setupState.backupMetaText = '';
  const input = $('#setupBackupFile');
  if (input) input.value = '';
  const summary = $('#setupBackupSummary');
  if (summary) {
    summary.hidden = true;
    summary.textContent = '';
  }
  const clearBtn = $('#setupBackupClear');
  if (clearBtn) clearBtn.hidden = true;
  const status = $('#setupBackupStatus');
  if (status) {
    status.textContent = '';
    delete status.dataset.state;
  }
  renderSetupStep();
}

function openFirstRunSetup() {
  const dialog = $('#firstRunSetupDialog');
  if (!dialog) return;
  setupState.step = 1;
  clearSetupBackupSelection();
  renderSetupStep();
  if (!dialog.open) dialog.showModal();
  ensureCursorOnTop();
}

function completeFirstRunSetup() {
  localStorage.setItem('fennecSetupCompleted', '1');
  const dialog = $('#firstRunSetupDialog');
  if (dialog?.open) dialog.close();
}

async function applySetupBackupAndFinish() {
  const data = setupState.backupData;
  if (!data) {
    completeFirstRunSetup();
    return;
  }
  const status = $('#setupBackupStatus');
  const nextBtn = $('#setupNextBtn');
  if (nextBtn) nextBtn.disabled = true;
  if (status) {
    status.textContent = 'Restaurando datos…';
    status.dataset.state = 'pending';
  }
  try {
    const storageEntries = Object.entries(data.localStorage).filter(
      ([key, value]) => typeof key === 'string' && key.length > 0 && typeof value === 'string'
    );
    const vaultMeta = Array.isArray(data.vault?.meta) ? data.vault.meta : [];
    const vaultItems = Array.isArray(data.vault?.items) ? data.vault.items : [];
    const backupHasVault = vaultMeta.length > 0 || vaultItems.length > 0;

    localStorage.clear();
    for (const [key, value] of storageEntries) {
      localStorage.setItem(key, value);
    }
    localStorage.setItem('fennecSetupCompleted', '1');

    if (backupHasVault) {
      await replaceVaultRecords({ meta: vaultMeta, items: vaultItems });
    }
    hydrateStateFromLocalStorage();
    if (status) {
      status.textContent = 'Copia restaurada. Iniciando Fennec…';
      status.dataset.state = 'success';
    }
    toast('Datos importados. Recargando Fennec…');
    setTimeout(() => {
      try { window.location.reload(); } catch {}
    }, 550);
  } catch (error) {
    if (status) {
      status.textContent = error?.message || 'No se pudo importar el archivo.';
      status.dataset.state = 'error';
    }
    if (nextBtn) nextBtn.disabled = false;
  }
}

function initFirstRunSetup() {
  const dialog = $('#firstRunSetupDialog');
  if (!dialog) return;

  $('#setupThemeGrid')?.addEventListener('click', event => {
    const card = event.target.closest('[data-setup-theme]');
    if (!card) return;
    setTheme(card.dataset.setupTheme);
    renderThemeGrid();
    syncSetupSelections();
  });

  $('#setupLanguageGrid')?.addEventListener('click', event => {
    const card = event.target.closest('[data-setup-lang]');
    if (!card) return;
    state.settings.language = card.dataset.setupLang;
    saveSettings();
    renderHomeWidgets();
    syncSetupSelections();
  });

  $('#setupBackupFile')?.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const status = $('#setupBackupStatus');
    const summary = $('#setupBackupSummary');
    const clearBtn = $('#setupBackupClear');
    try {
      const data = JSON.parse(await file.text());
      if (!data || data.format !== BACKUP_FORMAT_ID || !data.localStorage || typeof data.localStorage !== 'object' || Array.isArray(data.localStorage)) {
        throw new Error('El archivo no es una copia válida de Fennec.');
      }
      const bookmarkCount = parseJsonCount(data.localStorage.bookmarks);
      const historyCount = parseJsonCount(data.localStorage.history);
      const shortcutCount = parseJsonCount(data.localStorage.shortcuts);
      const packageCount = parseJsonCount(data.localStorage.userThemes) + parseJsonCount(data.localStorage.userExtensions);
      const vaultCount = Array.isArray(data.vault?.items) ? data.vault.items.length : 0;
      const sourceVersion = data.appVersion ? `v${data.appVersion}` : 'Fennec';
      const exportDate = data.exportedAt ? new Date(data.exportedAt).toLocaleString(getCurrentLocaleTag()) : '';

      setupState.backupData = data;
      if (summary) {
        summary.textContent =
          `${file.name} (${sourceVersion}${exportDate ? ` · ${exportDate}` : ''})\n` +
          `• Marcadores: ${bookmarkCount} · Historial: ${historyCount} · Accesos: ${shortcutCount}\n` +
          `• Paquetes (.fct/.fcx): ${packageCount} · Carpeta cifrada: ${vaultCount} elemento(s)`;
        summary.hidden = false;
      }
      if (clearBtn) clearBtn.hidden = false;
      if (status) {
        status.textContent = 'Archivo listo para importar.';
        status.dataset.state = 'success';
      }
      renderSetupStep();
    } catch (error) {
      clearSetupBackupSelection();
      if (status) {
        status.textContent = error?.message || 'Archivo de copia no válido.';
        status.dataset.state = 'error';
      }
    }
  });

  $('#setupBackupClear')?.addEventListener('click', clearSetupBackupSelection);
  $('#setupBackBtn')?.addEventListener('click', () => {
    if (setupState.step > 1) {
      setupState.step -= 1;
      renderSetupStep();
    }
  });
  $('#setupNextBtn')?.addEventListener('click', () => {
    if (setupState.step < 3) {
      setupState.step += 1;
      renderSetupStep();
    } else if (setupState.backupData) {
      applySetupBackupAndFinish();
    } else {
      completeFirstRunSetup();
    }
  });
  $('#setupSkipBtn')?.addEventListener('click', () => {
    completeFirstRunSetup();
  });
  dialog.addEventListener('cancel', () => {
    localStorage.setItem('fennecSetupCompleted', '1');
  });
}

function restoreSession() {
  restoringSession = true;
  try {
    if (!state.settings.restoreSession) {
      if (!state.tabs.length) makeTab();
    } else {
      const saved = state.session && Array.isArray(state.session.tabs) ? state.session.tabs : [];
      const tabs = saved.slice(0, 20).filter(item => item && (!item.url || (internalPageKey(item.url) && internalPageKey(item.url) !== 'missingno') || canonicalWebsite(item.url)));
      if (tabs.length) {
        tabs.forEach(item => {
          try {
            const tab = makeTab();
            tab.groupId = state.tabGroups.some(group => group.id === item.groupId) ? item.groupId : '';
            if (item.url) {
              tab.title = item.title || safeUrlHostname(item.url);
              navigate(tab, item.url);
            }
          } catch (tabErr) {
            console.error('No se pudo restaurar una pestaña guardada:', tabErr);
          }
        });
        if (state.settings.showHomeAtStartup && tabs.some(item => item.url)) {
          makeTab();
        } else if (state.tabs.length) {
          const activeIndex = Math.min(Math.max(Number(state.session?.activeIndex) || 0, 0), state.tabs.length - 1);
          activate(state.tabs[activeIndex].id);
        }
      }
    }
  } catch (err) {
    console.error('Error al restaurar sesión de pestañas:', err);
  } finally {
    restoringSession = false;
  }
  if (!state.tabs.length) makeTab();
  else if (!activeTab()) activate(state.tabs[0].id);
  renderTabs();
  saveSession();
}

function setAddon(name, enabled) {
  state.addons[name] = Boolean(enabled);
  localStorage.setItem('addons', JSON.stringify(state.addons));
  $$(`.addon-row input[data-addon="${name}"]`).forEach(input => {
    input.checked = Boolean(state.addons[name]);
  });
  refreshActivePageExtensions();
  renderToolbarExtensions();
  toast(enabled ? 'Complemento activado al instante.' : 'Complemento desactivado.');
}

function setCompanionStatus(message, stateName = '') {
  const status = $('#companionStatus');
  status.textContent = message;
  status.dataset.state = stateName;
}

function testCompanionExtension() {
  const extensionId = $('#companionExtensionId').value.trim();
  if (!/^[a-p]{32}$/.test(extensionId)) {
    setCompanionStatus('Escribe un ID de extensión de Chrome válido (32 letras de la a a la p).', 'error');
    return;
  }
  state.settings.companionExtensionId = extensionId;
  saveSettings();
  const runtime = globalThis.chrome?.runtime;
  if (typeof runtime?.sendMessage !== 'function') {
    setCompanionStatus('Esta versión de Chrome no expone el puente de extensiones a Fennec.', 'error');
    return;
  }
  setCompanionStatus('Probando la conexión…', 'pending');
  let settled = false;
  const timeout = setTimeout(() => {
    if (settled) return;
    settled = true;
    setCompanionStatus('No hubo respuesta. Comprueba que la extensión esté instalada y permita el origen IWA indicado.', 'error');
  }, 4000);
  try {
    runtime.sendMessage(extensionId, { type: 'fennec:hello', version: APP_VERSION }, response => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      const error = runtime.lastError?.message;
      if (error) {
        setCompanionStatus(`No se pudo conectar: ${error}`, 'error');
      } else if (response?.ok) {
        setCompanionStatus(`Conectada${response.name ? ` con ${String(response.name).slice(0, 60)}` : ''}.`, 'success');
      } else {
        setCompanionStatus('La extensión respondió, pero no reconoció la prueba «fennec:hello».', 'error');
      }
    });
  } catch (error) {
    clearTimeout(timeout);
    settled = true;
    setCompanionStatus(`No se pudo iniciar la conexión: ${error.message || error}`, 'error');
  }
}

function renderShortcuts() {
  const list = $('#shortcuts');
  const favorites = $('#favorites');
  const favoritesSection = $('#favoritesSection');
  list.replaceChildren();
  favorites.replaceChildren();
  const favoriteItems = state.shortcuts.filter(shortcut => shortcut.favorite);
  favoritesSection.hidden = favoriteItems.length === 0 || !state.settings.showFavorites;
  const render = (shortcut, index, container) => {
    const button = document.createElement('button');
    button.className = 'shortcut';
    button.dataset.url = shortcut.url;
    const icon = document.createElement('span');
    icon.className = 'shortcut-icon-wrap';
    attachFavicon(icon, shortcut.url, 'shortcut-icon ' + ['orange', 'violet', 'blue', 'green'][index % 4], shortcut.name.slice(0, 1).toUpperCase());
    const label = document.createElement('span');
    label.textContent = shortcut.name;
    button.append(icon, label);
    container.append(button);
  };
  favoriteItems.forEach((shortcut, index) => render(shortcut, index, favorites));
  state.shortcuts.filter(shortcut => !shortcut.favorite).forEach((shortcut, index) => render(shortcut, index, list));
  $('#emptyShortcuts').hidden = state.shortcuts.length > 0;
}

function renderShortcutManager() {
  const list = $('#shortcutManagerList');
  list.replaceChildren();
  if (!state.shortcuts.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-shortcuts';
    empty.textContent = 'No hay accesos rápidos. Añade uno arriba.';
    list.append(empty);
    return;
  }
  state.shortcuts.forEach((shortcut, index) => {
    const row = document.createElement('div');
    row.className = 'shortcut-manager-row';
    const info = document.createElement('span');
    info.textContent = shortcut.name;
    const url = document.createElement('small');
    url.textContent = shortcut.url;
    info.append(url);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.dataset.removeShortcut = String(index);
    remove.textContent = 'Eliminar';
    const favorite = document.createElement('button');
    favorite.type = 'button';
    favorite.className = 'favorite-toggle' + (shortcut.favorite ? ' active' : '');
    favorite.dataset.toggleFavorite = String(index);
    favorite.setAttribute('aria-label', shortcut.favorite ? 'Quitar de favoritos' : 'Añadir a favoritos');
    favorite.append(createSvgIcon('m12 3 2.75 5.58 6.16.9-4.46 4.35 1.05 6.14L12 17.07l-5.5 2.9 1.05-6.14L3.1 9.48l6.16-.9L12 3Z', { filled: true }));
    row.append(info, favorite, remove);
    list.append(row);
  });
}

function renderHistory() {
  const list = $('#historyList');
  list.replaceChildren();
  $('#emptyHistory').hidden = state.history.length > 0;
  state.history.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'history-item';
    const icon = document.createElement('span');
    icon.className = 'history-icon-wrap';
    attachFavicon(icon, item.url, 'library-favicon', item.title?.slice(0, 1).toUpperCase() || '');
    const open = document.createElement('button');
    open.className = 'history-open';
    const title = document.createElement('b');
    title.textContent = item.title || item.url;
    const url = document.createElement('small');
    url.textContent = item.url;
    const time = document.createElement('small');
    time.className = 'history-time';
    time.textContent = new Date(item.visitedAt).toLocaleString();
    open.append(title, url, time);
    open.addEventListener('click', () => {
      navigate(activeTab(), item.url);
      $('#historyDialog').close();
    });
    const remove = document.createElement('button');
    remove.className = 'history-remove';
    remove.setAttribute('aria-label', 'Quitar del historial');
    remove.append(createSvgIcon('M5 5l14 14M19 5 5 19'));
    remove.addEventListener('click', () => {
      state.history.splice(index, 1);
      localStorage.setItem('history', JSON.stringify(state.history));
      renderHistory();
    });
    row.append(icon, open, remove);
    list.append(row);
  });
}

function renderBookmarks() {
  const list = $('#bookmarkList');
  list.replaceChildren();
  $('#emptyBookmarks').hidden = state.bookmarks.length > 0;
  state.bookmarks.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'bookmark-item';
    const icon = document.createElement('span');
    icon.className = 'bookmark-icon-wrap';
    attachFavicon(icon, item.url, 'library-favicon', item.title?.slice(0, 1).toUpperCase() || '');
    const open = document.createElement('button');
    open.className = 'bookmark-open';
    const title = document.createElement('b');
    title.textContent = item.title;
    const url = document.createElement('small');
    url.textContent = item.url;
    open.append(title, url);
    open.addEventListener('click', () => {
      navigate(activeTab(), item.url);
      $('#bookmarksDialog').close();
    });
    const remove = document.createElement('button');
    remove.className = 'bookmark-remove';
    remove.append(createSvgIcon('M18 6 6 18M6 6l12 12'));
    remove.setAttribute('aria-label', 'Eliminar marcador');
    remove.addEventListener('click', () => {
      state.bookmarks.splice(index, 1);
      localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
      renderBookmarks();
      $('#bookmark').classList.toggle(
        'saved',
        Boolean(activeTab()?.url && state.bookmarks.some(item => item.url === activeTab().url))
      );
    });
    row.append(icon, open, remove);
    list.append(row);
  });
}

function hideMenu() {
  menu.hidden = true;
  $('#menuButton').setAttribute('aria-expanded', 'false');
}

function hideExtensionsMenu() {
  const extensionsMenu = $('#extensionsMenu');
  if (!extensionsMenu) return;
  extensionsMenu.hidden = true;
  $('#extensionsButton')?.setAttribute('aria-expanded', 'false');
}

function openChromeDialog(dialogSelector) {
  const dialog = $(dialogSelector);
  if (!dialog) return false;
  $$('dialog[open]').forEach(other => {
    if (other !== dialog) {
      try { other.close(); } catch {}
    }
  });
  if (!dialog.open) {
    try {
      dialog.showModal();
    } catch {
      try {
        dialog.close();
      } catch {}
      try {
        dialog.showModal();
      } catch {
        try {
          if (typeof dialog.show === 'function') dialog.show();
          else dialog.setAttribute('open', '');
        } catch {}
      }
    }
  }
  try { ensureCursorOnTop(); } catch {}
  requestAnimationFrame(() => { try { ensureCursorOnTop(); } catch {} });
  if (dialogSelector === '#settingsDialog') {
    try { renderSitePermissions(); }
    catch (error) { console.error('No se pudo cargar la lista de permisos guardados.', error); }
  }
  return Boolean(dialog.open);
}

$('#newTab').addEventListener('click', () => makeTab());
$('#tabGroupsButton').addEventListener('click', openTabGroupsDialog);
$('#tabContextMenu').addEventListener('click', event => {
  const posSet = event.target.closest('[data-tab-position-set]')?.dataset.tabPositionSet;
  if (posSet) {
    setTabsPosition(posSet);
    closeTabContextMenu();
    return;
  }
  const assign = event.target.closest('[data-context-assign-group]');
  if (assign && tabContextTarget?.type === 'tab') {
    moveTabToGroup(tabContextTarget.id, assign.dataset.contextAssignGroup);
    closeTabContextMenu();
    return;
  }
  const action = event.target.closest('[data-tab-action]')?.dataset.tabAction;
  if (!action || !tabContextTarget) return;
  const target = tabContextTarget;
  if (action === 'open' && target.type === 'tab') activate(target.id);
  if (action === 'copyUrl' && target.type === 'tab') {
    const tab = state.tabs.find(item => item.id === target.id);
    copyActiveTabUrl(tab);
  }
  if (action === 'close' && target.type === 'tab') closeTab(target.id);
  if (action === 'toggleGroup') {
    const group = target.type === 'group'
      ? state.tabGroups.find(item => item.id === target.id)
      : state.tabGroups.find(item => item.id === state.tabs.find(tab => tab.id === target.id)?.groupId);
    if (group) {
      group.collapsed = !group.collapsed;
      persistTabGroups();
    }
  }
  if (action === 'removeGroup' && target.type === 'tab') {
    const tab = state.tabs.find(item => item.id === target.id);
    if (tab) tab.groupId = '';
    persistTabGroups();
  }
  closeTabContextMenu();
});
window.addEventListener('pointerdown', event => {
  const contextMenu = $('#tabContextMenu');
  if (!contextMenu.hidden && !contextMenu.contains(event.target)) closeTabContextMenu();
}, { capture: true, passive: true });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeTabContextMenu();
});
$('#addressForm').addEventListener('submit', event => {
  event.preventDefault();
  const value = address.value.trim();
  if (!value) return;
  if (activeOmniboxIndex >= 0 && omniboxItemsCache[activeOmniboxIndex]) {
    executeOmniboxItem(omniboxItemsCache[activeOmniboxIndex], { surface: 'address' });
    return;
  }
  const mathValue = evaluateOmniboxMath(value);
  if (value.startsWith('=') && mathValue !== null) {
    navigator.clipboard?.writeText(mathValue).catch(() => {});
    toast(`Resultado copiado: ${mathValue}`);
    closeOmniboxSuggestions();
    return;
  }
  if (value.startsWith('>')) {
    const firstCmd = buildOmniboxItems(value, [], { zeroQuery: false }).find(it => it.kind === 'command');
    if (firstCmd) {
      executeOmniboxItem(firstCmd, { surface: 'address' });
      return;
    }
  }
  closeOmniboxSuggestions();
  const tab = state.settings.searchInNewTab ? makeTab() : ensureActiveTab();
  navigate(tab, value);
});
address.addEventListener('focus', () => {
  scheduleOmniboxSuggestions(address.value, { onFocus: true });
});
address.addEventListener('input', event => {
  scheduleOmniboxSuggestions(event.target.value);
});
address.addEventListener('keydown', event => {
  const dropdownOpen = !$('#omniboxDropdown')?.hidden;
  if (event.key === 'ArrowDown') {
    if (!dropdownOpen) scheduleOmniboxSuggestions(address.value, { onFocus: true });
    event.preventDefault();
    updateActiveOmniboxItem(activeOmniboxIndex + 1);
  } else if (event.key === 'ArrowUp' && dropdownOpen) {
    event.preventDefault();
    updateActiveOmniboxItem(activeOmniboxIndex - 1);
  } else if (event.shiftKey && (event.key === 'Delete' || event.key === 'Backspace') && dropdownOpen && activeOmniboxIndex >= 0) {
    const selected = omniboxItemsCache[activeOmniboxIndex];
    if (selected?.removable && selected.rawQuery) {
      event.preventDefault();
      removeSearchHistoryItem(selected.rawQuery);
      scheduleOmniboxSuggestions(address.value, { onFocus: !address.value.trim() });
      toast('Búsqueda eliminada del historial.');
    }
  } else if (event.key === 'Tab' && dropdownOpen && omniboxItemsCache.length) {
    const idx = activeOmniboxIndex >= 0 ? activeOmniboxIndex : 0;
    const candidate = omniboxItemsCache[idx];
    if (candidate?.completeText) {
      event.preventDefault();
      address.value = candidate.completeText;
      scheduleOmniboxSuggestions(address.value);
    }
  } else if (event.key === 'Escape' && dropdownOpen) {
    event.preventDefault();
    closeOmniboxSuggestions();
  } else if (event.key === 'Enter' && dropdownOpen && activeOmniboxIndex >= 0 && omniboxItemsCache[activeOmniboxIndex]) {
    event.preventDefault();
    executeOmniboxItem(omniboxItemsCache[activeOmniboxIndex], { surface: 'address' });
  }
});
address.addEventListener('blur', () => setTimeout(() => {
  const form = $('#addressForm');
  if (!form?.contains(document.activeElement)) closeOmniboxSuggestions();
}, 0));
$('#omniboxClearBtn')?.addEventListener('pointerdown', event => event.preventDefault());
$('#omniboxClearBtn')?.addEventListener('click', () => {
  address.value = '';
  address.focus();
  scheduleOmniboxSuggestions('', { onFocus: true });
});
window.addEventListener('pointerdown', event => {
  const form = $('#addressForm');
  const dropdown = $('#omniboxDropdown');
  if (dropdown && !dropdown.hidden && form && !form.contains(event.target)) {
    closeOmniboxSuggestions();
  }
}, { capture: true, passive: true });
$('#searchForm').addEventListener('submit', event => {
  event.preventDefault();
  const query = $('#search').value.trim();
  if (activeSearchSuggestion >= 0 && searchItemsCache[activeSearchSuggestion]) {
    executeOmniboxItem(searchItemsCache[activeSearchSuggestion], { surface: 'search' });
    return;
  }
  closeSearchSuggestions();
  if (query) {
    const mathValue = evaluateOmniboxMath(query);
    if (query.startsWith('=') && mathValue !== null) {
      navigator.clipboard?.writeText(mathValue).catch(() => {});
      toast(`Resultado copiado: ${mathValue}`);
      return;
    }
    const tab = state.settings.searchInNewTab ? makeTab() : ensureActiveTab();
    navigate(tab, query);
  }
});
$('#search').addEventListener('focus', event => scheduleSearchSuggestions(event.target.value, { onFocus: true }));
$('#search').addEventListener('input', event => scheduleSearchSuggestions(event.target.value));
$('#search').addEventListener('keydown', event => {
  const suggestionsOpen = !$('#searchSuggestions').hidden;
  if (event.key === 'ArrowDown') {
    if (!suggestionsOpen) scheduleSearchSuggestions($('#search').value, { onFocus: true });
    event.preventDefault();
    updateActiveSearchSuggestion(activeSearchSuggestion + 1);
  } else if (event.key === 'ArrowUp' && suggestionsOpen) {
    event.preventDefault();
    updateActiveSearchSuggestion(activeSearchSuggestion - 1);
  } else if (event.shiftKey && (event.key === 'Delete' || event.key === 'Backspace') && suggestionsOpen && activeSearchSuggestion >= 0) {
    const selected = searchItemsCache[activeSearchSuggestion];
    if (selected?.removable && selected.rawQuery) {
      event.preventDefault();
      removeSearchHistoryItem(selected.rawQuery);
      scheduleSearchSuggestions($('#search').value, { onFocus: !$('#search').value.trim() });
      toast('Búsqueda eliminada del historial.');
    }
  } else if (event.key === 'Tab' && suggestionsOpen && searchItemsCache.length) {
    const idx = activeSearchSuggestion >= 0 ? activeSearchSuggestion : 0;
    const candidate = searchItemsCache[idx];
    if (candidate?.completeText) {
      event.preventDefault();
      $('#search').value = candidate.completeText;
      scheduleSearchSuggestions($('#search').value);
    }
  } else if (event.key === 'Escape' && suggestionsOpen) {
    event.preventDefault();
    closeSearchSuggestions();
  } else if (event.key === 'Enter' && suggestionsOpen && activeSearchSuggestion >= 0 && searchItemsCache[activeSearchSuggestion]) {
    event.preventDefault();
    executeOmniboxItem(searchItemsCache[activeSearchSuggestion], { surface: 'search' });
  }
});
$('#search').addEventListener('blur', () => setTimeout(() => {
  if (!$('#searchSuggestions').contains(document.activeElement)) closeSearchSuggestions();
}, 0));
seedSearchHistoryFromBrowsingHistory();
$('#shortcuts').addEventListener('click', event => {
  const shortcut = event.target.closest('[data-url]');
  if (shortcut) navigate(activeTab(), shortcut.dataset.url);
});
$('#back').addEventListener('click', () => {
  const tab = activeTab();
  if (internalPageKey(tab?.url)) {
    if (tab.beforeInternalUrl) navigate(tab, tab.beforeInternalUrl);
    else $('#home').click();
    return;
  }
  const frame = tab?.frame;
  if (typeof frame?.back === 'function') frame.back().catch(() => {});
  else toast('No hay navegación atrás disponible.');
});
$('#forward').addEventListener('click', () => {
  if (internalPageKey(activeTab()?.url)) {
    toast('No hay navegación adelante disponible.');
    return;
  }
  const frame = activeTab()?.frame;
  if (typeof frame?.forward === 'function') frame.forward().catch(() => {});
  else toast('No hay navegación adelante disponible.');
});
$('#reload').addEventListener('click', () => {
  const tab = activeTab();
  const internalKey = internalPageKey(tab?.url);
  if (internalKey) {
    if (internalKey === 'easter-egg') resetEasterEgg();
    if (internalKey === 'about') renderAboutPage();
    if (internalKey === 'readme') loadReadme(true);
    if (internalKey === 'viewer') clearViewerSelection();
    if (internalKey === 'audio') clearAudioSelection();
    if (internalKey === 'vault' || internalKey === 'carpeta-cifrada') renderVaultPage();
    return;
  }
  if (typeof tab?.frame.reload === 'function') {
    blockedPage.hidden = true;
    $('#loadingBar').hidden = false;
    tab.frame.reload();
  } else if (tab?.url) {
    navigate(tab, tab.url);
  }
});
$('#home').addEventListener('click', () => {
  const tab = activeTab();
  if (!tab) return;
  tab.url = '';
  tab.title = 'Nueva pestaña';
  tab.beforeInternalUrl = '';
  if ('src' in tab.frame) tab.frame.src = 'about:blank';
  activate(tab.id);
  saveSession();
});
$('#bookmark').addEventListener('click', () => {
  const tab = activeTab();
  if (!tab?.url) return toast('Abre una página antes de guardarla.');
  const savedIndex = state.bookmarks.findIndex(item => item.url === tab.url);
  if (savedIndex >= 0) {
    state.bookmarks.splice(savedIndex, 1);
    toast('Marcador eliminado.');
  } else {
    state.bookmarks.unshift({ url: tab.url, title: tab.title });
    toast('Marcador guardado.');
  }
  localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
  $('#bookmark').classList.toggle('saved', savedIndex < 0);
});

$('#menuButton').addEventListener('click', () => {
  hideExtensionsMenu();
  menu.hidden = !menu.hidden;
  if (!menu.hidden) hideActivePageCursor();
  $('#menuButton').setAttribute('aria-expanded', String(!menu.hidden));
});
$('#extensionsButton').addEventListener('click', () => {
  hideMenu();
  const extensionsMenu = $('#extensionsMenu');
  extensionsMenu.hidden = !extensionsMenu.hidden;
  if (!extensionsMenu.hidden) hideActivePageCursor();
  $('#extensionsButton').setAttribute('aria-expanded', String(!extensionsMenu.hidden));
  if (!extensionsMenu.hidden) renderToolbarExtensions();
});
document.addEventListener('pointerdown', event => {
  if (!menu.hidden && !menu.contains(event.target) && !$('#menuButton').contains(event.target)) hideMenu();
  const extensionsMenu = $('#extensionsMenu');
  if (extensionsMenu && !extensionsMenu.hidden && !extensionsMenu.contains(event.target) && !$('#extensionsButton').contains(event.target)) {
    hideExtensionsMenu();
  }
});
$('#extensionsMenu').addEventListener('click', event => {
  const manage = event.target.closest('#openCustomizeFromExtensions');
  const storeBtn = event.target.closest('#openExtensionStoreCatalog');
  if (manage || storeBtn) {
    hideExtensionsMenu();
    $$('.addon-row input[data-addon]').forEach(input => {
      input.checked = Boolean(state.addons[input.dataset.addon]);
    });
    renderExtensionCatalog();
    renderUserPackages();
    openChromeDialog('#customizeDialog');
    if (storeBtn) {
      requestAnimationFrame(() => $('#extensionStoreHeading')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
    return;
  }
  const addonButton = event.target.closest('[data-toolbar-addon]');
  if (addonButton) {
    const key = addonButton.dataset.toolbarAddon;
    setAddon(key, !state.addons[key]);
    return;
  }
  const pkgButton = event.target.closest('[data-user-package-action]');
  if (!pkgButton) return;
  const { userPackageAction: action, packageId, siteHost } = pkgButton.dataset;
  if (action === 'toggle-extension') {
    const extension = state.userExtensions.find(item => item.id === packageId);
    if (!extension) return;
    extension.enabled = !extension.enabled;
    persistUserPackages();
    refreshActivePageExtensions();
    renderUserPackages();
    renderExtensionCatalog();
    toast(extension.enabled ? `«${extension.name}» activada.` : `«${extension.name}» desactivada.`);
  } else if (action === 'toggle-site-pause' && siteHost) {
    const extension = state.userExtensions.find(item => item.id === packageId);
    if (!extension) return;
    const paused = Array.isArray(extension.pausedSites) ? [...extension.pausedSites] : [];
    const idx = paused.indexOf(siteHost);
    if (idx >= 0) paused.splice(idx, 1);
    else paused.push(siteHost);
    extension.pausedSites = paused;
    persistUserPackages();
    refreshActivePageExtensions();
    renderUserPackages();
    toast(idx >= 0 ? `«${extension.name}» permitida en ${siteHost}.` : `«${extension.name}» pausada en ${siteHost}.`);
  } else if (action === 'summarize') {
    hideExtensionsMenu();
    summarizeActivePage(packageId);
  }
});
menu.addEventListener('click', event => {
  const action = event.target.closest('[data-menu-action]')?.dataset.menuAction;
  if (!action) return;
  hideMenu();
  if (action === 'openUpdate') {
    openChromeDialog('#settingsDialog');
    try { applySettings(); } catch {}
    renderUpdateStatusUI();
    requestAnimationFrame(() => $('#updatesHeading')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
  if (action === 'newtab') makeTab();
  if (action === 'copyUrl') copyActiveTabUrl();
  if (action === 'copySelection') copyActiveSelectionOrUrl();
  if (action === 'tabGroups') openTabGroupsDialog();
  if (action === 'audio') navigate(activeTab(), INTERNAL_PAGE_URLS.audio);
  if (action === 'chat') navigate(activeTab(), INTERNAL_PAGE_URLS.chat);
  if (action === 'aircast') navigate(activeTab(), INTERNAL_PAGE_URLS.aircast);
  if (action === 'vault') navigate(activeTab(), INTERNAL_PAGE_URLS.vault);
  if (action === 'bookmarks') {
    renderBookmarks();
    openChromeDialog('#bookmarksDialog');
  }
  if (action === 'history') {
    renderHistory();
    openChromeDialog('#historyDialog');
  }
  if (action === 'devosAccount') openDevosAccountDialog();
  if (action === 'googleAccounts') openChromeDialog('#googleAccountsDialog');
  if (action === 'shortcuts') {
    renderShortcutManager();
    openChromeDialog('#shortcutsDialog');
  }
  if (action === 'taskbar') {
    openTaskbarCustomizer();
  }
  if (action === 'customize') {
    $$('.addon-row input[data-addon]').forEach(input => {
      input.checked = Boolean(state.addons[input.dataset.addon]);
    });
    renderExtensionCatalog();
    renderUserPackages();
    openChromeDialog('#customizeDialog');
  }
  if (action === 'settings') {
    openChromeDialog('#settingsDialog');
    try { applySettings(); }
    catch (error) { console.error('No se pudieron actualizar las preferencias visibles.', error); }
    renderUpdateStatusUI();
  }
});
$('#assignTabGroup').addEventListener('click', () => {
  const tab = activeTab();
  if (!tab) return;
  tab.groupId = $('#tabGroupAssignment').value;
  const group = state.tabGroups.find(item => item.id === tab.groupId);
  if (group) group.collapsed = false;
  persistTabGroups();
  toast(tab.groupId ? 'Pestaña añadida al grupo.' : 'Pestaña fuera de los grupos.');
});
$('#tabGroupForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#tabGroupName').value.trim();
  if (!name) return;
  const group = { id: crypto.randomUUID(), name, color: $('#tabGroupColor').value, collapsed: false };
  state.tabGroups.push(group);
  const tab = activeTab();
  if (tab) tab.groupId = group.id;
  $('#tabGroupName').value = '';
  persistTabGroups();
  toast(`Grupo «${name}» creado.`);
});
$('#tabGroupList').addEventListener('click', event => {
  const assign = event.target.closest('[data-assign-tab-group]');
  const collapse = event.target.closest('[data-toggle-tab-group]');
  const rename = event.target.closest('[data-rename-tab-group]');
  const remove = event.target.closest('[data-remove-tab-group]');
  const groupId = assign?.dataset.assignTabGroup || collapse?.dataset.toggleTabGroup || rename?.dataset.renameTabGroup || remove?.dataset.removeTabGroup;
  const group = state.tabGroups.find(item => item.id === groupId);
  if (!group) return;
  if (assign) {
    if (activeTab()) activeTab().groupId = group.id;
    group.collapsed = false;
  } else if (collapse) {
    group.collapsed = !group.collapsed;
  } else if (rename) {
    const name = window.prompt('Nombre del grupo', group.name)?.trim();
    if (!name) return;
    group.name = name.slice(0, 28);
  } else if (remove) {
    state.tabs.forEach(tab => { if (tab.groupId === group.id) tab.groupId = ''; });
    state.tabGroups = state.tabGroups.filter(item => item.id !== group.id);
  }
  persistTabGroups();
});
$('#shortcutForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#shortcutName').value.trim();
  const url = canonicalWebsite($('#shortcutUrl').value);
  if (!name || !url) return toast('Escribe un nombre y una dirección web válida.');
  if (state.shortcuts.some(item => item.url === url)) return toast('Ese acceso ya existe.');
  state.shortcuts.push({ name, url });
  localStorage.setItem('shortcuts', JSON.stringify(state.shortcuts));
  $('#shortcutName').value = '';
  $('#shortcutUrl').value = '';
  renderShortcuts();
  renderShortcutManager();
  toast('Acceso rápido añadido.');
});
$('#shortcutManagerList').addEventListener('click', event => {
  const favoriteButton = event.target.closest('[data-toggle-favorite]');
  if (favoriteButton) {
    const shortcut = state.shortcuts[Number(favoriteButton.dataset.toggleFavorite)];
    if (shortcut) shortcut.favorite = !shortcut.favorite;
    localStorage.setItem('shortcuts', JSON.stringify(state.shortcuts));
    renderShortcuts();
    renderShortcutManager();
    return;
  }
  const button = event.target.closest('[data-remove-shortcut]');
  if (!button) return;
  state.shortcuts.splice(Number(button.dataset.removeShortcut), 1);
  localStorage.setItem('shortcuts', JSON.stringify(state.shortcuts));
  renderShortcuts();
  renderShortcutManager();
});
$('#clearHistory').addEventListener('click', () => {
  state.history = [];
  localStorage.setItem('history', JSON.stringify(state.history));
  renderHistory();
  toast('Historial borrado.');
});
$('#googleAccountsDialog').addEventListener('click', event => {
  const action = event.target.closest('[data-google-url]');
  if (!action) return;
  navigate(activeTab(), action.dataset.googleUrl);
  $('#googleAccountsDialog').close();
});
$('#editShortcuts').addEventListener('click', () => {
  renderShortcutManager();
  openChromeDialog('#shortcutsDialog');
});
$('#addFirstShortcut').addEventListener('click', () => $('#editShortcuts').click());
$$('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
$('#themeGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-theme-choice]');
  if (button) setTheme(button.dataset.themeChoice);
});
$('#accentPicker').addEventListener('input', event => {
  state.accent = event.target.value;
  localStorage.setItem('accent', state.accent);
  setTheme('custom');
});
$('#companionExtensionId').addEventListener('change', event => {
  state.settings.companionExtensionId = event.target.value.trim();
  saveSettings();
  setCompanionStatus(state.settings.companionExtensionId
    ? 'ID guardado. Pulsa «Probar conexión» para comprobarla.'
    : 'Sin extensión compañera configurada.');
});
$('#testCompanionExtension').addEventListener('click', testCompanionExtension);
$('#openExtensionStore').addEventListener('click', () => {
  openInChrome('https://chromewebstore.google.com/category/extensions');
});
$$('.addon-row input[data-addon]').forEach(input => {
  input.addEventListener('change', () => setAddon(input.dataset.addon, input.checked));
});

['blockAds', 'blockTrackers'].forEach(setting => {
  const input = document.getElementById(setting);
  if (!input) return;
  input.checked = Boolean(state.settings[setting]);
  input.addEventListener('change', () => {
    state.settings[setting] = input.checked;
    localStorage.setItem('settings', JSON.stringify(state.settings));
    refreshRequestBlocking();
    toast('Preferencia de bloqueo actualizada.');
  });
});
$('#fennecPackageFiles').addEventListener('change', event => importFennecPackages([...event.target.files]));
$('#customizeDialog').addEventListener('click', event => {
  const sampleLink = event.target.closest('[data-install-sample]');
  if (!sampleLink) return;
  event.preventDefault();
  installSamplePackage(sampleLink.dataset.installSample);
});
$('#customizeDialog').addEventListener('dragover', event => {
  if (!event.dataTransfer?.types?.includes('Files')) return;
  event.preventDefault();
  $('#customizeDialog').classList.add('package-dragging');
});
$('#customizeDialog').addEventListener('dragleave', event => {
  if (event.relatedTarget && $('#customizeDialog').contains(event.relatedTarget)) return;
  $('#customizeDialog').classList.remove('package-dragging');
});
$('#customizeDialog').addEventListener('drop', event => {
  if (!event.dataTransfer?.files?.length) return;
  event.preventDefault();
  $('#customizeDialog').classList.remove('package-dragging');
  importFennecPackages([...event.dataTransfer.files]);
});
$('#copyExtensionActionText')?.addEventListener('click', async () => {
  const text = $('#extensionActionText')?.textContent || '';
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    toast('Resumen copiado al portapapeles.');
  } catch {
    const temporary = document.createElement('textarea');
    temporary.value = text;
    document.body.append(temporary);
    temporary.select();
    const copied = document.execCommand('copy');
    temporary.remove();
    toast(copied ? 'Resumen copiado al portapapeles.' : 'No se pudo copiar el resumen.');
  }
});
$('#userPackageList').addEventListener('click', event => {
  const button = event.target.closest('[data-user-package-action]');
  if (!button) return;
  const { userPackageAction: action, packageId } = button.dataset;
  if (action === 'apply-theme') {
    setTheme(`fct:${packageId}`);
    renderUserPackages();
    renderThemeStudio?.();
  } else if (action === 'edit-theme') {
    openThemeInStudio(packageId);
  } else if (action === 'export-theme') {
    exportUserTheme(packageId);
  } else if (action === 'toggle-extension') {
    const extension = state.userExtensions.find(item => item.id === packageId);
    if (!extension) return;
    extension.enabled = !extension.enabled;
    persistUserPackages();
    refreshActivePageExtensions();
    renderUserPackages();
    renderExtensionCatalog();
    toast(extension.enabled ? `«${extension.name}» activada.` : `«${extension.name}» desactivada.`);
  } else if (action === 'edit-extension') {
    editExtensionInBuilder(packageId);
  } else if (action === 'export-extension') {
    exportUserExtension(packageId);
  } else if (action === 'summarize') {
    summarizeActivePage(packageId);
  } else if (action === 'remove-package') {
    const isTheme = state.userThemes.some(item => item.id === packageId);
    const isExtension = state.userExtensions.some(item => item.id === packageId);
    if (isTheme) state.userThemes = state.userThemes.filter(item => item.id !== packageId);
    if (isExtension) state.userExtensions = state.userExtensions.filter(item => item.id !== packageId);
    persistUserPackages();
    if (isTheme && state.theme === `fct:${packageId}`) setTheme('firefox');
    if (isExtension) refreshActivePageExtensions();
    renderThemeGrid();
    renderUserPackages();
    renderExtensionCatalog();
    renderThemeStudio?.();
    renderExtensionStudio?.();
    toast('Paquete eliminado.');
  }
});
$('#searchEngine').addEventListener('change', event => {
  state.settings.searchEngine = event.target.value;
  saveSettings();
  toast('Buscador predeterminado actualizado.');
});
$('#cursorPreset').addEventListener('change', event => {
  state.spaceAutoCursor = false;
  localStorage.setItem('spaceAutoCursor', '0');
  state.settings.cursorPreset = event.target.value;
  persistSettings();
  applyCursorPreset(state.settings.cursorPreset);
  toast(state.settings.cursorPreset === 'default' ? 'Cursor del sistema restaurado.' : 'Estilo de cursor actualizado.');
});
$('#designStyle')?.addEventListener('change', event => {
  state.settings.designStyle = ['default', 'material-you'].includes(event.target.value) ? event.target.value : 'default';
  document.body.dataset.design = state.settings.designStyle;
  persistSettings();
  toast(state.settings.designStyle === 'material-you' ? 'Diseño Material You activado.' : 'Diseño estándar restaurado.');
});
$('#tabsPosition')?.addEventListener('change', event => {
  setTabsPosition(event.target.value);
});
$('#tabsPositionSettings')?.addEventListener('change', event => {
  setTabsPosition(event.target.value);
});
$('#fontPreset')?.addEventListener('change', event => {
  setFontPreset(event.target.value);
});
$('#fontPresetSettings')?.addEventListener('change', event => {
  setFontPreset(event.target.value);
});
$('#compactMode').addEventListener('change', event => {
  state.settings.compact = event.target.checked;
  saveSettings();
});
$('#reduceMotion').addEventListener('change', event => {
  state.settings.reduceMotion = event.target.checked;
  saveSettings();
});
$('#homeBackgroundColor').addEventListener('input', event => {
  state.homepage.backgroundColor = event.target.value;
  try { localStorage.setItem('fennecHomepage', JSON.stringify(state.homepage)); }
  catch { toast('No hay espacio disponible para guardar los ajustes de la página de inicio.'); }
  applyHomepageAppearance();
  if (state.theme === 'automatic' && !activeTab()?.url) {
    applyAutomaticTheme(activeTab());
  }
});
$('#homeClockEnabled').addEventListener('change', event => { state.homepage.showClock = event.target.checked; saveHomepageSettings(); });
$('#homeWeatherEnabled').addEventListener('change', event => { state.homepage.showWeather = event.target.checked; saveHomepageSettings(); });
$('#homeNewsEnabled').addEventListener('change', event => { state.homepage.showNews = event.target.checked; saveHomepageSettings(); });
$('#homeWeatherCity').addEventListener('change', event => {
  state.homepage.weatherCity = event.target.value.trim().slice(0, 80) || 'Madrid, España';
  homepageWeatherCache = null;
  saveHomepageSettings();
});
$('#homeNewsFeed').addEventListener('change', event => {
  try {
    const feed = new URL(event.target.value.trim());
    if (feed.protocol !== 'https:') throw new Error();
    state.homepage.newsFeed = feed.href;
    homepageNewsCache = null;
    saveHomepageSettings();
  } catch {
    event.target.value = state.homepage.newsFeed;
    toast('Usa una dirección HTTPS válida para el canal RSS.');
  }
});
$('#homeBackgroundFile').addEventListener('change', async event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  if (!/^image\/(png|jpeg|webp|gif)$/i.test(file.type) || file.size > 6 * 1024 * 1024) {
    toast('Elige una imagen PNG, JPG, WebP o GIF de hasta 6 MB.');
    return;
  }
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1920 / bitmap.width, 1200 / bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const image = canvas.toDataURL('image/webp', .82);
    if (image.length > 1900000) throw new Error('La imagen procesada aún es demasiado grande.');
    state.homepage.backgroundImage = image;
    saveHomepageSettings();
    toast('Fondo de inicio actualizado.');
  } catch (error) {
    toast(error.message || 'No se pudo procesar esa imagen.');
  }
});
$('#clearHomeBackground').addEventListener('click', () => {
  state.homepage.backgroundImage = '';
  saveHomepageSettings();
  toast('Se ha quitado la imagen de fondo.');
});
$('#editHomePage').addEventListener('click', () => {
  openChromeDialog('#settingsDialog');
  requestAnimationFrame(() => $('#homeAppearanceHeading').scrollIntoView({ block: 'start' }));
});
$('#homeWidgets').addEventListener('click', event => {
  const refresh = event.target.closest('[data-refresh-home-widget]');
  if (refresh) {
    const body = refresh.closest('.home-widget')?.querySelector('.home-widget-body');
    if (refresh.dataset.refreshHomeWidget === 'weather') loadHomepageWeather(body, state.homepage.weatherCity, true);
    else loadHomepageNews(body, state.homepage.newsFeed, true);
  }
  const newsItem = event.target.closest('[data-home-news-url]');
  if (newsItem && activeTab()) navigate(activeTab(), newsItem.dataset.homeNewsUrl);
});
$('#restoreSession').addEventListener('change', event => {
  state.settings.restoreSession = event.target.checked;
  saveSettings();
  toast(event.target.checked ? 'Se restaurarán las pestañas al iniciar.' : 'Se iniciará con una pestaña nueva.');
});
$('#showHomeAtStartup').addEventListener('change', event => {
  state.settings.showHomeAtStartup = event.target.checked;
  saveSettings();
});
$('#searchInNewTab').addEventListener('change', event => {
  state.settings.searchInNewTab = event.target.checked;
  saveSettings();
});
$('#openUnsupportedInChrome')?.addEventListener('change', event => {
  state.settings.openUnsupportedInChrome = event.target.checked;
  localStorage.setItem('fennecMigratedAutoOpenChrome', '1');
  saveSettings();
  toast(event.target.checked
    ? 'Se abrirá Chrome automáticamente si Controlled Frame no está disponible.'
    : 'Apertura automática en Chrome desactivada.');
});
$('#pageZoom').addEventListener('change', event => setPageZoom(Number(event.target.value), true));
$('#blockPopups').addEventListener('change', event => {
  state.settings.blockPopups = event.target.checked;
  saveSettings();
  toast(event.target.checked ? 'Ventanas emergentes bloqueadas.' : 'Ventanas emergentes permitidas.');
});
$('#uiLanguage')?.addEventListener('change', event => {
  state.settings.language = event.target.value;
  homepageWeatherCache = null;
  saveSettings();
  renderHomeWidgets();
  toast('Idioma actualizado.');
});
$('#exportBrowserData')?.addEventListener('click', exportAllBrowserData);
$('#importBrowserDataFile')?.addEventListener('change', event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (file) importAllBrowserData(file);
});
$('#reopenFirstRunSetup')?.addEventListener('click', () => {
  $('#settingsDialog')?.close();
  openFirstRunSetup();
});
$('#clearBrowsingData').addEventListener('click', clearBrowsingData);
$('#clearSitePermissions').addEventListener('click', () => {
  state.sitePermissions = {};
  localStorage.setItem('sitePermissions', JSON.stringify(state.sitePermissions));
  renderSitePermissions();
  toast('Se borraron las decisiones de permisos guardadas.');
});
$$('[data-permission-answer]').forEach(button => {
  button.addEventListener('click', () => answerPermissionPrompt(
    button.dataset.permissionAnswer,
    button.hasAttribute('data-remember-permission')
  ));
});
$('#permissionPromptDismiss').addEventListener('click', () => answerPermissionPrompt('deny'));
$('#permissionPromptDialog').addEventListener('cancel', event => {
  event.preventDefault();
  answerPermissionPrompt('deny');
});
$('#loadDevGuide').addEventListener('click', () => {
  if ($('#loadDevGuide').dataset.showingGuide === 'true') {
    $('#loadDevGuide').textContent = 'Ver guía de extensiones y temas (.fcx/.fct)';
    delete $('#loadDevGuide').dataset.showingGuide;
    loadReadme(true);
  } else {
    loadReadmeDevGuide();
  }
});
$('#chatDisplayName').addEventListener('change', event => {
  state.chatName = event.target.value.trim().slice(0, 32) || 'Invitado';
  event.target.value = state.chatName;
  localStorage.setItem('chatName', state.chatName);
  if (typeof syncDevosNameFromChat === 'function') syncDevosNameFromChat(state.chatName);
  setChatStatus(`Tu nombre visible en sala es ${state.chatName}.`);
});
$('#createChatInvite').addEventListener('click', createChatInvite);
$('#copyChatInvite').addEventListener('click', () => copyChatCode('chatInviteCode', 'Invitación'));
$('#acceptChatInvite').addEventListener('click', acceptChatInvite);
$('#copyChatAnswer').addEventListener('click', () => copyChatCode('chatAnswerCode', 'Respuesta'));
$('#completeChatConnection').addEventListener('click', completeChatConnection);
$('#chatPeerList').addEventListener('click', event => {
  const button = event.target.closest('[data-chat-disconnect]');
  if (button) disconnectChatPeer(button.dataset.chatDisconnect);
});
$('#chatComposer').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#chatMessageInput');
  const val = input.value;
  input.value = '';
  input.style.height = '';
  sendChatMessage(val);
});
$('#chatMessageInput')?.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    $('#chatComposer')?.requestSubmit();
  }
});
$('#chatMessageInput')?.addEventListener('paste', event => {
  const files = [...(event.clipboardData?.files || [])].filter(f => /^(image|video)\//i.test(f.type));
  if (files.length && typeof queueChatMediaFiles === 'function') {
    event.preventDefault();
    queueChatMediaFiles(files);
  }
});
$('#easterCloseTarget').addEventListener('click', shootEasterEggArrow);
$('#easterRetry').addEventListener('click', resetEasterEgg);
$('#viewerFiles').addEventListener('change', event => acceptViewerFiles(event.target.files));
$('#audioFiles').addEventListener('change', event => acceptAudioFiles(event.target.files));
$('#audioPlayPause').addEventListener('click', () => {
  if (audioSource) pauseAudioPlayback();
  else startAudioPlayback();
});
$('#audioPrevious').addEventListener('click', () => {
  if (audioFileIndex > 0) loadAudioTrack(audioFileIndex - 1, true);
});
$('#audioNext').addEventListener('click', () => {
  if (audioFileIndex >= 0 && audioFileIndex < audioFiles.length - 1) loadAudioTrack(audioFileIndex + 1, true);
});
$('#audioSeek').addEventListener('input', () => {
  if (!audioBuffer) return;
  const wasPlaying = Boolean(audioSource);
  if (wasPlaying) pauseAudioPlayback();
  audioOffset = Number($('#audioSeek').value) / 1000 * audioBuffer.duration;
  updateAudioProgress();
  if (wasPlaying) startAudioPlayback();
});
$('#audioVolume').addEventListener('input', event => {
  if (audioGain) audioGain.gain.value = Number(event.target.value);
});
$('#audioPlaylist').addEventListener('click', event => {
  const button = event.target.closest('[data-audio-index]');
  if (button) loadAudioTrack(Number(button.dataset.audioIndex), true);
});
$('#viewerDropZone').addEventListener('click', () => $('#viewerFiles').click());
$('#viewerDropZone').addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    $('#viewerFiles').click();
  }
});
$('#viewerDropZone').addEventListener('dragover', event => {
  event.preventDefault();
  event.currentTarget.classList.add('dragging');
});
$('#viewerDropZone').addEventListener('dragleave', event => event.currentTarget.classList.remove('dragging'));
$('#viewerDropZone').addEventListener('drop', event => {
  event.preventDefault();
  event.currentTarget.classList.remove('dragging');
  acceptViewerFiles(event.dataTransfer?.files || []);
});
$('#retryPage').addEventListener('click', () => {
  const tab = activeTab();
  if (tab?.url) navigate(tab, tab.url);
});
$('#openInChrome').addEventListener('click', () => {
  const url = activeTab()?.url;
  if (url) openInChrome(url);
});
$('#blockedHome').addEventListener('click', () => $('#home').click());
$('#copyBlockedUrl').addEventListener('click', async () => {
  const url = activeTab()?.url || '';
  try {
    await navigator.clipboard.writeText(url);
    toast('Dirección copiada.');
  } catch {
    const temporary = document.createElement('textarea');
    temporary.value = url;
    document.body.append(temporary);
    temporary.select();
    const copied = document.execCommand('copy');
    temporary.remove();
    toast(copied ? 'Dirección copiada.' : 'No se pudo copiar la dirección.');
  }
});
document.addEventListener('keydown', event => {
  if (!state.settings.keyboardShortcuts) return;
  if (event.altKey && event.key === 'ArrowLeft') {
    event.preventDefault();
    $('#back').click();
    return;
  }
  if (event.altKey && event.key === 'ArrowRight') {
    event.preventDefault();
    $('#forward').click();
    return;
  }
  if (!event.ctrlKey && !event.metaKey) return;
  const key = event.key.toLowerCase();
  if (key === '+' || key === '=' || key === '-') {
    event.preventDefault();
    const zooms = [75, 90, 100, 110, 125, 150];
    const currentZoom = Number(state.settings.pageZoom || 100);
    if (key === '-') {
      setPageZoom([...zooms].reverse().find(zoom => zoom < currentZoom) || zooms[0], true);
    } else {
      setPageZoom(zooms.find(zoom => zoom > currentZoom) || zooms[zooms.length - 1], true);
    }
  } else if (key === '0') {
    event.preventDefault();
    setPageZoom(100, true);
  } else if (key === 't') {
    event.preventDefault();
    makeTab();
  } else if (key === 'w') {
    event.preventDefault();
    if (activeTab()) closeTab(activeTab().id);
  } else if (key === 'l') {
    event.preventDefault();
    address.focus();
    address.select();
  } else if (key === 'r') {
    event.preventDefault();
    $('#reload').click();
  } else if (key === 'd') {
    event.preventDefault();
    $('#bookmark').click();
  } else if (event.shiftKey && key === 'c') {
    event.preventDefault();
    copyActiveTabUrl();
  }
});

syncInternalAddonsState();
setTheme(state.theme, { preserveCursor: true });
applySettings();
loadTennisBallCursorAsset();
loadArrowCursorAsset();
$$('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => ensureCursorOnTop());
  try {
    const dialogObserver = new MutationObserver(() => {
      if (dialog.open) hideActivePageCursor();
      ensureCursorOnTop();
      requestAnimationFrame(() => ensureCursorOnTop());
    });
    dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  } catch {}
});
applyCursorPreset(state.settings.cursorPreset);
renderHomeWidgets();
$('#accentPicker').value = state.accent;
$('#appVersion').textContent = `Fennec ${APP_VERSION} "${APP_CODENAME}"`;
$('#iwaOrigin').textContent = `${location.origin}/*`;
$('#companionExtensionId').value = state.settings.companionExtensionId || '';
$('#chatDisplayName').value = state.chatName;
if (state.settings.companionExtensionId) setCompanionStatus('ID guardado. Pulsa «Probar conexión» para comprobarla.');
renderExtensionCatalog();
renderUserPackages();
renderChatPeers();
renderShortcuts();
renderBookmarks();
renderHistory();
window.addEventListener('pointermove', event => {
  if (state.theme === 'aurora') {
    document.documentElement.style.setProperty('--aurora-mouse-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--aurora-mouse-y', `${event.clientY}px`);
  }
}, { passive: true });
window.addEventListener('pointerleave', () => {
  if (state.theme === 'aurora') {
    document.documentElement.style.setProperty('--aurora-mouse-x', '-999px');
    document.documentElement.style.setProperty('--aurora-mouse-y', '-999px');
  }
}, { passive: true });
let nyanBoostTimer = null;
$('#nyanCatButton')?.addEventListener('click', event => {
  const runner = $('.nyan-runner-stage');
  if (runner) {
    runner.classList.add('nyan-boost');
    clearTimeout(nyanBoostTimer);
    nyanBoostTimer = setTimeout(() => runner.classList.remove('nyan-boost'), 950);
  }
  const sparklesLayer = $('#nyanSparkles');
  if (sparklesLayer && document.body.dataset.reduceMotion !== 'true') {
    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.55;
    const cy = rect.top + rect.height * 0.5;
    const palette = ['#ff0000', '#ff9900', '#ffff00', '#33ff00', '#0099ff', '#ff77b7', '#ffffff'];
    for (let i = 0; i < 12; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'nyan-sparkle';
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.35;
      const dist = 28 + Math.random() * 48;
      dot.style.left = `${cx}px`;
      dot.style.top = `${cy}px`;
      dot.style.setProperty('--sparkle-color', palette[i % palette.length]);
      dot.style.setProperty('--sx', `${Math.round(Math.cos(angle) * dist)}px`);
      dot.style.setProperty('--sy', `${Math.round(Math.sin(angle) * dist)}px`);
      sparklesLayer.append(dot);
      setTimeout(() => dot.remove(), 760);
    }
  }
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [622.25, 659.25, 739.99, 987.77, 739.99, 987.77, 1108.73, 987.77];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      const start = ctx.currentTime + index * 0.068;
      gain.gain.setValueAtTime(0.04, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.062);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.066);
    });
    setTimeout(() => ctx.close().catch(() => {}), 750);
  } catch {}
});
$('#customizeSectionNav')?.addEventListener('click', event => {
  const pill = event.target.closest('[data-scroll-target]');
  if (!pill) return;
  document.getElementById(pill.dataset.scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#extensionCatalogGrid')?.addEventListener('click', event => {
  const btn = event.target.closest('[data-catalog-install]');
  if (!btn) return;
  installCatalogExtension(btn.dataset.catalogInstall);
});
$('#openExtensionStudioBtn')?.addEventListener('click', () => {
  openExtensionInStudio('');
});
$('#openThemeStudioBtn')?.addEventListener('click', () => {
  openThemeInStudio('');
});
$('#openTaskbarCustomizerBtn')?.addEventListener('click', event => {
  event.preventDefault();
  event.stopPropagation();
  openTaskbarCustomizer();
});
$('#openTaskbarFromSettingsBtn')?.addEventListener('click', event => {
  event.preventDefault();
  event.stopPropagation();
  openTaskbarCustomizer();
});
document.addEventListener('click', event => {
  const trigger = event.target.closest?.('#openTaskbarCustomizerBtn, #openTaskbarFromSettingsBtn');
  if (!trigger) return;
  openTaskbarCustomizer();
});

function renderFendevHubPage() {
  const grid = $('#fendevHubGrid');
  if (!grid) return;
  grid.replaceChildren();
  const cards = [
    { icon: 'command', title: 'Barra de tareas', url: 'fendev://taskbar', desc: 'Personaliza botones, orden, accesos fijados, estilo Dock/Cristal y colores en cualquier tema.' },
    { icon: 'theme', title: 'Estudio de Temas Externos', url: 'fendev://theme', desc: 'Crea temas .fct animados con fondo customizado, iconos SVG propios, animaciones y CSS total.' },
    { icon: 'extension', title: 'Estudio de Extensiones', url: 'fendev://extension', desc: 'Crea e importa extensiones reales estilo Firefox/Chrome con JS, DOM y Manifest V3.' },
    { icon: 'calc', title: 'Calculadora Científica', url: 'fendev://calc', desc: 'Expresiones científicas, trigonometría, bases HEX/DEC/BIN, conversor e historial.' },
    { icon: 'vault', title: 'Carpeta Cifrada', url: 'fendev://vault', desc: 'Bóveda local AES-GCM de 256 bits para guardar notas secretas y archivos.' },
    { icon: 'aircast', title: 'AirCast · Apple TV', url: 'fendev://aircast', desc: 'Duplica la pantalla de Fennec a tu Apple TV por AirPlay con soporte de PIN en pantalla y Direct Sockets.' },
    { icon: 'chat', title: 'Fennec Chat', url: 'fendev://chat', desc: 'Salas en tiempo real con Supabase Realtime + Storage (imágenes y vídeos), Direct Sockets LAN y WebRTC.' },
    { icon: 'devos', title: 'Cuenta Fennec (Devos)', url: 'fendev://devos', desc: 'Inicia sesión o crea tu cuenta Fennec (Devos) con Auth0 SPA (PKCE en memoria) sincronizada con Fennec Chat.' },
    { icon: 'audio', title: 'Reproductor de Audio', url: 'fendev://audio', desc: 'Escucha archivos .mp3, .ogg y .wav locales con Web Audio sin salir de Fennec.' },
    { icon: 'viewer', title: 'Visor de Archivos', url: 'fendev://viewer', desc: 'Abre imágenes, SVG, PDF, vídeo y texto localmente sin subir archivos.' },
    { icon: 'readme', title: 'README y Novedades', url: 'fendev://readme', desc: 'Historial completo de versiones y guía técnica de Fennec.' },
    { icon: 'about', title: 'Acerca de Fennec', url: 'fendev://about', desc: 'Versión instalada, rama Star/Beta, Chromium y origen IWA.' },
    { icon: 'fox', title: 'El Rincón Secreto', url: 'fendev://easter-egg', desc: 'Minijuego interactivo de la ballesta de lápices de Fennec.' }
  ];
  cards.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'fendev-hub-card';
    const top = document.createElement('div');
    top.className = 'fendev-hub-card-top';
    const icon = document.createElement('span');
    icon.className = 'fendev-hub-icon';
    appendFennecIcon(icon, item.icon, 'fox');
    const urlTag = document.createElement('span');
    urlTag.className = 'fendev-hub-url';
    urlTag.textContent = item.url;
    top.append(icon, urlTag);
    const title = document.createElement('b');
    title.textContent = item.title;
    const desc = document.createElement('small');
    desc.textContent = item.desc;
    card.append(top, title, desc);
    card.addEventListener('click', () => navigate(activeTab(), item.url));
    grid.append(card);
  });
}

/* fendev://calc Scientific & Programmer Calculator */
const calcState = {
  angleMode: 'DEG',
  lastAns: 0,
  history: Array.isArray(readSaved('fennecCalcHistory', [])) ? readSaved('fennecCalcHistory', []) : []
};

function evaluateSciCalc(rawInput, { angleMode = 'DEG', ans = 0 } = {}) {
  let raw = String(rawInput || '').trim();
  if (!raw) return null;
  raw = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/,/g, '.')
    .replace(/(\d+(?:\.\d+)?)\s*%/g, '($1/100)');
  const tokens = [];
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    if (/\s/.test(ch)) { i += 1; continue; }
    if (/[0-9.]/.test(ch)) {
      let num = '';
      while (i < raw.length && /[0-9.]/.test(raw[i])) { num += raw[i]; i += 1; }
      const val = Number(num);
      if (!Number.isFinite(val)) throw new Error('Número inválido');
      tokens.push({ type: 'num', value: val });
      continue;
    }
    if (/[a-z]/i.test(ch)) {
      let word = '';
      while (i < raw.length && /[a-z]/i.test(raw[i])) { word += raw[i]; i += 1; }
      const lower = word.toLowerCase();
      if (lower === 'pi') tokens.push({ type: 'num', value: Math.PI });
      else if (lower === 'e') tokens.push({ type: 'num', value: Math.E });
      else if (lower === 'ans') tokens.push({ type: 'num', value: Number(ans) || 0 });
      else if (['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sqrt', 'log', 'ln', 'abs', 'round', 'floor', 'ceil'].includes(lower)) {
        tokens.push({ type: 'fn', value: lower });
      } else {
        throw new Error(`Símbolo desconocido: ${word}`);
      }
      continue;
    }
    if ('+-*/^%!()'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    throw new Error(`Carácter no admitido: ${ch}`);
  }
  if (!tokens.length) return null;
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];
  const trigFactor = angleMode === 'DEG' ? Math.PI / 180 : 1;
  const factorial = n => {
    if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error('Factorial fuera de rango');
    let r = 1;
    for (let k = 2; k <= n; k += 1) r *= k;
    return r;
  };
  const parseExpr = () => {
    let left = parseTerm();
    while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = next().value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  };
  const parseTerm = () => {
    let left = parsePower();
    while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
      const op = next().value;
      const right = parsePower();
      if ((op === '/' || op === '%') && right === 0) throw new Error('División entre cero');
      if (op === '*') left *= right;
      else if (op === '/') left /= right;
      else left %= right;
    }
    return left;
  };
  const parsePower = () => {
    const base = parsePostfix();
    if (peek()?.type === 'op' && peek().value === '^') {
      next();
      return Math.pow(base, parsePower());
    }
    return base;
  };
  const parsePostfix = () => {
    let val = parseUnary();
    while (peek()?.type === 'op' && peek().value === '!') {
      next();
      val = factorial(val);
    }
    return val;
  };
  const parseUnary = () => {
    if (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = next().value;
      const val = parseUnary();
      return op === '-' ? -val : val;
    }
    return parsePrimary();
  };
  const parsePrimary = () => {
    const tok = next();
    if (!tok) throw new Error('Expresión incompleta');
    if (tok.type === 'num') return tok.value;
    if (tok.type === 'fn') {
      const open = next();
      if (open?.type !== 'op' || open.value !== '(') throw new Error(`Falta "(" en ${tok.value}`);
      const arg = parseExpr();
      const close = next();
      if (close?.type !== 'op' || close.value !== ')') throw new Error('Falta ")"');
      switch (tok.value) {
        case 'sin': return Math.sin(arg * trigFactor);
        case 'cos': return Math.cos(arg * trigFactor);
        case 'tan': return Math.tan(arg * trigFactor);
        case 'asin': return angleMode === 'DEG' ? Math.asin(arg) * (180 / Math.PI) : Math.asin(arg);
        case 'acos': return angleMode === 'DEG' ? Math.acos(arg) * (180 / Math.PI) : Math.acos(arg);
        case 'atan': return angleMode === 'DEG' ? Math.atan(arg) * (180 / Math.PI) : Math.atan(arg);
        case 'sqrt': if (arg < 0) throw new Error('Raíz negativa'); return Math.sqrt(arg);
        case 'log': if (arg <= 0) throw new Error('Logaritmo no válido'); return Math.log10(arg);
        case 'ln': if (arg <= 0) throw new Error('Logaritmo no válido'); return Math.log(arg);
        case 'abs': return Math.abs(arg);
        case 'round': return Math.round(arg);
        case 'floor': return Math.floor(arg);
        case 'ceil': return Math.ceil(arg);
        default: throw new Error('Función desconocida');
      }
    }
    if (tok.type === 'op' && tok.value === '(') {
      const val = parseExpr();
      const close = next();
      if (close?.type !== 'op' || close.value !== ')') throw new Error('Falta ")"');
      return val;
    }
    throw new Error('Sintaxis no válida');
  };
  const result = parseExpr();
  if (pos !== tokens.length || !Number.isFinite(result)) throw new Error('Expresión inválida');
  return Math.round((result + Number.EPSILON) * 1e10) / 1e10;
}

const CALC_CONV_UNITS = Object.freeze({
  temp: [
    { id: 'c', label: '°C' },
    { id: 'f', label: '°F' },
    { id: 'k', label: 'K' }
  ],
  length: [
    { id: 'm', label: 'm', factor: 1 },
    { id: 'km', label: 'km', factor: 1000 },
    { id: 'cm', label: 'cm', factor: 0.01 },
    { id: 'mm', label: 'mm', factor: 0.001 },
    { id: 'mi', label: 'mi', factor: 1609.344 },
    { id: 'ft', label: 'ft', factor: 0.3048 },
    { id: 'in', label: 'in', factor: 0.0254 }
  ],
  data: [
    { id: 'b', label: 'B', factor: 1 },
    { id: 'kb', label: 'KB', factor: 1024 },
    { id: 'mb', label: 'MB', factor: 1024 ** 2 },
    { id: 'gb', label: 'GB', factor: 1024 ** 3 },
    { id: 'tb', label: 'TB', factor: 1024 ** 4 }
  ],
  speed: [
    { id: 'kmh', label: 'km/h', factor: 1 / 3.6 },
    { id: 'ms', label: 'm/s', factor: 1 },
    { id: 'mph', label: 'mph', factor: 0.44704 },
    { id: 'kn', label: 'nudos', factor: 0.514444 }
  ]
});

function updateCalcBases(num) {
  const validInt = typeof num === 'number' && Number.isInteger(num) && Math.abs(num) <= 0x7fffffff;
  $('#calcBaseHex').textContent = validInt ? `0x${(num >>> 0).toString(16).toUpperCase()}` : '—';
  $('#calcBaseDec').textContent = typeof num === 'number' && Number.isFinite(num) ? String(num) : '—';
  $('#calcBaseOct').textContent = validInt ? `0o${(num >>> 0).toString(8)}` : '—';
  $('#calcBaseBin').textContent = validInt ? `0b${(num >>> 0).toString(2)}` : '—';
}

function updateCalcConverterUnits() {
  const cat = $('#calcConvCategory')?.value || 'temp';
  const list = CALC_CONV_UNITS[cat] || CALC_CONV_UNITS.temp;
  const from = $('#calcConvFrom');
  const to = $('#calcConvTo');
  if (!from || !to) return;
  from.replaceChildren();
  to.replaceChildren();
  list.forEach((u, idx) => {
    const o1 = document.createElement('option');
    o1.value = u.id;
    o1.textContent = u.label;
    const o2 = o1.cloneNode(true);
    from.append(o1);
    to.append(o2);
    if (idx === 0) from.value = u.id;
    if (idx === 1) to.value = u.id;
  });
  computeCalcConversion();
}

function computeCalcConversion() {
  const cat = $('#calcConvCategory')?.value || 'temp';
  const val = parseFloat($('#calcConvValue')?.value || '0');
  const fromId = $('#calcConvFrom')?.value;
  const toId = $('#calcConvTo')?.value;
  const outEl = $('#calcConvOutput');
  if (!outEl) return;
  if (!Number.isFinite(val)) { outEl.textContent = '—'; return; }
  let res = val;
  if (cat === 'temp') {
    const celsius = fromId === 'c' ? val : (fromId === 'f' ? (val - 32) * (5 / 9) : val - 273.15);
    res = toId === 'c' ? celsius : (toId === 'f' ? celsius * (9 / 5) + 32 : celsius + 273.15);
  } else {
    const list = CALC_CONV_UNITS[cat] || [];
    const uFrom = list.find(u => u.id === fromId);
    const uTo = list.find(u => u.id === toId);
    if (uFrom && uTo) res = (val * uFrom.factor) / uTo.factor;
  }
  const rounded = Math.round((res + Number.EPSILON) * 1e6) / 1e6;
  const unitLabel = (CALC_CONV_UNITS[cat] || []).find(u => u.id === toId)?.label || '';
  outEl.textContent = `${rounded} ${unitLabel}`;
}

function renderCalcHistory() {
  const list = $('#calcHistoryList');
  if (!list) return;
  list.replaceChildren();
  if (!calcState.history.length) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = 'Aún no hay cálculos guardados.';
    list.append(empty);
    return;
  }
  calcState.history.forEach(entry => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'calc-history-item';
    const small = document.createElement('small');
    small.textContent = `${entry.expr} (${entry.mode || 'DEG'})`;
    const b = document.createElement('b');
    b.textContent = `= ${entry.result}`;
    btn.append(small, b);
    btn.addEventListener('click', () => {
      const input = $('#calcExprInput');
      if (input) {
        input.value = entry.expr;
        renderCalcLivePreview();
        input.focus();
      }
    });
    list.append(btn);
  });
}

function renderCalcLivePreview() {
  const expr = $('#calcExprInput')?.value || '';
  const live = $('#calcLiveOutput');
  if (!live) return;
  if (!expr.trim()) {
    live.textContent = '0';
    updateCalcBases(0);
    return;
  }
  try {
    const value = evaluateSciCalc(expr, { angleMode: calcState.angleMode, ans: calcState.lastAns });
    if (value === null) {
      live.textContent = '0';
      updateCalcBases(0);
    } else {
      live.textContent = String(value);
      updateCalcBases(value);
    }
  } catch {
    live.textContent = '…';
    updateCalcBases(null);
  }
}

function renderCalcPage() {
  if ($('#calcAngleToggle')) $('#calcAngleToggle').textContent = calcState.angleMode;
  renderCalcLivePreview();
  renderCalcHistory();
}

function initCalcPage() {
  const input = $('#calcExprInput');
  if (!input) return;
  updateCalcConverterUnits();
  const commitCalculation = () => {
    const expr = input.value.trim();
    if (!expr) return;
    try {
      const result = evaluateSciCalc(expr, { angleMode: calcState.angleMode, ans: calcState.lastAns });
      if (result === null) return;
      calcState.lastAns = result;
      $('#calcHistoryLine').textContent = `${expr} =`;
      $('#calcLiveOutput').textContent = String(result);
      updateCalcBases(result);
      calcState.history = [{ expr, result: String(result), mode: calcState.angleMode }, ...calcState.history.filter(h => h.expr !== expr)].slice(0, 25);
      localStorage.setItem('fennecCalcHistory', JSON.stringify(calcState.history));
      renderCalcHistory();
      input.value = String(result);
    } catch (error) {
      $('#calcHistoryLine').textContent = error.message || 'Error en expresión';
      $('#calcLiveOutput').textContent = 'Error';
    }
  };
  input.addEventListener('input', renderCalcLivePreview);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      commitCalculation();
    } else if (event.key === 'Escape') {
      input.value = '';
      $('#calcHistoryLine').textContent = 'Listo · Escribe o usa el teclado';
      renderCalcLivePreview();
    }
  });
  $('#calcKeypad')?.addEventListener('click', event => {
    const btn = event.target.closest('button');
    if (!btn) return;
    const insert = btn.dataset.calcInsert;
    const action = btn.dataset.calcAction;
    if (insert !== undefined) {
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.value = input.value.slice(0, start) + insert + input.value.slice(end);
      const pos = start + insert.length;
      input.setSelectionRange(pos, pos);
      input.focus();
      renderCalcLivePreview();
    } else if (action === 'clear') {
      input.value = '';
      $('#calcHistoryLine').textContent = 'Listo · Escribe o usa el teclado';
      input.focus();
      renderCalcLivePreview();
    } else if (action === 'backspace') {
      input.value = input.value.slice(0, -1);
      input.focus();
      renderCalcLivePreview();
    } else if (action === 'ans') {
      input.value += String(calcState.lastAns ?? 0);
      input.focus();
      renderCalcLivePreview();
    } else if (action === 'equals') {
      commitCalculation();
    }
  });
  $('#calcAngleToggle')?.addEventListener('click', () => {
    calcState.angleMode = calcState.angleMode === 'DEG' ? 'RAD' : 'DEG';
    $('#calcAngleToggle').textContent = calcState.angleMode;
    renderCalcLivePreview();
  });
  $('#calcCopyResultBtn')?.addEventListener('click', () => {
    const text = $('#calcLiveOutput')?.textContent || '0';
    navigator.clipboard?.writeText(text).catch(() => {});
    toast(`Resultado copiado: ${text}`);
  });
  $('#calcClearHistoryBtn')?.addEventListener('click', () => {
    calcState.history = [];
    localStorage.setItem('fennecCalcHistory', '[]');
    renderCalcHistory();
  });
  $('#calcConvCategory')?.addEventListener('change', updateCalcConverterUnits);
  $('#calcConvValue')?.addEventListener('input', computeCalcConversion);
  $('#calcConvFrom')?.addEventListener('change', computeCalcConversion);
  $('#calcConvTo')?.addEventListener('change', computeCalcConversion);
}

/* fendev://extension — Real Firefox/Chrome Content-Script & Manifest V3 IDE */
const EXT_STUDIO_TEMPLATES = Object.freeze({
  'pip-video': {
    name: 'Barra PiP y Velocidad en Vídeos',
    id: 'fennec-video-pip-bar',
    icon: 'video',
    version: '1.0.0',
    matches: '*://*/*',
    runAt: 'document_idle',
    description: 'Inserta una barra flotante real en páginas con vídeo HTML5 para Picture-in-Picture y velocidad (1x / 1.5x / 2x).',
    js: `// Se ejecuta dentro de la página web con acceso completo al DOM\nconst updateBar = video => {\n  if (!video) return;\n  fennec.mountWidget({\n    id: 'fennec-video-ctrl',\n    position: 'bottom-left',\n    title: '🎬 Control de Vídeo',\n    onRender: body => {\n      const row = fennec.createEl('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } },\n        fennec.createEl('button', { type: 'button', className: 'fv-btn', text: 'PiP', onClick: () => video.requestPictureInPicture?.().catch(() => {}) }),\n        fennec.createEl('button', { type: 'button', className: 'fv-btn', text: '1x', onClick: () => { video.playbackRate = 1; fennec.toast('Velocidad 1x'); } }),\n        fennec.createEl('button', { type: 'button', className: 'fv-btn', text: '1.5x', onClick: () => { video.playbackRate = 1.5; fennec.toast('Velocidad 1.5x'); } }),\n        fennec.createEl('button', { type: 'button', className: 'fv-btn', text: '2x', onClick: () => { video.playbackRate = 2; fennec.toast('Velocidad 2x'); } }),\n        fennec.createEl('button', { type: 'button', className: 'fv-btn', text: video.loop ? 'Bucle ✓' : 'Bucle', onClick: () => { video.loop = !video.loop; fennec.toast(video.loop ? 'Bucle activado' : 'Bucle desactivado'); } })\n      );\n      body.append(row);\n    }\n  });\n};\nfennec.observe('video', video => updateBar(video));`,
    css: `.fv-btn {\n  padding: 5px 9px;\n  border-radius: 8px;\n  border: 1px solid rgba(255,113,57,.5);\n  background: rgba(255,113,57,.18);\n  color: #fff;\n  font: 700 11px/1 system-ui, sans-serif;\n  cursor: pointer;\n}\n.fv-btn:hover { background: #ff7139; color: #19101f; }`
  },
  'sticky-notes': {
    name: 'Notas Flotantes por Web',
    id: 'fennec-site-notes',
    icon: 'notes',
    version: '1.0.0',
    matches: '*://*/*',
    runAt: 'document_idle',
    description: 'Inserta un bloc de notas real en cada sitio web guardado con chrome.storage.local.',
    js: `const hostKey = 'note:' + location.hostname;\nchrome.storage.local.get(hostKey).then(saved => {\n  fennec.mountWidget({\n    id: 'fennec-sticky-notes',\n    position: 'bottom-right',\n    title: '📝 Notas · ' + location.hostname,\n    onRender: body => {\n      const area = fennec.createEl('textarea', {\n        rows: '4',\n        placeholder: 'Escribe notas privadas para ' + location.hostname + '…',\n        style: { width: '100%', minHeight: '86px', padding: '8px', borderRadius: '8px', border: '1px solid rgba(255,255,255,.18)', background: 'rgba(10,8,18,.8)', color: '#fff', fontSize: '12px', resize: 'vertical', boxSizing: 'border-box' }\n      });\n      area.value = saved[hostKey] || '';\n      const status = fennec.createEl('small', { style: { color: '#9ee8c4', fontSize: '10px' }, text: area.value ? 'Nota cargada desde chrome.storage.local' : 'Guardado automático por dominio' });\n      area.addEventListener('input', () => {\n        chrome.storage.local.set({ [hostKey]: area.value });\n        status.textContent = 'Guardado ✓';\n      });\n      body.append(area, status);\n    }\n  });\n});`,
    css: ``
  },
  'reading-progress': {
    name: 'Barra de Progreso + Palabras',
    id: 'fennec-reading-hud',
    icon: 'chart',
    version: '1.0.0',
    matches: '*://*/*',
    runAt: 'document_idle',
    description: 'Inserta una barra superior de progreso de scroll y un indicador real con el conteo de palabras del sitio.',
    js: `const bar = fennec.createEl('div', { className: 'fennec-read-bar' });\nconst words = ((document.body?.innerText || '').trim().match(/\\S+/g) || []).length;\nconst mins = Math.max(1, Math.round(words / 220));\nconst pill = fennec.createEl('div', {\n  className: 'fennec-read-pill',\n  text: words.toLocaleString() + ' palabras · ~' + mins + ' min · 0%'\n});\n(document.body || document.documentElement)?.append(bar, pill);\nconst update = () => {\n  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);\n  const pct = Math.min(100, Math.round((window.scrollY / max) * 100));\n  bar.style.width = pct + '%';\n  pill.textContent = words.toLocaleString() + ' palabras · ~' + mins + ' min · ' + pct + '%';\n};\nwindow.addEventListener('scroll', update, { passive: true });\nupdate();\nfennec.onCleanup(() => {\n  window.removeEventListener('scroll', update);\n  bar.remove();\n  pill.remove();\n});`,
    css: `.fennec-read-bar {\n  position: fixed; top: 0; left: 0; height: 4px; width: 0%; z-index: 2147483646;\n  background: linear-gradient(90deg, #ff7139, #bd93fa, #35e0a1);\n  pointer-events: none;\n}\n.fennec-read-pill {\n  position: fixed; left: 16px; bottom: 16px; z-index: 2147483645;\n  padding: 6px 11px; border-radius: 999px;\n  background: rgba(18,14,28,.9); color: #f7f3ff;\n  border: 1px solid rgba(189,147,250,.45);\n  font: 600 11px/1.2 system-ui, sans-serif;\n}`
  },
  'dom-inspector': {
    name: 'Inspector de Selectores DOM',
    id: 'fennec-dom-inspector',
    icon: 'inspector',
    version: '1.0.0',
    matches: '*://*/*',
    runAt: 'document_idle',
    description: 'Inserta un botón dentro de la página para inspeccionar elementos reales y copiar su selector CSS.',
    js: `let picking = false;\nlet hovered = null;\nconst getSelector = el => {\n  if (!el || el.nodeType !== 1) return '';\n  if (el.id) return '#' + el.id;\n  const tag = el.tagName.toLowerCase();\n  const cls = [...el.classList].filter(c => !c.startsWith('fennec')).slice(0, 2).join('.');\n  return cls ? tag + '.' + cls : tag;\n};\nconst onMove = e => {\n  if (!picking) return;\n  if (hovered) hovered.style.outline = '';\n  hovered = e.target;\n  if (hovered && !hovered.closest('#fennec-inspector-card')) hovered.style.outline = '2px solid #00ffb3';\n};\nconst onClick = e => {\n  if (!picking || e.target.closest('#fennec-inspector-card')) return;\n  e.preventDefault(); e.stopPropagation();\n  const sel = getSelector(e.target);\n  navigator.clipboard?.writeText(sel).catch(() => {});\n  picking = false;\n  if (hovered) hovered.style.outline = '';\n  fennec.toast('Selector copiado: ' + sel);\n};\ndocument.addEventListener('mousemove', onMove, true);\ndocument.addEventListener('click', onClick, true);\nfennec.onCleanup(() => {\n  document.removeEventListener('mousemove', onMove, true);\n  document.removeEventListener('click', onClick, true);\n  if (hovered) hovered.style.outline = '';\n});\nfennec.mountWidget({\n  id: 'fennec-inspector-card',\n  position: 'top-right',\n  title: '🔍 Inspector DOM',\n  onRender: body => {\n    const btn = fennec.createEl('button', {\n      type: 'button', text: 'Elegir elemento de la página',\n      style: { padding: '7px 10px', borderRadius: '8px', border: '0', background: '#00ffb3', color: '#0b1814', fontWeight: '700', cursor: 'pointer' },\n      onClick: () => { picking = !picking; fennec.toast(picking ? 'Haz clic sobre cualquier elemento' : 'Pausado'); }\n    });\n    body.append(btn);\n  }\n});`,
    css: ``
  }
});

function appendExtStudioLog(line) {
  const pre = $('#extStudioConsole');
  if (!pre) return;
  const stamp = new Date().toLocaleTimeString('es-ES');
  pre.textContent = `[${stamp}] ${line}\n${pre.textContent}`.slice(0, 5000);
}

function buildManifestPreviewFromStudio() {
  const name = $('#extStudioName')?.value.trim() || 'Mi Extensión Fennec';
  const version = $('#extStudioVersion')?.value.trim() || '1.0.0';
  const description = $('#extStudioDesc')?.value.trim() || '';
  const runAt = $('#extStudioRunAt')?.value || 'document_idle';
  const matches = ($('#extStudioMatches')?.value || '*://*/*').split(/[\s,]+/).map(s => s.trim()).filter(Boolean);
  const hasJs = Boolean($('#extStudioJs')?.value.trim());
  const hasCss = Boolean($('#extStudioCss')?.value.trim());
  const manifest = {
    manifest_version: 3,
    name,
    version,
    description,
    permissions: ['storage', 'scripting'],
    content_scripts: [{
      matches: matches.length ? matches : ['*://*/*'],
      run_at: runAt,
      ...(hasJs ? { js: ['content.js'] } : {}),
      ...(hasCss ? { css: ['styles.css'] } : {})
    }]
  };
  if ($('#extStudioManifestPreview')) {
    $('#extStudioManifestPreview').textContent = JSON.stringify(manifest, null, 2);
  }
  return manifest;
}

function loadExtensionIntoStudioEditor(ext) {
  if (!ext) {
    $('#extStudioEditingId').value = '';
    $('#extStudioName').value = '';
    $('#extStudioId').value = '';
    $('#extStudioVersion').value = '1.0.0';
    $('#extStudioIcon').value = 'extension';
    $('#extStudioMatches').value = '*://*/*';
    $('#extStudioRunAt').value = 'document_idle';
    $('#extStudioDesc').value = '';
    $('#extStudioJs').value = '';
    $('#extStudioCss').value = '';
    if ($('#extStudioDeleteBtn')) $('#extStudioDeleteBtn').hidden = true;
  } else {
    $('#extStudioEditingId').value = ext.id;
    $('#extStudioName').value = ext.name || '';
    $('#extStudioId').value = ext.id || '';
    $('#extStudioVersion').value = ext.version || '1.0.0';
    $('#extStudioIcon').value = ext.icon || 'extension';
    $('#extStudioMatches').value = (ext.sites || ['*://*/*']).join(', ');
    $('#extStudioRunAt').value = ext.runAt || 'document_idle';
    $('#extStudioDesc').value = ext.description || '';
    $('#extStudioJs').value = ext.features?.script || '';
    $('#extStudioCss').value = ext.features?.css || '';
    if ($('#extStudioDeleteBtn')) $('#extStudioDeleteBtn').hidden = false;
  }
  buildManifestPreviewFromStudio();
}

function renderExtensionStudio() {
  const list = $('#extStudioList');
  if (!list) return;
  if (pendingStudioEditId) {
    const target = state.userExtensions.find(item => item.id === pendingStudioEditId);
    pendingStudioEditId = '';
    if (target) loadExtensionIntoStudioEditor(target);
  }
  const activeEditId = $('#extStudioEditingId')?.value.trim();
  if ($('#extStudioCount')) $('#extStudioCount').textContent = String(state.userExtensions.length);
  list.replaceChildren();
  if (!state.userExtensions.length) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = 'No hay extensiones aún. Elige una plantilla arriba o crea una nueva.';
    list.append(empty);
  }
  state.userExtensions.forEach(ext => {
    const card = document.createElement('div');
    card.className = `ext-studio-item${activeEditId === ext.id ? ' selected' : ''}`;
    const head = document.createElement('div');
    head.className = 'ext-studio-item-head';
    const icon = document.createElement('span');
    icon.className = 'fsvg-inline-badge';
    appendFennecIcon(icon, ext.icon, 'extension');
    const b = document.createElement('b');
    b.textContent = ext.name;
    head.append(icon, b);
    const meta = document.createElement('small');
    const matchText = ext.sites?.length ? ext.sites.join(', ') : '*://*/*';
    meta.textContent = `${ext.features?.script ? 'JS+DOM' : 'CSS/Reglas'} · v${ext.version || '1.0.0'} · ${matchText}`;

    const actions = document.createElement('div');
    actions.className = 'ext-studio-item-actions';
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = ext.enabled ? 'is-on' : '';
    toggleBtn.textContent = ext.enabled ? 'Activa ✓' : 'Inactiva';
    toggleBtn.addEventListener('click', () => {
      ext.enabled = !ext.enabled;
      persistUserPackages();
      refreshActivePageExtensions((ex, res, tab) => {
        if (res?.ok) appendExtStudioLog(`Ejecutado «${ex.name}» en ${tab.url}`);
        else if (res?.error) appendExtStudioLog(`ERROR en «${ex.name}» (${tab.url}): ${res.error}`);
      });
      renderExtensionStudio();
      renderUserPackages();
    });
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Editar';
    editBtn.addEventListener('click', () => {
      loadExtensionIntoStudioEditor(ext);
      renderExtensionStudio();
    });
    const expBtn = document.createElement('button');
    expBtn.type = 'button';
    expBtn.textContent = '.fcx';
    expBtn.addEventListener('click', () => exportUserExtension(ext.id));
    actions.append(toggleBtn, editBtn, expBtn);

    card.append(head, meta, actions);
    list.append(card);
  });
  buildManifestPreviewFromStudio();
}

function initExtensionStudio() {
  const form = $('#extStudioForm');
  if (!form) return;
  $$('[data-ext-code-tab]').forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      const target = tabBtn.dataset.extCodeTab;
      $$('[data-ext-code-tab]').forEach(btn => {
        const active = btn.dataset.extCodeTab === target;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      $('#extCodePaneJs').hidden = target !== 'js';
      $('#extCodePaneCss').hidden = target !== 'css';
      $('#extCodePaneManifest').hidden = target !== 'manifest';
      if (target === 'manifest') buildManifestPreviewFromStudio();
    });
  });

  ['#extStudioName', '#extStudioId', '#extStudioVersion', '#extStudioMatches', '#extStudioRunAt', '#extStudioDesc', '#extStudioJs', '#extStudioCss'].forEach(sel => {
    $(sel)?.addEventListener('input', buildManifestPreviewFromStudio);
    $(sel)?.addEventListener('change', buildManifestPreviewFromStudio);
  });

  $$('[data-ext-template]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tpl = EXT_STUDIO_TEMPLATES[btn.dataset.extTemplate];
      if (!tpl) return;
      loadExtensionIntoStudioEditor({
        id: '',
        name: tpl.name,
        version: tpl.version,
        icon: tpl.icon,
        runAt: tpl.runAt,
        description: tpl.description,
        sites: [tpl.matches],
        features: { script: tpl.js, css: tpl.css }
      });
      appendExtStudioLog(`Plantilla «${tpl.name}» cargada. Pulsa «Guardar e inyectar en pestañas» para activarla en sitios abiertos.`);
    });
  });

  $('#extStudioNewBtn')?.addEventListener('click', () => {
    loadExtensionIntoStudioEditor(null);
    renderExtensionStudio();
  });

  $('#extStudioImportFiles')?.addEventListener('change', event => {
    if (event.target.files?.length) importFennecPackages(event.target.files);
  });

  const buildPayloadFromStudio = () => {
    const editingId = $('#extStudioEditingId').value.trim();
    const customId = $('#extStudioId').value.trim();
    const matchesRaw = ($('#extStudioMatches').value || '').trim();
    const sites = matchesRaw ? matchesRaw.split(/[\s,]+/).map(s => s.trim()).filter(Boolean) : ['*://*/*'];
    const prev = editingId ? state.userExtensions.find(item => item.id === editingId) : null;
    return {
      format: 'fennec-extension',
      version: 3,
      ...(editingId || customId ? { id: editingId || customId } : {}),
      name: $('#extStudioName').value.trim(),
      extVersion: $('#extStudioVersion').value.trim() || '1.0.0',
      icon: $('#extStudioIcon').value.trim() || 'extension',
      runAt: $('#extStudioRunAt').value || 'document_idle',
      description: $('#extStudioDesc').value.trim(),
      sites,
      script: $('#extStudioJs').value,
      css: $('#extStudioCss').value,
      ...(prev?.features?.hideSelectors?.length ? { hide: prev.features.hideSelectors } : {}),
      ...(prev?.features?.removeSelectors?.length ? { remove: prev.features.removeSelectors } : {}),
      ...(prev?.pausedSites?.length ? { pausedSites: prev.pausedSites } : {})
    };
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const payload = buildPayloadFromStudio();
      const addon = parseFennecExtensionPackage(payload);
      if (state.userThemes.some(item => item.id === addon.id)) {
        throw new Error('Ese ID ya pertenece a un tema instalado.');
      }
      state.userExtensions = [...state.userExtensions.filter(item => item.id !== addon.id), addon];
      persistUserPackages();
      loadExtensionIntoStudioEditor(addon);
      renderExtensionStudio();
      renderUserPackages();
      renderExtensionCatalog();
      let injectedCount = 0;
      refreshActivePageExtensions((ex, res, tab) => {
        if (ex.id !== addon.id) return;
        if (res?.ok) {
          injectedCount += 1;
          appendExtStudioLog(`✓ Inyectado «${ex.name}» dentro de ${tab.url}`);
        } else if (res?.error) {
          appendExtStudioLog(`✕ Error JS en ${tab.url}: ${res.error}`);
        }
      });
      const openWebTabs = state.tabs.filter(t => t.url && !internalPageKey(t.url)).length;
      appendExtStudioLog(`Guardado «${addon.name}» v${addon.version}. Pestañas web abiertas analizadas: ${openWebTabs}.`);
      toast(`Extensión «${addon.name}» guardada e inyectada.`);
    } catch (error) {
      appendExtStudioLog(`✕ Error de validación: ${error.message}`);
      toast(error.message || 'Revisa los campos de la extensión.');
    }
  });

  $('#extStudioRunActiveBtn')?.addEventListener('click', () => {
    try {
      const targetTab = [...state.tabs].reverse().find(t => t.url && !internalPageKey(t.url) && t.frame);
      if (!targetTab) {
        appendExtStudioLog('ℹ Abre primero cualquier página web real en otra pestaña para probar la inyección.');
        return toast('Abre una web en otra pestaña primero.');
      }
      const addon = parseFennecExtensionPackage(buildPayloadFromStudio());
      if (addon.features?.css && typeof targetTab.frame.insertCSS === 'function') {
        targetTab.frame.insertCSS({ code: addon.features.css }).catch(() => {});
      }
      if (addon.features?.script) {
        runFrameScript(targetTab.frame, buildGuestExtensionRunnerScript(addon)).then(res => {
          if (res?.ok) {
            appendExtStudioLog(`✓ Prueba ejecutada dentro de ${targetTab.url}`);
            toast(`Ejecutado en ${targetTab.title || targetTab.url}`);
          } else {
            appendExtStudioLog(`✕ Error al ejecutar en ${targetTab.url}: ${res?.error || 'sin respuesta de Controlled Frame'}`);
          }
        });
      }
    } catch (error) {
      appendExtStudioLog(`✕ Error: ${error.message}`);
      toast(error.message);
    }
  });

  $('#extStudioExportMv3Btn')?.addEventListener('click', () => {
    const manifest = buildManifestPreviewFromStudio();
    const id = ($('#extStudioId').value.trim() || 'fennec-extension').toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
    const blob = new Blob([JSON.stringify(manifest, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${id}-manifest.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Manifest V3 exportado.');
  });

  $('#extStudioExportFcxBtn')?.addEventListener('click', () => {
    try {
      const addon = parseFennecExtensionPackage(buildPayloadFromStudio());
      const tmpExists = state.userExtensions.some(item => item.id === addon.id);
      if (!tmpExists) state.userExtensions = [...state.userExtensions, addon];
      exportUserExtension(addon.id);
    } catch (error) {
      toast(error.message || 'Guarda o completa la extensión antes de exportar.');
    }
  });

  $('#extStudioDeleteBtn')?.addEventListener('click', () => {
    const id = $('#extStudioEditingId').value.trim();
    if (!id) return;
    state.userExtensions = state.userExtensions.filter(item => item.id !== id);
    persistUserPackages();
    refreshActivePageExtensions();
    loadExtensionIntoStudioEditor(null);
    renderExtensionStudio();
    renderUserPackages();
    renderExtensionCatalog();
    appendExtStudioLog(`Extensión «${id}» eliminada.`);
    toast('Extensión eliminada.');
  });

  $('#extStudioClearLogBtn')?.addEventListener('click', () => {
    if ($('#extStudioConsole')) $('#extStudioConsole').textContent = 'Consola limpiada.';
  });
}

/* fendev://theme External Theme Studio */
const THEME_STUDIO_TEMPLATES = Object.freeze({
  'cyber-neon': {
    name: 'Cyber Neon Wave',
    description: 'Neón cian y magenta animado con iconos brillantes e interfaz futurista',
    colorScheme: 'dark',
    fontPreset: 'inter',
    radius: 16,
    blur: 14,
    surfaceAlpha: 0.84,
    colors: {
      accent: '#00f5ff',
      page: '#070514',
      surface: '#110a26',
      surface2: '#1d123d',
      tab: '#150d30',
      selected: '#0a061c',
      line: '#3a226e',
      text: '#f5f9ff',
      muted: '#a2add6',
      chromeBg: '#0c071e',
      iconColor: '#bdf7ff',
      iconAccent: '#ff00a8'
    },
    background: {
      animation: 'gradient-wave',
      animationSpeed: 8,
      gradientColors: ['#ff00a8', '#00f5ff', '#3c096c'],
      imageSize: 'cover',
      imageOpacity: 0.88,
      applyToChrome: true
    },
    icons: {
      back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path class="ic-accent" d="M19 12H6"/><path class="ic-main" d="m11 6-6 6 6 6"/><circle class="ic-bg" cx="12" cy="12" r="9"/></svg>',
      forward: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path class="ic-accent" d="M5 12h13"/><path class="ic-main" d="m13 6 6 6-6 6"/><circle class="ic-bg" cx="12" cy="12" r="9"/></svg>',
      bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon class="ic-accent" points="12 3 15 9.5 22 10.5 17 15.2 18.2 22 12 18.7 5.8 22 7 15.2 2 10.5 9 9.5"/></svg>',
      extensions: 'sparkles'
    },
    iconAnimation: {
      idle: 'glow-breathe',
      hover: 'neon-burst',
      loading: 'pulse-fast',
      speed: 1.2,
      glowColor: '#00f5ff',
      css: '.tab.active { border: 1px solid #00f5ff !important; border-bottom: 0 !important; box-shadow: 0 -4px 14px rgba(0,245,255,.32) !important; }'
    },
    uiCss: '.address-wrap { border: 1px solid rgba(0,245,255,.45) !important; box-shadow: 0 0 14px rgba(255,0,168,.18); }\n.home-brand-card, .shortcut { border-color: rgba(0,245,255,.34) !important; }'
  },
  'aurora-flux': {
    name: 'Aurora Cósmica SVG',
    description: 'Aurora boreal en movimiento con flotación suave e iconos celestiales',
    colorScheme: 'dark',
    fontPreset: 'google-sans',
    radius: 18,
    blur: 16,
    surfaceAlpha: 0.8,
    colors: {
      accent: '#4cf5c7',
      page: '#07141f',
      surface: '#0e2233',
      surface2: '#16344a',
      tab: '#10293d',
      selected: '#091826',
      line: '#28526e',
      text: '#effcf9',
      muted: '#9bc4cf',
      chromeBg: '#0b1d2b',
      iconColor: '#cef7ed',
      iconAccent: '#7dd3fc'
    },
    background: {
      animation: 'aurora-drift',
      animationSpeed: 12,
      gradientColors: ['#2af598', '#009efd', '#4f46e5'],
      imageSize: 'cover',
      imageOpacity: 0.9,
      applyToChrome: true
    },
    icons: {
      home: 'moon',
      extensions: 'theme',
      search: 'sparkles'
    },
    iconAnimation: {
      idle: 'float',
      hover: 'scale-pop',
      loading: 'spin',
      speed: 1.0,
      glowColor: '#4cf5c7'
    },
    uiCss: '.home-brand-card { box-shadow: 0 16px 42px rgba(0, 210, 170, .18) !important; }'
  },
  'vapor-grid': {
    name: 'Vaporwave Synth Grid',
    description: 'Rejilla retro 80s en movimiento continuo con iconos rebotando',
    colorScheme: 'dark',
    fontPreset: 'roboto',
    radius: 10,
    blur: 8,
    surfaceAlpha: 0.88,
    colors: {
      accent: '#ff70c8',
      page: '#120721',
      surface: '#200c38',
      surface2: '#311452',
      tab: '#260f42',
      selected: '#160829',
      line: '#6e288f',
      text: '#fff0fb',
      muted: '#d8a6dc',
      chromeBg: '#1b0930',
      iconColor: '#ffd4f3',
      iconAccent: '#00f0ff'
    },
    background: {
      animation: 'synth-grid',
      animationSpeed: 7,
      gradientColors: ['#ff3cac', '#00f0ff', '#2b0948'],
      imageSize: 'cover',
      imageOpacity: 0.94,
      applyToChrome: true
    },
    icons: {
      newTab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect class="ic-bg" x="4" y="4" width="16" height="16" rx="4"/><path class="ic-accent" d="M12 7v10M7 12h10"/></svg>',
      menu: 'command'
    },
    iconAnimation: {
      idle: 'swing',
      hover: 'bounce',
      loading: 'bounce',
      speed: 1.3,
      glowColor: '#ff70c8'
    },
    uiCss: '.toolbar { border-bottom: 2px solid #ff70c8 !important; }\n.tab.active::after { background: #00f0ff !important; }'
  },
  'ice-glass': {
    name: 'Crystal Ice Glass',
    description: 'Vidrio translúcido polar claro con desenfoque y giro elegante',
    colorScheme: 'light',
    fontPreset: 'inter',
    radius: 20,
    blur: 20,
    surfaceAlpha: 0.72,
    colors: {
      accent: '#2563eb',
      page: '#e8f3ff',
      surface: '#f5faff',
      surface2: '#dbeafe',
      tab: '#e0eeff',
      selected: '#ffffff',
      line: '#b4d0f5',
      text: '#10223d',
      muted: '#4d6a91',
      chromeBg: '#edf5ff',
      iconColor: '#1e40af',
      iconAccent: '#38bdf8'
    },
    background: {
      animation: 'gradient-wave',
      animationSpeed: 14,
      gradientColors: ['#93c5fd', '#c4b5fd', '#bae6fd'],
      imageSize: 'cover',
      imageOpacity: 0.75,
      applyToChrome: true
    },
    icons: {
      lock: 'shield',
      home: 'globe'
    },
    iconAnimation: {
      idle: 'pulse',
      hover: 'spin-360',
      loading: 'spin',
      speed: 0.9,
      glowColor: '#38bdf8'
    },
    uiCss: '.primary-button { color: #ffffff !important; }'
  }
});

let themeDraftIcons = {};

function renderThemeSlotBadges() {
  const host = $('#themeStudioSlotBadges');
  if (!host) return;
  host.replaceChildren();
  const entries = Object.entries(themeDraftIcons);
  if (!entries.length) {
    const empty = document.createElement('small');
    empty.textContent = 'Sin slots de icono sobrescritos todavía (usando los iconos SVG por defecto de Fennec).';
    host.append(empty);
    return;
  }
  entries.forEach(([slot, val]) => {
    const badge = document.createElement('button');
    badge.type = 'button';
    badge.className = 'theme-slot-badge';
    badge.title = 'Clic para editar este slot';
    const previewNode = createThemeIconVisualNode(val, { imgClass: 'fsvg-img', svgClass: 'fsvg-ui fct-custom-svg' });
    if (previewNode) {
      previewNode.style.width = '14px';
      previewNode.style.height = '14px';
      badge.append(previewNode);
    }
    const label = document.createElement('span');
    label.textContent = `${slot}`;
    badge.append(label);
    badge.addEventListener('click', () => {
      if ($('#tsIconSlotSelect')) $('#tsIconSlotSelect').value = slot;
      if ($('#tsSlotValue')) $('#tsSlotValue').value = val;
    });
    host.append(badge);
  });
}

function buildThemePayloadFromStudio() {
  const editingId = $('#themeStudioEditingId')?.value.trim() || '';
  const customId = $('#themeStudioId')?.value.trim() || '';
  const bgImg = $('#tsBgImageUrl')?.value.trim() || '';
  const bgAnim = $('#tsBgAnim')?.value || 'none';
  const payload = {
    format: 'fennec-theme',
    version: 2,
    ...(editingId || customId ? { id: editingId || customId } : {}),
    name: ($('#themeStudioName')?.value || '').trim() || 'Mi tema externo',
    description: ($('#themeStudioDesc')?.value || '').trim(),
    colorScheme: $('#themeStudioScheme')?.value || 'auto',
    ...(($('#themeStudioFont')?.value || '') ? { fontPreset: $('#themeStudioFont').value } : {}),
    radius: Number($('#tsRadius')?.value ?? 14),
    blur: Number($('#tsBlur')?.value ?? 12),
    surfaceAlpha: Number($('#tsAlpha')?.value ?? 88) / 100,
    colors: {
      accent: $('#tsColAccent')?.value || '#ff7139',
      page: $('#tsColPage')?.value || '#120d1d',
      surface: $('#tsColSurface')?.value || '#1d1530',
      surface2: $('#tsColSurface2')?.value || '#2a1f44',
      tab: $('#tsColTab')?.value || '#241a3a',
      selected: $('#tsColSelected')?.value || '#150f24',
      line: $('#tsColLine')?.value || '#48366e',
      text: $('#tsColText')?.value || '#f7f3ff',
      muted: $('#tsColMuted')?.value || '#b9add4',
      chromeBg: $('#tsColChrome')?.value || '#19122b',
      iconColor: $('#tsColIcon')?.value || '#e9e1ff',
      iconAccent: $('#tsColIconAccent')?.value || '#00f0ff'
    },
    background: {
      animation: bgAnim,
      animationSpeed: Number($('#tsBgSpeed')?.value ?? 10),
      gradientColors: [
        $('#tsGrad1')?.value || '#ff0099',
        $('#tsGrad2')?.value || '#00f0ff',
        $('#tsGrad3')?.value || '#6b21a8'
      ],
      ...(bgImg ? { image: bgImg } : {}),
      imageSize: $('#tsBgSize')?.value || 'cover',
      imageOpacity: Number($('#tsBgOpacity')?.value ?? 85) / 100,
      applyToChrome: Boolean($('#tsBgApplyChrome')?.checked)
    },
    ...(Object.keys(themeDraftIcons).length ? { icons: { ...themeDraftIcons } } : {}),
    iconAnimation: {
      idle: $('#tsIconIdle')?.value || 'none',
      hover: $('#tsIconHover')?.value || 'scale-pop',
      loading: $('#tsIconLoad')?.value || 'spin',
      speed: Number($('#tsIconSpeed')?.value ?? 10) / 10,
      glowColor: $('#tsColIconAccent')?.value || '#00f0ff',
      ...(($('#tsIconCss')?.value || '').trim() ? { css: $('#tsIconCss').value } : {})
    },
    ...(($('#tsUiCss')?.value || '').trim() ? { uiCss: $('#tsUiCss').value } : {})
  };
  return payload;
}

const THEME_QUICK_PALETTES = Object.freeze([
  { id: 'vice-neon', name: 'Vice Neon', scheme: 'dark', accent: '#ff3cac', page: '#090516', surface: '#160b2e', surface2: '#251348', tab: '#1c0f38', selected: '#0d0720', line: '#4d227d', text: '#fff5fc', muted: '#c6a2d8', chromeBg: '#120826', iconColor: '#ffd4f3', iconAccent: '#00f5ff', grad: ['#ff3cac', '#00f5ff', '#3a0ca3'] },
  { id: 'sakura-cream', name: 'Sakura Cream', scheme: 'light', accent: '#e5487b', page: '#fff5f9', surface: '#ffffff', surface2: '#ffe4ef', tab: '#ffedf4', selected: '#ffffff', line: '#f3bfd2', text: '#351626', muted: '#85536b', chromeBg: '#ffedf5', iconColor: '#8f254f', iconAccent: '#e5487b', grad: ['#ffd6e7', '#ff9ec2', '#ffeef5'] },
  { id: 'emerald-matrix', name: 'Emerald Matrix', scheme: 'dark', accent: '#00f5a0', page: '#04120e', surface: '#09211a', surface2: '#10352a', tab: '#0c2b22', selected: '#061813', line: '#1d5443', text: '#e9fff7', muted: '#8ec9b4', chromeBg: '#071a14', iconColor: '#a7ffdf', iconAccent: '#00d9f5', grad: ['#00f5a0', '#00d9f5', '#063d2d'] },
  { id: 'solar-sunset', name: 'Solar Sunset', scheme: 'dark', accent: '#ff8a3d', page: '#170a0d', surface: '#281217', surface2: '#3d1c23', tab: '#30151b', selected: '#1d0d11', line: '#662f3a', text: '#fff5ef', muted: '#d9a7a0', chromeBg: '#220f14', iconColor: '#ffd6ba', iconAccent: '#ff4d6d', grad: ['#ff8a3d', '#ff4d6d', '#4a1525'] },
  { id: 'obsidian-gold', name: 'Obsidian Gold', scheme: 'dark', accent: '#f5c451', page: '#0b0b0e', surface: '#15151a', surface2: '#22222b', tab: '#1b1b22', selected: '#101014', line: '#3b372c', text: '#fcf9f0', muted: '#b5ae99', chromeBg: '#121217', iconColor: '#fae3a5', iconAccent: '#f5c451', grad: ['#f5c451', '#c78a1f', '#1c1812'] },
  { id: 'arctic-glass', name: 'Arctic Glass', scheme: 'light', accent: '#2563eb', page: '#eaf3ff', surface: '#f7fbff', surface2: '#dcebff', tab: '#e4f0ff', selected: '#ffffff', line: '#b6d2f8', text: '#0f223d', muted: '#4c6a91', chromeBg: '#edf5ff', iconColor: '#1d4ed8', iconAccent: '#38bdf8', grad: ['#93c5fd', '#c4b5fd', '#bae6fd'] },
  { id: 'violet-vapor', name: 'Violet Vapor', scheme: 'dark', accent: '#a855f7', page: '#0e081c', surface: '#1a1030', surface2: '#28194a', tab: '#20143b', selected: '#130b24', line: '#492e7d', text: '#f6f0ff', muted: '#b4a3d6', chromeBg: '#160d29', iconColor: '#e2ccff', iconAccent: '#38bdf8', grad: ['#a855f7', '#38bdf8', '#31105c'] },
  { id: 'mono-pro', name: 'Monochrome Pro', scheme: 'dark', accent: '#e5e7eb', page: '#0a0a0c', surface: '#141418', surface2: '#202026', tab: '#19191f', selected: '#0e0e12', line: '#30303a', text: '#f9fafb', muted: '#9ca3af', chromeBg: '#111115', iconColor: '#e5e7eb', iconAccent: '#ffffff', grad: ['#374151', '#1f2937', '#09090b'] }
]);

const THEME_ICON_SLOT_LABELS = Object.freeze({
  back: 'Atrás',
  forward: 'Adelante',
  reload: 'Recargar',
  home: 'Inicio',
  newTab: 'Nueva pest.',
  tabGroups: 'Grupos',
  bookmark: 'Marcador',
  extensions: 'Extensiones',
  menu: 'Menú',
  lock: 'Escudo',
  search: 'Lupa',
  homeHero: 'Emblema'
});

const THEME_IDLE_ANIM_OPTIONS = Object.freeze([
  { id: 'none', label: 'Sin reposo', icon: 'globe' },
  { id: 'pulse', label: 'Pulso', icon: 'sparkles' },
  { id: 'float', label: 'Flotar', icon: 'moon' },
  { id: 'glow-breathe', label: 'Respirar', icon: 'theme' },
  { id: 'swing', label: 'Balanceo', icon: 'bookmark' },
  { id: 'spin-slow', label: 'Giro lento', icon: 'clock' },
  { id: 'neon-flicker', label: 'Neón', icon: 'command' }
]);

const THEME_HOVER_ANIM_OPTIONS = Object.freeze([
  { id: 'scale-pop', label: 'Zoom', icon: 'sparkles' },
  { id: 'bounce', label: 'Rebote', icon: 'arrow-up' },
  { id: 'spin-360', label: 'Giro 360°', icon: 'theme' },
  { id: 'wobble', label: 'Oscilar', icon: 'extension' },
  { id: 'shake-fun', label: 'Sacudir', icon: 'shield' },
  { id: 'neon-burst', label: 'Destello', icon: 'moon' },
  { id: 'flip-y', label: 'Volteo 3D', icon: 'tabs' },
  { id: 'default', label: 'Estándar', icon: 'fox' }
]);

function hslToHex(h, s, l) {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  const toHex = v => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function applyThemeQuickPalette(pal) {
  if (!pal) return;
  if ($('#themeStudioScheme')) $('#themeStudioScheme').value = pal.scheme || 'auto';
  if ($('#tsColAccent')) $('#tsColAccent').value = pal.accent;
  if ($('#tsColPage')) $('#tsColPage').value = pal.page;
  if ($('#tsColSurface')) $('#tsColSurface').value = pal.surface;
  if ($('#tsColSurface2')) $('#tsColSurface2').value = pal.surface2;
  if ($('#tsColTab')) $('#tsColTab').value = pal.tab;
  if ($('#tsColSelected')) $('#tsColSelected').value = pal.selected;
  if ($('#tsColLine')) $('#tsColLine').value = pal.line;
  if ($('#tsColText')) $('#tsColText').value = pal.text;
  if ($('#tsColMuted')) $('#tsColMuted').value = pal.muted;
  if ($('#tsColChrome')) $('#tsColChrome').value = pal.chromeBg;
  if ($('#tsColIcon')) $('#tsColIcon').value = pal.iconColor;
  if ($('#tsColIconAccent')) $('#tsColIconAccent').value = pal.iconAccent;
  if (pal.grad?.[0] && $('#tsGrad1')) $('#tsGrad1').value = pal.grad[0];
  if (pal.grad?.[1] && $('#tsGrad2')) $('#tsGrad2').value = pal.grad[1];
  if (pal.grad?.[2] && $('#tsGrad3')) $('#tsGrad3').value = pal.grad[2];
  updateThemeStudioLivePreview();
}

function applyRandomHarmonicPalette() {
  const baseHue = Math.floor(Math.random() * 360);
  const compHue = (baseHue + 135 + Math.floor(Math.random() * 70)) % 360;
  const isLight = Math.random() < 0.28;
  const pal = isLight ? {
    scheme: 'light',
    accent: hslToHex(baseHue, 82, 48),
    page: hslToHex(baseHue, 48, 95),
    surface: '#ffffff',
    surface2: hslToHex(baseHue, 42, 90),
    tab: hslToHex(baseHue, 45, 92),
    selected: '#ffffff',
    line: hslToHex(baseHue, 34, 80),
    text: hslToHex(baseHue, 36, 14),
    muted: hslToHex(baseHue, 20, 42),
    chromeBg: hslToHex(baseHue, 45, 94),
    iconColor: hslToHex(baseHue, 50, 28),
    iconAccent: hslToHex(compHue, 80, 48),
    grad: [hslToHex(baseHue, 80, 82), hslToHex(compHue, 78, 82), hslToHex((baseHue + 40) % 360, 70, 88)]
  } : {
    scheme: 'dark',
    accent: hslToHex(baseHue, 92, 62),
    page: hslToHex(baseHue, 45, 6),
    surface: hslToHex(baseHue, 38, 12),
    surface2: hslToHex(baseHue, 36, 18),
    tab: hslToHex(baseHue, 36, 14),
    selected: hslToHex(baseHue, 42, 8),
    line: hslToHex(baseHue, 35, 28),
    text: hslToHex(baseHue, 30, 96),
    muted: hslToHex(baseHue, 24, 70),
    chromeBg: hslToHex(baseHue, 42, 10),
    iconColor: hslToHex(baseHue, 65, 88),
    iconAccent: hslToHex(compHue, 95, 64),
    grad: [hslToHex(baseHue, 92, 58), hslToHex(compHue, 92, 56), hslToHex((baseHue + 35) % 360, 62, 22)]
  };
  applyThemeQuickPalette(pal);
  toast('Paleta armónica generada.');
}

function renderThemeQuickPalettes() {
  const host = $('#themeQuickPalettes');
  if (!host) return;
  host.replaceChildren();
  THEME_QUICK_PALETTES.forEach(pal => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-palette-card';
    const bar = document.createElement('span');
    bar.className = 'theme-palette-bar';
    [pal.page, pal.surface, pal.accent, pal.iconAccent].forEach(c => {
      const seg = document.createElement('span');
      seg.style.background = c;
      bar.append(seg);
    });
    const name = document.createElement('b');
    name.textContent = pal.name;
    btn.append(bar, name);
    btn.addEventListener('click', () => {
      applyThemeQuickPalette(pal);
      toast(`Paleta «${pal.name}» aplicada.`);
    });
    host.append(btn);
  });
}

function renderThemeIconAnimGrids() {
  const idleHost = $('#tsIconIdleGrid');
  const hoverHost = $('#tsIconHoverGrid');
  const currentIdle = $('#tsIconIdle')?.value || 'none';
  const currentHover = $('#tsIconHover')?.value || 'scale-pop';

  if (idleHost) {
    idleHost.replaceChildren();
    THEME_IDLE_ANIM_OPTIONS.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `theme-anim-chip${currentIdle === opt.id ? ' selected' : ''}`;
      btn.dataset.demoIdle = opt.id;
      const ic = document.createElement('span');
      ic.className = 'theme-anim-chip-ic';
      ic.append(createCustomSvgImg(opt.icon));
      const lbl = document.createElement('span');
      lbl.textContent = opt.label;
      btn.append(ic, lbl);
      btn.addEventListener('click', () => {
        if ($('#tsIconIdle')) $('#tsIconIdle').value = opt.id;
        renderThemeIconAnimGrids();
        updateThemeStudioLivePreview();
      });
      idleHost.append(btn);
    });
  }

  if (hoverHost) {
    hoverHost.replaceChildren();
    THEME_HOVER_ANIM_OPTIONS.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `theme-anim-chip${currentHover === opt.id ? ' selected' : ''}`;
      btn.dataset.demoHover = opt.id;
      const ic = document.createElement('span');
      ic.className = 'theme-anim-chip-ic';
      ic.append(createCustomSvgImg(opt.icon));
      const lbl = document.createElement('span');
      lbl.textContent = opt.label;
      btn.append(ic, lbl);
      btn.addEventListener('click', () => {
        if ($('#tsIconHover')) $('#tsIconHover').value = opt.id;
        renderThemeIconAnimGrids();
        updateThemeStudioLivePreview();
      });
      hoverHost.append(btn);
    });
  }
}

function renderThemeSlotVisualGrid() {
  const host = $('#tsSlotVisualGrid');
  if (!host) return;
  const activeSlot = $('#tsIconSlotSelect')?.value || 'back';
  host.replaceChildren();
  Object.keys(THEME_ICON_SLOTS).forEach(slot => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isCustom = Boolean(themeDraftIcons[slot]);
    btn.className = `theme-slot-tile${activeSlot === slot ? ' selected' : ''}${isCustom ? ' customized' : ''}`;
    const preview = document.createElement('span');
    preview.className = 'theme-slot-tile-preview';
    const customNode = isCustom ? createThemeIconVisualNode(themeDraftIcons[slot]) : null;
    if (customNode) {
      preview.append(customNode);
    } else {
      const snap = defaultUiIconSnapshots.get(slot);
      if (snap?.kind === 'svg') preview.append(snap.node.cloneNode(true));
      else if (snap?.kind === 'img') {
        const im = document.createElement('img');
        im.src = snap.src;
        im.alt = '';
        preview.append(im);
      } else {
        preview.append(createCustomSvgImg('sparkles'));
      }
    }
    const label = document.createElement('span');
    label.textContent = THEME_ICON_SLOT_LABELS[slot] || slot;
    btn.append(preview, label);
    btn.addEventListener('click', () => {
      if ($('#tsIconSlotSelect')) $('#tsIconSlotSelect').value = slot;
      if ($('#tsSlotValue')) $('#tsSlotValue').value = themeDraftIcons[slot] || '';
      renderThemeSlotVisualGrid();
      renderThemeSvgGallery();
    });
    host.append(btn);
  });
}

function renderThemeSvgGallery() {
  const host = $('#tsSvgGalleryGrid');
  if (!host) return;
  const activeSlot = $('#tsIconSlotSelect')?.value || 'back';
  const currentVal = themeDraftIcons[activeSlot] || '';
  host.replaceChildren();
  [...FENNEC_SVG_ICON_NAMES].forEach(iconName => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.title = `Usar /icons/${iconName}.svg en ${THEME_ICON_SLOT_LABELS[activeSlot] || activeSlot}`;
    btn.className = `theme-svg-pick-btn${currentVal === iconName ? ' selected' : ''}`;
    btn.append(createCustomSvgImg(iconName));
    btn.addEventListener('click', () => {
      const slot = $('#tsIconSlotSelect')?.value || 'back';
      themeDraftIcons[slot] = iconName;
      if ($('#tsSlotValue')) $('#tsSlotValue').value = iconName;
      renderThemeSlotVisualGrid();
      renderThemeSvgGallery();
      renderThemeSlotBadges();
      updateThemeStudioLivePreview();
    });
    host.append(btn);
  });
}

function applyDraftLiveToBrowser(payload) {
  try {
    const parsed = parseFennecThemePackage({ ...payload, name: payload.name || 'Vista previa' });
    const palette = parsed.colors || {};
    const pageColor = parsePageColor(palette.page) || { r: 23, g: 19, b: 33, a: 1 };
    const surfaceColor = parsePageColor(palette.surface) || mixPageColors(pageColor, { r: 255, g: 255, b: 255, a: 1 }, 0.08);
    const forcedScheme = parsed.colorScheme === 'light' ? true : (parsed.colorScheme === 'dark' ? false : null);
    const isLight = forcedScheme !== null ? forcedScheme : relativeLuminance(pageColor) > 0.35;
    const textColor = parsePageColor(palette.text) || (isLight ? { r: 26, g: 24, b: 33, a: 1 } : { r: 245, g: 247, b: 250, a: 1 });
    const accentColor = parsePageColor(palette.accent) || { r: 255, g: 113, b: 57, a: 1 };
    const surface2Color = parsePageColor(palette.surface2) || mixPageColors(surfaceColor, textColor, 0.11);
    const lineColor = parsePageColor(palette.line) || mixPageColors(surfaceColor, textColor, 0.2);
    const mutedColor = parsePageColor(palette.muted) || mixPageColors(surfaceColor, textColor, 0.62);
    const tabColor = parsePageColor(palette.tab) || surface2Color;
    const selectedColor = parsePageColor(palette.selected) || pageColor;
    const accentSoftColor = parsePageColor(palette.accentSoft) || mixPageColors(pageColor, accentColor, isLight ? 0.18 : 0.24);
    document.body.dataset.theme = 'custom';
    document.body.style.colorScheme = isLight ? 'light' : 'dark';
    const derived = {
      '--custom-accent': colorHex(accentColor),
      '--accent': colorHex(accentColor),
      '--accent-soft': colorHex(accentSoftColor),
      '--page': colorHex(pageColor),
      '--surface': colorHex(surfaceColor),
      '--surface-2': colorHex(surface2Color),
      '--line': colorHex(lineColor),
      '--text': colorHex(textColor),
      '--muted': colorHex(mutedColor),
      '--tab': colorHex(tabColor),
      '--selected': colorHex(selectedColor)
    };
    Object.entries(derived).forEach(([k, v]) => document.body.style.setProperty(k, v));
    document.body.dataset.fctCustom = 'true';
    const bg = parsed.background || {};
    const ia = parsed.iconAnimation || {};
    document.body.dataset.fctBgAnim = bg.animation || 'none';
    document.body.dataset.fctChromeFx = bg.applyToChrome === false ? 'false' : 'true';
    document.body.dataset.fctIconIdle = ia.idle || 'none';
    document.body.dataset.fctIconHover = ia.hover || 'default';
    document.body.dataset.fctIconLoad = ia.loading || 'default';
    document.body.style.setProperty('--fct-radius', `${parsed.radius ?? 14}px`);
    document.body.style.setProperty('--fct-blur', `${parsed.blur ?? 0}px`);
    document.body.style.setProperty('--fct-bg-speed', `${bg.animationSpeed || 10}s`);
    document.body.style.setProperty('--fct-g1', bg.gradientColors?.[0] || derived['--accent']);
    document.body.style.setProperty('--fct-g2', bg.gradientColors?.[1] || derived['--accent-soft']);
    document.body.style.setProperty('--fct-g3', bg.gradientColors?.[2] || derived['--surface']);
    document.body.style.setProperty('--fct-user-bg-img', bg.image ? `url("${bg.image.replace(/"/g, '%22')}")` : 'none');
    document.body.style.setProperty('--fct-bg-size', bg.imageSize || 'cover');
    document.body.style.setProperty('--fct-bg-opacity', String(bg.imageOpacity ?? 0.9));
    document.body.style.setProperty('--fct-icon-speed', String(ia.speed || 1));
    if (palette.iconColor) document.body.style.setProperty('--fct-icon-color', palette.iconColor);
    if (palette.iconAccent || ia.glowColor) document.body.style.setProperty('--fct-icon-glow', ia.glowColor || palette.iconAccent);
    ensureFctDynamicThemeStyleEl().textContent = buildFctThemeDynamicCss(parsed, derived);
    applyThemeUiIcons(parsed.icons || {});
  } catch {}
}

function updateThemeStudioLivePreview() {
  const radiusVal = $('#tsRadius')?.value ?? '14';
  const blurVal = $('#tsBlur')?.value ?? '12';
  const alphaVal = $('#tsAlpha')?.value ?? '88';
  const bgSpeedVal = $('#tsBgSpeed')?.value ?? '10';
  const bgOpacityVal = $('#tsBgOpacity')?.value ?? '85';
  const iconSpeedVal = ((Number($('#tsIconSpeed')?.value ?? 10)) / 10).toFixed(1);
  if ($('#tsRadiusVal')) $('#tsRadiusVal').textContent = `${radiusVal}px`;
  if ($('#tsBlurVal')) $('#tsBlurVal').textContent = `${blurVal}px`;
  if ($('#tsAlphaVal')) $('#tsAlphaVal').textContent = `${alphaVal}%`;
  if ($('#tsBgSpeedVal')) $('#tsBgSpeedVal').textContent = `${bgSpeedVal}s`;
  if ($('#tsBgOpacityVal')) $('#tsBgOpacityVal').textContent = `${bgOpacityVal}%`;
  if ($('#tsIconSpeedVal')) $('#tsIconSpeedVal').textContent = `${iconSpeedVal}x`;

  const payload = buildThemePayloadFromStudio();
  if ($('#themeStudioJsonPreview')) {
    const previewJson = { ...payload };
    if (previewJson.background?.image?.length > 180) {
      previewJson.background = {
        ...previewJson.background,
        image: `${previewJson.background.image.slice(0, 64)}... (${previewJson.background.image.length} chars)`
      };
    }
    $('#themeStudioJsonPreview').textContent = JSON.stringify(previewJson, null, 2);
  }

  // Sync visual background animation gallery cards with current colors & selection
  const bgAnimVal = payload.background?.animation || 'none';
  $$('[data-bg-anim-pick]').forEach(card => {
    const isSel = card.dataset.bgAnimPick === bgAnimVal;
    card.classList.toggle('selected', isSel);
    card.setAttribute('aria-checked', String(isSel));
    const prev = card.querySelector('.theme-bg-card-preview');
    if (prev) {
      prev.style.setProperty('--page', payload.colors?.page || '#120d1d');
      prev.style.setProperty('--fct-g1', payload.background?.gradientColors?.[0] || payload.colors?.accent || '#ff0099');
      prev.style.setProperty('--fct-g2', payload.background?.gradientColors?.[1] || payload.colors?.iconAccent || '#00f0ff');
      prev.style.setProperty('--fct-g3', payload.background?.gradientColors?.[2] || payload.colors?.surface || '#6b21a8');
      prev.style.setProperty('--fct-bg-speed', `${payload.background?.animationSpeed || 10}s`);
      prev.style.setProperty('--fct-user-bg-img', payload.background?.image ? `url("${payload.background.image.replace(/"/g, '%22')}")` : 'none');
    }
  });

  // Sync uploaded background thumbnail
  const bgThumb = $('#tsBgThumbPreview');
  if (bgThumb) {
    if (payload.background?.image) {
      bgThumb.hidden = false;
      bgThumb.style.backgroundImage = `url("${payload.background.image.replace(/"/g, '%22')}")`;
    } else {
      bgThumb.hidden = true;
      bgThumb.style.backgroundImage = '';
    }
  }

  const stage = $('#themeStudioPreviewCard');
  if (!stage) return;
  const col = payload.colors || {};
  stage.style.setProperty('--accent', col.accent || '#ff7139');
  stage.style.setProperty('--accent-soft', `color-mix(in srgb, ${col.accent || '#ff7139'}, transparent 78%)`);
  stage.style.setProperty('--page', col.page || '#120d1d');
  stage.style.setProperty('--surface', col.surface || '#1d1530');
  stage.style.setProperty('--surface-2', col.surface2 || '#2a1f44');
  stage.style.setProperty('--tab', col.tab || '#241a3a');
  stage.style.setProperty('--selected', col.selected || '#150f24');
  stage.style.setProperty('--line', col.line || '#48366e');
  stage.style.setProperty('--text', col.text || '#f7f3ff');
  stage.style.setProperty('--muted', col.muted || '#b9add4');
  stage.style.setProperty('--fct-radius', `${payload.radius ?? 14}px`);
  stage.style.setProperty('--fct-blur', `${payload.blur ?? 12}px`);
  stage.style.setProperty('--fct-preview-alpha', `${alphaVal}%`);
  stage.style.setProperty('--fct-g1', payload.background?.gradientColors?.[0] || col.accent);
  stage.style.setProperty('--fct-g2', payload.background?.gradientColors?.[1] || col.iconAccent);
  stage.style.setProperty('--fct-g3', payload.background?.gradientColors?.[2] || col.surface);
  stage.style.setProperty('--fct-bg-speed', `${payload.background?.animationSpeed || 10}s`);
  stage.style.setProperty('--fct-bg-size', payload.background?.imageSize || 'cover');
  stage.style.setProperty(
    '--fct-user-bg-img',
    payload.background?.image ? `url("${payload.background.image.replace(/"/g, '%22')}")` : 'none'
  );
  stage.style.borderRadius = `${payload.radius ?? 14}px`;
  stage.dataset.fctBgAnim = bgAnimVal;
  const previewChrome = stage.querySelector('.theme-preview-chrome');
  if (previewChrome && col.chromeBg) previewChrome.style.background = col.chromeBg;
  if (payload.fontPreset && Object.hasOwn(FONT_PRESETS, payload.fontPreset)) {
    stage.style.fontFamily = FONT_PRESETS[payload.fontPreset].stack;
  } else {
    stage.style.removeProperty('font-family');
  }

  if ($('#themePreviewName')) $('#themePreviewName').textContent = payload.name || 'Tema externo';
  if ($('#themePreviewSummary')) {
    const iconCount = Object.keys(themeDraftIcons).length;
    $('#themePreviewSummary').textContent =
      `Fondo: ${bgAnimVal} · Iconos: ${iconCount ? `${iconCount} custom` : 'nativos'} (${payload.iconAnimation?.idle || 'none'} / hover: ${payload.iconAnimation?.hover || 'default'})`;
  }

  const heroHost = $('#themePreviewHeroIcon');
  if (heroHost) {
    heroHost.replaceChildren();
    const customHero = themeDraftIcons.homeHero ? createThemeIconVisualNode(themeDraftIcons.homeHero) : null;
    if (customHero) {
      heroHost.append(customHero);
    } else {
      const img = document.createElement('img');
      img.src = '/icon.png';
      img.alt = '';
      heroHost.append(img);
    }
  }

  const iconsRow = $('#themePreviewIconsRow');
  if (iconsRow) {
    iconsRow.replaceChildren();
    iconsRow.dataset.iconIdle = payload.iconAnimation?.idle || 'none';
    iconsRow.dataset.iconHover = payload.iconAnimation?.hover || 'default';
    iconsRow.style.setProperty('--fct-icon-speed', String(payload.iconAnimation?.speed || 1));
    iconsRow.style.setProperty('--fct-icon-color', col.iconColor || col.text || '#fff');
    iconsRow.style.setProperty('--fct-icon-glow', col.iconAccent || col.accent || '#00f0ff');
    ['back', 'forward', 'reload', 'home', 'bookmark', 'extensions'].forEach(slot => {
      const chip = document.createElement('span');
      chip.title = THEME_ICON_SLOT_LABELS[slot] || slot;
      const customVal = themeDraftIcons[slot];
      const customNode = customVal ? createThemeIconVisualNode(customVal) : null;
      if (customNode) {
        chip.append(customNode);
      } else {
        const snap = defaultUiIconSnapshots.get(slot);
        if (snap?.kind === 'svg') chip.append(snap.node.cloneNode(true));
        else chip.append(createCustomSvgImg('sparkles'));
      }
      iconsRow.append(chip);
    });
  }

  if ($('#tsLiveApplyToggle')?.checked) {
    applyDraftLiveToBrowser(payload);
  }
}

function loadThemeIntoStudioEditor(theme) {
  const t = theme || {
    id: '',
    name: '',
    description: '',
    colorScheme: 'auto',
    fontPreset: '',
    radius: 14,
    blur: 12,
    surfaceAlpha: 0.88,
    colors: {
      accent: '#ff7139', page: '#120d1d', surface: '#1d1530', surface2: '#2a1f44',
      tab: '#241a3a', selected: '#150f24', line: '#48366e', text: '#f7f3ff',
      muted: '#b9add4', chromeBg: '#19122b', iconColor: '#e9e1ff', iconAccent: '#00f0ff'
    },
    background: {
      animation: 'gradient-wave', animationSpeed: 10,
      gradientColors: ['#ff0099', '#00f0ff', '#6b21a8'],
      image: '', imageSize: 'cover', imageOpacity: 0.85, applyToChrome: true
    },
    icons: {},
    iconAnimation: { idle: 'pulse', hover: 'scale-pop', loading: 'spin', speed: 1, glowColor: '#00f0ff', css: '' },
    uiCss: ''
  };
  if ($('#themeStudioEditingId')) $('#themeStudioEditingId').value = t.id || '';
  if ($('#themeStudioId')) $('#themeStudioId').value = t.id || '';
  if ($('#themeStudioName')) $('#themeStudioName').value = t.name || '';
  if ($('#themeStudioDesc')) $('#themeStudioDesc').value = t.description || '';
  if ($('#themeStudioScheme')) $('#themeStudioScheme').value = t.colorScheme || 'auto';
  if ($('#themeStudioFont')) $('#themeStudioFont').value = t.fontPreset || '';
  if ($('#tsRadius')) $('#tsRadius').value = String(t.radius ?? 14);
  if ($('#tsBlur')) $('#tsBlur').value = String(t.blur ?? 12);
  if ($('#tsAlpha')) $('#tsAlpha').value = String(Math.round((t.surfaceAlpha ?? 0.88) * 100));

  const c = t.colors || {};
  if ($('#tsColAccent')) $('#tsColAccent').value = c.accent || '#ff7139';
  if ($('#tsColPage')) $('#tsColPage').value = c.page || '#120d1d';
  if ($('#tsColSurface')) $('#tsColSurface').value = c.surface || '#1d1530';
  if ($('#tsColSurface2')) $('#tsColSurface2').value = c.surface2 || c.surface || '#2a1f44';
  if ($('#tsColTab')) $('#tsColTab').value = c.tab || c.surface2 || '#241a3a';
  if ($('#tsColSelected')) $('#tsColSelected').value = c.selected || c.page || '#150f24';
  if ($('#tsColLine')) $('#tsColLine').value = c.line || '#48366e';
  if ($('#tsColText')) $('#tsColText').value = c.text || '#f7f3ff';
  if ($('#tsColMuted')) $('#tsColMuted').value = c.muted || '#b9add4';
  if ($('#tsColChrome')) $('#tsColChrome').value = c.chromeBg || c.surface || '#19122b';
  if ($('#tsColIcon')) $('#tsColIcon').value = c.iconColor || c.text || '#e9e1ff';
  if ($('#tsColIconAccent')) $('#tsColIconAccent').value = c.iconAccent || t.iconAnimation?.glowColor || c.accent || '#00f0ff';

  const bg = t.background || {};
  if ($('#tsBgAnim')) $('#tsBgAnim').value = bg.animation || 'gradient-wave';
  if ($('#tsBgSpeed')) $('#tsBgSpeed').value = String(bg.animationSpeed || 10);
  if ($('#tsGrad1')) $('#tsGrad1').value = bg.gradientColors?.[0] || c.accent || '#ff0099';
  if ($('#tsGrad2')) $('#tsGrad2').value = bg.gradientColors?.[1] || '#00f0ff';
  if ($('#tsGrad3')) $('#tsGrad3').value = bg.gradientColors?.[2] || '#6b21a8';
  if ($('#tsBgApplyChrome')) $('#tsBgApplyChrome').checked = bg.applyToChrome !== false;
  if ($('#tsBgImageUrl')) $('#tsBgImageUrl').value = bg.image || '';
  if ($('#tsBgSize')) $('#tsBgSize').value = bg.imageSize || 'cover';
  if ($('#tsBgOpacity')) $('#tsBgOpacity').value = String(Math.round((bg.imageOpacity ?? 0.85) * 100));

  themeDraftIcons = { ...(t.icons || {}) };
  const activeSlot = $('#tsIconSlotSelect')?.value || 'back';
  if ($('#tsSlotValue')) $('#tsSlotValue').value = themeDraftIcons[activeSlot] || '';
  renderThemeSlotBadges();

  const ia = t.iconAnimation || {};
  if ($('#tsIconIdle')) $('#tsIconIdle').value = ia.idle || 'none';
  if ($('#tsIconHover')) $('#tsIconHover').value = ia.hover || 'scale-pop';
  if ($('#tsIconLoad')) $('#tsIconLoad').value = ia.loading || 'spin';
  if ($('#tsIconSpeed')) $('#tsIconSpeed').value = String(Math.round((ia.speed || 1) * 10));
  if ($('#tsIconCss')) $('#tsIconCss').value = ia.css || '';
  if ($('#tsUiCss')) $('#tsUiCss').value = t.uiCss || t.pageCss || '';

  if ($('#themeStudioDeleteBtn')) $('#themeStudioDeleteBtn').hidden = !t.id;
  renderThemeIconAnimGrids();
  renderThemeSlotVisualGrid();
  renderThemeSvgGallery();
  updateThemeStudioLivePreview();
}

function renderThemeStudio() {
  captureDefaultUiIcons();
  renderThemeQuickPalettes();
  renderThemeIconAnimGrids();
  renderThemeSlotVisualGrid();
  renderThemeSvgGallery();
  const list = $('#themeStudioList');
  if (!list) return;
  if (pendingThemeStudioEditId) {
    const target = state.userThemes.find(item => item.id === pendingThemeStudioEditId);
    pendingThemeStudioEditId = '';
    if (target) loadThemeIntoStudioEditor(target);
  } else if (!$('#themeStudioEditingId')?.value.trim() && !$('#themeStudioName')?.value.trim()) {
    const activeFctId = String(state.theme || '').startsWith('fct:') ? String(state.theme).slice(4) : '';
    const activeTheme = activeFctId ? state.userThemes.find(item => item.id === activeFctId) : null;
    if (activeTheme) loadThemeIntoStudioEditor(activeTheme);
  }
  const activeEditId = $('#themeStudioEditingId')?.value.trim();
  if ($('#themeStudioCount')) $('#themeStudioCount').textContent = String(state.userThemes.length);
  list.replaceChildren();
  if (!state.userThemes.length) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = 'No hay temas externos aún. Usa una plantilla animada o crea el tuyo.';
    list.append(empty);
  }
  state.userThemes.forEach(item => {
    const card = document.createElement('div');
    card.className = `ext-studio-item${activeEditId === item.id ? ' selected' : ''}`;
    const head = document.createElement('div');
    head.className = 'ext-studio-item-head';
    const dot = document.createElement('span');
    dot.className = 'theme-item-swatch';
    dot.style.background = `linear-gradient(135deg, ${item.colors?.page || '#171321'} 0%, ${item.colors?.accent || '#ff7139'} 100%)`;
    const b = document.createElement('b');
    b.textContent = item.name;
    head.append(dot, b);

    const meta = document.createElement('small');
    const iconCount = item.icons ? Object.keys(item.icons).length : 0;
    meta.textContent = `.fct v${item.version || 1} · ${item.background?.animation || 'estático'} · ${iconCount} iconos`;

    const actions = document.createElement('div');
    actions.className = 'ext-studio-item-actions';
    const isApplied = state.theme === `fct:${item.id}`;
    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = isApplied ? 'is-on' : '';
    applyBtn.textContent = isApplied ? 'Aplicado ✓' : 'Aplicar';
    applyBtn.addEventListener('click', () => {
      setTheme(`fct:${item.id}`);
      renderThemeStudio();
      renderUserPackages();
    });
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Editar';
    editBtn.addEventListener('click', () => {
      loadThemeIntoStudioEditor(item);
      renderThemeStudio();
    });
    const expBtn = document.createElement('button');
    expBtn.type = 'button';
    expBtn.textContent = '.fct';
    expBtn.addEventListener('click', () => exportUserTheme(item.id));
    actions.append(applyBtn, editBtn, expBtn);

    card.append(head, meta, actions);
    list.append(card);
  });
  updateThemeStudioLivePreview();
}

function initThemeStudio() {
  captureDefaultUiIcons();
  const form = $('#themeStudioForm');
  if (!form) return;

  renderThemeQuickPalettes();
  renderThemeIconAnimGrids();
  renderThemeSlotVisualGrid();
  renderThemeSvgGallery();

  $('#tsRandomPaletteBtn')?.addEventListener('click', applyRandomHarmonicPalette);

  $('#tsLiveApplyToggle')?.addEventListener('change', event => {
    if (event.target.checked) {
      applyDraftLiveToBrowser(buildThemePayloadFromStudio());
      toast('Vista en vivo activada en todo Fennec.');
    } else {
      setTheme(state.theme, { preserveCursor: true });
      toast('Vista en vivo desactivada.');
    }
  });

  $$('[data-bg-anim-pick]').forEach(card => {
    card.addEventListener('click', () => {
      if ($('#tsBgAnim')) $('#tsBgAnim').value = card.dataset.bgAnimPick;
      updateThemeStudioLivePreview();
    });
  });

  $$('[data-theme-tab]').forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      const target = tabBtn.dataset.themeTab;
      $$('[data-theme-tab]').forEach(btn => {
        const active = btn.dataset.themeTab === target;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      $('#themePaneColors').hidden = target !== 'colors';
      $('#themePaneBackground').hidden = target !== 'background';
      $('#themePaneIcons').hidden = target !== 'icons';
      $('#themePaneCss').hidden = target !== 'css';
      updateThemeStudioLivePreview();
    });
  });

  $$('#themeStudioForm input, #themeStudioForm select, #themeStudioForm textarea').forEach(el => {
    if (el.type === 'file' || el.id === 'tsSlotValue' || el.id === 'tsIconSlotSelect' || el.id === 'tsIconPresetPick' || el.id === 'tsLiveApplyToggle') return;
    el.addEventListener('input', updateThemeStudioLivePreview);
    el.addEventListener('change', updateThemeStudioLivePreview);
  });

  $$('[data-theme-template]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tpl = THEME_STUDIO_TEMPLATES[btn.dataset.themeTemplate];
      if (!tpl) return;
      loadThemeIntoStudioEditor({ ...tpl, id: '' });
      toast(`Plantilla «${tpl.name}» cargada. Pulsa «Guardar y aplicar en vivo» para verla en todo Fennec.`);
    });
  });

  $('#themeStudioNewBtn')?.addEventListener('click', () => {
    loadThemeIntoStudioEditor(null);
    renderThemeStudio();
  });

  $('#themeStudioImportFile')?.addEventListener('change', event => {
    if (event.target.files?.length) importFennecPackages(event.target.files);
  });

  const handleBgImageFile = async file => {
    if (!file) return;
    try {
      if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
        const raw = await file.text();
        if (raw.length > 260000) throw new Error('El SVG supera 260 KB.');
        const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`;
        $('#tsBgImageUrl').value = dataUrl;
      } else {
        if (file.size > 6 * 1024 * 1024) throw new Error('Elige una imagen de hasta 6 MB.');
        const bitmap = await createImageBitmap(file);
        const scale = Math.min(1, 1600 / bitmap.width, 1000 / bitmap.height);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        const dataUrl = canvas.toDataURL('image/webp', 0.8);
        if (dataUrl.length > 1400000) throw new Error('La imagen optimizada sigue siendo demasiado grande.');
        $('#tsBgImageUrl').value = dataUrl;
      }
      updateThemeStudioLivePreview();
      toast('Fondo customizado cargado en el tema.');
    } catch (err) {
      toast(err.message || 'No se pudo cargar ese fondo.');
    }
  };

  $('#tsBgImageFile')?.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    event.target.value = '';
    await handleBgImageFile(file);
  });

  const bgDropZone = $('#tsBgDropZone');
  if (bgDropZone) {
    bgDropZone.addEventListener('dragover', event => {
      event.preventDefault();
      bgDropZone.classList.add('dragging');
    });
    bgDropZone.addEventListener('dragleave', () => bgDropZone.classList.remove('dragging'));
    bgDropZone.addEventListener('drop', async event => {
      event.preventDefault();
      bgDropZone.classList.remove('dragging');
      const file = event.dataTransfer?.files?.[0];
      if (file) await handleBgImageFile(file);
    });
  }

  $('#tsBgClearImageBtn')?.addEventListener('click', () => {
    if ($('#tsBgImageUrl')) $('#tsBgImageUrl').value = '';
    updateThemeStudioLivePreview();
  });

  $('#tsIconSlotSelect')?.addEventListener('change', () => {
    const slot = $('#tsIconSlotSelect').value;
    if ($('#tsSlotValue')) $('#tsSlotValue').value = themeDraftIcons[slot] || '';
    if ($('#tsIconPresetPick')) $('#tsIconPresetPick').value = '';
    renderThemeSlotVisualGrid();
    renderThemeSvgGallery();
  });

  $('#tsIconPresetPick')?.addEventListener('change', event => {
    const picked = event.target.value;
    if (!picked) return;
    const slot = $('#tsIconSlotSelect')?.value || 'back';
    if ($('#tsSlotValue')) $('#tsSlotValue').value = picked;
    themeDraftIcons[slot] = picked;
    renderThemeSlotVisualGrid();
    renderThemeSvgGallery();
    renderThemeSlotBadges();
    updateThemeStudioLivePreview();
  });

  $('#tsSlotIconFile')?.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const slot = $('#tsIconSlotSelect')?.value || 'back';
      if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
        const cleanSvg = sanitizeFennecSvgMarkup(await file.text());
        if (!cleanSvg) throw new Error('SVG no válido o vacío.');
        if ($('#tsSlotValue')) $('#tsSlotValue').value = cleanSvg;
        themeDraftIcons[slot] = cleanSvg;
      } else {
        const bitmap = await createImageBitmap(file);
        const size = Math.min(96, Math.max(24, Math.max(bitmap.width, bitmap.height)));
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        canvas.getContext('2d').drawImage(bitmap, 0, 0, size, size);
        bitmap.close();
        const dataUrl = canvas.toDataURL('image/png');
        if (dataUrl.length > 64000) throw new Error('El icono es demasiado pesado.');
        if ($('#tsSlotValue')) $('#tsSlotValue').value = dataUrl;
        themeDraftIcons[slot] = dataUrl;
      }
      renderThemeSlotVisualGrid();
      renderThemeSvgGallery();
      renderThemeSlotBadges();
      updateThemeStudioLivePreview();
      toast(`Icono personalizado cargado en «${THEME_ICON_SLOT_LABELS[slot] || slot}».`);
    } catch (err) {
      toast(err.message || 'No se pudo cargar ese icono.');
    }
  });

  $('#tsSlotSaveBtn')?.addEventListener('click', () => {
    const slot = $('#tsIconSlotSelect')?.value || 'back';
    const raw = ($('#tsSlotValue')?.value || '').trim();
    if (!raw) {
      delete themeDraftIcons[slot];
    } else if (raw.startsWith('<svg')) {
      const clean = sanitizeFennecSvgMarkup(raw);
      if (!clean) return toast('El código SVG no es válido.');
      themeDraftIcons[slot] = clean;
      $('#tsSlotValue').value = clean;
    } else {
      themeDraftIcons[slot] = raw;
    }
    renderThemeSlotVisualGrid();
    renderThemeSvgGallery();
    renderThemeSlotBadges();
    updateThemeStudioLivePreview();
    toast(`Slot «${THEME_ICON_SLOT_LABELS[slot] || slot}» actualizado.`);
  });

  $('#tsSlotResetBtn')?.addEventListener('click', () => {
    const slot = $('#tsIconSlotSelect')?.value || 'back';
    delete themeDraftIcons[slot];
    if ($('#tsSlotValue')) $('#tsSlotValue').value = '';
    renderThemeSlotVisualGrid();
    renderThemeSvgGallery();
    renderThemeSlotBadges();
    updateThemeStudioLivePreview();
    toast(`Slot «${THEME_ICON_SLOT_LABELS[slot] || slot}» restaurado al original.`);
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const slot = $('#tsIconSlotSelect')?.value;
      const pendingSlotText = ($('#tsSlotValue')?.value || '').trim();
      if (slot && pendingSlotText) {
        if (pendingSlotText.startsWith('<svg')) {
          const clean = sanitizeFennecSvgMarkup(pendingSlotText);
          if (clean) themeDraftIcons[slot] = clean;
        } else {
          themeDraftIcons[slot] = pendingSlotText;
        }
      }
      const theme = parseFennecThemePackage(buildThemePayloadFromStudio());
      if (state.userExtensions.some(item => item.id === theme.id)) {
        throw new Error('Ese ID ya pertenece a una extensión .fcx.');
      }
      state.userThemes = [...state.userThemes.filter(item => item.id !== theme.id), theme];
      persistUserPackages();
      setTheme(`fct:${theme.id}`);
      loadThemeIntoStudioEditor(theme);
      renderThemeStudio();
      renderUserPackages();
      toast(`Tema «${theme.name}» aplicado en vivo y guardado.`);
    } catch (err) {
      toast(err.message || 'Revisa los datos del tema.');
    }
  });

  $('#themeStudioExportBtn')?.addEventListener('click', () => {
    try {
      const theme = parseFennecThemePackage(buildThemePayloadFromStudio());
      const exported = buildExportableThemeObject(theme);
      const blob = new Blob([JSON.stringify(exported, null, 2) + '\n'], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${theme.id}.fct`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast(`Paquete ${theme.id}.fct exportado.`);
    } catch (err) {
      toast(err.message || 'Completa el nombre y colores antes de exportar.');
    }
  });

  $('#themeStudioResetDefaultBtn')?.addEventListener('click', () => {
    setTheme('firefox');
    renderThemeStudio();
    renderUserPackages();
    toast('Tema predeterminado Firefox restaurado.');
  });

  $('#themeStudioDeleteBtn')?.addEventListener('click', () => {
    const id = $('#themeStudioEditingId')?.value.trim();
    if (!id) return;
    state.userThemes = state.userThemes.filter(item => item.id !== id);
    persistUserPackages();
    if (state.theme === `fct:${id}`) setTheme('firefox');
    loadThemeIntoStudioEditor(null);
    renderThemeStudio();
    renderThemeGrid();
    renderUserPackages();
    toast('Tema externo eliminado.');
  });
}

/* ============================================================================
   Theme-Independent Taskbar / Toolbar Customizer (fendev://taskbar)
   ============================================================================ */
function getTaskbarConfig() {
  state.settings.taskbar = normalizeTaskbarSettings(state.settings.taskbar, state.settings);
  return state.settings.taskbar;
}

function syncTaskbarPinnedActiveState() {
  const bar = $('#taskbarPinnedBar');
  if (!bar) return;
  const activeUrl = String(activeTab()?.url || '').toLowerCase();
  const activeInternal = activeUrl ? internalPageKey(activeUrl) : '';
  $$('.taskbar-pinned-btn', bar).forEach(btn => {
    const targetUrl = String(btn.dataset.pinUrl || '').toLowerCase();
    const targetKey = targetUrl ? internalPageKey(targetUrl) : '';
    const isActive = Boolean(
      (targetKey && activeInternal && targetKey === activeInternal) ||
      (targetUrl && activeUrl && activeUrl === targetUrl)
    );
    btn.classList.toggle('is-active', isActive);
  });
}

function renderTaskbarPinnedBar() {
  const bar = $('#taskbarPinnedBar');
  if (!bar) return;
  const tb = getTaskbarConfig();
  bar.replaceChildren();
  const toolBtns = tb.pinnedTools.map(toolId => {
    const def = TASKBAR_PIN_TOOLS.find(t => t.id === toolId);
    if (!def) return null;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'taskbar-pinned-btn';
    btn.title = def.label;
    btn.setAttribute('aria-label', def.label);
    btn.dataset.pinTool = def.id;
    if (def.url) btn.dataset.pinUrl = def.url;
    const img = document.createElement('img');
    img.src = def.icon;
    img.alt = '';
    const label = document.createElement('span');
    label.className = 'taskbar-pinned-label';
    label.textContent = def.label;
    btn.append(img, label);
    btn.addEventListener('click', () => def.run());
    return btn;
  }).filter(Boolean);

  const customBtns = tb.pinnedCustomLinks.map(link => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'taskbar-pinned-btn';
    btn.title = `${link.title} (${link.url})`;
    btn.setAttribute('aria-label', link.title);
    btn.dataset.pinUrl = link.url;
    const img = document.createElement('img');
    img.src = '/icons/globe.svg';
    img.alt = '';
    const label = document.createElement('span');
    label.className = 'taskbar-pinned-label';
    label.textContent = link.title;
    btn.append(img, label);
    btn.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey) makeTab(link.url);
      else navigate(activeTab(), link.url);
    });
    return btn;
  });

  const allBtns = [...toolBtns, ...customBtns];
  bar.append(...allBtns);
  bar.hidden = allBtns.length === 0;
  syncTaskbarPinnedActiveState();
}

function applyTaskbarCustomization() {
  const tb = getTaskbarConfig();
  state.settings.showAddressLock = tb.showLock;
  state.settings.showBookmarkButton = tb.showBookmark;

  document.body.dataset.taskbarStyle = tb.style;
  document.body.dataset.taskbarDensity = tb.density;
  document.body.dataset.taskbarLayout = tb.layout;
  document.body.dataset.taskbarShape = tb.shape;
  document.body.dataset.taskbarCustomColors = tb.customColors ? 'true' : 'false';
  document.body.dataset.taskbarPinnedLabels = tb.showPinnedLabels ? 'true' : 'false';

  if (tb.customColors) {
    document.body.style.setProperty('--tb-bg', tb.bgColor);
    document.body.style.setProperty('--tb-fg', tb.textColor);
    document.body.style.setProperty('--tb-accent', tb.accentColor);
  } else {
    document.body.style.removeProperty('--tb-bg');
    document.body.style.removeProperty('--tb-fg');
    document.body.style.removeProperty('--tb-accent');
  }
  document.body.style.setProperty('--tb-alpha', `${tb.transparency}%`);
  document.body.style.setProperty('--tb-blur', `${tb.blur}px`);

  const backBtn = $('#back');
  const forwardBtn = $('#forward');
  const reloadBtn = $('#reload');
  const homeBtn = $('#home');
  const lockEl = $('.site-lock');
  const bookmarkBtn = $('#bookmark');
  const extBtn = $('#extensionsButton');
  const tabGroupsBtn = $('#tabGroupsButton');
  const newTabBtn = $('#newTab');
  const addressForm = $('#addressForm');
  const pinnedBar = $('#taskbarPinnedBar');
  const menuBtn = $('#menuButton');

  if (backBtn) backBtn.hidden = !tb.showBackForward;
  if (forwardBtn) forwardBtn.hidden = !tb.showBackForward;
  if (reloadBtn) reloadBtn.hidden = !tb.showReload;
  if (homeBtn) homeBtn.hidden = !tb.showHome;
  if (lockEl) lockEl.hidden = !tb.showLock;
  if (bookmarkBtn) bookmarkBtn.hidden = !tb.showBookmark;
  if (extBtn) extBtn.hidden = !tb.showExtensions;
  if (tabGroupsBtn) tabGroupsBtn.hidden = !tb.showTabGroups;
  if (newTabBtn) newTabBtn.hidden = !tb.showNewTab;

  const orderMap = {};
  tb.blockOrder.forEach((key, idx) => { orderMap[key] = (idx + 1) * 10; });
  if (backBtn) backBtn.style.order = String((orderMap.nav || 10) + 0);
  if (forwardBtn) forwardBtn.style.order = String((orderMap.nav || 10) + 1);
  if (reloadBtn) reloadBtn.style.order = String((orderMap.nav || 10) + 2);
  if (homeBtn) homeBtn.style.order = String((orderMap.nav || 10) + 3);
  if (addressForm) addressForm.style.order = String(orderMap.address || 20);
  if (pinnedBar) pinnedBar.style.order = String(orderMap.pinned || 30);
  if (extBtn) extBtn.style.order = String(orderMap.extensions || 40);
  if (menuBtn) menuBtn.style.order = String(orderMap.menu || 50);

  renderTaskbarPinnedBar();
}

function updateAndPersistTaskbar(mutator, { renderModal = false, message = '' } = {}) {
  const tb = getTaskbarConfig();
  mutator(tb);
  state.settings.taskbar = normalizeTaskbarSettings(tb, state.settings);
  persistSettings();
  applyTaskbarCustomization();
  if (renderModal) renderTaskbarDialogUI();
  if (message) toast(message);
}

function renderTaskbarDialogUI() {
  const tb = getTaskbarConfig();
  if ($('#tbTabsPosition')) $('#tbTabsPosition').value = state.settings.tabsPosition;
  if ($('#tbStyleSelect')) $('#tbStyleSelect').value = tb.style;
  if ($('#tbDensitySelect')) $('#tbDensitySelect').value = tb.density;
  if ($('#tbShapeSelect')) $('#tbShapeSelect').value = tb.shape;
  if ($('#tbLayoutSelect')) $('#tbLayoutSelect').value = tb.layout;
  if ($('#tbCustomColors')) $('#tbCustomColors').checked = tb.customColors;
  if ($('#tbBgColor')) $('#tbBgColor').value = tb.bgColor;
  if ($('#tbTextColor')) $('#tbTextColor').value = tb.textColor;
  if ($('#tbAccentColor')) $('#tbAccentColor').value = tb.accentColor;
  if ($('#tbAlpha')) $('#tbAlpha').value = String(tb.transparency);
  if ($('#tbAlphaVal')) $('#tbAlphaVal').textContent = `${tb.transparency}%`;
  if ($('#tbBlur')) $('#tbBlur').value = String(tb.blur);
  if ($('#tbBlurVal')) $('#tbBlurVal').textContent = `${tb.blur}px`;
  if ($('#tbShowPinnedLabels')) $('#tbShowPinnedLabels').checked = tb.showPinnedLabels;

  const controlsList = $('#tbControlsList');
  if (controlsList) {
    controlsList.replaceChildren();
    TASKBAR_CONTROL_TOGGLES.forEach(item => {
      const row = document.createElement('div');
      row.className = 'taskbar-control-row';
      const label = document.createElement('label');
      const span = document.createElement('span');
      span.textContent = item.label;
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = Boolean(tb[item.key]);
      checkbox.addEventListener('change', () => {
        updateAndPersistTaskbar(cfg => { cfg[item.key] = checkbox.checked; });
      });
      label.append(span, checkbox);
      row.append(label);
      controlsList.append(row);
    });
  }

  const orderList = $('#tbBlockOrderList');
  if (orderList) {
    orderList.replaceChildren();
    tb.blockOrder.forEach((key, idx) => {
      const row = document.createElement('div');
      row.className = 'taskbar-order-row';
      const title = document.createElement('span');
      title.textContent = TASKBAR_BLOCK_LABELS[key] || key;
      const actions = document.createElement('div');
      actions.className = 'taskbar-order-actions';
      const leftBtn = document.createElement('button');
      leftBtn.type = 'button';
      leftBtn.textContent = '◀';
      leftBtn.title = 'Mover a la izquierda';
      leftBtn.disabled = idx === 0;
      leftBtn.addEventListener('click', () => {
        updateAndPersistTaskbar(cfg => {
          const next = [...cfg.blockOrder];
          [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
          cfg.blockOrder = next;
        }, { renderModal: true });
      });
      const rightBtn = document.createElement('button');
      rightBtn.type = 'button';
      rightBtn.textContent = '▶';
      rightBtn.title = 'Mover a la derecha';
      rightBtn.disabled = idx === tb.blockOrder.length - 1;
      rightBtn.addEventListener('click', () => {
        updateAndPersistTaskbar(cfg => {
          const next = [...cfg.blockOrder];
          [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
          cfg.blockOrder = next;
        }, { renderModal: true });
      });
      actions.append(leftBtn, rightBtn);
      row.append(title, actions);
      orderList.append(row);
    });
  }

  const toolsGrid = $('#tbPinnedToolsGrid');
  if (toolsGrid) {
    toolsGrid.replaceChildren();
    TASKBAR_PIN_TOOLS.forEach(tool => {
      const isPinned = tb.pinnedTools.includes(tool.id);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `taskbar-pin-chip${isPinned ? ' pinned' : ''}`;
      chip.setAttribute('aria-pressed', String(isPinned));
      const img = document.createElement('img');
      img.src = tool.icon;
      img.alt = '';
      const text = document.createElement('span');
      text.textContent = isPinned ? `✓ ${tool.label}` : tool.label;
      chip.append(img, text);
      chip.addEventListener('click', () => {
        updateAndPersistTaskbar(cfg => {
          const list = [...cfg.pinnedTools];
          const existing = list.indexOf(tool.id);
          if (existing >= 0) list.splice(existing, 1);
          else list.push(tool.id);
          cfg.pinnedTools = list;
        }, { renderModal: true });
      });
      toolsGrid.append(chip);
    });
  }

  const customList = $('#tbCustomPinsList');
  if (customList) {
    customList.replaceChildren();
    tb.pinnedCustomLinks.forEach((link, idx) => {
      const row = document.createElement('div');
      row.className = 'taskbar-custom-pin-row';
      const info = document.createElement('div');
      info.className = 'taskbar-custom-pin-info';
      const b = document.createElement('b');
      b.textContent = link.title;
      const small = document.createElement('small');
      small.textContent = link.url;
      info.append(b, small);
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = 'Quitar';
      del.addEventListener('click', () => {
        updateAndPersistTaskbar(cfg => {
          cfg.pinnedCustomLinks = cfg.pinnedCustomLinks.filter((_, i) => i !== idx);
        }, { renderModal: true, message: `Acceso «${link.title}» quitado de la barra.` });
      });
      row.append(info, del);
      customList.append(row);
    });
  }
}

function openTaskbarCustomizer() {
  hideMenu();
  hideExtensionsMenu();
  hideToolbarContextMenu();
  try { closeOmniboxSuggestions(); } catch {}
  $$('dialog[open]').forEach(d => {
    try { d.close(); } catch {}
  });
  const tab = ensureActiveTab();
  if (tab) {
    if (tab.url !== INTERNAL_PAGE_URLS.taskbar) {
      navigate(tab, INTERNAL_PAGE_URLS.taskbar);
    } else {
      activate(tab.id);
    }
  }
  try {
    renderTaskbarDialogUI();
  } catch (err) {
    console.error('Error al preparar el editor de barra de tareas:', err);
  }
  return true;
}

function hideToolbarContextMenu() {
  const ctx = $('#toolbarContextMenu');
  if (ctx) ctx.hidden = true;
}

function openToolbarContextMenu(x, y) {
  const ctx = $('#toolbarContextMenu');
  if (!ctx) return;
  const tb = getTaskbarConfig();
  $$('[data-ctx-check]', ctx).forEach(el => {
    el.textContent = tb[el.dataset.ctxCheck] ? '✓' : '';
  });
  ctx.hidden = false;
  const rect = ctx.getBoundingClientRect();
  const maxX = Math.max(8, window.innerWidth - rect.width - 8);
  const maxY = Math.max(8, window.innerHeight - rect.height - 8);
  ctx.style.left = `${Math.max(8, Math.min(x, maxX))}px`;
  ctx.style.top = `${Math.max(8, Math.min(y, maxY))}px`;
}

function initTaskbarCustomizer() {
  applyTaskbarCustomization();

  $('#tbTabsPosition')?.addEventListener('change', event => setTabsPosition(event.target.value));
  $('#tbStyleSelect')?.addEventListener('change', event => {
    updateAndPersistTaskbar(cfg => { cfg.style = event.target.value; });
  });
  $('#tbDensitySelect')?.addEventListener('change', event => {
    updateAndPersistTaskbar(cfg => { cfg.density = event.target.value; });
  });
  $('#tbShapeSelect')?.addEventListener('change', event => {
    updateAndPersistTaskbar(cfg => { cfg.shape = event.target.value; });
  });
  $('#tbLayoutSelect')?.addEventListener('change', event => {
    updateAndPersistTaskbar(cfg => { cfg.layout = event.target.value; });
  });
  $('#tbCustomColors')?.addEventListener('change', event => {
    updateAndPersistTaskbar(cfg => { cfg.customColors = event.target.checked; });
  });
  $('#tbBgColor')?.addEventListener('input', event => {
    updateAndPersistTaskbar(cfg => { cfg.bgColor = event.target.value; cfg.customColors = true; });
    if ($('#tbCustomColors')) $('#tbCustomColors').checked = true;
  });
  $('#tbTextColor')?.addEventListener('input', event => {
    updateAndPersistTaskbar(cfg => { cfg.textColor = event.target.value; cfg.customColors = true; });
    if ($('#tbCustomColors')) $('#tbCustomColors').checked = true;
  });
  $('#tbAccentColor')?.addEventListener('input', event => {
    updateAndPersistTaskbar(cfg => { cfg.accentColor = event.target.value; cfg.customColors = true; });
    if ($('#tbCustomColors')) $('#tbCustomColors').checked = true;
  });
  $('#tbAlpha')?.addEventListener('input', event => {
    const val = Number(event.target.value);
    if ($('#tbAlphaVal')) $('#tbAlphaVal').textContent = `${val}%`;
    updateAndPersistTaskbar(cfg => { cfg.transparency = val; cfg.customColors = true; });
    if ($('#tbCustomColors')) $('#tbCustomColors').checked = true;
  });
  $('#tbBlur')?.addEventListener('input', event => {
    const val = Number(event.target.value);
    if ($('#tbBlurVal')) $('#tbBlurVal').textContent = `${val}px`;
    updateAndPersistTaskbar(cfg => { cfg.blur = val; });
  });
  $('#tbShowPinnedLabels')?.addEventListener('change', event => {
    updateAndPersistTaskbar(cfg => { cfg.showPinnedLabels = event.target.checked; });
  });
  $('#tbAddCustomPinForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const titleInput = $('#tbCustomPinName');
    const urlInput = $('#tbCustomPinUrl');
    const title = String(titleInput?.value || '').trim().slice(0, 24);
    const normalizedUrl = safeUrl(String(urlInput?.value || '').trim());
    if (!title || !normalizedUrl) {
      toast('Introduce un nombre y una dirección URL válida.');
      return;
    }
    updateAndPersistTaskbar(cfg => {
      cfg.pinnedCustomLinks = [
        ...cfg.pinnedCustomLinks,
        { id: `pin-${Date.now()}`, title, url: normalizedUrl }
      ].slice(0, 12);
    }, { renderModal: true, message: `«${title}» fijado en la barra de tareas.` });
    if (titleInput) titleInput.value = '';
    if (urlInput) urlInput.value = '';
  });
  $('#tbResetBtn')?.addEventListener('click', () => {
    updateAndPersistTaskbar(() => {}, { renderModal: false });
    state.settings.taskbar = {
      ...DEFAULT_TASKBAR_SETTINGS,
      blockOrder: [...DEFAULT_TASKBAR_SETTINGS.blockOrder],
      pinnedTools: [],
      pinnedCustomLinks: []
    };
    persistSettings();
    applyTaskbarCustomization();
    renderTaskbarDialogUI();
    toast('Barra de tareas restaurada a los valores predeterminados.');
  });

  $('#mainToolbar')?.addEventListener('contextmenu', event => {
    if (event.target === $('#address') || event.target.closest('#omniboxDropdown')) return;
    event.preventDefault();
    openToolbarContextMenu(event.clientX, event.clientY);
  });
  $('#toolbarContextMenu')?.addEventListener('click', event => {
    const btn = event.target.closest('[data-toolbar-ctx]');
    if (!btn) return;
    const action = btn.dataset.toolbarCtx;
    hideToolbarContextMenu();
    if (action === 'openTaskbar') return openTaskbarCustomizer();
    if (action === 'posTop') return setTabsPosition('top');
    if (action === 'posBottom') return setTabsPosition('bottom');
    if (action === 'resetTaskbar') {
      state.settings.taskbar = {
        ...DEFAULT_TASKBAR_SETTINGS,
        blockOrder: [...DEFAULT_TASKBAR_SETTINGS.blockOrder],
        pinnedTools: [],
        pinnedCustomLinks: []
      };
      persistSettings();
      applyTaskbarCustomization();
      toast('Barra de tareas restaurada.');
      return;
    }
    const toggleMap = {
      toggleBackForward: 'showBackForward',
      toggleReload: 'showReload',
      toggleHome: 'showHome',
      toggleBookmark: 'showBookmark',
      toggleExtensions: 'showExtensions'
    };
    const key = toggleMap[action];
    if (key) updateAndPersistTaskbar(cfg => { cfg[key] = !cfg[key]; });
  });
  document.addEventListener('pointerdown', event => {
    const ctx = $('#toolbarContextMenu');
    if (ctx && !ctx.hidden && !ctx.contains(event.target)) hideToolbarContextMenu();
  });
}

function setUpdateChannel(channelId) {
  const normalized = channelId === 'mountain' ? 'star' : channelId;
  const valid = ['star', 'beta'].includes(normalized) ? normalized : BUILD_UPDATE_CHANNEL;
  state.settings.updateChannel = valid;
  saveSettings();
  updateState.checked = false;
  updateState.updateAvailable = false;
  updateState.error = '';
  updateState.channel = valid;
  renderUpdateStatusUI();
  checkForUpdates({ manual: true });
}
$('#updateChannelSelect')?.addEventListener('change', event => {
  setUpdateChannel(event.target.value);
});
$('#checkUpdatesBtn')?.addEventListener('click', () => checkForUpdates({ manual: true }));
$('#downloadUpdateBtn')?.addEventListener('click', downloadAvailableUpdate);
$('#bannerDownloadUpdateBtn')?.addEventListener('click', downloadAvailableUpdate);
$('#copyUpdateManifestBtn')?.addEventListener('click', copyUpdateManifestUrl);
$('#bannerCopyManifestBtn')?.addEventListener('click', copyUpdateManifestUrl);
$('#bannerDismissUpdateBtn')?.addEventListener('click', () => {
  if (updateState.latestVersion) {
    const channelId = updateState.latestChannel || getUpdateChannelConfig().id;
    try { sessionStorage.setItem('fennecDismissedUpdateVersion', `${channelId}:${updateState.latestVersion}`); } catch {}
  }
  $('#updateBanner').hidden = true;
});
try {
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
    if (state.theme === 'automatic') applyAutomaticTheme(activeTab());
  });
} catch {}
/* ============================================================================
 * v1.1.94 · Start Page Launchpad, Direct Sockets LAN Chat & AirCast Apple TV
 * ============================================================================ */

var dsChatServer = {
  nodeId: localStorage.getItem('fennecDsNodeId') || (() => {
    const id = crypto.randomUUID();
    try { localStorage.setItem('fennecDsNodeId', id); } catch {}
    return id;
  })(),
  server: null,
  port: 45871,
  localIp: '127.0.0.1',
  udpListener: null,
  udpSender: null,
  beaconTimer: null,
  lanPeers: new Map(),
  typingTimers: new Map(),
  lastTypingSentAt: 0
};

function hasDirectSocketsApi() {
  return typeof window.TCPSocket === 'function' && typeof window.UDPSocket === 'function';
}

function updateStartPagePulse() {
  const tabsEl = $('#homeStatTabs');
  if (tabsEl) tabsEl.textContent = String(state.tabs.length || 1);
  const shieldEl = $('#homeStatShield');
  if (shieldEl) {
    const active = Boolean(state.settings?.blockAds || state.settings?.blockTrackers);
    shieldEl.textContent = active ? 'Protegido' : 'Estándar';
  }
  const sockEl = $('#homeStatSockets');
  if (sockEl) sockEl.textContent = hasDirectSocketsApi() ? 'Direct TCP' : 'WebRTC';
  const greetEl = $('#homeGreetingBadge');
  if (greetEl) {
    const h = new Date().getHours();
    const lang = state.settings?.language || 'es';
    const greetings = {
      es: h < 6 ? 'Buenas noches' : h < 13 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches',
      en: h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening',
      fr: h < 18 ? 'Bonjour' : 'Bonsoir',
      pt: h < 12 ? 'Bom dia' : h < 19 ? 'Boa tarde' : 'Boa noite'
    };
    greetEl.textContent = greetings[lang] || greetings.es;
  }
}

function initStartPageEnhancements() {
  updateStartPagePulse();
  $('#homeQuickTools')?.addEventListener('click', event => {
    const btn = event.target.closest('[data-home-go]');
    if (!btn) return;
    navigate(activeTab(), btn.dataset.homeGo);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
    if (document.querySelector('dialog[open]') || startPage.hidden) return;
    event.preventDefault();
    $('#search')?.focus();
  });
}

async function detectLocalLanIp() {
  if (typeof RTCPeerConnection === 'function') {
    try {
      const ip = await new Promise(resolve => {
        const pc = new RTCPeerConnection({ iceServers: [] });
        let settled = false;
        const done = val => {
          if (settled) return;
          settled = true;
          try { pc.close(); } catch {}
          resolve(val);
        };
        setTimeout(() => done(''), 1400);
        pc.createDataChannel('ip');
        pc.onicecandidate = ev => {
          const cand = ev.candidate?.candidate || '';
          const m = cand.match(/\b((?:192\.168|10\.\d+|172\.(?:1[6-9]|2\d|3[01]))\.[0-9.]+)\b/);
          if (m) done(m[1]);
        };
        pc.createOffer().then(o => pc.setLocalDescription(o)).catch(() => done(''));
      });
      if (ip) {
        dsChatServer.localIp = ip;
        return ip;
      }
    } catch {}
  }
  if (typeof window.UDPSocket === 'function') {
    try {
      const probe = new window.UDPSocket({ remoteAddress: '192.168.1.1', remotePort: 53 });
      const info = await probe.opened;
      if (info?.localAddress && !info.localAddress.startsWith('0.') && info.localAddress !== '::') {
        dsChatServer.localIp = info.localAddress;
      }
      await probe.close().catch(() => {});
    } catch {}
  }
  return dsChatServer.localIp;
}

/* ---------------- Direct Sockets LAN Chat (fendev://chat) ---------------- */
const DS_CHAT_MULTICAST_GROUP = '239.255.70.69';
const DS_CHAT_MULTICAST_PORT = 45870;

function refreshDirectSocketsChatUI() {
  const capBadge = $('#chatDsCapBadge');
  const dsReady = hasDirectSocketsApi();
  if (capBadge) {
    capBadge.textContent = dsReady
      ? 'Direct Sockets Activo · TCP / UDP'
      : 'Entorno Web · Usa WebRTC abajo o instala IWA';
    capBadge.classList.toggle('ready', dsReady);
    capBadge.classList.toggle('fallback', !dsReady);
  }
  detectLocalLanIp().then(ip => {
    const ipBadge = $('#chatLocalIpBadge');
    if (ipBadge) ipBadge.textContent = `IP local: ${ip || '0.0.0.0'}`;
    if (dsChatServer.server && $('#chatServerEndpoint')) {
      $('#chatServerEndpoint').textContent = `${ip || '0.0.0.0'}:${dsChatServer.port}`;
    }
  });
  renderLanDiscoveredChatPeers();
  renderChatPeers();
  if (dsReady && !dsChatServer.udpListener) {
    startDsChatLanDiscovery().catch(() => {});
  }
}

function renderLanDiscoveredChatPeers() {
  const list = $('#chatLanPeersList');
  if (!list) return;
  const now = Date.now();
  for (const [k, v] of dsChatServer.lanPeers) {
    if (now - v.seenAt > 25000) dsChatServer.lanPeers.delete(k);
  }
  list.replaceChildren();
  if (!dsChatServer.lanPeers.size) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = hasDirectSocketsApi()
      ? 'Ningún otro Fennec detectado aún en la subred.'
      : 'Direct Sockets requiere ejecutar Fennec como IWA en ChromeOS.';
    list.append(empty);
    return;
  }
  dsChatServer.lanPeers.forEach(peer => {
    const row = document.createElement('div');
    row.className = 'chat-lan-peer';
    const meta = document.createElement('div');
    const b = document.createElement('b');
    b.textContent = peer.name || 'Usuario Fennec';
    const sm = document.createElement('small');
    sm.textContent = peer.tcpPort
      ? `${peer.ip}:${peer.tcpPort} · Sala TCP abierta`
      : `${peer.ip} · En línea en LAN`;
    meta.append(b, sm);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'primary-button chat-mini-btn';
    btn.textContent = peer.tcpPort ? 'Unirse TCP' : 'Usar IP';
    btn.addEventListener('click', () => {
      if ($('#chatConnectHost')) $('#chatConnectHost').value = peer.ip;
      if (peer.tcpPort && $('#chatConnectPort')) $('#chatConnectPort').value = String(peer.tcpPort);
      if (peer.tcpPort) connectDirectSocketChat(peer.ip, peer.tcpPort);
    });
    row.append(meta, btn);
    list.append(row);
  });
}

async function sendDsChatLanBeacon(extraType = 'beacon') {
  if (!hasDirectSocketsApi()) return;
  if (extraType === 'beacon' && $('#chatLanBeaconToggle') && !$('#chatLanBeaconToggle').checked) return;
  try {
    if (!dsChatServer.udpSender) {
      const sock = new window.UDPSocket({
        remoteAddress: DS_CHAT_MULTICAST_GROUP,
        remotePort: DS_CHAT_MULTICAST_PORT,
        multicastTimeToLive: 4,
        multicastLoopback: true
      });
      const opened = await sock.opened;
      dsChatServer.udpSender = { sock, opened };
    }
    const writer = dsChatServer.udpSender.opened.writable.getWriter();
    const pkt = JSON.stringify({
      app: 'fennec-ds-chat',
      v: 1,
      type: extraType,
      nodeId: dsChatServer.nodeId,
      name: state.chatName,
      tcpPort: dsChatServer.server ? dsChatServer.port : 0,
      ip: dsChatServer.localIp,
      ts: Date.now()
    });
    await writer.write({ data: new TextEncoder().encode(pkt) });
    writer.releaseLock();
  } catch {}
}

async function startDsChatLanDiscovery() {
  if (!hasDirectSocketsApi() || dsChatServer.udpListener) return;
  try {
    const sock = new window.UDPSocket({
      localAddress: '0.0.0.0',
      localPort: DS_CHAT_MULTICAST_PORT,
      multicastAllowAddressSharing: true
    });
    const opened = await sock.opened;
    dsChatServer.udpListener = sock;
    try {
      await opened.multicastController?.joinGroup(DS_CHAT_MULTICAST_GROUP);
    } catch {}
    const reader = opened.readable.getReader();
    const dec = new TextDecoder();
    (async () => {
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          if (!value?.data) continue;
          let msg;
          try { msg = JSON.parse(dec.decode(value.data)); } catch { continue; }
          if (msg?.app !== 'fennec-ds-chat' || !msg.nodeId || msg.nodeId === dsChatServer.nodeId) continue;
          const ip = (value.remoteAddress && value.remoteAddress !== '0.0.0.0') ? value.remoteAddress.replace(/^::ffff:/i, '') : (msg.ip || '127.0.0.1');
          dsChatServer.lanPeers.set(msg.nodeId, {
            nodeId: msg.nodeId,
            name: String(msg.name || 'Fennec LAN').slice(0, 32),
            ip,
            tcpPort: Number(msg.tcpPort) || 0,
            seenAt: Date.now()
          });
          renderLanDiscoveredChatPeers();
          if (msg.type === 'whois') sendDsChatLanBeacon('beacon');
        }
      } catch {}
    })();
    if (dsChatServer.beaconTimer) clearInterval(dsChatServer.beaconTimer);
    dsChatServer.beaconTimer = setInterval(() => {
      sendDsChatLanBeacon('beacon');
      renderLanDiscoveredChatPeers();
    }, 5000);
    sendDsChatLanBeacon('whois');
  } catch {}
}

function showRemoteChatTyping(peerName) {
  const el = $('#chatTypingIndicator');
  if (!el) return;
  el.textContent = `${peerName} está escribiendo…`;
  clearTimeout(dsChatServer.typingTimers.get('ui'));
  dsChatServer.typingTimers.set('ui', setTimeout(() => {
    if ($('#chatTypingIndicator')) $('#chatTypingIndicator').textContent = 'Sin actividad de escritura';
  }, 2400));
}

async function attachDirectTcpPeer(tcpSocket, { incoming = false, labelHost = '', labelPort = 0 } = {}) {
  const peerId = `tcp-${crypto.randomUUID().slice(0, 12)}`;
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  let writer = null;
  let reader = null;
  let closed = false;

  const peer = {
    id: peerId,
    transport: 'tcp',
    tcpOpen: false,
    name: labelHost ? `${labelHost}:${labelPort}` : 'Par Direct Socket',
    status: 'Negociando TCP…',
    rttMs: null,
    sendJson: async obj => {
      if (closed || !writer) return;
      await writer.write(enc.encode(JSON.stringify(obj) + '\n'));
    },
    closeTcp: async () => {
      if (closed) return;
      closed = true;
      peer.tcpOpen = false;
      clearInterval(pingTimer);
      try { reader?.cancel(); } catch {}
      try { writer?.releaseLock(); } catch {}
      try { await tcpSocket.close(); } catch {}
    }
  };
  chatConnections.set(peerId, peer);
  renderChatPeers();

  let pingTimer = null;
  try {
    const info = await tcpSocket.opened;
    const remoteIp = (info.remoteAddress || labelHost || '').replace(/^::ffff:/i, '');
    const remotePt = info.remotePort || labelPort || '';
    writer = info.writable.getWriter();
    reader = info.readable.getReader();
    peer.tcpOpen = true;
    peer.status = `Direct Socket TCP · ${remoteIp}${remotePt ? `:${remotePt}` : ''}`;
    renderChatPeers();

    await peer.sendJson({
      type: 'hello',
      nodeId: dsChatServer.nodeId,
      name: state.chatName,
      version: APP_VERSION
    });

    pingTimer = setInterval(() => {
      if (peer.tcpOpen) peer.sendJson({ type: 'ping', t: Date.now() }).catch(() => {});
    }, 8000);
    peer.sendJson({ type: 'ping', t: Date.now() }).catch(() => {});

    let buffer = '';
    while (!closed) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += dec.decode(value, { stream: true });
      if (buffer.length > 8500000) buffer = buffer.slice(-2500000);
      let nlIdx;
      while ((nlIdx = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, nlIdx).trim();
        buffer = buffer.slice(nlIdx + 1);
        if (!line) continue;
        let pkt;
        try { pkt = JSON.parse(line); } catch { continue; }
        if (pkt.type === 'hello') {
          peer.name = String(pkt.name || peer.name).trim().slice(0, 32) || 'Par TCP';
          setChatStatus(`${incoming ? 'Se unió' : 'Conectado por Direct Socket TCP con'} ${peer.name} (${remoteIp}).`);
          renderChatPeers();
        } else if (pkt.type === 'chat-message' && pkt.message && typeof pkt.message.id === 'string' &&
          ((typeof pkt.message.text === 'string' && pkt.message.text.trim()) ||
           (Array.isArray(pkt.message.attachments) && pkt.message.attachments.length > 0))) {
          if (!seenChatMessages.has(pkt.message.id)) {
            seenChatMessages.add(pkt.message.id);
            if (seenChatMessages.size > 1000) seenChatMessages.delete(seenChatMessages.values().next().value);
            addChatMessage({ ...pkt.message, transport: pkt.message.transport || 'tcp' });
            broadcastChatMessage(pkt.message, peerId);
          }
        } else if (pkt.type === 'typing') {
          showRemoteChatTyping(String(pkt.name || peer.name).slice(0, 28));
        } else if (pkt.type === 'ping' && typeof pkt.t === 'number') {
          peer.sendJson({ type: 'pong', t: pkt.t }).catch(() => {});
        } else if (pkt.type === 'pong' && typeof pkt.t === 'number') {
          peer.rttMs = Math.max(1, Math.min(9999, Date.now() - pkt.t));
          renderChatPeers();
        }
      }
    }
  } catch (err) {
    if (!closed) setChatStatus(`Conexión TCP cerrada: ${err?.message || 'fin de flujo'}`);
  } finally {
    closed = true;
    peer.tcpOpen = false;
    peer.status = 'Desconectado';
    clearInterval(pingTimer);
    chatConnections.delete(peerId);
    renderChatPeers();
  }
}

async function toggleDirectSocketsChatServer() {
  if (!hasDirectSocketsApi() || typeof window.TCPServerSocket !== 'function') {
    toast('TCPServerSocket requiere instalar Fennec como IWA con Direct Sockets.');
    setChatStatus('TCPServerSocket no está disponible fuera del entorno IWA; puedes usar Supabase Cloud o WebRTC.');
    return;
  }
  if (dsChatServer.server) {
    const srv = dsChatServer.server;
    dsChatServer.server = null;
    try { await srv.close(); } catch {}
    $('#chatToggleServerBtn').textContent = 'Iniciar sala TCP';
    $('#chatServerStatePill').textContent = 'Inactivo';
    $('#chatServerEndpointRow').hidden = true;
    setChatStatus('Sala TCP detenida.');
    sendDsChatLanBeacon('beacon');
    return;
  }
  const reqPort = Math.max(1024, Math.min(65535, Number($('#chatServerPort')?.value) || 45871));
  try {
    let server;
    try {
      server = new window.TCPServerSocket('0.0.0.0', { localPort: reqPort });
    } catch {
      server = new window.TCPServerSocket('::', { localPort: reqPort });
    }
    const opened = await server.opened;
    dsChatServer.server = server;
    dsChatServer.port = opened.localPort || reqPort;
    const ip = await detectLocalLanIp();
    $('#chatToggleServerBtn').textContent = 'Detener sala TCP';
    $('#chatServerStatePill').textContent = `Escuchando :${dsChatServer.port}`;
    $('#chatServerEndpoint').textContent = `${ip}:${dsChatServer.port}`;
    $('#chatServerEndpointRow').hidden = false;
    setChatStatus(`Sala TCP activa en ${ip}:${dsChatServer.port}. Comparte esta dirección o usa Radar LAN.`);
    sendDsChatLanBeacon('beacon');

    const acceptReader = opened.readable.getReader();
    (async () => {
      try {
        while (dsChatServer.server === server) {
          const { value: clientSock, done } = await acceptReader.read();
          if (done || !clientSock) break;
          attachDirectTcpPeer(clientSock, { incoming: true });
        }
      } catch {}
    })();
  } catch (err) {
    setChatStatus(`No se pudo abrir el puerto TCP ${reqPort}: ${err?.message || err}`);
    toast('Error al iniciar sala TCP.');
  }
}

async function connectDirectSocketChat(rawHost, rawPort) {
  if (!hasDirectSocketsApi()) {
    toast('TCPSocket requiere ejecutar Fennec como IWA en ChromeOS.');
    return;
  }
  let host = String(rawHost ?? $('#chatConnectHost')?.value ?? '').trim();
  let port = Number(rawPort ?? $('#chatConnectPort')?.value ?? 45871);
  if (host.includes(':') && !host.startsWith('[')) {
    const parts = host.split(':');
    host = parts[0].trim();
    port = Number(parts[1]) || port;
  }
  if (!host || !port || port < 1 || port > 65535) {
    return toast('Introduce una dirección IP y un puerto TCP válidos.');
  }
  setChatStatus(`Conectando por TCPSocket a ${host}:${port}…`);
  try {
    const sock = new window.TCPSocket(host, port, {
      noDelay: true,
      keepAlive: true,
      keepAliveDelay: 60000
    });
    attachDirectTcpPeer(sock, { incoming: false, labelHost: host, labelPort: port });
  } catch (err) {
    setChatStatus(`Error al conectar con ${host}:${port}: ${err?.message || err}`);
    toast('No se pudo abrir el Direct Socket TCP.');
  }
}

function initDirectSocketsChat() {
  $('#chatToggleServerBtn')?.addEventListener('click', toggleDirectSocketsChatServer);
  $('#chatConnectTcpBtn')?.addEventListener('click', () => connectDirectSocketChat());
  $('#chatConnectHost')?.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') { ev.preventDefault(); connectDirectSocketChat(); }
  });
  $('#chatScanLanBtn')?.addEventListener('click', () => {
    startDsChatLanDiscovery();
    sendDsChatLanBeacon('whois');
    toast('Escaneando red local por UDP Multicast…');
  });
  $('#chatLanBeaconToggle')?.addEventListener('change', () => sendDsChatLanBeacon('beacon'));
  $('#chatCopyEndpointBtn')?.addEventListener('click', async () => {
    const txt = $('#chatServerEndpoint')?.textContent?.trim() || '';
    if (!txt) return;
    try { await copyTextToClipboard(txt, `Dirección ${txt} copiada.`); } catch {}
  });
  $('#chatMessageInput')?.addEventListener('input', ev => {
    const el = ev.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(110, Math.max(38, el.scrollHeight))}px`;
    const now = Date.now();
    if (now - dsChatServer.lastTypingSentAt < 1500) return;
    dsChatServer.lastTypingSentAt = now;
    const identity = typeof getCurrentDevosIdentity === 'function' ? getCurrentDevosIdentity() : { name: state.chatName };
    chatConnections.forEach(peer => {
      if (peer.transport === 'tcp' && peer.tcpOpen) {
        peer.sendJson({ type: 'typing', name: identity.name }).catch(() => {});
      }
    });
    if (typeof broadcastSupabaseTyping === 'function') broadcastSupabaseTyping();
  });
  $$('.chat-emoji-btn[data-chat-quick]').forEach(btn => {
    btn.addEventListener('click', () => sendChatMessage(btn.dataset.chatQuick, { includeAttachments: false }));
  });
}

/* ============================================================================
 * Auth0 SPA PKCE · Cuenta Fennec (Devos) & fendev://devos
 * ============================================================================ */

const devosProfile = (() => {
  const saved = readSaved('devosProfile', null);
  const defaultId = localStorage.getItem('fennecDevosLocalId') || (() => {
    const id = `devos-${crypto.randomUUID().slice(0, 12)}`;
    try { localStorage.setItem('fennecDevosLocalId', id); } catch {}
    return id;
  })();
  return {
    id: String(saved?.id || defaultId),
    displayName: String(saved?.displayName || state.chatName || 'Invitado Devos').slice(0, 32),
    handle: String(saved?.handle || 'devos').replace(/^@+/, '').replace(/[^a-z0-9._-]/gi, '').slice(0, 28) || 'devos',
    bio: String(saved?.bio || 'Explorando Fennec Star').slice(0, 90),
    avatarColor: /^#[0-9a-f]{6}$/i.test(String(saved?.avatarColor || '')) ? saved.avatarColor : '#7c6cff',
    avatarDataUrl: isSafeChatMediaUrl(saved?.avatarDataUrl, 'image') ? saved.avatarDataUrl : ''
  };
})();

const devosAuth0Config = (() => {
  const saved = readSaved('devosAuth0Config', {});
  return {
    domain: String(saved?.domain || '').trim(),
    clientId: String(saved?.clientId || '').trim(),
    audience: String(saved?.audience || '').trim()
  };
})();

const devosAuthState = {
  client: null,
  configKey: '',
  isAuthenticated: false,
  user: null,
  busy: false,
  statusText: 'Tu sesión se conserva exclusivamente en memoria con PKCE.'
};

// Fennec Cloud (Supabase Auth): correo + contraseña o invitado. La sesión la guarda supabase-js.
const fennecCloudAuth = {
  user: null,
  session: null,
  ready: false,
  authSub: null,
  preferAuth0: false,
  localGuest: localStorage.getItem('fennecChatLocalGuest') === '1'
};

let fennecAuth0WorkerPolicy = null;

function getAuth0TrustedWorkerUrl() {
  const rawUrl = new URL('/vendor/auth0-spa-js.worker.production.js', location.origin).href;
  if (window.trustedTypes && typeof window.trustedTypes.createPolicy === 'function') {
    if (!fennecAuth0WorkerPolicy) {
      try {
        fennecAuth0WorkerPolicy = window.trustedTypes.createPolicy('fennec-vendor-worker', {
          createScriptURL: input => {
            if (input === rawUrl || input === '/vendor/auth0-spa-js.worker.production.js') return input;
            throw new TypeError('Blocked worker URL');
          }
        });
      } catch {
        return undefined;
      }
    }
    try {
      return fennecAuth0WorkerPolicy.createScriptURL(rawUrl);
    } catch {
      return undefined;
    }
  }
  return rawUrl;
}

function normalizeAuth0Domain(rawDomain) {
  let clean = String(rawDomain || '').trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '').toLowerCase();
  if (!clean || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(clean) || clean.includes(' ')) return '';
  return clean;
}

function saveDevosProfile() {
  try { localStorage.setItem('devosProfile', JSON.stringify(devosProfile)); } catch {}
}

function saveDevosAuth0Config() {
  try {
    // Public SPA configuration only — never stores client_secret or tokens
    localStorage.setItem('devosAuth0Config', JSON.stringify({
      domain: devosAuth0Config.domain,
      clientId: devosAuth0Config.clientId,
      audience: devosAuth0Config.audience
    }));
  } catch {}
}

function syncDevosNameFromChat(name) {
  const clean = String(name || '').trim().slice(0, 32);
  if (!clean) return;
  devosProfile.displayName = clean;
  saveDevosProfile();
  renderDevosAccountUI();
}

function getCurrentDevosIdentity() {
  const cloudUser = fennecCloudAuth.user;
  if (cloudUser && !(devosAuthState.isAuthenticated && fennecCloudAuth.preferAuth0)) {
    const meta = cloudUser.user_metadata || {};
    const isGuest = Boolean(cloudUser.is_anonymous);
    const emailPrefix = cloudUser.email ? String(cloudUser.email).split('@')[0] : '';
    const cloudName = String(meta.display_name || meta.name || devosProfile.displayName || emailPrefix || 'Devos').slice(0, 32);
    return {
      id: String(cloudUser.id),
      name: cloudName,
      handle: String(meta.handle || emailPrefix || devosProfile.handle || 'devos').replace(/^@+/, '').replace(/[^a-z0-9._-]/gi, '').slice(0, 28) || 'devos',
      bio: devosProfile.bio,
      email: String(cloudUser.email || ''),
      sub: String(cloudUser.id),
      avatarColor: devosProfile.avatarColor || '#7c6cff',
      avatarUrl: isSafeChatMediaUrl(devosProfile.avatarDataUrl, 'image') ? devosProfile.avatarDataUrl : '',
      authProvider: isGuest ? 'guest' : 'fennec'
    };
  }
  const authUser = devosAuthState.isAuthenticated ? devosAuthState.user : null;
  if (authUser) {
    const authName = String(authUser.name || authUser.nickname || authUser.email || devosProfile.displayName).slice(0, 32);
    const rawHandle = authUser.nickname || (authUser.email ? authUser.email.split('@')[0] : devosProfile.handle);
    return {
      id: String(authUser.sub || devosProfile.id),
      name: authName,
      handle: String(rawHandle || 'devos').replace(/^@+/, '').replace(/[^a-z0-9._-]/gi, '').slice(0, 28) || 'devos',
      bio: devosProfile.bio,
      email: String(authUser.email || ''),
      sub: String(authUser.sub || ''),
      avatarColor: devosProfile.avatarColor || '#7c6cff',
      avatarUrl: isSafeChatMediaUrl(devosProfile.avatarDataUrl || authUser.picture, 'image')
        ? (devosProfile.avatarDataUrl || authUser.picture)
        : '',
      authProvider: 'auth0'
    };
  }
  return {
    id: devosProfile.id,
    name: devosProfile.displayName || state.chatName || 'Invitado Devos',
    handle: devosProfile.handle || 'devos',
    bio: devosProfile.bio || '',
    email: '',
    sub: '',
    avatarColor: devosProfile.avatarColor || '#7c6cff',
    avatarUrl: isSafeChatMediaUrl(devosProfile.avatarDataUrl, 'image') ? devosProfile.avatarDataUrl : '',
    authProvider: 'devos-local'
  };
}

function createDevosAvatarNode({ name = 'F', avatarUrl = '', avatarColor = '#7c6cff', sizeClass = 'chat-avatar-sm' } = {}) {
  const wrap = document.createElement('span');
  wrap.className = `chat-avatar ${sizeClass}`;
  wrap.style.setProperty('--avatar-bg', /^#[0-9a-f]{6}$/i.test(avatarColor) ? avatarColor : '#7c6cff');
  if (isSafeChatMediaUrl(avatarUrl, 'image')) {
    const img = document.createElement('img');
    img.src = avatarUrl;
    img.alt = String(name || 'Avatar');
    wrap.append(img);
  } else {
    wrap.textContent = (String(name || 'F').trim()[0] || 'F').toUpperCase();
  }
  return wrap;
}

function setDevosStatusMessage(msg) {
  devosAuthState.statusText = String(msg || '');
  if ($('#devosDialogStatusText')) $('#devosDialogStatusText').textContent = devosAuthState.statusText;
  if ($('#devosPageStatusText')) $('#devosPageStatusText').textContent = devosAuthState.statusText;
}

function renderDevosAccountUI() {
  const identity = getCurrentDevosIdentity();
  const hasAuth0Sdk = typeof window.auth0?.createAuth0Client === 'function';
  const hasConfig = Boolean(devosAuth0Config.domain && devosAuth0Config.clientId);

  // Sync toolbar button
  const tbAvatar = $('#devosToolbarAvatar');
  const tbIcon = $('#devosToolbarIcon');
  const tbDot = $('#devosToolbarStatusDot');
  const tbBtn = $('#devosAccountButton');
  if (tbBtn) {
    tbBtn.title = identity.authProvider === 'auth0'
      ? `Cuenta Fennec (Devos) · ${identity.name} (Auth0)`
      : `Cuenta Fennec (Devos) · ${identity.name}`;
  }
  if (tbAvatar && tbIcon) {
    if (identity.avatarUrl) {
      tbAvatar.src = identity.avatarUrl;
      tbAvatar.hidden = false;
      tbIcon.style.display = 'none';
    } else {
      tbAvatar.hidden = true;
      tbAvatar.removeAttribute('src');
      tbIcon.style.display = '';
    }
  }
  if (tbDot) tbDot.hidden = identity.authProvider !== 'auth0';

  // Sync #chatPage identity card & header chip
  const chatDisplayInput = $('#chatDisplayName');
  if (chatDisplayInput && document.activeElement !== chatDisplayInput) {
    chatDisplayInput.value = identity.name;
  }
  state.chatName = identity.name;
  try { localStorage.setItem('chatName', identity.name); } catch {}
  if ($('#chatDevosNameLabel')) $('#chatDevosNameLabel').textContent = identity.name;
  if ($('#chatDevosHandleLabel')) {
    $('#chatDevosHandleLabel').textContent = `@${identity.handle} · ${identity.authProvider === 'auth0' ? 'Auth0 Verificado' : 'Perfil Local'}`;
  }
  if ($('#chatDevosAuthPill')) {
    $('#chatDevosAuthPill').textContent = identity.authProvider === 'auth0' ? 'Auth0' : 'Devos Local';
  }
  const chatAvatarHost = $('#chatDevosAvatarBadge');
  if (chatAvatarHost) {
    chatAvatarHost.replaceWith(createDevosAvatarNode({
      name: identity.name,
      avatarUrl: identity.avatarUrl,
      avatarColor: identity.avatarColor,
      sizeClass: 'chat-avatar-sm'
    }));
    // Re-assign ID cleanly after replaceWith
    $('#chatDevosIdentityBtn .chat-avatar')?.setAttribute('id', 'chatDevosAvatarBadge');
  }

  // Render Avatar in Dialog & Page
  const dialogAv = $('#devosDialogAvatar');
  if (dialogAv) {
    const fresh = createDevosAvatarNode({
      name: identity.name,
      avatarUrl: identity.avatarUrl,
      avatarColor: identity.avatarColor,
      sizeClass: 'chat-avatar-md'
    });
    fresh.id = 'devosDialogAvatar';
    dialogAv.replaceWith(fresh);
  }
  const pageAv = $('#devosPageAvatar');
  if (pageAv) {
    const fresh = createDevosAvatarNode({
      name: identity.name,
      avatarUrl: identity.avatarUrl,
      avatarColor: identity.avatarColor,
      sizeClass: 'chat-avatar-lg'
    });
    fresh.id = 'devosPageAvatar';
    pageAv.replaceWith(fresh);
  }

  // Labels across Dialog & Page
  if ($('#devosDialogName')) $('#devosDialogName').textContent = identity.name;
  if ($('#devosPageName')) $('#devosPageName').textContent = identity.name;
  if ($('#devosDialogHandle')) $('#devosDialogHandle').textContent = `@${identity.handle}${identity.bio ? ` · ${identity.bio}` : ''}`;
  if ($('#devosPageHandle')) $('#devosPageHandle').textContent = `@${identity.handle}${identity.bio ? ` · ${identity.bio}` : ''}`;

  const authBadgeText = identity.authProvider === 'auth0' ? 'Auth0 Verificado' : 'Perfil Devos Local';
  if ($('#devosDialogAuthBadge')) $('#devosDialogAuthBadge').textContent = authBadgeText;
  if ($('#devosPageAuthBadge')) $('#devosPageAuthBadge').textContent = authBadgeText;

  const emailText = identity.authProvider === 'auth0'
    ? (identity.email || 'Sesión Auth0 activa en memoria')
    : (hasConfig ? `Tenant listo: ${devosAuth0Config.domain}` : 'Sin tenant Auth0 configurado · Perfil Devos local activo');
  if ($('#devosDialogEmail')) $('#devosDialogEmail').textContent = emailText;
  if ($('#devosPageEmail')) $('#devosPageEmail').textContent = emailText;

  const subEl = $('#devosPageSub');
  if (subEl) {
    if (identity.authProvider === 'auth0' && identity.sub) {
      subEl.textContent = `sub: ${identity.sub}`;
      subEl.hidden = false;
    } else {
      subEl.hidden = true;
    }
  }

  // Buttons visibility
  const signedIn = identity.authProvider === 'auth0';
  if ($('#devosDialogLogoutBtn')) $('#devosDialogLogoutBtn').hidden = !signedIn;
  if ($('#devosPageLogoutBtn')) $('#devosPageLogoutBtn').hidden = !signedIn;

  // Fill profile inputs unless actively typing
  const syncInputVal = (selector, val) => {
    const el = $(selector);
    if (el && document.activeElement !== el) el.value = val;
  };
  syncInputVal('#devosDialogDisplayNameInput', devosProfile.displayName);
  syncInputVal('#devosPageDisplayNameInput', devosProfile.displayName);
  syncInputVal('#devosDialogHandleInput', devosProfile.handle);
  syncInputVal('#devosPageHandleInput', devosProfile.handle);
  syncInputVal('#devosDialogBioInput', devosProfile.bio);
  syncInputVal('#devosPageBioInput', devosProfile.bio);
  syncInputVal('#devosDialogColorInput', devosProfile.avatarColor);
  syncInputVal('#devosPageColorInput', devosProfile.avatarColor);
  syncInputVal('#devosDialogDomainInput', devosAuth0Config.domain);
  syncInputVal('#devosPageDomainInput', devosAuth0Config.domain);
  syncInputVal('#devosDialogClientIdInput', devosAuth0Config.clientId);
  syncInputVal('#devosPageClientIdInput', devosAuth0Config.clientId);
  syncInputVal('#devosDialogAudienceInput', devosAuth0Config.audience);
  syncInputVal('#devosPageAudienceInput', devosAuth0Config.audience);

  if ($('#devosDialogOriginCode')) $('#devosDialogOriginCode').textContent = location.origin;
  if ($('#devosPageOriginCode')) $('#devosPageOriginCode').textContent = location.origin;

  const sdkPill = $('#devosPageSdkPill');
  if (sdkPill) {
    if (!hasAuth0Sdk) {
      sdkPill.textContent = 'Auth0 SDK no disponible';
      sdkPill.classList.remove('ready');
      sdkPill.classList.add('fallback');
    } else if (signedIn) {
      sdkPill.textContent = `Auth0 Activo · ${devosAuth0Config.domain}`;
      sdkPill.classList.add('ready');
      sdkPill.classList.remove('fallback');
    } else if (hasConfig && devosAuthState.client) {
      sdkPill.textContent = `Auth0 Listo (PKCE) · ${devosAuth0Config.domain}`;
      sdkPill.classList.add('ready');
      sdkPill.classList.remove('fallback');
    } else {
      sdkPill.textContent = 'Auth0 SDK v2.31.0 listo (falta Domain y Client ID)';
      sdkPill.classList.remove('ready');
      sdkPill.classList.add('fallback');
    }
  }
}

async function ensureDevosAuth0Client({ silent = false } = {}) {
  if (typeof window.auth0?.createAuth0Client !== 'function') {
    if (!silent) setDevosStatusMessage('El bundle local @auth0/auth0-spa-js no se cargó.');
    return null;
  }
  const domain = normalizeAuth0Domain(devosAuth0Config.domain);
  const clientId = String(devosAuth0Config.clientId || '').trim();
  const audience = String(devosAuth0Config.audience || '').trim();
  if (!domain || !clientId) {
    devosAuthState.client = null;
    devosAuthState.configKey = '';
    return null;
  }
  const nextKey = `${domain}|${clientId}|${audience}`;
  if (devosAuthState.client && devosAuthState.configKey === nextKey) {
    return devosAuthState.client;
  }
  const workerUrl = getAuth0TrustedWorkerUrl();
  try {
    const client = await window.auth0.createAuth0Client({
      domain,
      clientId,
      cacheLocation: 'memory',
      useRefreshTokens: true,
      ...(workerUrl ? { workerUrl } : {}),
      authorizationParams: {
        redirect_uri: location.origin,
        scope: 'openid profile email offline_access',
        ...(audience ? { audience } : {})
      }
    });
    devosAuthState.client = client;
    devosAuthState.configKey = nextKey;

    if (location.search.includes('code=') && location.search.includes('state=')) {
      try {
        await client.handleRedirectCallback();
        history.replaceState({}, document.title, location.pathname);
        setDevosStatusMessage('Sesión Auth0 completada tras redirección.');
      } catch (cbErr) {
        setDevosStatusMessage(`Error procesando retorno de Auth0: ${cbErr?.message || cbErr}`);
      }
    }

    const authed = await client.isAuthenticated();
    devosAuthState.isAuthenticated = Boolean(authed);
    devosAuthState.user = authed ? await client.getUser() : null;
    if (devosAuthState.user) {
      devosProfile.displayName = String(devosAuthState.user.name || devosAuthState.user.nickname || devosProfile.displayName).slice(0, 32);
      if (devosAuthState.user.nickname) {
        devosProfile.handle = String(devosAuthState.user.nickname).replace(/[^a-z0-9._-]/gi, '').slice(0, 28) || devosProfile.handle;
      }
      saveDevosProfile();
    }
    renderDevosAccountUI();
    return client;
  } catch (err) {
    devosAuthState.client = null;
    devosAuthState.configKey = '';
    if (!silent) {
      setDevosStatusMessage(`No se pudo inicializar Auth0: ${err?.message || err}`);
    }
    renderDevosAccountUI();
    return null;
  }
}

async function triggerDevosAuthFlow({ signup = false, redirect = false } = {}) {
  const domain = normalizeAuth0Domain(devosAuth0Config.domain);
  const clientId = String(devosAuth0Config.clientId || '').trim();
  if (!domain || !clientId) {
    setDevosStatusMessage('Configura tu Auth0 Domain y Client ID SPA antes de iniciar sesión o crear una cuenta.');
    toast('Introduce Domain y Client ID de Auth0 en Configuración Auth0.');
    const details = $('#devosAccountDialog .devos-auth0-details');
    if (details) details.open = true;
    $('#devosDialogDomainInput')?.focus() || $('#devosPageDomainInput')?.focus();
    return;
  }

  let client = devosAuthState.client;
  if (!client || devosAuthState.configKey !== `${domain}|${clientId}|${devosAuth0Config.audience || ''}`) {
    client = await ensureDevosAuth0Client();
  }
  if (!client) return;

  const authParams = {
    redirect_uri: location.origin,
    scope: 'openid profile email offline_access',
    ...(devosAuth0Config.audience ? { audience: devosAuth0Config.audience } : {}),
    ...(signup ? { screen_hint: 'signup' } : {})
  };

  try {
    setDevosStatusMessage(signup ? 'Abriendo registro de Cuenta Fennec (Devos) en Auth0…' : 'Iniciando sesión con Auth0…');
    if (redirect) {
      await client.loginWithRedirect({ authorizationParams: authParams });
      return;
    }
    // Call loginWithPopup synchronously once client is pre-warmed so Chromium treats it as user gesture
    await client.loginWithPopup({ authorizationParams: authParams });
    const authed = await client.isAuthenticated();
    devosAuthState.isAuthenticated = Boolean(authed);
    devosAuthState.user = authed ? await client.getUser() : null;
    if (devosAuthState.user) {
      devosProfile.displayName = String(devosAuthState.user.name || devosAuthState.user.nickname || devosProfile.displayName).slice(0, 32);
      if (devosAuthState.user.nickname) {
        devosProfile.handle = String(devosAuthState.user.nickname).replace(/[^a-z0-9._-]/gi, '').slice(0, 28) || devosProfile.handle;
      }
      saveDevosProfile();
      setDevosStatusMessage(`Sesión activa como ${devosProfile.displayName} (Auth0 PKCE en memoria).`);
      toast(`Bienvenido, ${devosProfile.displayName}`);
      if (typeof fennecSupabaseState !== 'undefined' && fennecSupabaseState.connected && fennecSupabaseState.useAuth0Jwt) {
        connectSupabaseChat({ silent: true }).catch(() => {});
      }
    }
    renderDevosAccountUI();
  } catch (err) {
    const msg = String(err?.message || err || '');
    if (/popup closed/i.test(msg)) {
      setDevosStatusMessage('Ventana de Auth0 cerrada antes de completar el acceso.');
    } else if (/popup/i.test(msg)) {
      setDevosStatusMessage('El entorno bloqueó la ventana emergente de Auth0. Usa «Acceso redirección» o «Registro redirección».');
    } else {
      setDevosStatusMessage(`Error de Auth0: ${msg}`);
    }
  }
}

async function logoutDevosAuth0() {
  const client = devosAuthState.client;
  devosAuthState.isAuthenticated = false;
  devosAuthState.user = null;
  setDevosStatusMessage('Sesión Auth0 cerrada en Fennec. Perfil Devos local activo.');
  renderDevosAccountUI();
  if (typeof fennecSupabaseState !== 'undefined' && fennecSupabaseState.connected && fennecSupabaseState.useAuth0Jwt) {
    connectSupabaseChat({ silent: true }).catch(() => {});
  }
  if (client && typeof client.logout === 'function') {
    try {
      await client.logout({ logoutParams: { returnTo: location.origin } });
    } catch {}
  }
  toast('Sesión Auth0 cerrada.');
}

function saveDevosProfileFromInputs({ nameSelector, handleSelector, bioSelector, colorSelector }) {
  const nextName = String($(nameSelector)?.value || '').trim().slice(0, 32);
  const nextHandle = String($(handleSelector)?.value || '').trim().replace(/^@+/, '').replace(/[^a-z0-9._-]/gi, '').slice(0, 28);
  const nextBio = String($(bioSelector)?.value || '').trim().slice(0, 90);
  const nextColor = String($(colorSelector)?.value || '#7c6cff').trim();
  if (!nextName) return toast('Escribe un nombre visible para tu cuenta Devos.');

  devosProfile.displayName = nextName;
  devosProfile.handle = nextHandle || 'devos';
  devosProfile.bio = nextBio;
  if (/^#[0-9a-f]{6}$/i.test(nextColor)) devosProfile.avatarColor = nextColor;
  saveDevosProfile();
  state.chatName = devosProfile.displayName;
  try { localStorage.setItem('chatName', state.chatName); } catch {}
  setDevosStatusMessage(`Perfil Devos guardado como ${devosProfile.displayName} (@${devosProfile.handle}).`);
  renderDevosAccountUI();
  toast('Cuenta Fennec (Devos) actualizada.');
}

async function saveDevosAuth0FromInputs({ domainSelector, clientIdSelector, audienceSelector }) {
  const rawDomain = String($(domainSelector)?.value || '').trim();
  const cleanDomain = normalizeAuth0Domain(rawDomain);
  const cleanClientId = String($(clientIdSelector)?.value || '').trim();
  const cleanAudience = String($(audienceSelector)?.value || '').trim();
  if (!cleanDomain) return toast('Introduce un dominio Auth0 válido (sin https://, ej. tu-tenant.us.auth0.com).');
  if (!cleanClientId || cleanClientId.length < 8) return toast('Introduce un Auth0 Client ID público válido.');
  if (/secret|sb_secret_/i.test(cleanClientId)) return toast('No introduzcas client_secret en la aplicación SPA.');

  devosAuth0Config.domain = cleanDomain;
  devosAuth0Config.clientId = cleanClientId;
  devosAuth0Config.audience = cleanAudience;
  saveDevosAuth0Config();
  setDevosStatusMessage(`Preparando Auth0 PKCE para ${cleanDomain}…`);
  await ensureDevosAuth0Client();
  toast('Auth0 configurado y listo.');
}

function resizeAvatarFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//i.test(file.type)) return reject(new Error('Selecciona un archivo de imagen válido.'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Imagen no compatible.'));
      img.onload = () => {
        const size = 128;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const scale = Math.max(size / (img.width || size), size / (img.height || size));
        const sw = size / scale;
        const sh = size / scale;
        const sx = Math.max(0, ((img.width || size) - sw) / 2);
        const sy = Math.max(0, ((img.height || size) - sh) / 2);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);
        try {
          resolve(canvas.toDataURL('image/webp', 0.86));
        } catch {
          resolve(canvas.toDataURL('image/png'));
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

function openDevosAccountDialog() {
  renderDevosAccountUI();
  openChromeDialog('#devosAccountDialog');
}

function initDevosAuth() {
  $('#devosAccountButton')?.addEventListener('click', openDevosAccountDialog);
  $('#chatDevosIdentityBtn')?.addEventListener('click', openDevosAccountDialog);
  $('#chatOpenDevosBtn')?.addEventListener('click', () => navigate(activeTab(), INTERNAL_PAGE_URLS.devos));
  $('#devosDialogOpenCenterBtn')?.addEventListener('click', () => {
    $('#devosAccountDialog')?.close();
    navigate(activeTab(), INTERNAL_PAGE_URLS.devos);
  });
  $('#devosDialogOpenChatBtn')?.addEventListener('click', () => {
    $('#devosAccountDialog')?.close();
    navigate(activeTab(), INTERNAL_PAGE_URLS.chat);
  });
  $('#devosPageGoChatBtn')?.addEventListener('click', () => navigate(activeTab(), INTERNAL_PAGE_URLS.chat));

  $('#devosDialogLoginPopupBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: false, redirect: false }));
  $('#devosPageLoginPopupBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: false, redirect: false }));
  $('#devosDialogSignupPopupBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: true, redirect: false }));
  $('#devosPageSignupPopupBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: true, redirect: false }));
  $('#devosDialogLoginRedirectBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: false, redirect: true }));
  $('#devosPageLoginRedirectBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: false, redirect: true }));
  $('#devosDialogSignupRedirectBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: true, redirect: true }));
  $('#devosPageSignupRedirectBtn')?.addEventListener('click', () => triggerDevosAuthFlow({ signup: true, redirect: true }));
  $('#devosDialogLogoutBtn')?.addEventListener('click', logoutDevosAuth0);
  $('#devosPageLogoutBtn')?.addEventListener('click', logoutDevosAuth0);

  $('#devosDialogProfileForm')?.addEventListener('submit', ev => {
    ev.preventDefault();
    saveDevosProfileFromInputs({
      nameSelector: '#devosDialogDisplayNameInput',
      handleSelector: '#devosDialogHandleInput',
      bioSelector: '#devosDialogBioInput',
      colorSelector: '#devosDialogColorInput'
    });
  });
  $('#devosPageProfileForm')?.addEventListener('submit', ev => {
    ev.preventDefault();
    saveDevosProfileFromInputs({
      nameSelector: '#devosPageDisplayNameInput',
      handleSelector: '#devosPageHandleInput',
      bioSelector: '#devosPageBioInput',
      colorSelector: '#devosPageColorInput'
    });
  });

  $('#devosDialogAuth0Form')?.addEventListener('submit', ev => {
    ev.preventDefault();
    saveDevosAuth0FromInputs({
      domainSelector: '#devosDialogDomainInput',
      clientIdSelector: '#devosDialogClientIdInput',
      audienceSelector: '#devosDialogAudienceInput'
    });
  });
  $('#devosPageAuth0Form')?.addEventListener('submit', ev => {
    ev.preventDefault();
    saveDevosAuth0FromInputs({
      domainSelector: '#devosPageDomainInput',
      clientIdSelector: '#devosPageClientIdInput',
      audienceSelector: '#devosPageAudienceInput'
    });
  });

  $('#devosPageResetAuth0Btn')?.addEventListener('click', () => {
    devosAuth0Config.domain = '';
    devosAuth0Config.clientId = '';
    devosAuth0Config.audience = '';
    devosAuthState.client = null;
    devosAuthState.configKey = '';
    devosAuthState.isAuthenticated = false;
    devosAuthState.user = null;
    saveDevosAuth0Config();
    setDevosStatusMessage('Configuración de tenant Auth0 borrada.');
    renderDevosAccountUI();
    toast('Configuración Auth0 limpiada.');
  });

  const copyOrigin = () => copyTextToClipboard(location.origin, 'Origen copiado para Auth0 Dashboard.');
  $('#devosDialogCopyOriginBtn')?.addEventListener('click', copyOrigin);
  $('#devosPageCopyOriginBtn')?.addEventListener('click', copyOrigin);

  $('#devosPageAvatarFileInput')?.addEventListener('change', async ev => {
    const file = ev.target.files?.[0];
    ev.target.value = '';
    if (!file) return;
    try {
      devosProfile.avatarDataUrl = await resizeAvatarFileToDataUrl(file);
      saveDevosProfile();
      renderDevosAccountUI();
      toast('Avatar Devos actualizado.');
    } catch (err) {
      toast(err?.message || 'No se pudo procesar la imagen.');
    }
  });
  $('#devosPageResetAvatarBtn')?.addEventListener('click', () => {
    devosProfile.avatarDataUrl = '';
    saveDevosProfile();
    renderDevosAccountUI();
    toast('Foto de avatar eliminada.');
  });

  renderDevosAccountUI();
  if (devosAuth0Config.domain && devosAuth0Config.clientId) {
    ensureDevosAuth0Client({ silent: true }).catch(() => {});
  }
}

/* ============================================================================
 * Supabase Cloud Realtime & Storage Multimedia Chat · fendev://chat
 * ============================================================================ */

const FENNEC_SUPABASE_SETUP_SQL = `-- Ejecuta este SQL en tu Supabase Dashboard -> SQL Editor
create table if not exists public.fennec_messages (
  id uuid primary key default gen_random_uuid(),
  room text not null default 'general' check (char_length(room) between 1 and 48),
  user_id text not null check (char_length(user_id) between 2 and 160),
  author_name text not null check (char_length(author_name) between 1 and 48),
  author_handle text,
  author_avatar text,
  auth_provider text not null default 'devos-local',
  body text not null default '' check (char_length(body) <= 2000),
  media_url text,
  media_type text check (media_type in ('image', 'video') or media_type is null),
  media_name text,
  media_mime text,
  media_size bigint,
  created_at timestamptz not null default now()
);

create index if not exists idx_fennec_messages_room_created_at
  on public.fennec_messages (room, created_at desc);

alter table public.fennec_messages enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert, delete on table public.fennec_messages to anon, authenticated;

drop policy if exists fennec_messages_select_all on public.fennec_messages;
create policy fennec_messages_select_all on public.fennec_messages
  for select to anon, authenticated using (true);

drop policy if exists fennec_messages_insert_authenticated on public.fennec_messages;
create policy fennec_messages_insert_authenticated on public.fennec_messages
  for insert to authenticated
  with check ((select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = user_id and (char_length(trim(body)) > 0 or media_url is not null));

drop policy if exists fennec_messages_insert_anon_devos on public.fennec_messages;
create policy fennec_messages_insert_anon_devos on public.fennec_messages
  for insert to anon
  with check (auth_provider = 'devos-local' and char_length(user_id) between 4 and 128 and (char_length(trim(body)) > 0 or media_url is not null));

drop policy if exists fennec_messages_delete_own on public.fennec_messages;
create policy fennec_messages_delete_own on public.fennec_messages
  for delete to authenticated
  using ((select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = user_id);

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'fennec_messages'
  ) then
    alter publication supabase_realtime add table public.fennec_messages;
  end if;
end $$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fennec-chat-media', 'fennec-chat-media', true, 52428800,
  array['image/png','image/jpeg','image/webp','image/gif','image/avif','video/mp4','video/webm','video/ogg','video/quicktime'])
on conflict (id) do update
  set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists fennec_chat_media_select on storage.objects;
create policy fennec_chat_media_select on storage.objects
  for select to anon, authenticated using (bucket_id = 'fennec-chat-media');

drop policy if exists fennec_chat_media_insert on storage.objects;
create policy fennec_chat_media_insert on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'fennec-chat-media');

drop policy if exists fennec_chat_media_update_own on storage.objects;
create policy fennec_chat_media_update_own on storage.objects
  for update to authenticated
  using (bucket_id = 'fennec-chat-media' and (select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = owner_id)
  with check (bucket_id = 'fennec-chat-media' and (select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = owner_id);

drop policy if exists fennec_chat_media_delete_own on storage.objects;
create policy fennec_chat_media_delete_own on storage.objects
  for delete to authenticated
  using (bucket_id = 'fennec-chat-media' and (select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = owner_id);

-- Fennec 1.3.0 · Servidores y canales (estilo Discord) para fendev://chat
-- Requiere la migración 20261204083000_fennec_devos_chat.sql.
-- Funciona con Supabase Auth (correo + contraseña o invitados anónimos) y con Auth0 Third-Party Auth.

create or replace function public.fennec_uid()
returns text
language sql
stable
set search_path = ''
as $$
  select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text, '');
$$;

create table if not exists public.fennec_servers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 48),
  icon text not null default '🦊' check (char_length(icon) between 1 and 8),
  color text not null default '#7c6cff' check (color ~ '^#[0-9a-fA-F]{6}$'),
  owner_id text not null check (char_length(owner_id) between 2 and 160),
  invite_code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  created_at timestamptz not null default now()
);

create table if not exists public.fennec_server_members (
  server_id uuid not null references public.fennec_servers (id) on delete cascade,
  user_id text not null check (char_length(user_id) between 2 and 160),
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  display_name text not null default 'Devos' check (char_length(display_name) between 1 and 48),
  avatar_url text check (avatar_url is null or avatar_url ~ '^https://'),
  joined_at timestamptz not null default now(),
  primary key (server_id, user_id)
);

create index if not exists idx_fennec_server_members_user on public.fennec_server_members (user_id);

create table if not exists public.fennec_channels (
  id uuid primary key default gen_random_uuid(),
  server_id uuid not null references public.fennec_servers (id) on delete cascade,
  name text not null check (name ~ '^[a-z0-9_-]{1,32}$'),
  topic text not null default '' check (char_length(topic) <= 120),
  position integer not null default 0,
  created_by text not null,
  created_at timestamptz not null default now(),
  unique (server_id, name)
);

create index if not exists idx_fennec_channels_server on public.fennec_channels (server_id, position);

alter table public.fennec_messages add column if not exists server_id uuid references public.fennec_servers (id) on delete cascade;
alter table public.fennec_messages add column if not exists channel_id uuid references public.fennec_channels (id) on delete cascade;
create index if not exists idx_fennec_messages_channel_created_at on public.fennec_messages (channel_id, created_at desc);

-- Funciones auxiliares (security definer para evitar recursión de RLS)
create or replace function public.fennec_is_member(p_server uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.fennec_server_members m
    where m.server_id = p_server and m.user_id = public.fennec_uid()
  );
$$;

create or replace function public.fennec_member_role(p_server uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select m.role from public.fennec_server_members m
  where m.server_id = p_server and m.user_id = public.fennec_uid();
$$;

create or replace function public.fennec_channel_in_server(p_channel uuid, p_server uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.fennec_channels c where c.id = p_channel and c.server_id = p_server);
$$;

-- Crear servidor: crea el servidor, te hace propietario y añade #general y #multimedia
create or replace function public.fennec_create_server(
  p_name text,
  p_icon text default '🦊',
  p_color text default '#7c6cff',
  p_display_name text default 'Devos',
  p_avatar text default null
)
returns public.fennec_servers
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid text := public.fennec_uid();
  v_server public.fennec_servers;
begin
  if v_uid = '' then
    raise exception 'Necesitas iniciar sesión para crear servidores' using errcode = '28000';
  end if;
  if (select count(*) from public.fennec_servers s where s.owner_id = v_uid) >= 25 then
    raise exception 'Has alcanzado el máximo de 25 servidores propios';
  end if;
  insert into public.fennec_servers (name, icon, color, owner_id)
  values (
    left(trim(p_name), 48),
    coalesce(nullif(left(trim(p_icon), 8), ''), '🦊'),
    case when p_color ~ '^#[0-9a-fA-F]{6}$' then p_color else '#7c6cff' end,
    v_uid
  )
  returning * into v_server;

  insert into public.fennec_server_members (server_id, user_id, role, display_name, avatar_url)
  values (
    v_server.id, v_uid, 'owner',
    left(coalesce(nullif(trim(p_display_name), ''), 'Devos'), 48),
    case when p_avatar ~ '^https://' then p_avatar else null end
  );

  insert into public.fennec_channels (server_id, name, topic, position, created_by)
  values
    (v_server.id, 'general', 'Canal principal del servidor', 0, v_uid),
    (v_server.id, 'multimedia', 'Fotos y vídeos', 1, v_uid);

  return v_server;
end;
$$;

-- Unirse con código de invitación
create or replace function public.fennec_join_server(
  p_code text,
  p_display_name text default 'Devos',
  p_avatar text default null
)
returns public.fennec_servers
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid text := public.fennec_uid();
  v_server public.fennec_servers;
begin
  if v_uid = '' then
    raise exception 'Necesitas iniciar sesión para unirte a servidores' using errcode = '28000';
  end if;
  select * into v_server from public.fennec_servers s where s.invite_code = upper(trim(p_code));
  if not found then
    raise exception 'Código de invitación no válido';
  end if;
  insert into public.fennec_server_members (server_id, user_id, role, display_name, avatar_url)
  values (
    v_server.id, v_uid, 'member',
    left(coalesce(nullif(trim(p_display_name), ''), 'Devos'), 48),
    case when p_avatar ~ '^https://' then p_avatar else null end
  )
  on conflict (server_id, user_id) do update set display_name = excluded.display_name;
  return v_server;
end;
$$;

revoke execute on function public.fennec_create_server(text, text, text, text, text) from public, anon;
revoke execute on function public.fennec_join_server(text, text, text) from public, anon;
grant execute on function public.fennec_create_server(text, text, text, text, text) to authenticated;
grant execute on function public.fennec_join_server(text, text, text) to authenticated;
grant execute on function public.fennec_uid() to anon, authenticated;
grant execute on function public.fennec_is_member(uuid) to anon, authenticated;
grant execute on function public.fennec_member_role(uuid) to authenticated;
grant execute on function public.fennec_channel_in_server(uuid, uuid) to anon, authenticated;

alter table public.fennec_servers enable row level security;
alter table public.fennec_server_members enable row level security;
alter table public.fennec_channels enable row level security;

grant select, update, delete on table public.fennec_servers to authenticated;
grant select, delete on table public.fennec_server_members to authenticated;
grant select, insert, update, delete on table public.fennec_channels to authenticated;

drop policy if exists fennec_servers_select_member on public.fennec_servers;
create policy fennec_servers_select_member on public.fennec_servers
  for select to authenticated using ((select public.fennec_is_member(id)));

drop policy if exists fennec_servers_update_owner on public.fennec_servers;
create policy fennec_servers_update_owner on public.fennec_servers
  for update to authenticated
  using (owner_id = (select public.fennec_uid()))
  with check (owner_id = (select public.fennec_uid()));

drop policy if exists fennec_servers_delete_owner on public.fennec_servers;
create policy fennec_servers_delete_owner on public.fennec_servers
  for delete to authenticated using (owner_id = (select public.fennec_uid()));

drop policy if exists fennec_members_select_member on public.fennec_server_members;
create policy fennec_members_select_member on public.fennec_server_members
  for select to authenticated using ((select public.fennec_is_member(server_id)));

drop policy if exists fennec_members_delete_self_or_admin on public.fennec_server_members;
create policy fennec_members_delete_self_or_admin on public.fennec_server_members
  for delete to authenticated
  using (
    (user_id = (select public.fennec_uid()) and role <> 'owner')
    or ((select public.fennec_member_role(server_id)) in ('owner', 'admin') and role <> 'owner')
  );

drop policy if exists fennec_channels_select_member on public.fennec_channels;
create policy fennec_channels_select_member on public.fennec_channels
  for select to authenticated using ((select public.fennec_is_member(server_id)));

drop policy if exists fennec_channels_insert_admin on public.fennec_channels;
create policy fennec_channels_insert_admin on public.fennec_channels
  for insert to authenticated
  with check (
    created_by = (select public.fennec_uid())
    and (select public.fennec_member_role(server_id)) in ('owner', 'admin')
  );

drop policy if exists fennec_channels_update_admin on public.fennec_channels;
create policy fennec_channels_update_admin on public.fennec_channels
  for update to authenticated
  using ((select public.fennec_member_role(server_id)) in ('owner', 'admin'))
  with check ((select public.fennec_member_role(server_id)) in ('owner', 'admin'));

drop policy if exists fennec_channels_delete_admin on public.fennec_channels;
create policy fennec_channels_delete_admin on public.fennec_channels
  for delete to authenticated
  using ((select public.fennec_member_role(server_id)) in ('owner', 'admin'));

-- Mensajes: las salas públicas (channel_id nulo) siguen abiertas; los canales de servidor solo para miembros
drop policy if exists fennec_messages_select_all on public.fennec_messages;
create policy fennec_messages_select_all on public.fennec_messages
  for select to anon, authenticated
  using (channel_id is null or (select public.fennec_is_member(server_id)));

drop policy if exists fennec_messages_insert_authenticated on public.fennec_messages;
create policy fennec_messages_insert_authenticated on public.fennec_messages
  for insert to authenticated
  with check (
    (select public.fennec_uid()) = user_id
    and (char_length(trim(body)) > 0 or media_url is not null)
    and (
      (channel_id is null and server_id is null)
      or (
        (select public.fennec_is_member(server_id))
        and (select public.fennec_channel_in_server(channel_id, server_id))
      )
    )
  );

drop policy if exists fennec_messages_insert_anon_devos on public.fennec_messages;
create policy fennec_messages_insert_anon_devos on public.fennec_messages
  for insert to anon
  with check (
    auth_provider = 'devos-local'
    and channel_id is null and server_id is null
    and char_length(user_id) between 4 and 128
    and (char_length(trim(body)) > 0 or media_url is not null)
  );

drop policy if exists fennec_messages_delete_own on public.fennec_messages;
create policy fennec_messages_delete_own on public.fennec_messages
  for delete to authenticated
  using (
    (select public.fennec_uid()) = user_id
    or (server_id is not null and (select public.fennec_member_role(server_id)) in ('owner', 'admin'))
  );

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'fennec_channels'
  ) then
    alter publication supabase_realtime add table public.fennec_channels;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'fennec_server_members'
  ) then
    alter publication supabase_realtime add table public.fennec_server_members;
  end if;
end $$;
`;

const SUPABASE_CHAT_BUCKET = 'fennec-chat-media';

const fennecSupabaseState = (() => {
  const saved = readSaved('fennecSupabaseConfig', {});
  return {
    url: String(saved?.url || '').trim(),
    key: String(saved?.key || '').trim(),
    useAuth0Jwt: saved?.useAuth0Jwt !== false,
    client: null,
    channel: null,
    connected: false,
    connecting: false,
    lastError: '',
    schemaReady: true,
    activeRoom: sanitizeChatRoomName(localStorage.getItem('fennecChatActiveRoom') || 'general'),
    activeTab: 'supabase',
    messagesByRoom: new Map(),
    pendingAttachments: [],
    presenceUsers: [],
    lastTypingBroadcastAt: 0
  };
})();

function saveFennecSupabaseConfig() {
  try {
    localStorage.setItem('fennecSupabaseConfig', JSON.stringify({
      url: fennecSupabaseState.url,
      key: fennecSupabaseState.key,
      useAuth0Jwt: Boolean(fennecSupabaseState.useAuth0Jwt)
    }));
  } catch {}
}

function validateSupabasePublicCredentials(rawUrl, rawKey) {
  let cleanUrl = String(rawUrl || '').trim().replace(/\/+$/, '');
  const cleanKey = String(rawKey || '').trim();
  if (!cleanUrl) return { ok: false, error: 'Introduce tu Supabase Project URL (https://tuproyecto.supabase.co).' };
  let parsed;
  try { parsed = new URL(cleanUrl); } catch {
    return { ok: false, error: 'La URL de Supabase no es válida.' };
  }
  const isLocal = parsed.protocol === 'http:' && /^(127\.0\.0\.1|localhost)$/i.test(parsed.hostname);
  if (parsed.protocol !== 'https:' && !isLocal) {
    return { ok: false, error: 'Usa HTTPS para tu Project URL de Supabase.' };
  }
  if (!cleanKey || cleanKey.length < 20) {
    return { ok: false, error: 'Introduce tu Publishable Key o Anon Key de Supabase.' };
  }
  if (/^sb_secret_/i.test(cleanKey)) {
    return { ok: false, error: 'Por seguridad, nunca uses una clave secreta (sb_secret_) en el navegador; usa la clave publishable o anon.' };
  }
  if (cleanKey.split('.').length === 3) {
    try {
      const b64 = cleanKey.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(b64));
      if (payload?.role === 'service_role') {
        return { ok: false, error: 'Por seguridad, nunca uses una clave service_role en el cliente; usa únicamente la clave anon / publishable.' };
      }
    } catch {}
  }
  return { ok: true, url: cleanUrl, key: cleanKey };
}

function updateSupabaseChatStatusUI() {
  const badge = $('#chatSupaStatusBadge');
  if (badge) {
    badge.classList.remove('online', 'connecting', 'error', 'offline');
    if (fennecSupabaseState.connecting) {
      badge.textContent = 'Supabase: conectando…';
      badge.classList.add('connecting');
    } else if (fennecSupabaseState.connected) {
      badge.textContent = fennecSupabaseState.schemaReady
        ? `Supabase Cloud · #${fennecSupabaseState.activeRoom}`
        : `Supabase Realtime · sin tabla SQL`;
      badge.classList.add('online');
    } else if (fennecSupabaseState.lastError) {
      badge.textContent = 'Supabase: error de conexión';
      badge.classList.add('error');
    } else {
      badge.textContent = 'Supabase: sin configurar';
      badge.classList.add('offline');
    }
  }
  if ($('#chatSupabaseDisconnectBtn')) {
    $('#chatSupabaseDisconnectBtn').hidden = !fennecSupabaseState.connected && !fennecSupabaseState.connecting;
  }
  const roomLabel = typeof getChatRoomLabel === 'function' ? getChatRoomLabel(fennecSupabaseState.activeRoom) : `#${fennecSupabaseState.activeRoom}`;
  if ($('#chatActiveRoomTitle')) $('#chatActiveRoomTitle').textContent = roomLabel;
  if ($('#chatActiveRoomMeta')) {
    const parts = [];
    if (fennecSupabaseState.connected) parts.push('Supabase en vivo');
    const peerCount = [...chatConnections.values()].filter(isChatPeerOpen).length;
    if (peerCount || dsChatServer.server) parts.push(`Direct Sockets (${peerCount})`);
    if (!parts.length) parts.push('Vista local / Listo para Supabase o LAN');
    $('#chatActiveRoomMeta').textContent = parts.join(' · ');
  }
  if ($('#chatMessageInput')) {
    $('#chatMessageInput').placeholder = `Escribe un mensaje en ${roomLabel}, pega una foto o adjunta un vídeo…`;
  }
}

function renderSupabasePresenceList() {
  const list = $('#chatPresenceList');
  const count = $('#chatPresenceCount');
  if (!list) return;
  const users = fennecSupabaseState.presenceUsers || [];
  if (count) count.textContent = String(users.length);
  list.replaceChildren();
  if (!fennecSupabaseState.connected) {
    const p = document.createElement('p');
    p.className = 'chat-empty';
    p.textContent = 'Conecta Supabase para ver quién está activo en tiempo real.';
    list.append(p);
    return;
  }
  if (!users.length) {
    const p = document.createElement('p');
    p.className = 'chat-empty';
    p.textContent = `Aún no hay otros usuarios conectados en #${fennecSupabaseState.activeRoom}.`;
    list.append(p);
    return;
  }
  users.forEach(u => {
    const chip = document.createElement('span');
    chip.className = 'chat-presence-chip';
    const dot = document.createElement('span');
    dot.className = 'chat-presence-dot';
    const label = document.createElement('b');
    label.textContent = String(u.name || 'Devos').slice(0, 28);
    chip.append(dot, label);
    if (u.authProvider === 'auth0') {
      const v = document.createElement('small');
      v.textContent = 'Auth0';
      chip.append(v);
    }
    list.append(chip);
  });
}

function convertSupabaseRowToChatMessage(row) {
  if (!row || typeof row !== 'object') return null;
  const attachments = [];
  if (row.media_url && row.media_type && isSafeChatMediaUrl(row.media_url, row.media_type)) {
    attachments.push({
      id: `${row.id || crypto.randomUUID()}-media`,
      kind: row.media_type === 'video' ? 'video' : 'image',
      name: String(row.media_name || (row.media_type === 'video' ? 'video.mp4' : 'imagen')),
      mime: String(row.media_mime || ''),
      size: Number(row.media_size) || 0,
      url: String(row.media_url)
    });
  }
  return {
    id: `sb-${row.id}`,
    dbId: String(row.id || ''),
    room: sanitizeChatRoomName(row.room || 'general'),
    userId: String(row.user_id || ''),
    name: String(row.author_name || 'Usuario Fennec'),
    handle: String(row.author_handle || ''),
    avatarUrl: isSafeChatMediaUrl(row.author_avatar, 'image') ? String(row.author_avatar) : '',
    authProvider: String(row.auth_provider || 'devos-local'),
    transport: 'supabase',
    text: String(row.body || ''),
    attachments,
    sentAt: row.created_at ? new Date(row.created_at).getTime() : Date.now()
  };
}

function removeSupabaseChatMessageByDbId(dbId, roomName = fennecSupabaseState.activeRoom) {
  const cleanRoom = sanitizeChatRoomName(roomName);
  const bucket = fennecSupabaseState.messagesByRoom.get(cleanRoom) || [];
  const filtered = bucket.filter(m => m.dbId !== dbId && m.id !== `sb-${dbId}`);
  fennecSupabaseState.messagesByRoom.set(cleanRoom, filtered);
  if (cleanRoom === fennecSupabaseState.activeRoom) renderActiveChatRoomMessages();
}

async function deleteSupabaseChatMessage(dbId, localId = '') {
  if (!fennecSupabaseState.client || !dbId) return;
  try {
    const { error } = await fennecSupabaseState.client
      .from('fennec_messages')
      .delete()
      .eq('id', dbId);
    if (error) throw error;
    removeSupabaseChatMessageByDbId(dbId, fennecSupabaseState.activeRoom);
    toast('Mensaje eliminado de Supabase.');
  } catch (err) {
    toast(`No se pudo eliminar: ${err?.message || 'requiere sesión propietaria'}`);
  }
}

async function loadSupabaseRoomHistory(roomName = fennecSupabaseState.activeRoom) {
  const client = fennecSupabaseState.client;
  if (!client) return;
  const cleanRoom = sanitizeChatRoomName(roomName);
  const foundChannel = typeof findFennecChannelByRoom === 'function' ? findFennecChannelByRoom(cleanRoom) : null;
  const isCloudChannel = foundChannel?.server?.kind === 'cloud' && foundChannel?.channel?.id;
  try {
    let query = client
      .from('fennec_messages')
      .select('*');
    query = isCloudChannel
      ? query.eq('channel_id', foundChannel.channel.id)
      : query.eq('room', cleanRoom).is('channel_id', null);
    const { data, error } = await query
      .order('created_at', { ascending: false })
      .limit(80);
    if (error) throw error;
    fennecSupabaseState.schemaReady = true;
    const rows = Array.isArray(data) ? data.reverse() : [];
    const mapped = rows.map(convertSupabaseRowToChatMessage).filter(Boolean);
    mapped.forEach(m => seenChatMessages.add(m.id));
    fennecSupabaseState.messagesByRoom.set(cleanRoom, mapped);
    if (cleanRoom === fennecSupabaseState.activeRoom) renderActiveChatRoomMessages();
    updateSupabaseChatStatusUI();
  } catch (err) {
    const code = String(err?.code || '');
    const msg = String(err?.message || '');
    if (code === '42P01' || code === 'PGRST205' || /does not exist|fennec_messages/i.test(msg)) {
      fennecSupabaseState.schemaReady = false;
      setChatStatus('Conectado por Realtime Broadcast. Pulsa «Copiar SQL» para crear public.fennec_messages y Storage.');
      updateSupabaseChatStatusUI();
    } else {
      setChatStatus(`Aviso cargando historial: ${msg}`);
    }
  }
}

async function subscribeSupabaseRoomChannel(roomName = fennecSupabaseState.activeRoom) {
  const client = fennecSupabaseState.client;
  if (!client) return;
  const cleanRoom = sanitizeChatRoomName(roomName);
  const foundChannel = typeof findFennecChannelByRoom === 'function' ? findFennecChannelByRoom(cleanRoom) : null;
  const isCloudChannel = foundChannel?.server?.kind === 'cloud' && foundChannel?.channel?.id;
  const pgFilter = isCloudChannel ? `channel_id=eq.${foundChannel.channel.id}` : `room=eq.${cleanRoom}`;
  if (fennecSupabaseState.channel) {
    try { await client.removeChannel(fennecSupabaseState.channel); } catch {}
    fennecSupabaseState.channel = null;
  }
  const identity = getCurrentDevosIdentity();
  const channel = client.channel(`fennec-room:${cleanRoom}`, {
    config: {
      broadcast: { self: false },
      presence: { key: identity.id }
    }
  });
  fennecSupabaseState.channel = channel;

  channel
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'fennec_messages',
      filter: pgFilter
    }, payload => {
      const msg = convertSupabaseRowToChatMessage(payload?.new);
      if (!msg) return;
      if (!seenChatMessages.has(msg.id)) {
        seenChatMessages.add(msg.id);
        addChatMessage(msg, { local: msg.userId === getCurrentDevosIdentity().id });
      }
    })
    .on('postgres_changes', {
      event: 'DELETE',
      schema: 'public',
      table: 'fennec_messages',
      filter: pgFilter
    }, payload => {
      if (payload?.old?.id) removeSupabaseChatMessageByDbId(String(payload.old.id), cleanRoom);
    })
    .on('broadcast', { event: 'chat-message' }, payload => {
      const msg = payload?.payload;
      if (!msg || typeof msg.id !== 'string' || seenChatMessages.has(msg.id)) return;
      seenChatMessages.add(msg.id);
      addChatMessage({ ...msg, room: cleanRoom, transport: 'supabase' });
    })
    .on('broadcast', { event: 'typing' }, payload => {
      const p = payload?.payload;
      if (p?.userId !== getCurrentDevosIdentity().id && p?.name) {
        showRemoteChatTyping(String(p.name).slice(0, 28));
      }
    })
    .on('presence', { event: 'sync' }, () => {
      try {
        const stateObj = channel.presenceState() || {};
        const flat = [];
        Object.values(stateObj).forEach(arr => {
          if (Array.isArray(arr) && arr.length) flat.push(arr[0]);
        });
        fennecSupabaseState.presenceUsers = flat;
        renderSupabasePresenceList();
      } catch {}
    });

  channel.subscribe(async status => {
    if (fennecSupabaseState.channel !== channel) return;
    if (status === 'SUBSCRIBED') {
      fennecSupabaseState.connecting = false;
      fennecSupabaseState.connected = true;
      fennecSupabaseState.lastError = '';
      try {
        const me = getCurrentDevosIdentity();
        await channel.track({
          id: me.id,
          name: me.name,
          handle: me.handle,
          authProvider: me.authProvider,
          onlineAt: new Date().toISOString()
        });
      } catch {}
      updateSupabaseChatStatusUI();
      renderSupabasePresenceList();
      setChatStatus(`Conectado a Supabase Realtime en #${cleanRoom}.`);
    } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
      fennecSupabaseState.connecting = false;
      fennecSupabaseState.connected = false;
      fennecSupabaseState.lastError = 'No se pudo suscribir al canal Realtime.';
      updateSupabaseChatStatusUI();
      setChatStatus('Error conectando canal Realtime de Supabase. Revisa Project URL y Publishable Key.');
    }
  });
}

async function disconnectSupabaseChat({ silent = false } = {}) {
  const client = fennecSupabaseState.client;
  if (client && fennecSupabaseState.channel) {
    try { await client.removeChannel(fennecSupabaseState.channel); } catch {}
  }
  fennecSupabaseState.channel = null;
  fennecSupabaseState.client = null;
  fennecSupabaseState.connected = false;
  fennecSupabaseState.connecting = false;
  fennecSupabaseState.presenceUsers = [];
  updateSupabaseChatStatusUI();
  renderSupabasePresenceList();
  if (!silent) {
    setChatStatus('Desconectado de Supabase Cloud.');
    toast('Supabase desconectado.');
  }
}

async function connectSupabaseChat({ silent = false } = {}) {
  if (typeof window.supabase?.createClient !== 'function') {
    if (!silent) toast('El bundle local @supabase/supabase-js no se cargó.');
    return false;
  }
  const urlVal = $('#chatSupabaseUrl')?.value ?? fennecSupabaseState.url;
  const keyVal = $('#chatSupabaseKey')?.value ?? fennecSupabaseState.key;
  const useAuth0 = $('#chatSupabaseUseAuth0') ? Boolean($('#chatSupabaseUseAuth0').checked) : fennecSupabaseState.useAuth0Jwt;

  const check = validateSupabasePublicCredentials(urlVal, keyVal);
  if (!check.ok) {
    fennecSupabaseState.lastError = check.error;
    updateSupabaseChatStatusUI();
    if (!silent) {
      setChatStatus(check.error);
      toast(check.error);
    }
    return false;
  }

  fennecSupabaseState.url = check.url;
  fennecSupabaseState.key = check.key;
  fennecSupabaseState.useAuth0Jwt = useAuth0;
  saveFennecSupabaseConfig();

  await disconnectSupabaseChat({ silent: true });
  fennecSupabaseState.connecting = true;
  fennecSupabaseState.lastError = '';
  updateSupabaseChatStatusUI();

  try {
    const useAuth0Access = Boolean(useAuth0 && devosAuthState.isAuthenticated && devosAuthState.client);
    const clientOptions = {
      auth: {
        persistSession: !useAuth0Access,
        autoRefreshToken: !useAuth0Access,
        detectSessionInUrl: false
      },
      realtime: {
        worker: false
      }
    };
    if (useAuth0Access) {
      clientOptions.accessToken = async () => {
        try {
          const claims = await devosAuthState.client.getIdTokenClaims();
          return claims?.__raw || null;
        } catch {
          return null;
        }
      };
    }

    fennecSupabaseState.client = window.supabase.createClient(check.url, check.key, clientOptions);
    if (!useAuth0Access && typeof syncFennecCloudSession === 'function') {
      await syncFennecCloudSession(fennecSupabaseState.client);
    }
    if (typeof loadFennecCloudServers === 'function') {
      await loadFennecCloudServers();
    }
    await loadSupabaseRoomHistory(fennecSupabaseState.activeRoom);
    await subscribeSupabaseRoomChannel(fennecSupabaseState.activeRoom);
    if (!silent) toast('Conectando con Supabase…');
    return true;
  } catch (err) {
    fennecSupabaseState.connecting = false;
    fennecSupabaseState.connected = false;
    fennecSupabaseState.lastError = err?.message || 'Error al crear cliente Supabase';
    updateSupabaseChatStatusUI();
    if (!silent) setChatStatus(fennecSupabaseState.lastError);
    return false;
  }
}

function broadcastSupabaseTyping() {
  if (!fennecSupabaseState.connected || !fennecSupabaseState.channel) return;
  const now = Date.now();
  if (now - fennecSupabaseState.lastTypingBroadcastAt < 1600) return;
  fennecSupabaseState.lastTypingBroadcastAt = now;
  const me = getCurrentDevosIdentity();
  try {
    fennecSupabaseState.channel.send({
      type: 'broadcast',
      event: 'typing',
      payload: { userId: me.id, name: me.name }
    });
  } catch {}
}

function setChatUploadProgress(visible, percent = 0, label = '') {
  const wrap = $('#chatUploadProgressWrap');
  const bar = $('#chatUploadProgressBar');
  const text = $('#chatUploadStatusText');
  if (!wrap) return;
  wrap.hidden = !visible;
  if (bar) bar.style.width = `${Math.max(0, Math.min(100, Math.round(percent)))}%`;
  if (text && label) text.textContent = label;
}

async function uploadMediaFileToSupabase(file, room, index, total) {
  const client = fennecSupabaseState.client;
  if (!client) throw new Error('Supabase no conectado.');
  const ext = (file.name.split('.').pop() || '').replace(/[^a-z0-9]/gi, '').toLowerCase();
  const baseName = (file.name.replace(/\.[^.]+$/, '') || 'archivo').replace(/[^a-z0-9_-]+/gi, '-').slice(0, 40) || 'media';
  const filePath = `${sanitizeChatRoomName(room)}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${baseName}${ext ? `.${ext}` : ''}`;
  const kind = /^video\//i.test(file.type) || /\.(mp4|webm|ogv|mov)$/i.test(file.name) ? 'video' : 'image';
  const contentType = guessedFileType(file) || (kind === 'video' ? 'video/mp4' : 'image/png');

  setChatUploadProgress(true, Math.max(12, Math.round(((index + 0.3) / total) * 100)), `Subiendo ${file.name} (${index + 1}/${total})…`);

  const { data, error } = await client.storage
    .from(SUPABASE_CHAT_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType,
      upsert: false
    });
  if (error) {
    throw new Error(`Storage (${SUPABASE_CHAT_BUCKET}): ${error.message}`);
  }
  const { data: pubData } = client.storage.from(SUPABASE_CHAT_BUCKET).getPublicUrl(data?.path || filePath);
  const publicUrl = pubData?.publicUrl || '';
  if (!isSafeChatMediaUrl(publicUrl, kind)) {
    throw new Error('Supabase no devolvió una URL pública HTTPS válida.');
  }
  setChatUploadProgress(true, Math.round(((index + 1) / total) * 100), `Subido ${file.name}`);
  return {
    id: crypto.randomUUID(),
    kind,
    name: file.name,
    mime: contentType,
    size: file.size,
    url: publicUrl
  };
}

async function sendSupabaseChatMessage({ text, queuedAttachments, room, devos }) {
  const client = fennecSupabaseState.client;
  if (!client || !fennecSupabaseState.connected) return { sent: false };
  const cleanRoom = sanitizeChatRoomName(room);
  const uploaded = [];
  if (queuedAttachments.length) {
    try {
      for (let i = 0; i < queuedAttachments.length; i++) {
        const item = queuedAttachments[i];
        const uploadedItem = await uploadMediaFileToSupabase(item.file, cleanRoom, i, queuedAttachments.length);
        uploaded.push(uploadedItem);
      }
    } finally {
      setTimeout(() => setChatUploadProgress(false, 0), 450);
    }
  }

  const sendRows = uploaded.length ? uploaded : [null];
  let savedToDb = false;

  if (fennecSupabaseState.schemaReady) {
    const foundChannel = typeof findFennecChannelByRoom === 'function' ? findFennecChannelByRoom(cleanRoom) : null;
    const isCloudChannel = foundChannel?.server?.kind === 'cloud' && foundChannel?.channel?.id;
    for (let i = 0; i < sendRows.length; i++) {
      const media = sendRows[i];
      const rowPayload = {
        room: cleanRoom,
        server_id: isCloudChannel ? foundChannel.server.id : null,
        channel_id: isCloudChannel ? foundChannel.channel.id : null,
        user_id: devos.id,
        author_name: devos.name,
        author_handle: devos.handle || null,
        author_avatar: isSafeChatMediaUrl(devos.avatarUrl, 'image') ? devos.avatarUrl : null,
        auth_provider: devos.authProvider,
        body: i === 0 ? text : '',
        media_url: media ? media.url : null,
        media_type: media ? media.kind : null,
        media_name: media ? media.name : null,
        media_mime: media ? media.mime : null,
        media_size: media ? media.size : null
      };
      const { data, error } = await client
        .from('fennec_messages')
        .insert(rowPayload)
        .select('*')
        .single();
      if (error) {
        const msg = String(error.message || '');
        if (/does not exist|fennec_messages/i.test(msg)) {
          fennecSupabaseState.schemaReady = false;
          updateSupabaseChatStatusUI();
          break;
        }
        throw error;
      }
      if (data) {
        savedToDb = true;
        const normalized = convertSupabaseRowToChatMessage(data);
        if (normalized && !seenChatMessages.has(normalized.id)) {
          seenChatMessages.add(normalized.id);
          addChatMessage(normalized, { local: true });
        }
      }
    }
  }

  if (!savedToDb && fennecSupabaseState.channel) {
    // Broadcast fallback if user hasn't created public.fennec_messages yet
    const wireAttachments = uploaded.length
      ? uploaded
      : queuedAttachments.map(q => ({
        id: q.id, kind: q.kind, name: q.name, mime: q.mime, size: q.size, url: q.previewUrl
      }));
    const bcMsg = {
      id: `bc-${crypto.randomUUID()}`,
      room: cleanRoom,
      userId: devos.id,
      name: devos.name,
      handle: devos.handle,
      avatarColor: devos.avatarColor,
      avatarUrl: devos.avatarUrl,
      authProvider: devos.authProvider,
      transport: 'supabase',
      text,
      attachments: wireAttachments,
      sentAt: Date.now()
    };
    seenChatMessages.add(bcMsg.id);
    addChatMessage(bcMsg, { local: true });
    await fennecSupabaseState.channel.send({
      type: 'broadcast',
      event: 'chat-message',
      payload: {
        ...bcMsg,
        // Don't send local blob URLs over broadcast if Storage wasn't used
        attachments: uploaded
      }
    });
  }

  return { sent: true, attachments: uploaded };
}

function renderChatAttachmentStrip() {
  const strip = $('#chatAttachmentStrip');
  if (!strip) return;
  const list = fennecSupabaseState.pendingAttachments;
  strip.replaceChildren();
  if (!list.length) {
    strip.hidden = true;
    return;
  }
  strip.hidden = false;
  list.forEach(item => {
    const pill = document.createElement('div');
    pill.className = 'chat-attach-pill';
    if (item.kind === 'image') {
      const img = document.createElement('img');
      img.className = 'chat-attach-thumb';
      img.src = item.previewUrl;
      img.alt = item.name;
      pill.append(img);
    } else {
      const vid = document.createElement('video');
      vid.className = 'chat-attach-thumb';
      vid.src = item.previewUrl;
      vid.muted = true;
      vid.preload = 'metadata';
      pill.append(vid);
    }
    const meta = document.createElement('div');
    meta.className = 'chat-attach-meta';
    const b = document.createElement('b');
    b.textContent = item.name;
    const sm = document.createElement('small');
    const sizeText = item.size >= 1048576
      ? `${(item.size / 1048576).toFixed(1)} MB`
      : `${Math.max(1, Math.round(item.size / 1024))} KB`;
    sm.textContent = `${item.kind === 'video' ? 'Vídeo' : 'Imagen'} · ${sizeText}`;
    meta.append(b, sm);

    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'chat-attach-remove';
    rm.setAttribute('aria-label', `Quitar ${item.name}`);
    rm.textContent = '✕';
    rm.addEventListener('click', () => {
      try { URL.revokeObjectURL(item.previewUrl); } catch {}
      fennecSupabaseState.pendingAttachments = fennecSupabaseState.pendingAttachments.filter(x => x.id !== item.id);
      renderChatAttachmentStrip();
    });

    pill.append(meta, rm);
    strip.append(pill);
  });
}

function queueChatMediaFiles(fileList) {
  const incoming = [...(fileList || [])];
  if (!incoming.length) return;
  const MAX_FILES = 4;
  const MAX_BYTES = 50 * 1024 * 1024;
  let added = 0;
  for (const file of incoming) {
    if (fennecSupabaseState.pendingAttachments.length >= MAX_FILES) {
      toast(`Máximo ${MAX_FILES} archivos multimedia por mensaje.`);
      break;
    }
    const mime = guessedFileType(file);
    const isImg = /^image\//i.test(mime);
    const isVid = /^video\//i.test(mime);
    if (!isImg && !isVid) {
      toast(`"${file.name}" no es una imagen ni un vídeo compatible.`);
      continue;
    }
    if (file.size > MAX_BYTES) {
      toast(`"${file.name}" supera el límite de 50 MB.`);
      continue;
    }
    fennecSupabaseState.pendingAttachments.push({
      id: crypto.randomUUID(),
      kind: isVid ? 'video' : 'image',
      name: file.name,
      mime: mime || (isVid ? 'video/mp4' : 'image/png'),
      size: file.size,
      file,
      previewUrl: URL.createObjectURL(file)
    });
    added++;
  }
  if (added) renderChatAttachmentStrip();
}

function openChatMediaLightbox(url, title = 'Imagen compartida') {
  if (!isSafeChatMediaUrl(url, 'image')) return;
  const img = $('#chatLightboxImg');
  const cap = $('#chatLightboxCaption');
  const dl = $('#chatLightboxDownload');
  if (img) {
    img.src = url;
    img.alt = title;
    img.hidden = false;
  }
  if (cap) cap.textContent = String(title || 'Vista previa');
  if (dl) {
    dl.href = url;
    dl.download = String(title || 'imagen.png');
  }
  openChromeDialog('#chatMediaLightboxDialog');
}

function switchChatTransportTab(tabName) {
  const target = ['supabase', 'lan', 'webrtc'].includes(tabName) ? tabName : 'supabase';
  fennecSupabaseState.activeTab = target;
  $$('.chat-transport-tab[data-chat-tab]').forEach(btn => {
    const active = btn.dataset.chatTab === target;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  $$('.chat-transport-panel[data-chat-tabpanel]').forEach(panel => {
    panel.hidden = panel.dataset.chatTabpanel !== target;
  });
}

/* ============================================================================
 * Servidores, Canales (estilo Discord) & Inicio de Sesión Fácil
 * ============================================================================ */

const FENNEC_HOME_ROOMS = [
  { id: 'general', name: 'general', topic: 'Sala principal pública de Fennec', roomKey: 'general' },
  { id: 'multimedia', name: 'multimedia', topic: 'Comparte imágenes y vídeos', roomKey: 'multimedia' },
  { id: 'desarrollo', name: 'desarrollo', topic: 'Fennec Devos y extensiones', roomKey: 'desarrollo' },
  { id: 'offtopic', name: 'offtopic', topic: 'Charla libre', roomKey: 'offtopic' }
];

const fennecServersState = (() => {
  const savedLocal = readSaved('fennecLocalServers', []);
  const savedCustomRooms = readSaved('fennecCustomHomeRooms', []);
  return {
    activeServerId: localStorage.getItem('fennecChatActiveServer') || 'home',
    cloudServers: [],
    localServers: Array.isArray(savedLocal) ? savedLocal : [],
    customHomeRooms: Array.isArray(savedCustomRooms) ? savedCustomRooms : []
  };
})();

function saveLocalFennecServers() {
  try { localStorage.setItem('fennecLocalServers', JSON.stringify(fennecServersState.localServers)); } catch {}
}

function saveCustomHomeRooms() {
  try { localStorage.setItem('fennecCustomHomeRooms', JSON.stringify(fennecServersState.customHomeRooms)); } catch {}
}

function getAllFennecServers() {
  return [...fennecServersState.cloudServers, ...fennecServersState.localServers];
}

function getActiveFennecServer() {
  if (fennecServersState.activeServerId === 'home') return null;
  return getAllFennecServers().find(s => s.id === fennecServersState.activeServerId) || null;
}

function findFennecChannelByRoom(roomKey) {
  const clean = sanitizeChatRoomName(roomKey);
  for (const srv of getAllFennecServers()) {
    const ch = (srv.channels || []).find(c => c.roomKey === clean);
    if (ch) return { server: srv, channel: ch };
  }
  return null;
}

function getChannelsForActiveServer() {
  const srv = getActiveFennecServer();
  if (srv) return srv.channels || [];
  const base = [...FENNEC_HOME_ROOMS];
  for (const r of fennecServersState.customHomeRooms) {
    const clean = sanitizeChatRoomName(r);
    if (!base.some(b => b.roomKey === clean)) {
      base.push({ id: clean, name: clean, topic: 'Sala pública personalizada', roomKey: clean });
    }
  }
  return base;
}

async function syncFennecCloudSession(client) {
  if (!client?.auth) return;
  try {
    const { data } = await client.auth.getSession();
    fennecCloudAuth.session = data?.session || null;
    fennecCloudAuth.user = data?.session?.user || null;
    fennecCloudAuth.ready = true;
  } catch {}
  if (!fennecCloudAuth.authSub) {
    try {
      const { data: subData } = client.auth.onAuthStateChange((_event, session) => {
        fennecCloudAuth.session = session || null;
        fennecCloudAuth.user = session?.user || null;
        if (fennecCloudAuth.user) {
          fennecCloudAuth.localGuest = false;
          try { localStorage.removeItem('fennecChatLocalGuest'); } catch {}
          loadFennecCloudServers().catch(() => {});
        } else {
          fennecServersState.cloudServers = [];
        }
        renderDevosAccountUI();
        renderChatAuthGate();
        renderChatServerRail();
        renderChatChannelSidebar();
        renderChatMemberSidebar();
      });
      fennecCloudAuth.authSub = subData?.subscription || null;
    } catch {}
  }
}

async function loadFennecCloudServers() {
  const client = fennecSupabaseState.client;
  const uid = fennecCloudAuth.user?.id || (devosAuthState.isAuthenticated ? devosAuthState.user?.sub : '');
  if (!client || !uid) {
    fennecServersState.cloudServers = [];
    renderChatServerRail();
    renderChatChannelSidebar();
    renderChatMemberSidebar();
    return;
  }
  try {
    const { data: servers, error: sErr } = await client
      .from('fennec_servers')
      .select('id, name, icon, color, owner_id, invite_code, created_at')
      .order('created_at', { ascending: true });
    if (sErr) throw sErr;
    if (!Array.isArray(servers) || !servers.length) {
      fennecServersState.cloudServers = [];
      renderChatServerRail();
      renderChatChannelSidebar();
      renderChatMemberSidebar();
      return;
    }
    const serverIds = servers.map(s => s.id);
    const [{ data: channels }, { data: members }] = await Promise.all([
      client.from('fennec_channels').select('id, server_id, name, topic, position').in('server_id', serverIds).order('position', { ascending: true }),
      client.from('fennec_server_members').select('server_id, user_id, role, display_name, avatar_url').in('server_id', serverIds)
    ]);
    fennecServersState.cloudServers = servers.map(s => {
      const sChannels = (channels || []).filter(c => c.server_id === s.id).map(c => ({
        id: c.id,
        name: c.name,
        topic: c.topic || '',
        roomKey: `ch-${c.id}`
      }));
      const sMembers = (members || []).filter(m => m.server_id === s.id).map(m => ({
        userId: m.user_id,
        name: m.display_name || 'Devos',
        role: m.role || 'member',
        avatarUrl: m.avatar_url || ''
      }));
      const myMember = sMembers.find(m => m.userId === uid);
      return {
        id: s.id,
        name: s.name,
        icon: s.icon || '🦊',
        color: s.color || '#7c6cff',
        kind: 'cloud',
        ownerId: s.owner_id,
        role: myMember?.role || (s.owner_id === uid ? 'owner' : 'member'),
        inviteCode: s.invite_code,
        channels: sChannels,
        members: sMembers
      };
    });
  } catch (err) {
    // Table may not exist yet if user hasn't run the 2nd migration
    fennecServersState.cloudServers = [];
  }
  renderChatServerRail();
  renderChatChannelSidebar();
  renderChatMemberSidebar();
}

function renderChatAuthGate() {
  const gate = $('#chatAuthGate');
  if (!gate) return;
  const signedIn = Boolean(fennecCloudAuth.user || fennecCloudAuth.localGuest || devosAuthState.isAuthenticated);
  gate.hidden = signedIn;
  const auth0Btn = $('#chatAuthAuth0Btn');
  if (auth0Btn) auth0Btn.hidden = !(devosAuth0Config.domain && devosAuth0Config.clientId);
  if ($('#chatAuthSupaUrl') && !$('#chatAuthSupaUrl').value && fennecSupabaseState.url) {
    $('#chatAuthSupaUrl').value = fennecSupabaseState.url;
  }
  if ($('#chatAuthSupaKey') && !$('#chatAuthSupaKey').value && fennecSupabaseState.key) {
    $('#chatAuthSupaKey').value = fennecSupabaseState.key;
  }
}

function renderChatServerRail() {
  const list = $('#chatServerList');
  if (!list) return;
  list.replaceChildren();
  const homeBtn = $('.dc-home-btn[data-server-id="home"]');
  if (homeBtn) homeBtn.classList.toggle('active', fennecServersState.activeServerId === 'home');

  getAllFennecServers().forEach(srv => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `dc-server-btn${fennecServersState.activeServerId === srv.id ? ' active' : ''}`;
    btn.dataset.serverId = srv.id;
    btn.title = `${srv.name}${srv.kind === 'local' ? ' (Local)' : ''}`;
    btn.setAttribute('aria-label', srv.name);
    btn.style.setProperty('--srv-color', /^#[0-9a-f]{6}$/i.test(srv.color) ? srv.color : '#7c6cff');
    btn.textContent = srv.icon || (srv.name[0] || 'F').toUpperCase();
    list.append(btn);
  });
}

function renderChatChannelSidebar() {
  const srv = getActiveFennecServer();
  if ($('#chatServerTitle')) $('#chatServerTitle').textContent = srv ? srv.name : 'Inicio';
  if ($('#chatServerSubline')) {
    $('#chatServerSubline').textContent = srv
      ? (srv.kind === 'cloud' ? `Servidor Cloud · Código ${srv.inviteCode || '—'}` : 'Servidor Local / LAN')
      : 'Salas públicas de Fennec';
  }
  if ($('#chatChannelCategory')) $('#chatChannelCategory').textContent = srv ? 'Canales de texto' : 'Salas públicas';
  if ($('#chatCustomRoomForm')) $('#chatCustomRoomForm').hidden = Boolean(srv);

  const list = $('#chatChannelList');
  if (list) {
    list.replaceChildren();
    const channels = getChannelsForActiveServer();
    channels.forEach(ch => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chat-channel-btn${fennecSupabaseState.activeRoom === ch.roomKey ? ' active' : ''}`;
      btn.dataset.chatRoom = ch.roomKey;
      const nameSpan = document.createElement('span');
      nameSpan.textContent = `#${ch.name}`;
      btn.append(nameSpan);
      if (ch.topic) {
        const sm = document.createElement('small');
        sm.textContent = ch.topic;
        btn.append(sm);
      }
      list.append(btn);
    });
  }

  // User panel at bottom of channel sidebar
  const me = getCurrentDevosIdentity();
  if ($('#chatUserPanelName')) $('#chatUserPanelName').textContent = me.name;
  if ($('#chatUserPanelStatus')) {
    $('#chatUserPanelStatus').textContent = me.authProvider === 'fennec'
      ? 'Cuenta Fennec'
      : (me.authProvider === 'auth0' ? 'Auth0 Verificado' : 'Invitado');
  }
  const avHost = $('#chatUserPanelAvatar');
  if (avHost) {
    const fresh = createDevosAvatarNode({
      name: me.name,
      avatarUrl: me.avatarUrl,
      avatarColor: me.avatarColor,
      sizeClass: 'chat-avatar-sm'
    });
    fresh.id = 'chatUserPanelAvatar';
    avHost.replaceWith(fresh);
  }

  // Server menu actions visibility
  const menu = $('#chatServerMenu');
  if (menu) {
    const canManage = !srv || srv.kind === 'local' || ['owner', 'admin'].includes(srv.role);
    const isOwner = Boolean(srv && (srv.kind === 'local' || srv.role === 'owner'));
    const chItem = menu.querySelector('[data-server-action="channel"]');
    const invItem = menu.querySelector('[data-server-action="invite"]');
    const leaveItem = menu.querySelector('[data-server-action="leave"]');
    const delItem = menu.querySelector('[data-server-action="delete"]');
    if (chItem) chItem.hidden = !canManage;
    if (invItem) invItem.hidden = !srv;
    if (leaveItem) leaveItem.hidden = !srv || isOwner;
    if (delItem) delItem.hidden = !isOwner;
  }
}

function renderChatMemberSidebar() {
  const list = $('#chatMemberList');
  const count = $('#chatMemberCount');
  if (!list) return;
  list.replaceChildren();
  const srv = getActiveFennecServer();
  let members = [];
  if (srv && srv.kind === 'cloud' && Array.isArray(srv.members) && srv.members.length) {
    members = srv.members;
  } else if (fennecSupabaseState.presenceUsers?.length) {
    members = fennecSupabaseState.presenceUsers.map(u => ({
      name: u.name || 'Devos',
      role: u.authProvider === 'auth0' ? 'Auth0' : 'En línea',
      avatarUrl: ''
    }));
  } else {
    const me = getCurrentDevosIdentity();
    members = [{ name: me.name, role: me.authProvider === 'guest' ? 'Invitado' : 'Tú', avatarUrl: me.avatarUrl }];
  }
  if (count) count.textContent = String(members.length);
  members.forEach(m => {
    const row = document.createElement('div');
    row.className = 'dc-member-row';
    const av = createDevosAvatarNode({ name: m.name, avatarUrl: m.avatarUrl, sizeClass: 'chat-avatar-sm' });
    const copy = document.createElement('div');
    copy.className = 'dc-member-copy';
    const b = document.createElement('b');
    b.textContent = m.name;
    const sm = document.createElement('small');
    sm.textContent = m.role === 'owner' ? 'Propietario' : (m.role === 'admin' ? 'Admin' : (m.role === 'member' ? 'Miembro' : m.role));
    copy.append(b, sm);
    row.append(av, copy);
    list.append(row);
  });
}

async function selectFennecServer(serverId) {
  fennecServersState.activeServerId = serverId || 'home';
  try { localStorage.setItem('fennecChatActiveServer', fennecServersState.activeServerId); } catch {}
  renderChatServerRail();
  renderChatChannelSidebar();
  renderChatMemberSidebar();
  const channels = getChannelsForActiveServer();
  if (channels.length && !channels.some(c => c.roomKey === fennecSupabaseState.activeRoom)) {
    await setFennecChatRoom(channels[0].roomKey);
  }
}

function encodeLocalServerInvite(srv) {
  const payload = {
    v: 1,
    name: srv.name,
    icon: srv.icon,
    color: srv.color,
    channels: (srv.channels || []).map(c => ({ name: c.name, topic: c.topic || '' }))
  };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return `FNL-${btoa(bin)}`;
}

function decodeLocalServerInvite(code) {
  const raw = String(code || '').trim();
  if (!raw.startsWith('FNL-')) return null;
  const bin = atob(raw.slice(4));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if (!data?.name) return null;
  return data;
}

async function setFennecChatRoom(rawRoom) {
  const cleanRoom = sanitizeChatRoomName(rawRoom);
  fennecSupabaseState.activeRoom = cleanRoom;
  try { localStorage.setItem('fennecChatActiveRoom', cleanRoom); } catch {}
  $$('#chatChannelList [data-chat-room]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.chatRoom === cleanRoom);
  });
  updateSupabaseChatStatusUI();
  renderActiveChatRoomMessages();
  if (fennecSupabaseState.connected && fennecSupabaseState.client) {
    await loadSupabaseRoomHistory(cleanRoom);
    await subscribeSupabaseRoomChannel(cleanRoom);
  }
}

function refreshFennecChatUI() {
  if ($('#chatSupabaseUrl') && document.activeElement !== $('#chatSupabaseUrl')) {
    $('#chatSupabaseUrl').value = fennecSupabaseState.url;
  }
  if ($('#chatSupabaseKey') && document.activeElement !== $('#chatSupabaseKey')) {
    $('#chatSupabaseKey').value = fennecSupabaseState.key;
  }
  if ($('#chatSupabaseUseAuth0')) {
    $('#chatSupabaseUseAuth0').checked = Boolean(fennecSupabaseState.useAuth0Jwt);
  }
  renderDevosAccountUI();
  renderChatAuthGate();
  renderChatServerRail();
  renderChatChannelSidebar();
  renderChatMemberSidebar();
  updateSupabaseChatStatusUI();
  renderSupabasePresenceList();
  renderChatAttachmentStrip();
  renderActiveChatRoomMessages();
}

function initFennecSupabaseChat() {
  // Transport tabs
  $$('.chat-transport-tab[data-chat-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchChatTransportTab(btn.dataset.chatTab));
  });

  // Channel switching
  $('#chatChannelList')?.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-chat-room]');
    if (btn) setFennecChatRoom(btn.dataset.chatRoom);
  });
  $('#chatCustomRoomForm')?.addEventListener('submit', ev => {
    ev.preventDefault();
    const input = $('#chatCustomRoomInput');
    const clean = sanitizeChatRoomName(input?.value);
    if (!clean) return;
    if (input) input.value = '';
    setFennecChatRoom(clean);
  });

  // Supabase connection & SQL export
  $('#chatSupabaseConnectBtn')?.addEventListener('click', () => connectSupabaseChat({ silent: false }));
  $('#chatSupabaseDisconnectBtn')?.addEventListener('click', () => disconnectSupabaseChat({ silent: false }));
  $('#chatCopySupabaseSqlBtn')?.addEventListener('click', () => {
    copyTextToClipboard(FENNEC_SUPABASE_SETUP_SQL, 'SQL de migración Supabase copiado.');
  });
  $('#chatSupabaseUseAuth0')?.addEventListener('change', ev => {
    fennecSupabaseState.useAuth0Jwt = Boolean(ev.target.checked);
    saveFennecSupabaseConfig();
    if (fennecSupabaseState.connected) connectSupabaseChat({ silent: true });
  });

  // Room toolbar actions
  $('#chatReloadHistoryBtn')?.addEventListener('click', () => {
    if (!fennecSupabaseState.connected) return toast('Conecta Supabase primero para cargar el historial.');
    loadSupabaseRoomHistory(fennecSupabaseState.activeRoom).then(() => toast('Historial actualizado.'));
  });
  $('#chatClearViewBtn')?.addEventListener('click', () => {
    fennecSupabaseState.messagesByRoom.set(fennecSupabaseState.activeRoom, []);
    renderActiveChatRoomMessages();
    toast(`Vista local de #${fennecSupabaseState.activeRoom} limpiada.`);
  });

  // Multimedia picker & Drag-and-drop
  $('#chatAttachBtn')?.addEventListener('click', () => $('#chatMediaInput')?.click());
  $('#chatMediaInput')?.addEventListener('change', ev => {
    queueChatMediaFiles(ev.target.files);
    ev.target.value = '';
  });

  const dropArea = $('#chatStageDropArea');
  const dropOverlay = $('#chatDropOverlay');
  let dragDepth = 0;
  dropArea?.addEventListener('dragenter', ev => {
    if (![...(ev.dataTransfer?.types || [])].includes('Files')) return;
    dragDepth++;
    if (dropOverlay) dropOverlay.hidden = false;
  });
  dropArea?.addEventListener('dragover', ev => {
    if (![...(ev.dataTransfer?.types || [])].includes('Files')) return;
    ev.preventDefault();
    if (dropOverlay) dropOverlay.hidden = false;
  });
  dropArea?.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0 && dropOverlay) dropOverlay.hidden = true;
  });
  dropArea?.addEventListener('drop', ev => {
    ev.preventDefault();
    dragDepth = 0;
    if (dropOverlay) dropOverlay.hidden = true;
    queueChatMediaFiles(ev.dataTransfer?.files || []);
  });

  // Server rail & Discord-style dialogs
  $('#chatServerRail')?.addEventListener('click', ev => {
    const btn = ev.target.closest('.dc-server-btn[data-server-id]');
    if (btn) selectFennecServer(btn.dataset.serverId);
  });
  $('#chatOpenConnectionBtn')?.addEventListener('click', () => openChromeDialog('#chatConnectionDialog'));
  $('#chatCreateServerBtn')?.addEventListener('click', () => {
    if ($('#chatServerFormMsg')) $('#chatServerFormMsg').textContent = '';
    openChromeDialog('#chatServerDialog');
  });
  $('#chatJoinServerBtn')?.addEventListener('click', () => {
    if ($('#chatJoinFormMsg')) $('#chatJoinFormMsg').textContent = '';
    openChromeDialog('#chatJoinDialog');
  });
  $('#chatAddChannelBtn')?.addEventListener('click', () => {
    if ($('#chatChannelFormMsg')) $('#chatChannelFormMsg').textContent = '';
    openChromeDialog('#chatChannelDialog');
  });

  // Server dropdown menu
  $('#chatServerMenuBtn')?.addEventListener('click', () => {
    const menu = $('#chatServerMenu');
    const btn = $('#chatServerMenuBtn');
    if (!menu || !btn) return;
    const next = menu.hidden;
    menu.hidden = !next;
    btn.setAttribute('aria-expanded', next ? 'true' : 'false');
  });
  $('#chatServerMenu')?.addEventListener('click', async ev => {
    const item = ev.target.closest('[data-server-action]');
    if (!item) return;
    $('#chatServerMenu').hidden = true;
    $('#chatServerMenuBtn')?.setAttribute('aria-expanded', 'false');
    const action = item.dataset.serverAction;
    const srv = getActiveFennecServer();
    if (action === 'connection') return openChromeDialog('#chatConnectionDialog');
    if (action === 'channel') return openChromeDialog('#chatChannelDialog');
    if (action === 'invite' && srv) {
      const code = srv.kind === 'cloud' ? (srv.inviteCode || '—') : encodeLocalServerInvite(srv);
      if ($('#chatInviteCodeValue')) $('#chatInviteCodeValue').textContent = code;
      return openChromeDialog('#chatInviteDialog');
    }
    if (action === 'leave' && srv && srv.kind === 'cloud' && fennecSupabaseState.client) {
      const uid = getCurrentDevosIdentity().id;
      await fennecSupabaseState.client.from('fennec_server_members').delete().eq('server_id', srv.id).eq('user_id', uid);
      await loadFennecCloudServers();
      await selectFennecServer('home');
      toast(`Has salido de ${srv.name}.`);
    }
    if (action === 'delete' && srv) {
      if (srv.kind === 'local') {
        fennecServersState.localServers = fennecServersState.localServers.filter(s => s.id !== srv.id);
        saveLocalFennecServers();
      } else if (fennecSupabaseState.client) {
        await fennecSupabaseState.client.from('fennec_servers').delete().eq('id', srv.id);
        await loadFennecCloudServers();
      }
      await selectFennecServer('home');
      toast(`Servidor "${srv.name}" eliminado.`);
    }
  });
  $('#chatInviteCopyBtn')?.addEventListener('click', () => {
    const code = $('#chatInviteCodeValue')?.textContent?.trim();
    if (code) copyTextToClipboard(code, 'Código de invitación copiado.');
  });

  // Server creation preview & submit
  let selectedServerEmoji = '🦊';
  const updateServerPreview = () => {
    const iconEl = $('#chatServerPreviewIcon');
    const nameEl = $('#chatServerPreviewName');
    const color = $('#chatServerColorInput')?.value || '#7c6cff';
    if (iconEl) {
      iconEl.textContent = selectedServerEmoji;
      iconEl.style.background = color;
    }
    if (nameEl) nameEl.textContent = $('#chatServerNameInput')?.value?.trim() || 'Mi servidor';
  };
  $('#chatServerNameInput')?.addEventListener('input', updateServerPreview);
  $('#chatServerColorInput')?.addEventListener('input', updateServerPreview);
  $$('.dc-emoji-choice[data-server-emoji]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedServerEmoji = btn.dataset.serverEmoji || '🦊';
      updateServerPreview();
    });
  });

  $('#chatServerForm')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const name = $('#chatServerNameInput')?.value?.trim().slice(0, 48);
    const color = $('#chatServerColorInput')?.value || '#7c6cff';
    const kind = document.querySelector('input[name="chatServerKind"]:checked')?.value || 'local';
    const msgEl = $('#chatServerFormMsg');
    if (!name) return;

    if (kind === 'cloud') {
      const uid = fennecCloudAuth.user?.id || (devosAuthState.isAuthenticated ? devosAuthState.user?.sub : '');
      if (!fennecSupabaseState.client || !uid) {
        if (msgEl) msgEl.textContent = 'Para servidores en la nube inicia sesión en Supabase (o elige Local / LAN).';
        return;
      }
      try {
        const me = getCurrentDevosIdentity();
        const { data, error } = await fennecSupabaseState.client.rpc('fennec_create_server', {
          p_name: name,
          p_icon: selectedServerEmoji,
          p_color: color,
          p_display_name: me.name,
          p_avatar: isSafeChatMediaUrl(me.avatarUrl, 'image') ? me.avatarUrl : null
        });
        if (error) throw error;
        await loadFennecCloudServers();
        $('#chatServerDialog')?.close();
        $('#chatServerForm').reset();
        if (data?.id) await selectFennecServer(data.id);
        toast(`Servidor "${name}" creado en la nube.`);
      } catch (err) {
        if (msgEl) msgEl.textContent = err?.message || 'No se pudo crear el servidor en Supabase.';
      }
      return;
    }

    const id = `loc-${crypto.randomUUID().slice(0, 8)}`;
    const newSrv = {
      id,
      name,
      icon: selectedServerEmoji,
      color,
      kind: 'local',
      channels: [
        { id: 'general', name: 'general', topic: 'Canal principal', roomKey: `srv-${id}-general` },
        { id: 'multimedia', name: 'multimedia', topic: 'Fotos y vídeos', roomKey: `srv-${id}-multimedia` }
      ],
      members: []
    };
    fennecServersState.localServers.push(newSrv);
    saveLocalFennecServers();
    $('#chatServerDialog')?.close();
    $('#chatServerForm').reset();
    await selectFennecServer(id);
    toast(`Servidor local "${name}" creado.`);
  });

  // Join server by invite code
  $('#chatJoinForm')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const code = $('#chatJoinCodeInput')?.value?.trim();
    const msgEl = $('#chatJoinFormMsg');
    if (!code) return;
    if (code.startsWith('FNL-')) {
      try {
        const decoded = decodeLocalServerInvite(code);
        if (!decoded) throw new Error('Código local no válido.');
        const id = `loc-${crypto.randomUUID().slice(0, 8)}`;
        const newSrv = {
          id,
          name: String(decoded.name).slice(0, 48),
          icon: String(decoded.icon || '🦊').slice(0, 8),
          color: /^#[0-9a-f]{6}$/i.test(decoded.color) ? decoded.color : '#7c6cff',
          kind: 'local',
          channels: (decoded.channels || [{ name: 'general', topic: '' }]).map(c => {
            const cn = sanitizeChatRoomName(c.name);
            return { id: cn, name: cn, topic: String(c.topic || ''), roomKey: `srv-${id}-${cn}` };
          }),
          members: []
        };
        fennecServersState.localServers.push(newSrv);
        saveLocalFennecServers();
        $('#chatJoinDialog')?.close();
        $('#chatJoinForm').reset();
        await selectFennecServer(id);
        toast(`Te has unido a "${newSrv.name}".`);
      } catch (err) {
        if (msgEl) msgEl.textContent = err?.message || 'Código local inválido.';
      }
      return;
    }
    if (!fennecSupabaseState.client) {
      if (msgEl) msgEl.textContent = 'Conecta Supabase e inicia sesión para unirte a un servidor en la nube.';
      return;
    }
    try {
      const me = getCurrentDevosIdentity();
      const { data, error } = await fennecSupabaseState.client.rpc('fennec_join_server', {
        p_code: code,
        p_display_name: me.name,
        p_avatar: isSafeChatMediaUrl(me.avatarUrl, 'image') ? me.avatarUrl : null
      });
      if (error) throw error;
      await loadFennecCloudServers();
      $('#chatJoinDialog')?.close();
      $('#chatJoinForm').reset();
      if (data?.id) await selectFennecServer(data.id);
      toast(`Te has unido a "${data?.name || 'servidor'}".`);
    } catch (err) {
      if (msgEl) msgEl.textContent = err?.message || 'No se pudo unir con ese código.';
    }
  });

  // Create channel
  $('#chatChannelForm')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const rawName = $('#chatChannelNameInput')?.value;
    const topic = String($('#chatChannelTopicInput')?.value || '').trim().slice(0, 120);
    const cleanName = sanitizeChatRoomName(rawName).slice(0, 32);
    const msgEl = $('#chatChannelFormMsg');
    if (!cleanName) return;
    const srv = getActiveFennecServer();
    if (!srv) {
      if (!fennecServersState.customHomeRooms.includes(cleanName) && !FENNEC_HOME_ROOMS.some(r => r.roomKey === cleanName)) {
        fennecServersState.customHomeRooms.push(cleanName);
        saveCustomHomeRooms();
      }
      $('#chatChannelDialog')?.close();
      $('#chatChannelForm').reset();
      renderChatChannelSidebar();
      await setFennecChatRoom(cleanName);
      return;
    }
    if (srv.kind === 'local') {
      if (!srv.channels.some(c => c.name === cleanName)) {
        srv.channels.push({ id: cleanName, name: cleanName, topic, roomKey: `srv-${srv.id}-${cleanName}` });
        saveLocalFennecServers();
      }
      $('#chatChannelDialog')?.close();
      $('#chatChannelForm').reset();
      renderChatChannelSidebar();
      await setFennecChatRoom(`srv-${srv.id}-${cleanName}`);
      return;
    }
    if (!fennecSupabaseState.client) {
      if (msgEl) msgEl.textContent = 'Supabase no conectado.';
      return;
    }
    try {
      const uid = getCurrentDevosIdentity().id;
      const { data, error } = await fennecSupabaseState.client
        .from('fennec_channels')
        .insert({ server_id: srv.id, name: cleanName, topic, position: srv.channels.length, created_by: uid })
        .select('*')
        .single();
      if (error) throw error;
      await loadFennecCloudServers();
      $('#chatChannelDialog')?.close();
      $('#chatChannelForm').reset();
      if (data?.id) await setFennecChatRoom(`ch-${data.id}`);
      toast(`Canal #${cleanName} creado.`);
    } catch (err) {
      if (msgEl) msgEl.textContent = err?.message || 'No se pudo crear el canal.';
    }
  });

  // Easy Login Gate (#chatAuthGate)
  let authGateMode = 'login';
  $$('.chat-auth-tabs [data-auth-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      authGateMode = btn.dataset.authMode === 'signup' ? 'signup' : 'login';
      $$('.chat-auth-tabs [data-auth-mode]').forEach(b => {
        const active = b.dataset.authMode === authGateMode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if ($('#chatAuthNameRow')) $('#chatAuthNameRow').hidden = authGateMode !== 'signup';
      if ($('#chatAuthSubmit')) $('#chatAuthSubmit').textContent = authGateMode === 'signup' ? 'Crear cuenta' : 'Entrar';
      if ($('#chatAuthMessage')) $('#chatAuthMessage').textContent = '';
    });
  });

  $('#chatAuthGuestBtn')?.addEventListener('click', () => {
    fennecCloudAuth.localGuest = true;
    try { localStorage.setItem('fennecChatLocalGuest', '1'); } catch {}
    renderChatAuthGate();
    renderDevosAccountUI();
    renderChatChannelSidebar();
    renderChatMemberSidebar();
  });
  $('#chatAuthAuth0Btn')?.addEventListener('click', () => {
    fennecCloudAuth.preferAuth0 = true;
    triggerDevosAuthFlow({ signup: false });
  });
  $('#chatAuthSupaSave')?.addEventListener('click', async () => {
    if ($('#chatSupabaseUrl')) $('#chatSupabaseUrl').value = $('#chatAuthSupaUrl')?.value || '';
    if ($('#chatSupabaseKey')) $('#chatSupabaseKey').value = $('#chatAuthSupaKey')?.value || '';
    const ok = await connectSupabaseChat({ silent: false });
    if (ok && $('#chatAuthMessage')) $('#chatAuthMessage').textContent = 'Servidor conectado. Ya puedes entrar con tu correo o crear cuenta.';
  });
  $('#chatAuthForm')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const msgEl = $('#chatAuthMessage');
    if (!fennecSupabaseState.client) {
      if (msgEl) msgEl.textContent = 'Primero configura tu servidor Supabase abajo, o pulsa «Entrar como invitado».';
      if ($('#chatAuthServerDetails')) $('#chatAuthServerDetails').open = true;
      return;
    }
    const email = $('#chatAuthEmail')?.value?.trim();
    const password = $('#chatAuthPassword')?.value || '';
    const displayName = $('#chatAuthName')?.value?.trim().slice(0, 32);
    if (!email || password.length < 6) return;
    if (msgEl) msgEl.textContent = authGateMode === 'signup' ? 'Creando cuenta…' : 'Iniciando sesión…';
    try {
      const res = authGateMode === 'signup'
        ? await fennecSupabaseState.client.auth.signUp({ email, password, options: { data: { display_name: displayName || email.split('@')[0] } } })
        : await fennecSupabaseState.client.auth.signInWithPassword({ email, password });
      if (res.error) throw res.error;
      if (!res.data?.session) {
        if (msgEl) msgEl.textContent = 'Cuenta creada. Revisa tu correo para confirmarla y luego inicia sesión.';
        return;
      }
      fennecCloudAuth.session = res.data.session;
      fennecCloudAuth.user = res.data.user;
      fennecCloudAuth.localGuest = false;
      try { localStorage.removeItem('fennecChatLocalGuest'); } catch {}
      await loadFennecCloudServers();
      refreshFennecChatUI();
      toast('Sesión iniciada.');
    } catch (err) {
      if (msgEl) msgEl.textContent = err?.message || 'Error de autenticación.';
    }
  });
  $('#chatLogoutBtn')?.addEventListener('click', async () => {
    if (fennecSupabaseState.client?.auth) {
      try { await fennecSupabaseState.client.auth.signOut(); } catch {}
    }
    fennecCloudAuth.user = null;
    fennecCloudAuth.session = null;
    fennecCloudAuth.localGuest = false;
    try { localStorage.removeItem('fennecChatLocalGuest'); } catch {}
    fennecServersState.cloudServers = [];
    await selectFennecServer('home');
    renderChatAuthGate();
    renderDevosAccountUI();
  });

  switchChatTransportTab('supabase');
  refreshFennecChatUI();
  if (fennecSupabaseState.url && fennecSupabaseState.key) {
    connectSupabaseChat({ silent: true }).catch(() => {});
  }
}

/* ============================================================================
 * fendev://aircast · Duplicación de pantalla AirPlay a Apple TV + Código PIN
 * ============================================================================ */

const AIRPLAY_SRP3072_N_HEX =
  'FFFFFFFFFFFFFFFFC90FDAA22168C234C4C6628B80DC1CD129024E088A67CC74020BBEA63B139B22514A08798E3404DD' +
  'EF9519B3CD3A431B302B0A6DF25F14374FE1356D6D51C245E485B576625E7EC6F44C42E9A637ED6B0BFF5CB6F406B7ED' +
  'EE386BFB5A899FA5AE9F24117C4B1FE649286651ECE45B3DC2007CB8A163BF0598DA48361C55D39A69163FA8FD24CF5F' +
  '83655D23DCA3AD961C62F356208552BB9ED529077096966D670C354E4ABC9804F1746C08CA18217C32905E462E36CE3B' +
  'E39E772C180E86039B2783A2EC07A28FB5C55DF06F4C52C9DE2BCBF6955817183995497CEA956AE515D2261898FA0510' +
  '15728E5A8AAAC42DAD33170D04507A33A85521ABDF1CBA64ECFB850458DBEF0A8AEA71575D060C7DB3970F85A6E1E4C7' +
  'ABF5AE8CDB0933D71E8C94E04A25619DCEE3D2261AD2EE6BF12FFA06D98A0864D87602733EC86A64521F2B18177B200C' +
  'BBE117577A615D6C770988C0BAD946E208E24FA074E5AB3143DB5BFCE0FD108E4B82D120A93AD2CAFFFFFFFFFFFFFFFF';

const AIRPLAY_SRP2048_N_HEX =
  'AC6BDB41324A9A9BF166DE5E1389582FAF72B6651987EE07FC3192943DB56050A37329CBB4A099ED8193E0757767A13D' +
  'D52312AB4B03310DCD7F48A9DA04FD50E8083969EDB767B0CF6095179A163AB3661A05FBD5FAAAE82918A9962F0B93B8' +
  '55F97993EC975EEAA80D740ADBF4FF747359D041D5C33EA71D281E446B14773BCA97B43A23FB801676BD207A436C6481' +
  'F1D2B9078717461A5B9D32E688F87748544523B524B0D57D5EA77A2775D2ECFA032CFBDBF52FB3786160279004E57AE6' +
  'AF874E7303CE53299CCC041C7BC308D82A5698F3A8D0C38271AE35F8E9DBFBB694B5C803D89F7AE435DE236D525F5475' +
  '9B65E372FCD68EF20FA7111F9E4AFF73';

function acConcatBytes(...arrays) {
  let total = 0;
  for (const a of arrays) total += a.byteLength;
  const out = new Uint8Array(total);
  let off = 0;
  for (const a of arrays) {
    out.set(a instanceof Uint8Array ? a : new Uint8Array(a), off);
    off += a.byteLength;
  }
  return out;
}

function acHexToBytes(hex) {
  const clean = hex.replace(/[^0-9a-f]/gi, '');
  const out = new Uint8Array(clean.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function acBytesToHex(bytes) {
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function acBytesToBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function acBase64ToBytes(b64) {
  const bin = atob(b64.replace(/\s+/g, ''));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function acBytesToBigIntBE(bytes) {
  let res = 0n;
  for (let i = 0; i < bytes.length; i++) res = (res << 8n) | BigInt(bytes[i]);
  return res;
}

function acBigIntToBytesBE(num, length) {
  const out = new Uint8Array(length);
  let v = num < 0n ? 0n : num;
  for (let i = length - 1; i >= 0; i--) {
    out[i] = Number(v & 0xffn);
    v >>= 8n;
  }
  return out;
}

function acModPow(base, exp, mod) {
  let result = 1n;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) result = (result * b) % mod;
    e >>= 1n;
    b = (b * b) % mod;
  }
  return result;
}

/* RFC 8439 ChaCha20-Poly1305 AEAD (Pure JS for HAP AirPlay 2 Pairing & Control) */
function acRotl32(v, c) {
  return ((v << c) | (v >>> (32 - c))) >>> 0;
}

function acChacha20Block(key32, counter, nonce12) {
  const st = new Uint32Array(16);
  const dvK = new DataView(key32.buffer, key32.byteOffset, 32);
  const dvN = new DataView(nonce12.buffer, nonce12.byteOffset, 12);
  st[0] = 0x61707865; st[1] = 0x3320646e; st[2] = 0x79622d32; st[3] = 0x6b206574;
  for (let i = 0; i < 8; i++) st[4 + i] = dvK.getUint32(i * 4, true);
  st[12] = counter >>> 0;
  st[13] = dvN.getUint32(0, true);
  st[14] = dvN.getUint32(4, true);
  st[15] = dvN.getUint32(8, true);
  const ws = new Uint32Array(st);
  const qr = (a, b, c, d) => {
    ws[a] = (ws[a] + ws[b]) >>> 0; ws[d] = acRotl32(ws[d] ^ ws[a], 16);
    ws[c] = (ws[c] + ws[d]) >>> 0; ws[b] = acRotl32(ws[b] ^ ws[c], 12);
    ws[a] = (ws[a] + ws[b]) >>> 0; ws[d] = acRotl32(ws[d] ^ ws[a], 8);
    ws[c] = (ws[c] + ws[d]) >>> 0; ws[b] = acRotl32(ws[b] ^ ws[c], 7);
  };
  for (let i = 0; i < 10; i++) {
    qr(0, 4, 8, 12); qr(1, 5, 9, 13); qr(2, 6, 10, 14); qr(3, 7, 11, 15);
    qr(0, 5, 10, 15); qr(1, 6, 11, 12); qr(2, 7, 8, 13); qr(3, 4, 9, 14);
  }
  const out = new Uint8Array(64);
  const dvO = new DataView(out.buffer);
  for (let i = 0; i < 16; i++) dvO.setUint32(i * 4, (ws[i] + st[i]) >>> 0, true);
  return out;
}

function acChacha20Xor(key32, counter, nonce12, input) {
  const out = new Uint8Array(input.length);
  for (let pos = 0, blk = counter; pos < input.length; pos += 64, blk++) {
    const ks = acChacha20Block(key32, blk, nonce12);
    const take = Math.min(64, input.length - pos);
    for (let i = 0; i < take; i++) out[pos + i] = input[pos + i] ^ ks[i];
  }
  return out;
}

function acBytesToBigIntLE(bytes) {
  let v = 0n;
  for (let i = bytes.length - 1; i >= 0; i--) v = (v << 8n) | BigInt(bytes[i]);
  return v;
}

function acPoly1305Mac(msg, key32) {
  const rBytes = new Uint8Array(key32.subarray(0, 16));
  rBytes[3] &= 15; rBytes[7] &= 15; rBytes[11] &= 15; rBytes[15] &= 15;
  rBytes[4] &= 252; rBytes[8] &= 252; rBytes[12] &= 252;
  const r = acBytesToBigIntLE(rBytes);
  const s = acBytesToBigIntLE(key32.subarray(16, 32));
  const p = (1n << 130n) - 5n;
  let acc = 0n;
  for (let i = 0; i < msg.length; i += 16) {
    const chunk = msg.subarray(i, Math.min(i + 16, msg.length));
    const n = acBytesToBigIntLE(chunk) | (1n << BigInt(chunk.length * 8));
    acc = ((acc + n) * r) % p;
  }
  acc = (acc + s) & ((1n << 128n) - 1n);
  const tag = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    tag[i] = Number(acc & 0xffn);
    acc >>= 8n;
  }
  return tag;
}

function acBuildPoly1305Input(aad, ciphertext) {
  const pad16 = len => (len % 16 === 0 ? 0 : 16 - (len % 16));
  const lens = new Uint8Array(16);
  const dv = new DataView(lens.buffer);
  dv.setBigUint64(0, BigInt(aad.length), true);
  dv.setBigUint64(8, BigInt(ciphertext.length), true);
  return acConcatBytes(aad, new Uint8Array(pad16(aad.length)), ciphertext, new Uint8Array(pad16(ciphertext.length)), lens);
}

function acChacha20Poly1305Encrypt(key32, nonce12, plaintext, aad = new Uint8Array(0)) {
  const otk = acChacha20Block(key32, 0, nonce12).subarray(0, 32);
  const ct = acChacha20Xor(key32, 1, nonce12, plaintext);
  const tag = acPoly1305Mac(acBuildPoly1305Input(aad, ct), otk);
  return acConcatBytes(ct, tag);
}

function acChacha20Poly1305Decrypt(key32, nonce12, ctWithTag, aad = new Uint8Array(0)) {
  if (ctWithTag.length < 16) throw new Error('Trama cifrada demasiado corta.');
  const ct = ctWithTag.subarray(0, ctWithTag.length - 16);
  const gotTag = ctWithTag.subarray(ctWithTag.length - 16);
  const otk = acChacha20Block(key32, 0, nonce12).subarray(0, 32);
  const expTag = acPoly1305Mac(acBuildPoly1305Input(aad, ct), otk);
  let diff = 0;
  for (let i = 0; i < 16; i++) diff |= gotTag[i] ^ expTag[i];
  if (diff !== 0) throw new Error('Error de autenticación Poly1305 (PIN o clave inválida).');
  return acChacha20Xor(key32, 1, nonce12, ct);
}

function acMakeHapNonce(prefix4Ascii, counterBigInt = 0n) {
  const n = new Uint8Array(12);
  if (typeof prefix4Ascii === 'string') {
    const b = new TextEncoder().encode(prefix4Ascii);
    n.set(b.subarray(0, Math.min(8, b.length)), 4);
  } else {
    const dv = new DataView(n.buffer);
    dv.setBigUint64(4, BigInt(counterBigInt), true);
  }
  return n;
}

/* RFC 1321 MD5 for AirPlay 1 HTTP Digest Authentication */
function acMd5Hex(str) {
  const msg = new TextEncoder().encode(str);
  const bitLen = msg.length * 8;
  const padLen = (((msg.length + 8) >>> 6) + 1) << 6;
  const buf = new Uint8Array(padLen);
  buf.set(msg);
  buf[msg.length] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(padLen - 8, bitLen >>> 0, true);
  dv.setUint32(padLen - 4, Math.floor(bitLen / 0x100000000) >>> 0, true);
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
  const S = [
    7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,
    5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
    4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,
    6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21
  ];
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  for (let off = 0; off < padLen; off += 64) {
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      const tmp = D;
      D = C; C = B;
      const sum = (A + F + K[i] + dv.getUint32(off + g * 4, true)) >>> 0;
      B = (B + acRotl32(sum, S[i])) >>> 0;
      A = tmp;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  const out = new Uint8Array(16);
  const odv = new DataView(out.buffer);
  odv.setUint32(0, a0, true); odv.setUint32(4, b0, true); odv.setUint32(8, c0, true); odv.setUint32(12, d0, true);
  return acBytesToHex(out);
}

/* HomeKit HAP TLV8 Encoder / Decoder */
function acTlv8Encode(pairs) {
  const chunks = [];
  for (const [tag, rawVal] of pairs) {
    const val = rawVal instanceof Uint8Array ? rawVal : (typeof rawVal === 'number' ? new Uint8Array([rawVal]) : new TextEncoder().encode(String(rawVal)));
    if (val.length === 0) {
      chunks.push(new Uint8Array([tag, 0]));
      continue;
    }
    for (let pos = 0; pos < val.length; pos += 255) {
      const slice = val.subarray(pos, Math.min(pos + 255, val.length));
      const c = new Uint8Array(2 + slice.length);
      c[0] = tag; c[1] = slice.length; c.set(slice, 2);
      chunks.push(c);
    }
  }
  return acConcatBytes(...chunks);
}

function acTlv8Decode(bytes) {
  const map = new Map();
  let i = 0;
  while (i + 2 <= bytes.length) {
    const tag = bytes[i];
    const len = bytes[i + 1];
    const slice = bytes.subarray(i + 2, Math.min(i + 2 + len, bytes.length));
    i += 2 + len;
    map.set(tag, map.has(tag) ? acConcatBytes(map.get(tag), slice) : slice);
  }
  return map;
}

/* Minimal Binary Plist (bplist00) & XML Plist Codec for AirPlay /info & /pair-setup-pin */
function acEncodeBplistDict(obj) {
  const keys = Object.keys(obj);
  const objects = [];
  const encodeItem = val => {
    if (val instanceof Uint8Array) {
      if (val.length < 15) return acConcatBytes(new Uint8Array([0x40 | val.length]), val);
      if (val.length <= 255) return acConcatBytes(new Uint8Array([0x4f, 0x10, val.length]), val);
      const hi = (val.length >> 8) & 0xff, lo = val.length & 0xff;
      return acConcatBytes(new Uint8Array([0x4f, 0x11, hi, lo]), val);
    }
    const strBytes = new TextEncoder().encode(String(val));
    if (strBytes.length < 15) return acConcatBytes(new Uint8Array([0x50 | strBytes.length]), strBytes);
    return acConcatBytes(new Uint8Array([0x5f, 0x10, strBytes.length]), strBytes);
  };
  const keyRefs = [], valRefs = [];
  keys.forEach((k, idx) => { keyRefs.push(1 + idx); valRefs.push(1 + keys.length + idx); });
  const dictHeader = keys.length < 15
    ? new Uint8Array([0xd0 | keys.length, ...keyRefs, ...valRefs])
    : new Uint8Array([0xdf, 0x10, keys.length, ...keyRefs, ...valRefs]);
  objects.push(dictHeader);
  keys.forEach(k => objects.push(encodeItem(k)));
  keys.forEach(k => objects.push(encodeItem(obj[k])));

  const header = new TextEncoder().encode('bplist00');
  const offsets = [];
  let pos = 8;
  for (const o of objects) { offsets.push(pos); pos += o.length; }
  const offsetTableStart = pos;
  const offTable = new Uint8Array(offsets.length * 2);
  offsets.forEach((off, idx) => { offTable[idx * 2] = (off >> 8) & 0xff; offTable[idx * 2 + 1] = off & 0xff; });
  const trailer = new Uint8Array(32);
  trailer[6] = 2; trailer[7] = 1;
  const tdv = new DataView(trailer.buffer);
  tdv.setBigUint64(8, BigInt(objects.length), false);
  tdv.setBigUint64(16, 0n, false);
  tdv.setBigUint64(24, BigInt(offsetTableStart), false);
  return acConcatBytes(header, ...objects, offTable, trailer);
}

function acParseBplist(bytes) {
  if (bytes.length < 40) return null;
  const magic = new TextDecoder().decode(bytes.subarray(0, 8));
  if (!magic.startsWith('bplist0')) return null;
  const tr = bytes.subarray(bytes.length - 32);
  const offsetSize = tr[6];
  const refSize = tr[7];
  const dv = new DataView(tr.buffer, tr.byteOffset, 32);
  const numObjects = Number(dv.getBigUint64(8, false));
  const topObj = Number(dv.getBigUint64(16, false));
  const offTableOffset = Number(dv.getBigUint64(24, false));
  if (!offsetSize || !refSize || offTableOffset >= bytes.length - 32) return null;

  const readUInt = (start, n) => {
    let v = 0;
    for (let i = 0; i < n; i++) v = v * 256 + bytes[start + i];
    return v;
  };
  const offsets = [];
  for (let i = 0; i < numObjects; i++) offsets.push(readUInt(offTableOffset + i * offsetSize, offsetSize));

  const readLen = (p, lowNibble) => {
    if (lowNibble !== 0x0f) return { len: lowNibble, next: p };
    const intByte = bytes[p];
    const sz = 1 << (intByte & 0x0f);
    return { len: readUInt(p + 1, sz), next: p + 1 + sz };
  };

  const decodeAt = (idx, depth = 0) => {
    if (depth > 12 || idx < 0 || idx >= offsets.length) return null;
    const p = offsets[idx];
    const marker = bytes[p];
    const hi = marker & 0xf0, lo = marker & 0x0f;
    if (marker === 0x08) return false;
    if (marker === 0x09) return true;
    if (hi === 0x10) {
      const sz = 1 << lo;
      let big = 0n;
      for (let i = 0; i < sz; i++) big = (big << 8n) | BigInt(bytes[p + 1 + i]);
      return sz <= 6 ? Number(big) : `0x${big.toString(16)}`;
    }
    if (hi === 0x40) {
      const { len, next } = readLen(p + 1, lo);
      return bytes.slice(next, next + len);
    }
    if (hi === 0x50) {
      const { len, next } = readLen(p + 1, lo);
      return new TextDecoder().decode(bytes.subarray(next, next + len));
    }
    if (hi === 0x60) {
      const { len, next } = readLen(p + 1, lo);
      let s = '';
      for (let i = 0; i < len; i++) s += String.fromCharCode((bytes[next + i * 2] << 8) | bytes[next + i * 2 + 1]);
      return s;
    }
    if (hi === 0xa0) {
      const { len, next } = readLen(p + 1, lo);
      const arr = [];
      for (let i = 0; i < len; i++) arr.push(decodeAt(readUInt(next + i * refSize, refSize), depth + 1));
      return arr;
    }
    if (hi === 0xd0) {
      const { len, next } = readLen(p + 1, lo);
      const dict = {};
      for (let i = 0; i < len; i++) {
        const kRef = readUInt(next + i * refSize, refSize);
        const vRef = readUInt(next + (len + i) * refSize, refSize);
        const k = decodeAt(kRef, depth + 1);
        if (k != null) dict[String(k)] = decodeAt(vRef, depth + 1);
      }
      return dict;
    }
    return null;
  };
  return decodeAt(topObj);
}

function acParseAnyPlist(bytes) {
  if (!bytes || !bytes.length) return {};
  const bplist = acParseBplist(bytes);
  if (bplist && typeof bplist === 'object') return bplist;
  const txt = new TextDecoder().decode(bytes);
  const out = {};
  const re = /<key>([^<]+)<\/key>\s*<(string|integer|data|true|false)>?([^<]*)/gi;
  let m;
  while ((m = re.exec(txt)) !== null) {
    const k = m[1].trim(), kind = m[2].toLowerCase(), raw = (m[3] || '').trim();
    if (kind === 'true') out[k] = true;
    else if (kind === 'false') out[k] = false;
    else if (kind === 'integer') out[k] = Number(raw);
    else if (kind === 'data') { try { out[k] = acBase64ToBytes(raw); } catch { out[k] = raw; } }
    else out[k] = raw;
  }
  return out;
}

/* mDNS / Bonjour (_airplay._tcp.local) Query Builder & Response Parser */
function acEncodeDnsName(name) {
  const parts = name.split('.').filter(Boolean);
  const bytes = [];
  for (const p of parts) {
    const b = new TextEncoder().encode(p);
    bytes.push(b.length, ...b);
  }
  bytes.push(0);
  return new Uint8Array(bytes);
}

function acBuildMdnsAirplayQuery() {
  const header = new Uint8Array([0x00, 0x00, 0x00, 0x00, 0x00, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00]);
  const q1 = acConcatBytes(acEncodeDnsName('_airplay._tcp.local'), new Uint8Array([0x00, 0x0c, 0x80, 0x01]));
  const q2 = acConcatBytes(acEncodeDnsName('_raop._tcp.local'), new Uint8Array([0x00, 0x0c, 0x00, 0x01]));
  return acConcatBytes(header, q1, q2);
}

function acReadDnsName(buf, startOffset) {
  const labels = [];
  let off = startOffset;
  let jumped = false;
  let nextOff = startOffset;
  let guard = 0;
  while (off < buf.length && guard++ < 48) {
    const len = buf[off];
    if (len === 0) {
      if (!jumped) nextOff = off + 1;
      break;
    }
    if ((len & 0xc0) === 0xc0) {
      if (off + 1 >= buf.length) break;
      const ptr = ((len & 0x3f) << 8) | buf[off + 1];
      if (!jumped) nextOff = off + 2;
      jumped = true;
      off = ptr;
      continue;
    }
    const end = Math.min(buf.length, off + 1 + len);
    labels.push(new TextDecoder().decode(buf.subarray(off + 1, end)));
    off = end;
  }
  return { name: labels.join('.'), nextOffset: jumped ? nextOff : Math.max(nextOff, off + 1) };
}

function acParseMdnsPacket(buf, senderIp = '') {
  if (!buf || buf.length < 12) return null;
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const qd = dv.getUint16(4, false);
  const an = dv.getUint16(6, false) + dv.getUint16(8, false) + dv.getUint16(10, false);
  if (an === 0) return null;
  let off = 12;
  for (let i = 0; i < qd && off < buf.length; i++) {
    off = acReadDnsName(buf, off).nextOffset + 4;
  }
  const found = { instance: '', host: '', port: 7000, ip: senderIp.replace(/^::ffff:/i, ''), txt: {} };
  let isAirplay = false;
  for (let i = 0; i < an && off + 10 <= buf.length; i++) {
    const nm = acReadDnsName(buf, off);
    off = nm.nextOffset;
    if (off + 10 > buf.length) break;
    const rtype = dv.getUint16(off, false);
    const rdlen = dv.getUint16(off + 8, false);
    const rdataStart = off + 10;
    off = rdataStart + rdlen;
    if (off > buf.length) break;
    if (rtype === 12) {
      const target = acReadDnsName(buf, rdataStart).name;
      if (nm.name.includes('_airplay._tcp') || nm.name.includes('_raop._tcp')) {
        isAirplay = true;
        found.instance = target.replace(/\._(airplay|raop)\._tcp\.local$/i, '').replace(/^([0-9A-F]{12})@/i, '');
      }
    } else if (rtype === 33 && rdlen >= 6) {
      if (nm.name.includes('_airplay._tcp') || nm.name.includes('_raop._tcp')) isAirplay = true;
      found.port = dv.getUint16(rdataStart + 4, false) || 7000;
      found.host = acReadDnsName(buf, rdataStart + 6).name;
      if (!found.instance && nm.name.includes('._airplay')) {
        found.instance = nm.name.replace(/\._airplay\._tcp\.local$/i, '');
      }
    } else if (rtype === 16) {
      let p = rdataStart;
      while (p < rdataStart + rdlen) {
        const tl = buf[p++];
        if (tl <= 0 || p + tl > rdataStart + rdlen) break;
        const kv = new TextDecoder().decode(buf.subarray(p, p + tl));
        p += tl;
        const eq = kv.indexOf('=');
        if (eq > 0) found.txt[kv.slice(0, eq).toLowerCase()] = kv.slice(eq + 1);
      }
      if (found.txt.model || found.txt.deviceid || found.txt.features) isAirplay = true;
    } else if (rtype === 1 && rdlen === 4) {
      found.ip = `${buf[rdataStart]}.${buf[rdataStart + 1]}.${buf[rdataStart + 2]}.${buf[rdataStart + 3]}`;
    }
  }
  return isAirplay && found.ip ? found : null;
}

/* HKDF-SHA-512 & SHA helpers via WebCrypto */
async function acSha512(data) {
  return new Uint8Array(await crypto.subtle.digest('SHA-512', data));
}
async function acSha1(data) {
  return new Uint8Array(await crypto.subtle.digest('SHA-1', data));
}
async function acHkdfSha512(ikm, saltStr, infoStr, length = 32) {
  const baseKey = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({
    name: 'HKDF',
    hash: 'SHA-512',
    salt: new TextEncoder().encode(saltStr),
    info: new TextEncoder().encode(infoStr)
  }, baseKey, length * 8);
  return new Uint8Array(bits);
}

/* Persistent Client Ed25519 Identity & Stored Apple TV Pairings */
async function getAirCastClientIdentity() {
  const saved = readSaved('fennecAirCastClientIdentity', null);
  if (saved?.pairingId && saved?.mac && saved?.pubHex && saved?.pkcs8Hex) {
    try {
      const privKey = await crypto.subtle.importKey('pkcs8', acHexToBytes(saved.pkcs8Hex), { name: 'Ed25519' }, true, ['sign']);
      return { pairingId: saved.pairingId, mac: saved.mac, pubBytes: acHexToBytes(saved.pubHex), privKey };
    } catch {}
  }
  const kp = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
  const pubBytes = new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey));
  const pkcs8Bytes = new Uint8Array(await crypto.subtle.exportKey('pkcs8', kp.privateKey));
  const rand6 = crypto.getRandomValues(new Uint8Array(6));
  rand6[0] = (rand6[0] & 0xfe) | 0x02;
  const mac = Array.from(rand6, b => b.toString(16).toUpperCase().padStart(2, '0')).join(':');
  const pairingId = crypto.randomUUID().toUpperCase();
  const record = { pairingId, mac, pubHex: acBytesToHex(pubBytes), pkcs8Hex: acBytesToHex(pkcs8Bytes) };
  try { localStorage.setItem('fennecAirCastClientIdentity', JSON.stringify(record)); } catch {}
  return { pairingId, mac, pubBytes, privKey: kp.privateKey };
}

function getSavedAirCastPairings() {
  const raw = readSaved('fennecAirCastPairings', {});
  return raw && typeof raw === 'object' ? raw : {};
}
function saveAirCastPairing(hostKey, data) {
  const all = getSavedAirCastPairings();
  all[hostKey] = { ...data, updatedAt: Date.now() };
  try { localStorage.setItem('fennecAirCastPairings', JSON.stringify(all)); } catch {}
}
function deleteAirCastPairing(hostKey) {
  const all = getSavedAirCastPairings();
  delete all[hostKey];
  try { localStorage.setItem('fennecAirCastPairings', JSON.stringify(all)); } catch {}
}

/* HTTP / RTSP Connection over Direct Sockets TCPSocket with optional HAP ChaCha20-Poly1305 Framing */
class AirPlayTcpConnection {
  constructor(host, port) {
    this.host = host;
    this.port = Number(port) || 7000;
    this.sock = null;
    this.writer = null;
    this.reader = null;
    this.rawBuf = new Uint8Array(0);
    this.decBuf = new Uint8Array(0);
    this.hapCipher = null;
    this.cseq = 1;
    this.dacpId = acBytesToHex(crypto.getRandomValues(new Uint8Array(8))).toUpperCase();
    this.activeRemote = String(1000000000 + Math.floor(Math.random() * 2000000000));
    this.sessionId = crypto.randomUUID();
    this.digestChallenge = null;
  }

  async connect() {
    if (this.sock) return;
    if (!hasDirectSocketsApi()) throw new Error('Direct Sockets (TCPSocket) no está disponible fuera del entorno IWA.');
    this.sock = new window.TCPSocket(this.host, this.port, { noDelay: true, keepAlive: true, keepAliveDelay: 60000 });
    const info = await this.sock.opened;
    this.writer = info.writable.getWriter();
    this.reader = info.readable.getReader();
  }

  enableHapEncryption(writeKey32, readKey32) {
    this.hapCipher = { writeKey: writeKey32, readKey: readKey32, writeCount: 0n, readCount: 0n };
  }

  async writeBytes(plainBytes) {
    await this.connect();
    if (!this.hapCipher) {
      await this.writer.write(plainBytes);
      return;
    }
    for (let pos = 0; pos < plainBytes.length; pos += 1024) {
      const slice = plainBytes.subarray(pos, Math.min(pos + 1024, plainBytes.length));
      const aad = new Uint8Array([slice.length & 0xff, (slice.length >> 8) & 0xff]);
      const nonce = acMakeHapNonce(null, this.hapCipher.writeCount++);
      const enc = acChacha20Poly1305Encrypt(this.hapCipher.writeKey, nonce, slice, aad);
      await this.writer.write(acConcatBytes(aad, enc));
    }
  }

  async pumpPlainBytes() {
    const { value, done } = await this.reader.read();
    if (done || !value) throw new Error('El Apple TV cerró la conexión TCP.');
    if (!this.hapCipher) {
      this.decBuf = acConcatBytes(this.decBuf, value);
      return;
    }
    this.rawBuf = acConcatBytes(this.rawBuf, value);
    while (this.rawBuf.length >= 2) {
      const blockLen = this.rawBuf[0] | (this.rawBuf[1] << 8);
      if (this.rawBuf.length < 2 + blockLen + 16) break;
      const aad = this.rawBuf.subarray(0, 2);
      const ctTag = this.rawBuf.subarray(2, 2 + blockLen + 16);
      this.rawBuf = this.rawBuf.subarray(2 + blockLen + 16);
      const nonce = acMakeHapNonce(null, this.hapCipher.readCount++);
      const dec = acChacha20Poly1305Decrypt(this.hapCipher.readKey, nonce, ctTag, aad);
      this.decBuf = acConcatBytes(this.decBuf, dec);
    }
  }

  findHeaderEnd(buf) {
    for (let i = 0; i + 3 < buf.length; i++) {
      if (buf[i] === 13 && buf[i + 1] === 10 && buf[i + 2] === 13 && buf[i + 3] === 10) return i;
    }
    return -1;
  }

  buildDigestAuthHeader(method, path, password) {
    if (!this.digestChallenge || !password) return '';
    const { realm, nonce } = this.digestChallenge;
    const ha1 = acMd5Hex(`AirPlay:${realm}:${password}`);
    const ha2 = acMd5Hex(`${method}:${path}`);
    const response = acMd5Hex(`${ha1}:${nonce}:${ha2}`);
    return `Digest username="AirPlay", realm="${realm}", nonce="${nonce}", uri="${path}", response="${response}"`;
  }

  async request(method, path, { protocol = 'HTTP/1.1', headers = {}, body = null, password = '' } = {}) {
    const payload = body
      ? (body instanceof Uint8Array ? body : new TextEncoder().encode(String(body)))
      : new Uint8Array(0);
    const hdrs = {
      Host: `${this.host}:${this.port}`,
      'User-Agent': 'AirPlay/566.25.43',
      'X-Apple-Client-Name': 'Fennec',
      'DACP-ID': this.dacpId,
      'Active-Remote': this.activeRemote,
      CSeq: String(this.cseq++),
      'Content-Length': String(payload.length),
      ...headers
    };
    if (this.digestChallenge && password && !hdrs.Authorization) {
      hdrs.Authorization = this.buildDigestAuthHeader(method, path, password);
    }
    const headStr = `${method} ${path} ${protocol}\r\n` +
      Object.entries(hdrs).map(([k, v]) => `${k}: ${v}`).join('\r\n') + '\r\n\r\n';
    await this.writeBytes(acConcatBytes(new TextEncoder().encode(headStr), payload));

    let hdrEnd = -1;
    while ((hdrEnd = this.findHeaderEnd(this.decBuf)) === -1) {
      await this.pumpPlainBytes();
    }
    const headText = new TextDecoder().decode(this.decBuf.subarray(0, hdrEnd));
    let rest = this.decBuf.subarray(hdrEnd + 4);
    const lines = headText.split('\r\n');
    const statusMatch = (lines[0] || '').match(/^(HTTP\/1\.\d|RTSP\/1\.0)\s+(\d{3})\s*(.*)$/i);
    const status = statusMatch ? Number(statusMatch[2]) : 0;
    const statusText = statusMatch ? statusMatch[3] : lines[0];
    const resHeaders = {};
    for (let i = 1; i < lines.length; i++) {
      const idx = lines[i].indexOf(':');
      if (idx > 0) resHeaders[lines[i].slice(0, idx).trim().toLowerCase()] = lines[i].slice(idx + 1).trim();
    }
    const contentLength = Number(resHeaders['content-length'] || 0);
    while (rest.length < contentLength) {
      await this.pumpPlainBytes();
      rest = this.decBuf.subarray(hdrEnd + 4);
    }
    const resBody = rest.slice(0, contentLength);
    this.decBuf = rest.slice(contentLength);

    const wwwAuth = resHeaders['www-authenticate'] || '';
    if (status === 401 && /digest/i.test(wwwAuth)) {
      const realm = wwwAuth.match(/realm="([^"]+)"/)?.[1] || 'AirPlay';
      const nonce = wwwAuth.match(/nonce="([^"]+)"/)?.[1] || '';
      if (nonce) {
        this.digestChallenge = { realm, nonce };
        if (password && !headers.Authorization) {
          return this.request(method, path, { protocol, headers: { ...headers, Authorization: this.buildDigestAuthHeader(method, path, password) }, body, password });
        }
      }
    }
    return { status, statusText, headers: resHeaders, body: resBody };
  }

  async close() {
    const s = this.sock;
    this.sock = null;
    this.hapCipher = null;
    try { this.reader?.cancel(); } catch {}
    try { this.writer?.releaseLock(); } catch {}
    try { await s?.close(); } catch {}
  }
}

/* HomeKit HAP SRP-6a (3072-bit, SHA-512) + Ed25519 + ChaCha20-Poly1305 PIN Pairing */
async function performHapPinPairSetup(host, port, pinCode, logFn) {
  const identity = await getAirCastClientIdentity();
  const conn = new AirPlayTcpConnection(host, port);
  try {
    logFn('HAP M1 → Iniciando /pair-setup (TLV8)…');
    const m1 = acTlv8Encode([[0x00, 0x00], [0x06, 0x01]]);
    const r2 = await conn.request('POST', '/pair-setup', {
      headers: { 'Content-Type': 'application/octet-stream', 'X-Apple-HKP': '3' },
      body: m1
    });
    if (r2.status !== 200) throw new Error(`Apple TV respondió HTTP ${r2.status} en M1.`);
    const tlv2 = acTlv8Decode(r2.body);
    if (tlv2.has(0x07)) throw new Error(`Error TLV del Apple TV en M2 (código ${tlv2.get(0x07)[0]}). ¿Solicitaste primero Mostrar PIN en TV?`);
    const salt = tlv2.get(0x02);
    const serverBBytes = tlv2.get(0x03);
    if (!salt || !serverBBytes) throw new Error('Respuesta M2 incompleta (faltan salt o clave pública SRP).');

    const NBytes = acHexToBytes(AIRPLAY_SRP3072_N_HEX);
    const N = acBytesToBigIntBE(NBytes);
    const g = 5n;
    const B = acBytesToBigIntBE(serverBBytes);
    if (B % N === 0n) throw new Error('Clave SRP B inválida.');

    const padG = acBigIntToBytesBE(g, 384);
    const k = acBytesToBigIntBE(await acSha512(acConcatBytes(NBytes, padG)));
    const aBytes = crypto.getRandomValues(new Uint8Array(32));
    const a = acBytesToBigIntBE(aBytes);
    const A = acModPow(g, a, N);
    const ABytes = acBigIntToBytesBE(A, 384);
    const padB = acBigIntToBytesBE(B, 384);
    const u = acBytesToBigIntBE(await acSha512(acConcatBytes(ABytes, padB)));

    const userBytes = new TextEncoder().encode('Pair-Setup');
    const userPassHash = await acSha512(acConcatBytes(userBytes, new TextEncoder().encode(`:${pinCode}`)));
    const x = acBytesToBigIntBE(await acSha512(acConcatBytes(salt, userPassHash)));
    const gx = acModPow(g, x, N);
    const base = (((B - ((k * gx) % N)) % N) + N) % N;
    const exp = a + u * x;
    const S = acModPow(base, exp, N);
    const SBytes = acBigIntToBytesBE(S, 384);
    const K = await acSha512(SBytes);

    const hN = await acSha512(NBytes);
    const hg = await acSha512(new Uint8Array([5]));
    const hXor = new Uint8Array(64);
    for (let i = 0; i < 64; i++) hXor[i] = hN[i] ^ hg[i];
    const hI = await acSha512(userBytes);
    const M1Proof = await acSha512(acConcatBytes(hXor, hI, salt, ABytes, serverBBytes, K));

    logFn('HAP M3 → Enviando prueba criptográfica SRP-6a del PIN…');
    const m3 = acTlv8Encode([[0x06, 0x03], [0x03, ABytes], [0x04, M1Proof]]);
    const r4 = await conn.request('POST', '/pair-setup', {
      headers: { 'Content-Type': 'application/octet-stream', 'X-Apple-HKP': '3' },
      body: m3
    });
    const tlv4 = acTlv8Decode(r4.body);
    if (r4.status !== 200 || tlv4.has(0x07)) {
      const code = tlv4.get(0x07)?.[0];
      throw new Error(code === 2 ? 'PIN incorrecto. Verifica los 4 dígitos mostrados en tu Apple TV.' : `Error de verificación M4 (${r4.status}, TLV=${code}).`);
    }

    logFn('HAP M5 → Intercambiando claves Ed25519 cifradas con ChaCha20-Poly1305…');
    const signKey = await acHkdfSha512(K, 'Pair-Setup-Controller-Sign-Salt', 'Pair-Setup-Controller-Sign-Info', 32);
    const idBytes = new TextEncoder().encode(identity.pairingId);
    const deviceInfo = acConcatBytes(signKey, idBytes, identity.pubBytes);
    const signature = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, identity.privKey, deviceInfo));
    const subTlv = acTlv8Encode([[0x01, idBytes], [0x03, identity.pubBytes], [0x0a, signature]]);
    const encKey = await acHkdfSha512(K, 'Pair-Setup-Encrypt-Salt', 'Pair-Setup-Encrypt-Info', 32);
    const encryptedM5 = acChacha20Poly1305Encrypt(encKey, acMakeHapNonce('PS-Msg05'), subTlv);

    const r6 = await conn.request('POST', '/pair-setup', {
      headers: { 'Content-Type': 'application/octet-stream', 'X-Apple-HKP': '3' },
      body: acTlv8Encode([[0x06, 0x05], [0x05, encryptedM5]])
    });
    const tlv6 = acTlv8Decode(r6.body);
    if (r6.status !== 200 || tlv6.has(0x07) || !tlv6.has(0x05)) {
      throw new Error(`Fallo al completar M6 (${r6.status}).`);
    }
    const decM6 = acChacha20Poly1305Decrypt(encKey, acMakeHapNonce('PS-Msg06'), tlv6.get(0x05));
    const sub6 = acTlv8Decode(decM6);
    const atvId = sub6.has(0x01) ? new TextDecoder().decode(sub6.get(0x01)) : host;
    const atvLtpk = sub6.get(0x03) ? acBytesToHex(sub6.get(0x03)) : '';
    saveAirCastPairing(`${host}:${port}`, { mode: 'hap', atvId, atvLtpk });
    logFn(`Vínculo HAP completado con éxito (${atvId}).`, 'ok');
    return { mode: 'hap', atvId, atvLtpk };
  } finally {
    await conn.close();
  }
}

/* Legacy AirPlay SRP-6a (2048-bit, SHA-1, AES-GCM-128) PIN Pairing (/pair-setup-pin) */
async function performLegacyPinPairSetup(host, port, pinCode, logFn) {
  const identity = await getAirCastClientIdentity();
  const conn = new AirPlayTcpConnection(host, port);
  try {
    logFn('Legacy SRP → Enviando /pair-setup-pin paso 1 (bplist)…');
    const step1 = acEncodeBplistDict({ method: 'pin', user: identity.mac });
    const r1 = await conn.request('POST', '/pair-setup-pin', {
      protocol: 'RTSP/1.0',
      headers: { 'Content-Type': 'application/x-apple-binary-plist' },
      body: step1
    });
    if (r1.status !== 200) throw new Error(`Respuesta ${r1.status} en /pair-setup-pin paso 1.`);
    const d1 = acParseAnyPlist(r1.body);
    const BBytes = d1.pk instanceof Uint8Array ? d1.pk : null;
    const salt = d1.salt instanceof Uint8Array ? d1.salt : null;
    if (!BBytes || !salt) throw new Error('El receptor no devolvió pk/salt válidos.');

    const NBytes = acHexToBytes(AIRPLAY_SRP2048_N_HEX);
    const N = acBytesToBigIntBE(NBytes);
    const g = 2n;
    const B = acBytesToBigIntBE(BBytes);
    const k = acBytesToBigIntBE(await acSha1(acConcatBytes(NBytes, acBigIntToBytesBE(g, 256))));
    const a = acBytesToBigIntBE(crypto.getRandomValues(new Uint8Array(32)));
    const A = acModPow(g, a, N);
    const ABytes = acBigIntToBytesBE(A, 256);
    const u = acBytesToBigIntBE(await acSha1(acConcatBytes(ABytes, acBigIntToBytesBE(B, 256))));
    const userBytes = new TextEncoder().encode(identity.mac);
    const upHash = await acSha1(acConcatBytes(userBytes, new TextEncoder().encode(`:${pinCode}`)));
    const x = acBytesToBigIntBE(await acSha1(acConcatBytes(salt, upHash)));
    const base = (((B - ((k * acModPow(g, x, N)) % N)) % N) + N) % N;
    const SBytes = acBigIntToBytesBE(acModPow(base, a + u * x, N), 256);
    const K1 = await acSha1(acConcatBytes(SBytes, new Uint8Array([0, 0, 0, 0])));
    const K2 = await acSha1(acConcatBytes(SBytes, new Uint8Array([0, 0, 0, 1])));
    const K40 = acConcatBytes(K1, K2);

    const hN = await acSha1(NBytes);
    const hg = await acSha1(new Uint8Array([2]));
    const hXor = new Uint8Array(20);
    for (let i = 0; i < 20; i++) hXor[i] = hN[i] ^ hg[i];
    const hI = await acSha1(userBytes);
    const M1 = await acSha1(acConcatBytes(hXor, hI, salt, ABytes, acBigIntToBytesBE(B, 256), K40));

    logFn('Legacy SRP → Verificando prueba M1 del PIN…');
    const r2 = await conn.request('POST', '/pair-setup-pin', {
      protocol: 'RTSP/1.0',
      headers: { 'Content-Type': 'application/x-apple-binary-plist' },
      body: acEncodeBplistDict({ pk: ABytes, proof: M1 })
    });
    if (r2.status !== 200) throw new Error('PIN rechazado por el Apple TV (código incorrecto).');

    const aesKeyRaw = (await acSha512(acConcatBytes(new TextEncoder().encode('Pair-Setup-AES-Key'), K40))).subarray(0, 16);
    const aesIv = (await acSha512(acConcatBytes(new TextEncoder().encode('Pair Setup-AES-IV'), K40))).slice(0, 16);
    aesIv[15] = (aesIv[15] + 1) & 0xff;
    const gcmKey = await crypto.subtle.importKey('raw', aesKeyRaw, { name: 'AES-GCM' }, false, ['encrypt']);
    const ctTag = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: aesIv, tagLength: 128 }, gcmKey, identity.pubBytes));
    const epk = ctTag.subarray(0, 32);
    const authTag = ctTag.subarray(32, 48);

    const r3 = await conn.request('POST', '/pair-setup-pin', {
      protocol: 'RTSP/1.0',
      headers: { 'Content-Type': 'application/x-apple-binary-plist' },
      body: acEncodeBplistDict({ epk, authTag })
    });
    if (r3.status !== 200) throw new Error(`Error registrando clave Ed25519 (${r3.status}).`);
    saveAirCastPairing(`${host}:${port}`, { mode: 'legacy', paired: true });
    logFn('Vínculo Legacy AirPlay SRP-6a completado con éxito.', 'ok');
    return { mode: 'legacy' };
  } finally {
    await conn.close();
  }
}

/* Verify Session on an Open AirPlayTcpConnection before Mirroring */
async function verifyAirPlaySessionOnConn(conn, pairing, logFn) {
  if (!pairing) return;
  const identity = await getAirCastClientIdentity();
  if (pairing.mode === 'hap') {
    const eph = await crypto.subtle.generateKey({ name: 'X25519' }, true, ['deriveBits']);
    const clientXPub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
    const r2 = await conn.request('POST', '/pair-verify', {
      headers: { 'Content-Type': 'application/octet-stream', 'X-Apple-HKP': '3' },
      body: acTlv8Encode([[0x06, 0x01], [0x03, clientXPub]])
    });
    if (r2.status !== 200) throw new Error(`Fallo en /pair-verify M1 (${r2.status}).`);
    const tlv2 = acTlv8Decode(r2.body);
    const serverXPubBytes = tlv2.get(0x03);
    const encData2 = tlv2.get(0x05);
    if (!serverXPubBytes || !encData2) throw new Error('Respuesta /pair-verify M2 inválida.');

    const serverXKey = await crypto.subtle.importKey('raw', serverXPubBytes, { name: 'X25519' }, false, []);
    const sharedSecret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'X25519', public: serverXKey }, eph.privateKey, 256));
    const sessionKey = await acHkdfSha512(sharedSecret, 'Pair-Verify-Encrypt-Salt', 'Pair-Verify-Encrypt-Info', 32);
    acChacha20Poly1305Decrypt(sessionKey, acMakeHapNonce('PV-Msg02'), encData2);

    const idBytes = new TextEncoder().encode(identity.pairingId);
    const msgToSign = acConcatBytes(clientXPub, idBytes, serverXPubBytes);
    const sig = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, identity.privKey, msgToSign));
    const sub3 = acTlv8Encode([[0x01, idBytes], [0x0a, sig]]);
    const enc3 = acChacha20Poly1305Encrypt(sessionKey, acMakeHapNonce('PV-Msg03'), sub3);

    const r4 = await conn.request('POST', '/pair-verify', {
      headers: { 'Content-Type': 'application/octet-stream', 'X-Apple-HKP': '3' },
      body: acTlv8Encode([[0x06, 0x03], [0x05, enc3]])
    });
    const tlv4 = acTlv8Decode(r4.body);
    if (r4.status !== 200 || tlv4.has(0x07)) throw new Error('Apple TV rechazó /pair-verify M3; vuelve a vincular con PIN.');

    const writeKey = await acHkdfSha512(sharedSecret, 'Control-Salt', 'Control-Write-Encryption-Key', 32);
    const readKey = await acHkdfSha512(sharedSecret, 'Control-Salt', 'Control-Read-Encryption-Key', 32);
    conn.enableHapEncryption(writeKey, readKey);
    logFn('Canal cifrado HAP ChaCha20-Poly1305 verificado y activo.', 'ok');
  } else if (pairing.mode === 'legacy') {
    const eph = await crypto.subtle.generateKey({ name: 'X25519' }, true, ['deriveBits']);
    const clientXPub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
    const p1 = acConcatBytes(new Uint8Array([1, 0, 0, 0]), clientXPub, identity.pubBytes);
    const r1 = await conn.request('POST', '/pair-verify', {
      protocol: 'RTSP/1.0',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: p1
    });
    if (r1.status !== 200 || r1.body.length < 96) throw new Error(`Fallo en Legacy /pair-verify (${r1.status}).`);
    const serverXPub = r1.body.subarray(0, 32);
    const serverXKey = await crypto.subtle.importKey('raw', serverXPub, { name: 'X25519' }, false, []);
    const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'X25519', public: serverXKey }, eph.privateKey, 256));
    const aesKey = (await acSha512(acConcatBytes(new TextEncoder().encode('Pair-Verify-AES-Key'), shared))).subarray(0, 16);
    const aesIv = (await acSha512(acConcatBytes(new TextEncoder().encode('Pair-Verify-AES-IV'), shared))).subarray(0, 16);
    const ctrKey = await crypto.subtle.importKey('raw', aesKey, { name: 'AES-CTR' }, false, ['encrypt']);
    await crypto.subtle.encrypt({ name: 'AES-CTR', counter: aesIv, length: 128 }, ctrKey, r1.body.subarray(32, 96));
    const sigClient = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, identity.privKey, acConcatBytes(clientXPub, serverXPub)));
    const counter2 = new Uint8Array(aesIv);
    counter2[15] = (counter2[15] + 4) & 0xff;
    const encSig = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-CTR', counter: counter2, length: 128 }, ctrKey, sigClient));
    const r2 = await conn.request('POST', '/pair-verify', {
      protocol: 'RTSP/1.0',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: acConcatBytes(new Uint8Array([0, 0, 0, 0]), encSig)
    });
    if (r2.status !== 200) throw new Error('Fallo finalizando Legacy /pair-verify.');
    logFn('Sesión Legacy /pair-verify autenticada.', 'ok');
  }
}

/* AirCast UI & Live Screen Mirroring State */
const aircastState = {
  devices: new Map(),
  selectedHost: localStorage.getItem('fennecAirCastHost') || '',
  selectedPort: Number(localStorage.getItem('fennecAirCastPort')) || 7000,
  mirroring: false,
  paused: false,
  conn: null,
  httpServer: null,
  latestJpegBytes: null,
  mediaStream: null,
  videoEl: null,
  frameCount: 0,
  bytesInWindow: 0,
  framesInWindow: 0,
  lastRateTs: 0,
  idlePreviewTimer: null
};

function appendAirCastLog(text, level = '') {
  const box = $('#aircastLog');
  if (!box) return;
  const line = document.createElement('div');
  line.className = `aircast-log-line${level ? ` ${level}` : ''}`;
  const ts = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  line.textContent = `[${ts}] ${text}`;
  box.append(line);
  while (box.children.length > 120) box.firstElementChild.remove();
  box.scrollTop = box.scrollHeight;
}

function syncAirCastPairingBadge() {
  const host = ($('#aircastHostInput')?.value || '').trim();
  const port = Number($('#aircastPortInput')?.value) || 7000;
  const key = `${host}:${port}`;
  const pairing = host ? getSavedAirCastPairings()[key] : null;
  const badge = $('#aircastPairBadge');
  if (badge) {
    badge.textContent = pairing ? `Vinculado (${pairing.mode.toUpperCase()})` : 'No vinculado';
  }
}

function renderAirCastDeviceList() {
  const root = $('#aircastDeviceList');
  if (!root) return;
  root.replaceChildren();
  if (!aircastState.devices.size) {
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = hasDirectSocketsApi()
      ? 'Pulsa «Buscar en red» o escribe la IP de tu Apple TV abajo.'
      : 'Direct Sockets requiere ejecutar Fennec como IWA instalada en ChromeOS.';
    root.append(empty);
    return;
  }
  const curHost = ($('#aircastHostInput')?.value || '').trim();
  aircastState.devices.forEach(dev => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `aircast-device-row${curHost === dev.ip ? ' active' : ''}`;
    const meta = document.createElement('div');
    meta.className = 'aircast-device-meta';
    const b = document.createElement('b');
    b.textContent = dev.name || `Apple TV (${dev.ip})`;
    const sm = document.createElement('small');
    const model = dev.txt?.model || dev.txt?.am || 'AirPlay';
    const needPin = dev.txt?.pw === 'true' || dev.txt?.sf ? ' · Admite PIN' : '';
    sm.textContent = `${dev.ip}:${dev.port} · ${model}${needPin}`;
    meta.append(b, sm);
    const pick = document.createElement('span');
    pick.className = 'chat-mini-pill';
    pick.textContent = curHost === dev.ip ? 'Activo' : 'Elegir';
    btn.append(meta, pick);
    btn.addEventListener('click', () => {
      $('#aircastHostInput').value = dev.ip;
      $('#aircastPortInput').value = String(dev.port || 7000);
      localStorage.setItem('fennecAirCastHost', dev.ip);
      localStorage.setItem('fennecAirCastPort', String(dev.port || 7000));
      syncAirCastPairingBadge();
      renderAirCastDeviceList();
      appendAirCastLog(`Seleccionado ${dev.name || dev.ip} (${dev.ip}:${dev.port}).`, 'ok');
    });
    root.append(btn);
  });
}

async function scanAirPlayDevicesMdns() {
  if (!hasDirectSocketsApi()) {
    appendAirCastLog('UDPSocket no disponible en este navegador; instala el paquete .swbn como IWA.', 'warn');
    toast('Direct Sockets requiere entorno IWA.');
    return;
  }
  appendAirCastLog('Enviando consulta Bonjour mDNS (_airplay._tcp.local -> 224.0.0.251:5353)…');
  let boundSock = null;
  let sendSock = null;
  try {
    boundSock = new window.UDPSocket({
      localAddress: '0.0.0.0',
      localPort: 5353,
      multicastAllowAddressSharing: true
    });
  } catch {
    try { boundSock = new window.UDPSocket({ localAddress: '0.0.0.0' }); } catch {}
  }
  try {
    const query = acBuildMdnsAirplayQuery();
    if (boundSock) {
      const opened = await boundSock.opened;
      try { await opened.multicastController?.joinGroup('224.0.0.251'); } catch {}
      const writer = opened.writable.getWriter();
      await writer.write({ data: query, remoteAddress: '224.0.0.251', remotePort: 5353 }).catch(() => {});
      writer.releaseLock();

      const reader = opened.readable.getReader();
      const deadline = Date.now() + 2600;
      while (Date.now() < deadline) {
        const res = await Promise.race([
          reader.read(),
          new Promise(r => setTimeout(() => r({ timeout: true }), Math.max(120, deadline - Date.now())))
        ]);
        if (res.timeout || res.done) break;
        const parsed = acParseMdnsPacket(res.value?.data, res.value?.remoteAddress || '');
        if (parsed) {
          aircastState.devices.set(parsed.ip, {
            ip: parsed.ip,
            port: parsed.port || 7000,
            name: parsed.instance || parsed.host || `Apple TV (${parsed.ip})`,
            txt: parsed.txt
          });
          if (!$('#aircastHostInput').value.trim()) {
            $('#aircastHostInput').value = parsed.ip;
            $('#aircastPortInput').value = String(parsed.port || 7000);
          }
          renderAirCastDeviceList();
        }
      }
      try { reader.releaseLock(); } catch {}
    } else {
      sendSock = new window.UDPSocket({ remoteAddress: '224.0.0.251', remotePort: 5353, multicastTimeToLive: 255 });
      const opened = await sendSock.opened;
      const w = opened.writable.getWriter();
      await w.write({ data: query });
      w.releaseLock();
    }
    appendAirCastLog(
      aircastState.devices.size
        ? `Descubrimiento finalizado: ${aircastState.devices.size} receptor(es) AirPlay detectado(s).`
        : 'Sin respuestas multicast mDNS (puedes introducir la IP del Apple TV manualmente).',
      aircastState.devices.size ? 'ok' : 'warn'
    );
    renderAirCastDeviceList();
  } catch (err) {
    appendAirCastLog(`Aviso mDNS: ${err?.message || err}`, 'warn');
  } finally {
    try { await boundSock?.close(); } catch {}
    try { await sendSock?.close(); } catch {}
  }
}

async function probeAppleTvInfo() {
  const host = ($('#aircastHostInput')?.value || '').trim();
  const port = Number($('#aircastPortInput')?.value) || 7000;
  if (!host) return toast('Introduce la dirección IP del Apple TV.');
  localStorage.setItem('fennecAirCastHost', host);
  localStorage.setItem('fennecAirCastPort', String(port));
  syncAirCastPairingBadge();

  const conn = new AirPlayTcpConnection(host, port);
  try {
    appendAirCastLog(`Conectando a ${host}:${port} para leer /info…`);
    let res = await conn.request('GET', '/info', { protocol: 'HTTP/1.1' });
    if (res.status >= 400) res = await conn.request('GET', '/server-info', { protocol: 'HTTP/1.1' });
    const info = acParseAnyPlist(res.body);
    const box = $('#aircastDeviceInfoBox');
    if (box) {
      box.replaceChildren();
      box.hidden = false;
      const rows = [
        ['Dispositivo', info.name || host],
        ['Modelo', info.model || 'Receptor AirPlay'],
        ['Versión', info.sourceVersion || info.srcvers || res.headers.server || `HTTP ${res.status}`],
        ['Estado Flags', info.statusFlags != null ? String(info.statusFlags) : 'Estándar']
      ];
      rows.forEach(([k, v]) => {
        const div = document.createElement('div');
        const b = document.createElement('b');
        b.textContent = `${k}: `;
        const sp = document.createElement('span');
        sp.textContent = String(v);
        div.append(b, sp);
        box.append(div);
      });
    }
    aircastState.devices.set(host, {
      ip: host,
      port,
      name: info.name || `Apple TV (${host})`,
      txt: { model: info.model || 'AppleTV' }
    });
    renderAirCastDeviceList();
    appendAirCastLog(`Apple TV detectado: ${info.name || host} (${info.model || 'AirPlay'} · estado ${res.status}).`, 'ok');
  } catch (err) {
    appendAirCastLog(`Error conectando con ${host}:${port}: ${err?.message || err}`, 'err');
    toast('No se pudo conectar al Apple TV.');
  } finally {
    await conn.close();
  }
}

async function requestAppleTvPinOnScreen() {
  const host = ($('#aircastHostInput')?.value || '').trim();
  const port = Number($('#aircastPortInput')?.value) || 7000;
  if (!host) return toast('Escribe o elige primero la IP del Apple TV.');
  const mode = $('#aircastAuthModeSelect')?.value || 'auto';
  const conn = new AirPlayTcpConnection(host, port);
  try {
    appendAirCastLog(`Solicitando código PIN en pantalla en ${host}:${port} (/pair-pin-start)…`);
    let res = await conn.request('POST', '/pair-pin-start', {
      protocol: mode === 'legacy' ? 'RTSP/1.0' : 'HTTP/1.1',
      headers: {
        'Content-Type': 'application/octet-stream',
        'X-Apple-HKP': '3',
        'X-Apple-Client-Name': 'Fennec'
      }
    });
    if (res.status >= 400 && mode === 'auto') {
      await conn.close();
      const conn2 = new AirPlayTcpConnection(host, port);
      res = await conn2.request('POST', '/pair-pin-start', { protocol: 'RTSP/1.0' });
      await conn2.close();
    }
    if (res.status === 200) {
      appendAirCastLog('¡PIN mostrado en tu Apple TV! Introduce los 4 dígitos abajo.', 'ok');
      toast('Mira tu televisor e introduce el PIN de 4 dígitos.');
      $('#aircastPinDigit0')?.focus();
    } else {
      appendAirCastLog(`Respuesta /pair-pin-start: HTTP ${res.status} ${res.statusText}. Si ya ves un PIN en TV, introdúcelo abajo.`, 'warn');
      $('#aircastPinDigit0')?.focus();
    }
  } catch (err) {
    appendAirCastLog(`No se pudo solicitar PIN: ${err?.message || err}`, 'err');
    toast('Error al solicitar PIN al Apple TV.');
  } finally {
    await conn.close();
  }
}

function readAirCastPinDigits() {
  const digits = [0, 1, 2, 3].map(i => ($('#aircastPinDigit' + i)?.value || '').trim()).join('');
  if ($('#aircastPinInput')) $('#aircastPinInput').value = digits;
  return digits;
}

async function verifyAppleTvPin() {
  const host = ($('#aircastHostInput')?.value || '').trim();
  const port = Number($('#aircastPortInput')?.value) || 7000;
  if (!host) return toast('Introduce primero la IP del Apple TV.');
  const pin = readAirCastPinDigits();
  const fixedPass = ($('#aircastPasswordInput')?.value || '').trim();
  const mode = $('#aircastAuthModeSelect')?.value || 'auto';

  if (mode === 'digest' || (!/^\d{4}$/.test(pin) && fixedPass)) {
    const secret = fixedPass || pin;
    if (!secret) return toast('Introduce el PIN de 4 dígitos o la contraseña de AirPlay.');
    saveAirCastPairing(`${host}:${port}`, { mode: 'digest', password: secret });
    syncAirCastPairingBadge();
    appendAirCastLog('Credencial Digest guardada para la sesión AirPlay.', 'ok');
    toast('Credencial PIN / contraseña lista.');
    return;
  }
  if (!/^\d{4}$/.test(pin)) {
    $('#aircastPinDigit0')?.focus();
    return toast('Introduce los 4 dígitos numéricos del PIN que aparece en el Apple TV.');
  }

  $('#aircastVerifyPinBtn').disabled = true;
  try {
    if (mode === 'legacy') {
      await performLegacyPinPairSetup(host, port, pin, appendAirCastLog);
    } else if (mode === 'hap') {
      await performHapPinPairSetup(host, port, pin, appendAirCastLog);
    } else {
      try {
        await performHapPinPairSetup(host, port, pin, appendAirCastLog);
      } catch (hapErr) {
        if (/PIN incorrecto/i.test(hapErr?.message || '')) throw hapErr;
        appendAirCastLog(`HAP no aceptado (${hapErr?.message}); probando Legacy SRP-6a…`, 'warn');
        await performLegacyPinPairSetup(host, port, pin, appendAirCastLog);
      }
    }
    syncAirCastPairingBadge();
    toast('¡Apple TV vinculado correctamente con Fennec!');
  } catch (err) {
    appendAirCastLog(`Error de vinculación con PIN: ${err?.message || err}`, 'err');
    toast(err?.message || 'Fallo al verificar el PIN.');
  } finally {
    $('#aircastVerifyPinBtn').disabled = false;
  }
}

/* Integrated Live Canvas Renderer of Fennec UI (instant fallback / preview) */
function drawFennecIntegratedFrame(ctx, w, h) {
  const styles = getComputedStyle(document.body);
  const pageCol = styles.getPropertyValue('--page').trim() || '#140d21';
  const surfCol = styles.getPropertyValue('--surface').trim() || '#231934';
  const surf2Col = styles.getPropertyValue('--surface-2').trim() || '#312347';
  const accCol = styles.getPropertyValue('--accent').trim() || '#ff7139';
  const txtCol = styles.getPropertyValue('--text').trim() || '#f7f3ff';
  const mutCol = styles.getPropertyValue('--muted').trim() || '#b2a9c1';

  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, pageCol);
  bgGrad.addColorStop(1, surfCol);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Top Tab Strip
  const topH = Math.round(h * 0.068);
  ctx.fillStyle = surfCol;
  ctx.fillRect(0, 0, w, topH);
  let tx = Math.round(w * 0.014);
  const tabW = Math.min(Math.round(w * 0.19), Math.floor((w * 0.88) / Math.max(1, state.tabs.length)));
  state.tabs.slice(0, 8).forEach(t => {
    const active = t.id === state.activeId;
    ctx.fillStyle = active ? surf2Col : 'rgba(255,255,255,0.05)';
    ctx.beginPath();
    ctx.roundRect(tx, Math.round(topH * 0.16), tabW - 6, Math.round(topH * 0.74), 9);
    ctx.fill();
    if (active) {
      ctx.fillStyle = accCol;
      ctx.fillRect(tx + 10, Math.round(topH * 0.16), tabW - 26, 3);
    }
    ctx.fillStyle = active ? txtCol : mutCol;
    ctx.font = `${active ? '700' : '500'} ${Math.max(11, Math.round(h * 0.018))}px sans-serif`;
    ctx.fillText(String(t.title || 'Nueva pestaña').slice(0, 22), tx + 12, Math.round(topH * 0.62));
    tx += tabW;
  });

  // Address Toolbar
  const barH = Math.round(h * 0.078);
  ctx.fillStyle = surf2Col;
  ctx.fillRect(0, topH, w, barH);
  ctx.fillStyle = pageCol;
  ctx.beginPath();
  ctx.roundRect(Math.round(w * 0.09), topH + Math.round(barH * 0.18), Math.round(w * 0.82), Math.round(barH * 0.64), 20);
  ctx.fill();
  ctx.strokeStyle = accCol;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const curTab = activeTab();
  ctx.fillStyle = txtCol;
  ctx.font = `500 ${Math.max(12, Math.round(h * 0.02))}px sans-serif`;
  ctx.fillText(curTab?.url || 'fendev://inicio · Nueva pestaña', Math.round(w * 0.115), topH + Math.round(barH * 0.58));

  // Stage Viewport Card
  const stageY = topH + barH;
  const stageH = h - stageY;
  const glow = ctx.createRadialGradient(w * 0.5, stageY + stageH * 0.42, 10, w * 0.5, stageY + stageH * 0.42, w * 0.48);
  glow.addColorStop(0, 'rgba(255,117,66,0.18)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, stageY, w, stageH);

  const cardW = Math.round(w * 0.72), cardH = Math.round(stageH * 0.64);
  const cardX = Math.round((w - cardW) / 2), cardY = stageY + Math.round((stageH - cardH) / 2);
  ctx.fillStyle = 'rgba(18, 14, 30, 0.76)';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 24);
  ctx.fill();
  ctx.strokeStyle = accCol;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = accCol;
  ctx.font = `700 ${Math.round(h * 0.019)}px sans-serif`;
  ctx.fillText(`FENNEC AIRCAST · TEMA ${(state.theme || 'firefox').toUpperCase()}`, cardX + 36, cardY + 52);
  ctx.fillStyle = txtCol;
  ctx.font = `800 ${Math.round(h * 0.052)}px sans-serif`;
  ctx.fillText(curTab?.title || 'Fennec Browser', cardX + 36, cardY + 112);
  ctx.fillStyle = mutCol;
  ctx.font = `500 ${Math.round(h * 0.024)}px sans-serif`;
  ctx.fillText(curTab?.url || 'Duplicando interfaz de Fennec en directo a Apple TV', cardX + 36, cardY + 152);

  const nowStr = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  ctx.fillStyle = txtCol;
  ctx.font = `700 ${Math.round(h * 0.036)}px monospace`;
  ctx.fillText(`${nowStr} · ${aircastState.frameCount} frames`, cardX + 36, cardY + cardH - 38);
}

function parseAirCastResolution() {
  const raw = $('#aircastResSelect')?.value || '1280x720';
  const [w, h] = raw.split('x').map(Number);
  return { width: w || 1280, height: h || 720 };
}

async function captureCurrentAirCastJpeg() {
  const canvas = $('#aircastPreviewCanvas');
  if (!canvas) return null;
  const { width, height } = parseAirCastResolution();
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d', { alpha: false });
  if (aircastState.videoEl && aircastState.videoEl.readyState >= 2) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);
    const vw = aircastState.videoEl.videoWidth || width;
    const vh = aircastState.videoEl.videoHeight || height;
    const scale = Math.min(width / vw, height / vh);
    const dw = Math.round(vw * scale), dh = Math.round(vh * scale);
    ctx.drawImage(aircastState.videoEl, Math.round((width - dw) / 2), Math.round((height - dh) / 2), dw, dh);
  } else {
    drawFennecIntegratedFrame(ctx, width, height);
  }
  const q = Math.max(0.4, Math.min(0.92, (Number($('#aircastQualityRange')?.value) || 76) / 100));
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', q));
  if (!blob) return null;
  const bytes = new Uint8Array(await blob.arrayBuffer());
  aircastState.latestJpegBytes = bytes;
  return bytes;
}

async function openAuthenticatedAirCastConnection(host, port) {
  const conn = new AirPlayTcpConnection(host, port);
  await conn.connect();
  const mode = $('#aircastAuthModeSelect')?.value || 'auto';
  const saved = getSavedAirCastPairings()[`${host}:${port}`];
  const pinDigits = readAirCastPinDigits();
  const pass = ($('#aircastPasswordInput')?.value || '').trim() || saved?.password || pinDigits;
  conn.defaultPassword = pass;
  if (mode !== 'none' && mode !== 'digest' && saved && (saved.mode === 'hap' || saved.mode === 'legacy')) {
    await verifyAirPlaySessionOnConn(conn, saved, appendAirCastLog);
  }
  return conn;
}

async function startLocalAirCastHttpServer() {
  if (aircastState.httpServer || typeof window.TCPServerSocket !== 'function') return null;
  let server;
  try { server = new window.TCPServerSocket('0.0.0.0'); }
  catch { server = new window.TCPServerSocket('::'); }
  const opened = await server.opened;
  aircastState.httpServer = server;
  const localIp = await detectLocalLanIp();
  const srvPort = opened.localPort;
  const reader = opened.readable.getReader();
  (async () => {
    try {
      while (aircastState.httpServer === server) {
        const { value: client, done } = await reader.read();
        if (done || !client) break;
        (async () => {
          try {
            const ci = await client.opened;
            const cr = ci.readable.getReader();
            await cr.read();
            cr.releaseLock();
            const cw = ci.writable.getWriter();
            const jpg = aircastState.latestJpegBytes || (await captureCurrentAirCastJpeg()) || new Uint8Array(0);
            const head = `HTTP/1.1 200 OK\r\nContent-Type: image/jpeg\r\nCache-Control: no-store\r\nContent-Length: ${jpg.length}\r\nConnection: close\r\n\r\n`;
            await cw.write(acConcatBytes(new TextEncoder().encode(head), jpg));
            cw.releaseLock();
            await client.close();
          } catch {}
        })();
      }
    } catch {}
  })();
  return `http://${localIp}:${srvPort}/screen.jpg`;
}

async function sendSingleAirCastFrame() {
  const host = ($('#aircastHostInput')?.value || '').trim();
  const port = Number($('#aircastPortInput')?.value) || 7000;
  if (!host) return toast('Introduce la IP del Apple TV primero.');
  try {
    const jpg = await captureCurrentAirCastJpeg();
    if (!jpg) return;
    const conn = await openAuthenticatedAirCastConnection(host, port);
    const t0 = performance.now();
    const res = await conn.request('PUT', '/photo', {
      headers: {
        'Content-Type': 'image/jpeg',
        'X-Apple-AssetAction': 'displayCached',
        'X-Apple-Transition': 'None',
        'X-Apple-Session-ID': conn.sessionId,
        'X-Apple-AssetKey': crypto.randomUUID()
      },
      body: jpg,
      password: conn.defaultPassword
    });
    const rtt = Math.round(performance.now() - t0);
    await conn.close();
    $('#aircastStatRtt').textContent = `${rtt} ms`;
    aircastState.frameCount++;
    $('#aircastStatFrames').textContent = String(aircastState.frameCount);
    if (res.status === 200) {
      appendAirCastLog(`Fotograma enviado a ${host}:${port} (${Math.round(jpg.length / 1024)} KB · ${rtt} ms).`, 'ok');
      toast('Fotograma proyectado en Apple TV.');
    } else {
      appendAirCastLog(`Apple TV devolvió HTTP ${res.status} en PUT /photo. ¿Requiere vincular PIN?`, 'warn');
    }
  } catch (err) {
    appendAirCastLog(`Error enviando fotograma: ${err?.message || err}`, 'err');
  }
}

async function startAirCastMirroring() {
  if (aircastState.mirroring) return;
  const host = ($('#aircastHostInput')?.value || '').trim();
  const port = Number($('#aircastPortInput')?.value) || 7000;
  if (!host) return toast('Introduce o selecciona la IP de tu Apple TV.');
  localStorage.setItem('fennecAirCastHost', host);
  localStorage.setItem('fennecAirCastPort', String(port));

  const sourceMode = $('#aircastSourceSelect')?.value || 'display';
  const transportMode = $('#aircastTransportSelect')?.value || 'photo-stream';
  const targetFps = Math.max(4, Math.min(30, Number($('#aircastFpsSelect')?.value) || 15));
  const { width, height } = parseAirCastResolution();

  if (sourceMode === 'display' && navigator.mediaDevices?.getDisplayMedia) {
    try {
      appendAirCastLog('Solicitando captura de ventana de Fennec (getDisplayMedia)…');
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { width: { ideal: width }, height: { ideal: height }, frameRate: { ideal: targetFps } },
        audio: false,
        preferCurrentTab: true,
        selfBrowserSurface: 'include'
      });
      aircastState.mediaStream = stream;
      const vid = document.createElement('video');
      vid.muted = true;
      vid.playsInline = true;
      vid.srcObject = stream;
      await vid.play().catch(() => {});
      aircastState.videoEl = vid;
      stream.getVideoTracks()[0]?.addEventListener('ended', () => stopAirCastMirroring());
    } catch (capErr) {
      appendAirCastLog(`Captura de ventana cancelada (${capErr?.message || 'sin permiso'}); usando renderizador integrado de Fennec.`, 'warn');
    }
  }

  try {
    appendAirCastLog(`Abriendo sesión AirPlay con ${host}:${port}…`);
    const conn = await openAuthenticatedAirCastConnection(host, port);
    aircastState.conn = conn;
    aircastState.mirroring = true;
    aircastState.paused = false;
    aircastState.frameCount = 0;
    aircastState.bytesInWindow = 0;
    aircastState.framesInWindow = 0;
    aircastState.lastRateTs = performance.now();

    $('#aircastLiveBadge').textContent = 'EN DIRECTO';
    $('#aircastLiveBadge').classList.add('live');
    $('#aircastStateBadge').textContent = `Transmitiendo a ${host}`;
    $('#aircastStatState').textContent = 'Duplicando';
    $('#aircastStartMirrorBtn').disabled = true;
    $('#aircastPauseMirrorBtn').disabled = false;
    $('#aircastStopBtn').disabled = false;

    if (transportMode === 'http-play') {
      const localUrl = await startLocalAirCastHttpServer();
      if (localUrl) {
        appendAirCastLog(`Servidor HTTP Direct Socket listo en ${localUrl}; anunciando POST /play…`, 'ok');
        const bodyTxt = `Content-Location: ${localUrl}\nStart-Position: 0.0\n`;
        await conn.request('POST', '/play', {
          headers: { 'Content-Type': 'text/parameters', 'X-Apple-Session-ID': conn.sessionId },
          body: bodyTxt,
          password: conn.defaultPassword
        }).catch(() => {});
      }
    }

    appendAirCastLog(`Duplicación activa hacia ${host}:${port} (${width}×${height} @ ${targetFps} FPS máx.).`, 'ok');

    (async () => {
      const frameBudgetMs = Math.round(1000 / targetFps);
      while (aircastState.mirroring && aircastState.conn === conn) {
        if (aircastState.paused) {
          await new Promise(r => setTimeout(r, 180));
          continue;
        }
        const tStart = performance.now();
        try {
          const jpg = await captureCurrentAirCastJpeg();
          if (jpg) {
            const res = await conn.request('PUT', '/photo', {
              headers: {
                'Content-Type': 'image/jpeg',
                'X-Apple-Transition': 'None',
                'X-Apple-Session-ID': conn.sessionId,
                'X-Apple-AssetKey': `fennec-${aircastState.frameCount & 1}`
              },
              body: jpg,
              password: conn.defaultPassword
            });
            if (res.status === 401 || res.status === 403 || res.status === 470) {
              appendAirCastLog(`El Apple TV requiere vinculación con PIN (HTTP ${res.status}). Pulsa «Mostrar PIN en TV».`, 'err');
              toast('El Apple TV solicita código PIN para duplicar.');
              await stopAirCastMirroring();
              break;
            }
            const rtt = Math.max(1, Math.round(performance.now() - tStart));
            aircastState.frameCount++;
            aircastState.framesInWindow++;
            aircastState.bytesInWindow += jpg.length;
            $('#aircastStatRtt').textContent = `${rtt} ms`;
            $('#aircastStatFrames').textContent = String(aircastState.frameCount);

            const now = performance.now();
            if (now - aircastState.lastRateTs >= 1000) {
              const sec = (now - aircastState.lastRateTs) / 1000;
              $('#aircastStatFps').textContent = `${(aircastState.framesInWindow / sec).toFixed(1)} fps`;
              $('#aircastStatBitrate').textContent = `${Math.round((aircastState.bytesInWindow / 1024) / sec)} KB/s`;
              aircastState.framesInWindow = 0;
              aircastState.bytesInWindow = 0;
              aircastState.lastRateTs = now;
            }
          }
        } catch (loopErr) {
          if (aircastState.mirroring) {
            appendAirCastLog(`Transmisión interrumpida: ${loopErr?.message || loopErr}`, 'err');
            await stopAirCastMirroring();
          }
          break;
        }
        const elapsed = performance.now() - tStart;
        if (elapsed < frameBudgetMs) {
          await new Promise(r => setTimeout(r, frameBudgetMs - elapsed));
        }
      }
    })();
  } catch (err) {
    appendAirCastLog(`No se pudo iniciar la duplicación: ${err?.message || err}`, 'err');
    toast('Error al conectar con el Apple TV.');
    await stopAirCastMirroring();
  }
}

async function stopAirCastMirroring() {
  const wasMirroring = aircastState.mirroring;
  aircastState.mirroring = false;
  aircastState.paused = false;

  if (aircastState.mediaStream) {
    aircastState.mediaStream.getTracks().forEach(t => { try { t.stop(); } catch {} });
    aircastState.mediaStream = null;
  }
  aircastState.videoEl = null;

  if (aircastState.conn) {
    const c = aircastState.conn;
    aircastState.conn = null;
    try {
      await c.request('POST', '/stop', {
        headers: { 'X-Apple-Session-ID': c.sessionId },
        password: c.defaultPassword
      });
    } catch {}
    await c.close();
  }
  if (aircastState.httpServer) {
    const hs = aircastState.httpServer;
    aircastState.httpServer = null;
    try { await hs.close(); } catch {}
  }

  const liveBadge = $('#aircastLiveBadge');
  if (liveBadge) { liveBadge.textContent = 'DETENIDO'; liveBadge.classList.remove('live'); }
  if ($('#aircastStateBadge')) $('#aircastStateBadge').textContent = 'En espera';
  if ($('#aircastStatState')) $('#aircastStatState').textContent = 'Listo';
  if ($('#aircastStatFps')) $('#aircastStatFps').textContent = '0 fps';
  if ($('#aircastStatBitrate')) $('#aircastStatBitrate').textContent = '0 KB/s';
  if ($('#aircastStartMirrorBtn')) $('#aircastStartMirrorBtn').disabled = false;
  if ($('#aircastPauseMirrorBtn')) { $('#aircastPauseMirrorBtn').disabled = true; $('#aircastPauseMirrorBtn').textContent = 'Pausar'; }
  if ($('#aircastStopBtn')) $('#aircastStopBtn').disabled = true;
  if (wasMirroring) appendAirCastLog('Sesión de duplicación AirPlay finalizada (/stop).');
}

function renderAirCastPage() {
  const dsBadge = $('#aircastSocketBadge');
  const dsReady = hasDirectSocketsApi();
  if (dsBadge) {
    dsBadge.textContent = dsReady ? 'Direct Sockets Activo' : 'Requiere IWA Direct Sockets';
    dsBadge.classList.toggle('ready', dsReady);
    dsBadge.classList.toggle('fallback', !dsReady);
  }
  if ($('#aircastHostInput') && !$('#aircastHostInput').value && aircastState.selectedHost) {
    $('#aircastHostInput').value = aircastState.selectedHost;
  }
  if ($('#aircastPortInput') && aircastState.selectedPort) {
    $('#aircastPortInput').value = String(aircastState.selectedPort);
  }
  syncAirCastPairingBadge();
  renderAirCastDeviceList();
  const canvas = $('#aircastPreviewCanvas');
  if (canvas && !aircastState.mirroring) {
    const ctx = canvas.getContext('2d', { alpha: false });
    if (ctx) drawFennecIntegratedFrame(ctx, canvas.width, canvas.height);
  }
}

function initAirCastPage() {
  if ($('#aircastLog') && !$('#aircastLog').children.length) {
    appendAirCastLog('Fennec AirCast listo. Busca tu Apple TV por mDNS o introduce su IP local (puerto 7000).');
  }
  $('#aircastScanBtn')?.addEventListener('click', scanAirPlayDevicesMdns);
  $('#aircastProbeBtn')?.addEventListener('click', probeAppleTvInfo);
  $('#aircastRequestPinBtn')?.addEventListener('click', requestAppleTvPinOnScreen);
  $('#aircastVerifyPinBtn')?.addEventListener('click', verifyAppleTvPin);
  $('#aircastClearPairingBtn')?.addEventListener('click', () => {
    const host = ($('#aircastHostInput')?.value || '').trim();
    const port = Number($('#aircastPortInput')?.value) || 7000;
    if (!host) return;
    deleteAirCastPairing(`${host}:${port}`);
    syncAirCastPairingBadge();
    appendAirCastLog(`Vínculo guardado eliminado para ${host}:${port}.`);
    toast('Vínculo eliminado.');
  });
  $('#aircastHostInput')?.addEventListener('input', syncAirCastPairingBadge);
  $('#aircastPortInput')?.addEventListener('input', syncAirCastPairingBadge);

  // 4-digit OTP PIN input keyboard UX (type, auto-advance, backspace, paste, Enter)
  for (let i = 0; i < 4; i++) {
    const box = $('#aircastPinDigit' + i);
    if (!box) continue;
    box.addEventListener('input', ev => {
      const clean = ev.target.value.replace(/\D/g, '').slice(-1);
      ev.target.value = clean;
      readAirCastPinDigits();
      if (clean && i < 3) $('#aircastPinDigit' + (i + 1))?.focus();
    });
    box.addEventListener('keydown', ev => {
      if (ev.key === 'Backspace' && !box.value && i > 0) {
        const prev = $('#aircastPinDigit' + (i - 1));
        if (prev) { prev.value = ''; prev.focus(); readAirCastPinDigits(); }
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        verifyAppleTvPin();
      }
    });
    box.addEventListener('paste', ev => {
      const pasted = (ev.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 4);
      if (!pasted) return;
      ev.preventDefault();
      for (let j = 0; j < 4; j++) {
        const target = $('#aircastPinDigit' + j);
        if (target) target.value = pasted[j] || '';
      }
      readAirCastPinDigits();
      $('#aircastPinDigit' + Math.min(3, pasted.length))?.focus();
    });
  }

  $('#aircastQualityRange')?.addEventListener('input', ev => {
    if ($('#aircastQualityVal')) $('#aircastQualityVal').textContent = `${ev.target.value}%`;
  });
  $('#aircastStartMirrorBtn')?.addEventListener('click', startAirCastMirroring);
  $('#aircastSendFrameBtn')?.addEventListener('click', sendSingleAirCastFrame);
  $('#aircastPauseMirrorBtn')?.addEventListener('click', () => {
    if (!aircastState.mirroring) return;
    aircastState.paused = !aircastState.paused;
    $('#aircastPauseMirrorBtn').textContent = aircastState.paused ? 'Reanudar' : 'Pausar';
    $('#aircastStatState').textContent = aircastState.paused ? 'En pausa' : 'Duplicando';
  });
  $('#aircastStopBtn')?.addEventListener('click', stopAirCastMirroring);
  $('#aircastClearLogBtn')?.addEventListener('click', () => $('#aircastLog')?.replaceChildren());
}

/* ============================================================================
 * fendev://missingno · Oculto: oculta toda la UI hasta reiniciar y reproduce video
 * ============================================================================ */
let missingnoLocked = false;
let missingnoGlitchActive = false;
let missingnoVideoBlobUrl = '';
let missingnoVideoLoadPromise = null;
let missingnoWatchdog = null;
let missingnoGlitchRaf = 0;
let missingnoGlitchAudioTimer = null;

function ensureMissingnoVideoUrl() {
  if (missingnoVideoBlobUrl) return Promise.resolve(missingnoVideoBlobUrl);
  if (missingnoVideoLoadPromise) return missingnoVideoLoadPromise;
  missingnoVideoLoadPromise = (async () => {
    try {
      const resp = await fetch('/missingno.mp4');
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const blob = await resp.blob();
      const typed = blob.type === 'video/mp4' ? blob : new Blob([blob], { type: 'video/mp4' });
      missingnoVideoBlobUrl = URL.createObjectURL(typed);
      return missingnoVideoBlobUrl;
    } catch {
      return '/missingno.mp4';
    }
  })();
  return missingnoVideoLoadPromise;
}

function requestMissingnoFullscreen() {
  try {
    if (document.fullscreenElement) return;
    const target = $('#missingnoPage') || document.documentElement;
    const req = target.requestFullscreen || target.webkitRequestFullscreen;
    if (typeof req === 'function') {
      const res = req.call(target);
      if (res && typeof res.catch === 'function') res.catch(() => {});
    }
  } catch {}
}

function playMissingnoGlitchBurst() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = audioContext || new Ctx();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const dur = 0.08 + Math.random() * 0.11;
    const sampleRate = ctx.sampleRate || 44100;
    const buf = ctx.createBuffer(1, Math.floor(sampleRate * dur), sampleRate);
    const ch = buf.getChannelData(0);
    const step = 4 + Math.floor(Math.random() * 28);
    let hold = 0;
    for (let i = 0; i < ch.length; i++) {
      if (i % step === 0) hold = (Math.random() * 2 - 1) * 0.16;
      ch[i] = hold;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start();
  } catch {}
}

function startMissingnoGlitchLoop() {
  const canvas = $('#missingnoGlitchCanvas');
  const scan = $('#missingnoScanlines');
  const video = $('#missingnoVideo');
  if (scan) scan.hidden = false;
  if (!canvas) return;
  canvas.hidden = false;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const drawFrame = () => {
    if (!missingnoGlitchActive) return;
    const w = Math.max(320, Math.floor(window.innerWidth / 2));
    const h = Math.max(180, Math.floor(window.innerHeight / 2));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);

    if (video && video.readyState >= 2) {
      try {
        ctx.globalAlpha = 0.55;
        ctx.drawImage(video, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 10, w, h);
        const slices = 7 + Math.floor(Math.random() * 10);
        for (let i = 0; i < slices; i++) {
          const sy = Math.floor(Math.random() * (video.videoHeight || 240));
          const sh = Math.max(4, Math.floor(Math.random() * 42));
          const dy = Math.floor((sy / Math.max(1, video.videoHeight || 240)) * h);
          const dh = Math.max(4, Math.floor((sh / Math.max(1, video.videoHeight || 240)) * h));
          const dx = Math.floor((Math.random() - 0.5) * 90);
          ctx.globalAlpha = 0.85;
          ctx.drawImage(video, 0, sy, video.videoWidth || 320, sh, dx, dy, w, dh);
        }
      } catch {}
    }

    // Classic MissingNo. pixel block corruption
    const palette = ['#000000', '#ffffff', '#00ffff', '#ff00ff', '#ff2a6d', '#9ca3af', '#18181b'];
    const blocks = 18 + Math.floor(Math.random() * 26);
    for (let i = 0; i < blocks; i++) {
      ctx.globalAlpha = 0.45 + Math.random() * 0.5;
      ctx.fillStyle = palette[Math.floor(Math.random() * palette.length)];
      const bw = 8 + Math.floor(Math.random() * 72);
      const bh = 4 + Math.floor(Math.random() * 28);
      const bx = Math.floor(Math.random() * w);
      const by = Math.floor(Math.random() * h);
      ctx.fillRect(bx, by, bw, bh);
    }

    // Horizontal chromatic tear bars
    const bars = 4 + Math.floor(Math.random() * 7);
    for (let i = 0; i < bars; i++) {
      ctx.globalAlpha = 0.35 + Math.random() * 0.4;
      ctx.fillStyle = Math.random() > 0.5 ? '#00f5ff' : '#ff0099';
      ctx.fillRect(0, Math.floor(Math.random() * h), w, 1 + Math.floor(Math.random() * 5));
    }

    // Glitchy MissingNo. glyphs
    ctx.globalAlpha = 0.85;
    ctx.font = 'bold 14px monospace';
    const tags = ['MISSINGNO.', '0x00FF', 'ERR_MEM', '▓▓░░██', 'GLITCH'];
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = palette[Math.floor(Math.random() * 4) + 1];
      ctx.fillText(tags[Math.floor(Math.random() * tags.length)], Math.random() * (w - 80), 20 + Math.random() * (h - 24));
    }

    missingnoGlitchRaf = requestAnimationFrame(drawFrame);
  };

  if (missingnoGlitchRaf) cancelAnimationFrame(missingnoGlitchRaf);
  missingnoGlitchRaf = requestAnimationFrame(drawFrame);

  if (missingnoGlitchAudioTimer) clearInterval(missingnoGlitchAudioTimer);
  playMissingnoGlitchBurst();
  missingnoGlitchAudioTimer = setInterval(() => {
    if (!missingnoGlitchActive) {
      clearInterval(missingnoGlitchAudioTimer);
      missingnoGlitchAudioTimer = null;
      return;
    }
    if (Math.random() > 0.35) playMissingnoGlitchBurst();
  }, 190);
}

function enterMissingnoGlitchMode() {
  if (!missingnoLocked || missingnoGlitchActive) return;
  missingnoGlitchActive = true;
  document.body.dataset.missingnoGlitch = 'true';
  requestMissingnoFullscreen();
  startMissingnoGlitchLoop();
}

function attemptPlayMissingno(video, { forceMuted = false } = {}) {
  if (!video || !missingnoLocked) return;
  video.autoplay = true;
  video.loop = false;
  video.removeAttribute('loop');
  video.playsInline = true;
  video.muted = forceMuted;
  const p = video.play();
  if (p && typeof p.catch === 'function') {
    p.catch(() => {
      if (!missingnoLocked) return;
      video.muted = true;
      video.play().catch(() => {});
    });
  }
}

async function triggerMissingnoMode() {
  missingnoLocked = true;
  missingnoGlitchActive = false;
  delete document.body.dataset.missingnoGlitch;
  if ($('#missingnoGlitchCanvas')) $('#missingnoGlitchCanvas').hidden = true;
  if ($('#missingnoScanlines')) $('#missingnoScanlines').hidden = true;
  document.body.dataset.missingno = 'true';
  try { hideMenu(); } catch {}
  try { closeOmniboxSuggestions?.(); } catch {}
  try { document.querySelectorAll('dialog[open]').forEach(d => d.close?.()); } catch {}
  try { document.activeElement?.blur?.(); } catch {}
  const video = $('#missingnoVideo');
  if (!video) return;

  video.autoplay = true;
  video.loop = false;
  video.removeAttribute('loop');
  video.playsInline = true;
  video.setAttribute('autoplay', '');
  video.setAttribute('playsinline', '');

  const srcUrl = await ensureMissingnoVideoUrl();
  if (!missingnoLocked) return;

  if (video.src !== srcUrl) {
    video.src = srcUrl;
    video.load();
  } else {
    try { video.currentTime = 0; } catch {}
  }
  attemptPlayMissingno(video, { forceMuted: false });

  const onReady = () => {
    if (missingnoLocked && !missingnoGlitchActive && video.paused) attemptPlayMissingno(video, { forceMuted: false });
  };
  video.addEventListener('loadeddata', onReady, { once: true });
  video.addEventListener('canplay', onReady, { once: true });

  if (missingnoWatchdog) clearInterval(missingnoWatchdog);
  let tries = 0;
  missingnoWatchdog = setInterval(() => {
    if (!missingnoLocked || missingnoGlitchActive || (!video.paused && video.currentTime > 0.1) || tries++ > 25) {
      clearInterval(missingnoWatchdog);
      missingnoWatchdog = null;
      return;
    }
    attemptPlayMissingno(video, { forceMuted: tries > 2 });
  }, 350);
}

function initMissingno() {
  const video = $('#missingnoVideo');
  video?.addEventListener('ended', () => {
    enterMissingnoGlitchMode();
  });
  const handleInteraction = () => {
    if (!missingnoLocked) return;
    if (missingnoGlitchActive) {
      requestMissingnoFullscreen();
      return;
    }
    const v = $('#missingnoVideo');
    if (v) {
      if (v.muted) v.muted = false;
      if (v.paused && !v.ended) v.play().catch(() => {});
    }
  };
  document.addEventListener('pointerdown', handleInteraction, { capture: true });
  window.addEventListener('keydown', event => {
    if (!missingnoLocked) return;
    handleInteraction();
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true });
}

function initWindowResizeOverlay() {
  const overlay = $('#windowResizeOverlay');
  const dimsEl = $('#windowResizeDims');
  if (!overlay || !dimsEl) return;

  let lastW = window.innerWidth;
  let lastH = window.innerHeight;
  let hideTimer = 0;

  const isLightTheme = () => {
    const theme = document.body.dataset.theme || 'firefox';
    if (document.body.style.colorScheme === 'light') return true;
    return ['light', 'frutiger-aero', 'sakura', 'material-you'].includes(theme);
  };

  const showResizeOverlay = () => {
    if (document.body.dataset.missingno === 'true') return;
    const w = Math.round(window.innerWidth);
    const h = Math.round(window.innerHeight);
    if (w === lastW && h === lastH) return;
    lastW = w;
    lastH = h;
    dimsEl.textContent = `${w} × ${h}`;
    overlay.dataset.resizeTone = isLightTheme() ? 'light' : 'dark';
    overlay.hidden = false;
    overlay.classList.add('active');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      overlay.classList.remove('active');
      hideTimer = setTimeout(() => {
        if (!overlay.classList.contains('active')) overlay.hidden = true;
      }, 180);
    }, 480);
  };

  window.addEventListener('resize', showResizeOverlay, { passive: true });
}

[
  ['VaultUI', initVaultUI],
  ['CalcPage', initCalcPage],
  ['ExtensionStudio', initExtensionStudio],
  ['ThemeStudio', initThemeStudio],
  ['TaskbarCustomizer', initTaskbarCustomizer],
  ['StartPageEnhancements', initStartPageEnhancements],
  ['DevosAuth', initDevosAuth],
  ['DirectSocketsChat', initDirectSocketsChat],
  ['FennecSupabaseChat', initFennecSupabaseChat],
  ['AirCastPage', initAirCastPage],
  ['Missingno', initMissingno],
  ['WindowResizeOverlay', initWindowResizeOverlay],
  ['FirstRunSetup', initFirstRunSetup]
].forEach(([label, fn]) => {
  try { fn(); }
  catch (err) { console.error(`Error inicializando ${label}:`, err); }
});
restoreSession();
if (!state.tabs.length) makeTab();
try { seedDefaultPackages(); } catch (err) { console.error('Error seedDefaultPackages:', err); }
try { renderUpdateStatusUI(); } catch {}
setTimeout(() => { checkForUpdates({ manual: false }); }, 2200);
if (localStorage.getItem('fennecSetupCompleted') !== '1' && !hadSavedDataAtBoot) {
  try { openFirstRunSetup(); } catch {}
} else if (localStorage.getItem('fennecSetupCompleted') !== '1') {
  try { localStorage.setItem('fennecSetupCompleted', '1'); } catch {}
}
window.addEventListener('pagehide', saveSession);

