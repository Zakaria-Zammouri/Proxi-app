import {
  FontAwesomeIcon,
  type FontAwesomeIconStyle,
} from "@fortawesome/react-native-fontawesome";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import {
  faArrowLeft,
  faArrowRight,
  faArrowUpRightFromSquare,
  faBagShopping,
  faBell,
  faBicycle,
  faBox,
  faBoxOpen,
  faCalendarDays,
  faCamera,
  faCartShopping,
  faCheck,
  faChevronDown,
  faChevronRight,
  faChevronUp,
  faCircleCheck,
  faCircleQuestion,
  faCircleXmark,
  faClipboardList,
  faClock,
  faCompass,
  faCreditCard,
  faEnvelope,
  faEye,
  faEyeSlash,
  faGear,
  faGrip,
  faHeadphones,
  faHeart,
  faHouse,
  faImage,
  faLocationArrow,
  faLocationDot,
  faLock,
  faMagnifyingGlass,
  faMinus,
  faMoneyBill,
  faPills,
  faPhone,
  faPlus,
  faPowerOff,
  faRightFromBracket,
  faShieldHalved,
  faShirt,
  faSprayCanSparkles,
  faStar,
  faStore,
  faTag,
  faTrash,
  faTrashCan,
  faTriangleExclamation,
  faUser,
  faUtensils,
  faWallet,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import type { ColorValue } from "react-native";

/**
 * Jeu d'icônes professionnel du projet, basé sur Font Awesome.
 *
 * Les composants gardent la même API que les anciennes icônes
 * (`size`, `color`, `style`) afin d'être utilisés directement en JSX.
 */
export type IconProps = {
  size?: number;
  color?: ColorValue;
  style?: FontAwesomeIconStyle;
  /** Accepté pour compatibilité mais non utilisé (icônes pleines). */
  fill?: string;
  strokeWidth?: number;
};

function createIcon(icon: IconDefinition) {
  return function Icon({ size = 18, color, style }: IconProps) {
    return (
      <FontAwesomeIcon
        icon={icon}
        size={size}
        color={typeof color === "string" ? color : undefined}
        style={style}
      />
    );
  };
}

// Navigation & actions générales
export const ArrowLeft = createIcon(faArrowLeft);
export const ArrowRight = createIcon(faArrowRight);
export const ArrowUpRight = createIcon(faArrowUpRightFromSquare);
export const ChevronDown = createIcon(faChevronDown);
export const ChevronRight = createIcon(faChevronRight);
export const ChevronUp = createIcon(faChevronUp);
export const Plus = createIcon(faPlus);
export const Minus = createIcon(faMinus);
export const X = createIcon(faXmark);
export const Check = createIcon(faCheck);
export const Search = createIcon(faMagnifyingGlass);
export const SearchX = createIcon(faMagnifyingGlass);
export const Settings = createIcon(faGear);
export const LogOut = createIcon(faRightFromBracket);
export const Power = createIcon(faPowerOff);

// Statuts & informations
export const Bell = createIcon(faBell);
export const Calendar = createIcon(faCalendarDays);
export const CheckCircle2 = createIcon(faCircleCheck);
export const CircleCheck = createIcon(faCircleCheck);
export const CircleHelp = createIcon(faCircleQuestion);
export const Clock = createIcon(faClock);
export const Clock3 = createIcon(faClock);
export const XCircle = createIcon(faCircleXmark);
export const TriangleAlert = createIcon(faTriangleExclamation);
export const ShieldCheck = createIcon(faShieldHalved);

// Comptes & profils
export const UserRound = createIcon(faUser);
export const Mail = createIcon(faEnvelope);
export const LockKeyhole = createIcon(faLock);
export const Phone = createIcon(faPhone);

// Boutique & commerce
export const Home = createIcon(faHouse);
export const Compass = createIcon(faCompass);
export const Heart = createIcon(faHeart);
export const ShoppingBag = createIcon(faBagShopping);
export const Store = createIcon(faStore);
export const Package = createIcon(faBox);
export const PackageCheck = createIcon(faBoxOpen);
export const Tag = createIcon(faTag);
export const Star = createIcon(faStar);
export const Wallet = createIcon(faWallet);
export const CreditCard = createIcon(faCreditCard);
export const Banknote = createIcon(faMoneyBill);
export const ClipboardList = createIcon(faClipboardList);
export const Trash = createIcon(faTrash);
export const Trash2 = createIcon(faTrashCan);
export const ImagePlus = createIcon(faImage);
export const Camera = createIcon(faCamera);
export const Eye = createIcon(faEye);
export const EyeOff = createIcon(faEyeSlash);

// Livraison
export const Bike = createIcon(faBicycle);
export const MapPin = createIcon(faLocationDot);
export const Navigation = createIcon(faLocationArrow);

// Catégories
export const Grid = createIcon(faGrip);
export const Utensils = createIcon(faUtensils);
export const CartShopping = createIcon(faCartShopping);
export const Pills = createIcon(faPills);
export const Sparkles = createIcon(faSprayCanSparkles);
export const Headphones = createIcon(faHeadphones);
export const Shirt = createIcon(faShirt);
