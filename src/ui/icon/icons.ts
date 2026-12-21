/**
 * The icon set — a curated registry over `lucide-react`.
 *
 * Depending on the package means new icons cost one line, upstream fixes arrive by version bump,
 * and nothing renders through `innerHTML`.
 *
 * **Keys are the kebab-case of the Lucide component they map to**, so the two never disagree and
 * a reader can go from either direction without consulting a table. Lucide renamed several
 * components after the snapshot this kit shipped (`AlertTriangle` → `TriangleAlert`), and the
 * eight pre-rename names are kept working by `LEGACY_ICON_NAMES` below rather than by leaving
 * mismatched pairs scattered through this map.
 *
 * One mapping is not mechanical and must not be "tidied": `circle-check-big` is a tick
 * overflowing an open circle. Lucide also ships `CircleCheck`, a tick *enclosed* by a closed
 * circle — a different drawing, and not the one this set has ever used.
 *
 * Adding an icon: import it from `lucide-react` and add one line here, keyed in kebab-case.
 * `IconName` and `iconNames` derive from this object, so nothing else needs touching.
 */
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Calendar,
  ChartColumn,
  ChartLine,
  ChartPie,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheckBig,
  CircleX,
  CircleHelp,
  Clock,
  Command,
  Copy,
  Cpu,
  Database,
  Download,
  Ellipsis,
  ExternalLink,
  FileText,
  FileX,
  Film,
  Filter,
  FileCheck,
  Gauge,
  GitBranch,
  GraduationCap,
  Grip,
  Handshake,
  Image as ImageIcon,
  Inbox,
  Info,
  Layers,
  LayoutGrid,
  Library,
  Lightbulb,
  Link as LinkIcon,
  List,
  Lock,
  Mail,
  Megaphone,
  MessageSquare,
  Minus,
  Monitor,
  Network,
  Package,
  Play,
  Pencil,
  PenLine,
  PenTool,
  Plus,
  Printer,
  Rocket,
  Route,
  Search,
  SearchX,
  Send,
  Shield,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Terminal,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
  type LucideIcon,
  Users,
  Video,
  WandSparkles,
  WifiOff,
  X,
  Zap,
  ZoomIn,
  Bell,
  CircleAlert,
  ClipboardList,
  Cloud,
  CloudUpload,
  FileArchive,
  House,
  Menu,
  OctagonX,
  Paperclip,
  RotateCcw,
  Upload,
  User,
} from 'lucide-react';

import { SOCIAL_GLYPHS } from './socialGlyphs';

export const ICONS = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'book-open': BookOpen,
  bot: Bot,
  briefcase: Briefcase,
  calendar: Calendar,
  'chart-column': ChartColumn,
  'chart-line': ChartLine,
  'chart-pie': ChartPie,
  check: Check,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'circle-check-big': CircleCheckBig,
  'circle-x': CircleX,
  'circle-help': CircleHelp,
  clock: Clock,
  command: Command,
  copy: Copy,
  cpu: Cpu,
  database: Database,
  download: Download,
  ellipsis: Ellipsis,
  'external-link': ExternalLink,
  'file-text': FileText,
  'file-x': FileX,
  film: Film,
  filter: Filter,
  'file-check': FileCheck,
  gauge: Gauge,
  'git-branch': GitBranch,
  'graduation-cap': GraduationCap,
  grip: Grip,
  handshake: Handshake,
  image: ImageIcon,
  inbox: Inbox,
  info: Info,
  layers: Layers,
  'layout-grid': LayoutGrid,
  library: Library,
  lightbulb: Lightbulb,
  link: LinkIcon,
  list: List,
  lock: Lock,
  mail: Mail,
  megaphone: Megaphone,
  'message-square': MessageSquare,
  minus: Minus,
  monitor: Monitor,
  network: Network,
  package: Package,
  play: Play,
  'pen-line': PenLine,
  'pen-tool': PenTool,
  pencil: Pencil,
  plus: Plus,
  printer: Printer,
  rocket: Rocket,
  route: Route,
  search: Search,
  'search-x': SearchX,
  send: Send,
  shield: Shield,
  settings: Settings,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  star: Star,
  target: Target,
  terminal: Terminal,
  'thumbs-down': ThumbsDown,
  'thumbs-up': ThumbsUp,
  'trash-2': Trash2,
  'trending-down': TrendingDown,
  'trending-up': TrendingUp,
  'triangle-alert': TriangleAlert,
  users: Users,
  video: Video,
  'wand-sparkles': WandSparkles,
  'wifi-off': WifiOff,
  x: X,
  zap: Zap,
  'zoom-in': ZoomIn,
  bell: Bell,
  'circle-alert': CircleAlert,
  'clipboard-list': ClipboardList,
  cloud: Cloud,
  'cloud-upload': CloudUpload,
  'file-archive': FileArchive,
  house: House,
  menu: Menu,
  'octagon-x': OctagonX,
  paperclip: Paperclip,
  'rotate-ccw': RotateCcw,
  upload: Upload,
  user: User,
} satisfies Record<string, LucideIcon>;

/**
 * Lucide, plus the four social marks of `socialGlyphs.tsx`.
 *
 * One lookup rather than two, so a call site never has to know which registry a name belongs to.
 * This registry exists for the data-driven case, where the name arrives from a nav table or a CMS
 * field and cannot be a literal.
 */
export const ALL_ICONS = { ...ICONS, ...SOCIAL_GLYPHS };

/**
 * The names this build ships. A real union now — it used to be
 * `keyof Record<string, string>`, i.e. `string`, which is why nothing could be typed against it.
 */
export type IconName = keyof typeof ALL_ICONS;

/**
 * Pre-rename names, still accepted by `Icon`.
 *
 * Lucide renamed these components after this set was first vendored, and all eight have live
 * call sites across the kit's consumers — so they cannot simply be dropped, and putting them in
 * `ICONS` would mean eight entries whose key contradicts the component beside it. Keeping them
 * here instead means the main map stays self-consistent and the debt is one visible block with
 * an obvious end state: when no consumer passes these, delete this object.
 *
 * Deliberately NOT part of `iconNames` — a picker or docs page should offer each glyph once,
 * under its current name.
 */
export const LEGACY_ICON_NAMES: Record<string, IconName> = {
  'alert-triangle': 'triangle-alert',
  'bar-chart-3': 'chart-column',
  'check-circle': 'circle-check-big',
  'edit-3': 'pen-line',
  'help-circle': 'circle-help',
  'line-chart': 'chart-line',
  'pie-chart': 'chart-pie',
  'wand-2': 'wand-sparkles',
};

/**
 * Sorted, for a picker or a docs page. Current names only — see `LEGACY_ICON_NAMES`.
 *
 * Components only: Storybook's docgen can tag a spread registry with `displayName` and
 * `__docgenInfo` as if it were a component, so under Storybook the spread above may carry those
 * keys too, and offering them as names crashed the All icons story.
 */
export const iconNames = Object.keys(ALL_ICONS)
  .filter((name) => {
    const glyph: unknown = ALL_ICONS[name as IconName];
    return typeof glyph === 'function' || (typeof glyph === 'object' && glyph !== null && '$$typeof' in glyph);
  })
  .sort();
