import Activity01Icon from "@hugeicons/core-free-icons/Activity01Icon"
import Add01Icon from "@hugeicons/core-free-icons/Add01Icon"
import Alert02Icon from "@hugeicons/core-free-icons/Alert02Icon"
import Archive02Icon from "@hugeicons/core-free-icons/Archive02Icon"
import ArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon"
import ArrowRight01Icon from "@hugeicons/core-free-icons/ArrowRight01Icon"
import BubbleChatIcon from "@hugeicons/core-free-icons/BubbleChatIcon"
import Calendar03Icon from "@hugeicons/core-free-icons/Calendar03Icon"
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon"
import ChartLineData01Icon from "@hugeicons/core-free-icons/ChartLineData01Icon"
import CheckmarkCircle02Icon from "@hugeicons/core-free-icons/CheckmarkCircle02Icon"
import CircleIcon from "@hugeicons/core-free-icons/CircleIcon"
import DashboardSquare01Icon from "@hugeicons/core-free-icons/DashboardSquare01Icon"
import Delete02Icon from "@hugeicons/core-free-icons/Delete02Icon"
import Edit02Icon from "@hugeicons/core-free-icons/Edit02Icon"
import FavouriteIcon from "@hugeicons/core-free-icons/FavouriteIcon"
import File02Icon from "@hugeicons/core-free-icons/File02Icon"
import FilterHorizontalIcon from "@hugeicons/core-free-icons/FilterHorizontalIcon"
import FireIcon from "@hugeicons/core-free-icons/FireIcon"
import Flag03Icon from "@hugeicons/core-free-icons/Flag03Icon"
import Idea01Icon from "@hugeicons/core-free-icons/Idea01Icon"
import InLoveIcon from "@hugeicons/core-free-icons/InLoveIcon"
import InformationCircleIcon from "@hugeicons/core-free-icons/InformationCircleIcon"
import LinkSquare02Icon from "@hugeicons/core-free-icons/LinkSquare02Icon"
import Location01Icon from "@hugeicons/core-free-icons/Location01Icon"
import LockPasswordIcon from "@hugeicons/core-free-icons/LockPasswordIcon"
import Logout03Icon from "@hugeicons/core-free-icons/Logout03Icon"
import Mail01Icon from "@hugeicons/core-free-icons/Mail01Icon"
import Menu01Icon from "@hugeicons/core-free-icons/Menu01Icon"
import NeutralIcon from "@hugeicons/core-free-icons/NeutralIcon"
import Notification03Icon from "@hugeicons/core-free-icons/Notification03Icon"
import RefreshIcon from "@hugeicons/core-free-icons/RefreshIcon"
import RepeatIcon from "@hugeicons/core-free-icons/RepeatIcon"
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon"
import SentIcon from "@hugeicons/core-free-icons/SentIcon"
import Settings02Icon from "@hugeicons/core-free-icons/Settings02Icon"
import SidebarLeftIcon from "@hugeicons/core-free-icons/SidebarLeftIcon"
import SmileIcon from "@hugeicons/core-free-icons/SmileIcon"
import LeftToRightListBulletIcon from "@hugeicons/core-free-icons/LeftToRightListBulletIcon"
import Target02Icon from "@hugeicons/core-free-icons/Target02Icon"
import UserAdd01Icon from "@hugeicons/core-free-icons/UserAdd01Icon"
import UserGroupIcon from "@hugeicons/core-free-icons/UserGroupIcon"
import ViewIcon from "@hugeicons/core-free-icons/ViewIcon"
import ViewOffSlashIcon from "@hugeicons/core-free-icons/ViewOffSlashIcon"
import Wallet01Icon from "@hugeicons/core-free-icons/Wallet01Icon"
import WorryIcon from "@hugeicons/core-free-icons/WorryIcon"
import { Hugeicon, type HugeiconProps } from "../hugeicon"

const ICONS = {
  activity: Activity01Icon,
  alert: Alert02Icon,
  archive: Archive02Icon,
  back: ArrowLeft01Icon,
  bell: Notification03Icon,
  calendar: Calendar03Icon,
  chart: ChartLineData01Icon,
  chat: BubbleChatIcon,
  check: CheckmarkCircle02Icon,
  circle: CircleIcon,
  close: Cancel01Icon,
  dashboard: DashboardSquare01Icon,
  edit: Edit02Icon,
  external: LinkSquare02Icon,
  filter: FilterHorizontalIcon,
  fire: FireIcon,
  flag: Flag03Icon,
  goal: Target02Icon,
  heart: FavouriteIcon,
  hide: ViewOffSlashIcon,
  idea: Idea01Icon,
  info: InformationCircleIcon,
  location: Location01Icon,
  lock: LockPasswordIcon,
  logout: Logout03Icon,
  mail: Mail01Icon,
  menu: Menu01Icon,
  "mood-good": SmileIcon,
  "mood-great": InLoveIcon,
  "mood-low": WorryIcon,
  "mood-neutral": NeutralIcon,
  next: ArrowRight01Icon,
  plus: Add01Icon,
  refresh: RefreshIcon,
  repeat: RepeatIcon,
  report: File02Icon,
  search: Search01Icon,
  send: SentIcon,
  settings: Settings02Icon,
  sidebar: SidebarLeftIcon,
  table: LeftToRightListBulletIcon,
  trash: Delete02Icon,
  "user-add": UserAdd01Icon,
  users: UserGroupIcon,
  view: ViewIcon,
  wallet: Wallet01Icon,
}

export type AdminIconName = keyof typeof ICONS

/** The admin area's icons. Decorative: label what holds them. */
export function Icon({ name, size = 20, ...props }: HugeiconProps & { name: AdminIconName }) {
  return <Hugeicon drawing={ICONS[name]} size={size} {...props} />
}
