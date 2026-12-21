// Bootstrap Icons imported as SVG components: inlined at build time, no icon font to download.
// Browse https://icons.getbootstrap.com/ and add an import + entry to use a new one.
import ArrowLeft from 'bootstrap-icons/icons/arrow-left.svg';
import ArrowRight from 'bootstrap-icons/icons/arrow-right.svg';
import ArrowUp from 'bootstrap-icons/icons/arrow-up.svg';
import BoxArrowUpRight from 'bootstrap-icons/icons/box-arrow-up-right.svg';
import ChevronRight from 'bootstrap-icons/icons/chevron-right.svg';
import ClockHistory from 'bootstrap-icons/icons/clock-history.svg';
import CloudArrowUp from 'bootstrap-icons/icons/cloud-arrow-up.svg';
import CodeSlash from 'bootstrap-icons/icons/code-slash.svg';
import Cpu from 'bootstrap-icons/icons/cpu.svg';
import EmojiSmile from 'bootstrap-icons/icons/emoji-smile.svg';
import EnvelopeFill from 'bootstrap-icons/icons/envelope-fill.svg';
import GeoAltFill from 'bootstrap-icons/icons/geo-alt-fill.svg';
import Github from 'bootstrap-icons/icons/github.svg';
import JournalRichtext from 'bootstrap-icons/icons/journal-richtext.svg';
import Kanban from 'bootstrap-icons/icons/kanban.svg';
import Lightbulb from 'bootstrap-icons/icons/lightbulb.svg';
import LightningCharge from 'bootstrap-icons/icons/lightning-charge.svg';
import Linkedin from 'bootstrap-icons/icons/linkedin.svg';
import List from 'bootstrap-icons/icons/list.svg';
import Palette from 'bootstrap-icons/icons/palette.svg';
import Quote from 'bootstrap-icons/icons/quote.svg';
import Robot from 'bootstrap-icons/icons/robot.svg';
import RocketTakeoff from 'bootstrap-icons/icons/rocket-takeoff.svg';
import Search from 'bootstrap-icons/icons/search.svg';
import TelephoneFill from 'bootstrap-icons/icons/telephone-fill.svg';
import Translate from 'bootstrap-icons/icons/translate.svg';
import XLg from 'bootstrap-icons/icons/x-lg.svg';

export const icons = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'box-arrow-up-right': BoxArrowUpRight,
  'chevron-right': ChevronRight,
  'clock-history': ClockHistory,
  'cloud-arrow-up': CloudArrowUp,
  'code-slash': CodeSlash,
  cpu: Cpu,
  'emoji-smile': EmojiSmile,
  envelope: EnvelopeFill,
  'geo-alt': GeoAltFill,
  github: Github,
  'journal-richtext': JournalRichtext,
  kanban: Kanban,
  lightbulb: Lightbulb,
  'lightning-charge': LightningCharge,
  linkedin: Linkedin,
  list: List,
  palette: Palette,
  quote: Quote,
  robot: Robot,
  'rocket-takeoff': RocketTakeoff,
  search: Search,
  telephone: TelephoneFill,
  translate: Translate,
  'x-lg': XLg,
};

export type IconName = keyof typeof icons;
