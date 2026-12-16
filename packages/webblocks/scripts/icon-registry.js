const GROUPS = [
  {
    category: 'controls',
    contexts: ['controls'],
    keywords: ['ui', 'control'],
    names: ['Menu', 'PanelLeft', 'PanelRight', 'Sidebar', 'ChevronLeft', 'ChevronRight', 'ChevronUp', 'ChevronDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'ArrowUpDown', 'ArrowUpCircle', 'LogOut']
  },
  {
    category: 'actions',
    contexts: ['actions'],
    keywords: ['action', 'command'],
    names: ['Plus', 'Minus', 'X', 'Check', 'Pencil', 'Trash', 'Trash2', 'Copy', 'Save', 'Download', 'Upload', 'RotateCw', 'RotateCcw', 'Repeat', 'ExternalLink', 'Link', 'Unlink']
  },
  {
    category: 'visibility',
    contexts: ['state'],
    keywords: ['view', 'state'],
    names: ['Search', 'Eye', 'EyeOff']
  },
  {
    category: 'editorial',
    contexts: ['editorial'],
    keywords: ['content', 'editorial'],
    names: ['Star', 'StarFilled', 'Bookmark', 'Heart', 'Share2', 'Book', 'BookOpen', 'Box', 'GraduationCap']
  },
  {
    category: 'content',
    contexts: ['content'],
    keywords: ['content', 'document'],
    names: ['FileText', 'Files', 'StickyNote', 'Heading', 'Type', 'List', 'ListOrdered', 'Quote', 'Code', 'PenTool', 'Newspaper', 'ClipboardList', 'ListChecks']
  },
  {
    category: 'media',
    contexts: ['media'],
    keywords: ['media', 'asset'],
    names: ['Image', 'Images', 'Camera', 'Video', 'Play', 'Pause', 'Volume2', 'Mic', 'Music', 'Film', 'Clapperboard']
  },
  {
    category: 'files',
    contexts: ['files'],
    keywords: ['file', 'folder'],
    names: ['Folder', 'FolderOpen', 'FolderTree', 'File', 'FilePlus', 'FileCode', 'FileImage', 'FileArchive', 'FileSearch', 'Receipt', 'FolderPlus', 'FileX', 'FileLock', 'ArchiveRestore']
  },
  {
    category: 'commerce',
    contexts: ['commerce'],
    keywords: ['commerce', 'billing'],
    names: ['ShoppingCart', 'ShoppingBag', 'Store', 'Package', 'CreditCard', 'Wallet', 'BadgePercent', 'Banknote', 'HandCoins', 'ReceiptText', 'Calculator', 'Tag']
  },
  {
    category: 'communication',
    contexts: ['communication'],
    keywords: ['message', 'communication'],
    names: ['Mail', 'Send', 'Inbox', 'MessageSquare', 'MessagesSquare', 'Phone', 'Bell', 'BellRing', 'AtSign', 'Globe', 'MapPin', 'Languages', 'Megaphone', 'MessageCircle', 'MessageCircleMore', 'Headset']
  },
  {
    category: 'brands',
    contexts: ['branding'],
    keywords: ['brand', 'social'],
    names: ['Briefcase', 'Building2', 'Github', 'Linkedin', 'Twitter', 'Instagram', 'Youtube']
  },
  {
    category: 'users',
    contexts: ['identity'],
    keywords: ['user', 'identity'],
    names: ['User', 'UserRound', 'Users', 'Contact', 'BadgeCheck', 'Shield', 'ShieldCheck', 'Lock', 'KeyRound', 'Fingerprint', 'UserPlus', 'LockOpen', 'Ban']
  },
  {
    category: 'system',
    contexts: ['system'],
    keywords: ['system', 'settings'],
    names: ['Settings', 'SlidersHorizontal', 'ToggleLeft', 'ToggleRight', 'Wrench', 'Hammer', 'Bug', 'Database', 'Server', 'Plug', 'Cpu', 'Terminal', 'SquareTerminal', 'Layers', 'MemoryStick', 'DatabaseBackup']
  },
  {
    category: 'analytics',
    contexts: ['analytics'],
    keywords: ['analytics', 'reporting'],
    names: ['LayoutDashboard', 'BarChart', 'BarChart2', 'BarChart3', 'LineChart', 'PieChart', 'AreaChart', 'Activity', 'Gauge', 'Target', 'TrendingUp', 'Calendar', 'History', 'Clock']
  },
  {
    category: 'layout',
    contexts: ['layout'],
    keywords: ['layout', 'structure'],
    names: ['Home', 'Layout', 'LayoutGrid', 'Columns2', 'Rows2', 'Square', 'RectangleHorizontal', 'GripVertical', 'Maximize2', 'Minimize2', 'MousePointer2', 'Palette', 'Sparkles', 'Blocks', 'Component', 'Network', 'MousePointerClick']
  },
  {
    category: 'theme',
    contexts: ['theme'],
    keywords: ['theme', 'appearance'],
    names: ['Sun', 'Moon', 'SunMoon']
  },
  {
    category: 'devices',
    contexts: ['devices'],
    keywords: ['device', 'platform'],
    names: ['Monitor', 'Laptop', 'TabletSmartphone', 'Smartphone', 'Tablet', 'Watch', 'Printer', 'Router', 'Wifi', 'Cloud', 'Route']
  },
  {
    category: 'status',
    contexts: ['status'],
    keywords: ['status', 'feedback'],
    names: ['Info', 'HelpCircle', 'CircleHelp', 'OctagonAlert', 'TriangleAlert', 'Circle', 'CircleDot', 'Rocket', 'Cookie']
  }
];

// Hand-drawn project marks living in src/css/icons/webblocks-brand-icons.svg.
// Kept out of GROUPS on purpose: update-icons.js fetches GROUPS names from the
// Lucide CDN, and these have no Lucide counterpart.
const BRAND_ICONS = [
  {
    slug: 'brand-cms',
    label: 'WebBlocks CMS',
    categories: ['brand'],
    contexts: ['brand', 'product'],
    keywords: ['brand', 'logo', 'product', 'webblocks', 'cms', 'content', 'blocks']
  }
];

const OVERRIDES = {
  'message-circle': {
    contexts: ['navigation', 'communication'],
    keywords: ['chat', 'conversation', 'reply']
  },
  'message-circle-more': {
    contexts: ['navigation', 'communication'],
    keywords: ['chat', 'conversations', 'inbox']
  },
  'clock': {
    contexts: ['navigation', 'analytics'],
    keywords: ['time', 'availability', 'waiting']
  },
  'tag': {
    contexts: ['navigation', 'commerce'],
    keywords: ['tag', 'service', 'category']
  },
  'link': {
    contexts: ['navigation', 'actions'],
    keywords: ['link', 'url', 'redirect']
  },
  'unlink': {
    contexts: ['navigation', 'actions'],
    keywords: ['unlink', 'detach', 'url']
  },
  'graduation-cap': {
    contexts: ['navigation', 'editorial'],
    keywords: ['education', 'quiz', 'learning']
  },
  'blocks': {
    contexts: ['navigation', 'layout'],
    keywords: ['blocks', 'builder', 'content']
  },
  'component': {
    contexts: ['navigation', 'layout'],
    keywords: ['component', 'shared', 'reusable']
  },
  'network': {
    contexts: ['navigation', 'layout'],
    keywords: ['navigation', 'hierarchy', 'tree']
  },
  'mouse-pointer-click': {
    contexts: ['navigation', 'layout'],
    keywords: ['engagement', 'interaction', 'click']
  },
  'database-backup': {
    contexts: ['navigation', 'system'],
    keywords: ['database', 'backup', 'storage']
  },
  'archive-restore': {
    contexts: ['navigation', 'files'],
    keywords: ['archive', 'restore', 'recovery']
  },
  'clipboard-list': {
    contexts: ['navigation', 'content'],
    keywords: ['form', 'submission', 'answers']
  },
  'list-checks': {
    contexts: ['navigation', 'content'],
    keywords: ['poll', 'choices', 'checklist']
  },
  'headset': {
    contexts: ['navigation', 'communication'],
    keywords: ['support', 'operator', 'help']
  },

  'shopping-cart': {
    contexts: ['commerce', 'navigation'],
    keywords: ['shopping', 'cart', 'commerce', 'billing', 'basket', 'checkout']
  },
  home: {
    contexts: ['navigation', 'dashboard'],
    keywords: ['home', 'start', 'dashboard']
  },
  rocket: {
    contexts: ['navigation', 'onboarding'],
    keywords: ['rocket', 'launch', 'start', 'getting-started']
  },
  layers: {
    contexts: ['navigation', 'architecture'],
    keywords: ['layers', 'architecture', 'structure']
  },
  palette: {
    contexts: ['navigation', 'theme'],
    keywords: ['palette', 'foundation', 'design', 'tokens']
  },
  layout: {
    contexts: ['navigation', 'layout'],
    keywords: ['layout', 'page', 'structure']
  },
  box: {
    categories: ['layout'],
    contexts: ['navigation', 'components'],
    keywords: ['box', 'primitives', 'components', 'ui']
  },
  star: {
    contexts: ['navigation', 'reference'],
    keywords: ['star', 'icons', 'reference', 'catalog']
  },
  'star-filled': {
    variantOf: 'Star',
    fill: 'currentColor',
    contexts: ['rating', 'state'],
    keywords: ['star', 'filled', 'solid', 'rating', 'favorite']
  },
  'layout-grid': {
    contexts: ['navigation', 'patterns'],
    keywords: ['patterns', 'grid', 'overview', 'sections']
  },
  'circle-dot': {
    contexts: ['navigation', 'overview'],
    keywords: ['overview', 'current', 'section', 'dot']
  },
  'layout-dashboard': {
    categories: ['layout'],
    contexts: ['navigation', 'dashboard'],
    keywords: ['dashboard', 'admin', 'workspace', 'shell']
  },
  settings: {
    contexts: ['navigation', 'settings'],
    keywords: ['settings', 'preferences', 'configuration']
  },
  'shield-check': {
    contexts: ['navigation', 'auth', 'security'],
    keywords: ['auth', 'security', 'login', 'access']
  },
  'file-text': {
    contexts: ['navigation', 'content'],
    keywords: ['content', 'document', 'text', 'page']
  },
  route: {
    contexts: ['navigation', 'structure'],
    keywords: ['route', 'breadcrumb', 'path', 'hierarchy']
  },
  images: {
    contexts: ['navigation', 'media'],
    keywords: ['images', 'gallery', 'photos', 'media']
  },
  cookie: {
    contexts: ['navigation', 'privacy'],
    keywords: ['cookie', 'privacy', 'consent', 'preferences']
  },
  megaphone: {
    categories: ['marketing'],
    contexts: ['navigation', 'marketing'],
    keywords: ['marketing', 'campaign', 'announce', 'promotion']
  },
  wrench: {
    contexts: ['navigation', 'tools'],
    keywords: ['tools', 'utilities', 'wrench', 'setup']
  },
  terminal: {
    contexts: ['navigation', 'developer'],
    keywords: ['terminal', 'developer', 'javascript', 'runtime']
  },
  code: {
    contexts: ['navigation', 'developer'],
    keywords: ['code', 'developer', 'playground', 'integration']
  },
  'square-terminal': {
    contexts: ['developer'],
    keywords: ['terminal', 'console', 'developer']
  },
  router: {
    contexts: ['network'],
    keywords: ['router', 'network', 'wifi']
  },
  search: {
    contexts: ['navigation', 'discovery'],
    keywords: ['search', 'find', 'lookup']
  },
  menu: {
    contexts: ['navigation'],
    keywords: ['menu', 'navigation', 'sidebar']
  },
  'chevron-left': {
    contexts: ['navigation'],
    keywords: ['back', 'previous', 'left']
  },
  'chevron-right': {
    contexts: ['navigation'],
    keywords: ['next', 'forward', 'right']
  },
  'arrow-left': {
    contexts: ['navigation'],
    keywords: ['back', 'previous', 'left']
  },
  'arrow-right': {
    contexts: ['navigation'],
    keywords: ['next', 'forward', 'right']
  },
  'arrow-up': {
    contexts: ['navigation'],
    keywords: ['up', 'move', 'sort', 'reorder']
  },
  'arrow-down': {
    contexts: ['navigation'],
    keywords: ['down', 'move', 'sort', 'reorder']
  },
  'arrow-up-down': {
    contexts: ['navigation', 'sorting'],
    keywords: ['up', 'down', 'sort', 'reorder', 'drag']
  },
  'grip-vertical': {
    contexts: ['layout', 'sorting'],
    keywords: ['grip', 'vertical', 'drag', 'reorder', 'handle']
  }
};

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function toKebab(str) {
  return str
    .replace(/([A-Z])/g, (m, c, i) => (i > 0 ? '-' : '') + c.toLowerCase())
    .replace(/--+/g, '-');
}

function toLabel(str) {
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Za-z])(\d+)/g, '$1 $2')
    .replace(/(\d+)([A-Za-z])/g, '$1 $2')
    .trim();
}

function tokenize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function buildIconRegistry() {
  const registry = [];

  for (const group of GROUPS) {
    for (const name of group.names) {
      const slug = toKebab(name);
      const label = toLabel(name);
      const override = OVERRIDES[slug] || {};
      const categories = unique([group.category].concat(override.categories || []));
      const contexts = unique([].concat(group.contexts || [], override.contexts || []));
      const keywords = unique(
        tokenize(slug)
          .concat(tokenize(label))
          .concat(group.keywords || [])
          .concat(override.keywords || [])
      );

      registry.push({
        name,
        ...(override.variantOf ? { variantOf: override.variantOf, fill: override.fill } : {}),
        slug,
        label,
        cssClass: `wb-icon-${slug}`,
        source: 'webblocks-ui',
        categories,
        contexts,
        keywords
      });
    }
  }

  return registry;
}

function buildBrandIconRegistry() {
  return BRAND_ICONS.map((icon) => ({
    name: icon.label,
    slug: icon.slug,
    label: icon.label,
    cssClass: `wb-icon-${icon.slug}`,
    source: 'webblocks-brand',
    categories: unique(['brand'].concat(icon.categories || [])),
    contexts: unique(icon.contexts || []),
    keywords: unique(tokenize(icon.slug).concat(icon.keywords || []))
  }));
}

module.exports = {
  GROUPS,
  BRAND_ICONS,
  ICON_REGISTRY: buildIconRegistry(),
  BRAND_ICON_REGISTRY: buildBrandIconRegistry(),
  toKebab,
  toLabel
};
