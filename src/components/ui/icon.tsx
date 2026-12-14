import {
  Activity,
  Bell,
  LogOut,
  UserCog,
  AlertTriangle,
  BadgeCheck,
  BarChart3,
  Building2,
  CircleDot,
  ClipboardCheck,
  Clock,
  Cloud,
  Cpu,
  Database,
  FileCheck2,
  FileClock,
  FileText,
  Folder,
  Globe,
  HelpCircle,
  History,
  Home,
  Laptop,
  Moon,
  Sun,
  SunMoon,
  LayoutGrid,
  LayoutTemplate,
  MapPin,
  Plus,
  Radar,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Target,
  TrendingUp,
  User,
  Users,
  type LucideIcon,
  type LucideProps,
} from "lucide-react"

import type { IconName } from "@/models/icon"

/**
 * Registry that resolves serializable `IconName`s (used in models / API data)
 * to lucide components. TypeScript enforces that every IconName is mapped.
 */
const ICON_REGISTRY: Record<IconName, LucideIcon> = {
  activity: Activity,
  "alert-triangle": AlertTriangle,
  "badge-check": BadgeCheck,
  "bar-chart-3": BarChart3,
  "building-2": Building2,
  "circle-dot": CircleDot,
  "clipboard-check": ClipboardCheck,
  clock: Clock,
  cloud: Cloud,
  cpu: Cpu,
  database: Database,
  "file-check-2": FileCheck2,
  "file-clock": FileClock,
  "file-text": FileText,
  folder: Folder,
  globe: Globe,
  bell: Bell,
  "help-circle": HelpCircle,
  "log-out": LogOut,
  history: History,
  home: Home,
  laptop: Laptop,
  moon: Moon,
  sun: Sun,
  "sun-moon": SunMoon,
  "layout-grid": LayoutGrid,
  "layout-template": LayoutTemplate,
  "map-pin": MapPin,
  plus: Plus,
  radar: Radar,
  settings: Settings,
  shield: Shield,
  "shield-alert": ShieldAlert,
  "shield-check": ShieldCheck,
  target: Target,
  "trending-up": TrendingUp,
  user: User,
  "user-cog": UserCog,
  users: Users,
}

/** Renders a data-driven icon by name. Static UI icons may import lucide directly. */
function Icon({ name, ...props }: LucideProps & { name: IconName }) {
  const Component = ICON_REGISTRY[name]
  return <Component data-slot="icon" aria-hidden="true" {...props} />
}

export { Icon, ICON_REGISTRY }
