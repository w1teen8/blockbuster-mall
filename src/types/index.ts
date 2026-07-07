// ---------- Theme / branding ----------

export interface MallThemeColors {
  background: string;
  backgroundAlt: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  border: string;
  ring: string;
  success: string;
  warning: string;
  destructive: string;
  destructiveForeground: string;
  heroFrom: string;
  heroVia: string;
  heroTo: string;
  chipBg: string;
}

export interface MallThemeRadius {
  card: string;
  chip: string;
  button: string;
  sheet: string;
}

export interface MallThemeFonts {
  display: string;
  body: string;
  displayTracking: string;
  displayTransform: "uppercase" | "none";
}

export type IconStyle = "circle-filled" | "square-soft";
export type BannerStyle = "spotlight" | "diagonal";
export type CardStyle = "ticket" | "soft";

export interface MallTheme {
  id: string;
  mode: "dark" | "light";
  colors: MallThemeColors;
  radius: MallThemeRadius;
  fonts: MallThemeFonts;
  iconStyle: IconStyle;
  bannerStyle: BannerStyle;
  cardStyle: CardStyle;
  pattern: "filmstrip" | "dots";
}

export interface MallContact {
  phoneGeneral: string;
  phoneInfo?: string;
  emailMarketing?: string;
  emailRental?: string;
  emailAdmin?: string;
  instagram?: string;
  facebook?: string;
}

export interface MallWorkingHours {
  everyday?: string;
  weekdays?: string;
  weekends?: string;
  adminOffice?: string;
}

export interface MallCoordinates {
  lat: number;
  lng: number;
}

export interface MallInfo {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  city: string;
  address: string;
  coords: MallCoordinates;
  hours: MallWorkingHours;
  contact: MallContact;
  wifiSsid: string;
  wifiPassword: string;
  parkingCapacity: number;
  parkingFreeMinutes: number;
  parkingRatePerHour: number; // грн/год після безкоштовного періоду
  totalStores: number;
  totalAreaSqm: number;
  theme: MallTheme;
}

// ---------- Floors ----------

export type FloorKind = "parking" | "retail" | "entertainment" | "food";

export interface Floor {
  id: string;
  level: number; // negative = underground / parking
  label: string;
  shortLabel: string;
  description: string;
  kind: FloorKind;
  categoryIds: string[];
}

// ---------- Categories ----------

export interface Category {
  id: string;
  name: string;
  icon: string; // lucide icon name
}

// ---------- Stores ----------

export interface StoreHours {
  open: string;
  close: string;
}

export interface MallStore {
  id: string;
  name: string;
  categoryId: string;
  floorId: string;
  unit: string;
  description: string;
  hours: StoreHours;
  phone?: string;
  tags: string[];
  accent: string; // hex used for logo tile
  mapX: number; // 0-100 percent position on floor svg map
  mapY: number; // 0-100 percent position on floor svg map
}

// ---------- Promotions ----------

export interface Promotion {
  id: string;
  title: string;
  description: string;
  storeId?: string;
  floorId?: string;
  validFrom: string; // ISO date
  validUntil: string; // ISO date
  accent: string;
  badge?: string;
}

// ---------- News ----------

export interface NewsCategory {
  id: string;
  name: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  body: string[];
  categoryId: string;
  date: string; // ISO date
  accent: string;
}

// ---------- Parking ----------

export interface ParkingLevel {
  id: string;
  floorId: string;
  label: string;
  totalSpots: number;
  freeSpots: number;
  evChargers: number;
  evChargersFree: number;
}

export interface SavedParkingSpot {
  levelId: string;
  spot: string;
  savedAt: string; // ISO datetime
  paidAmount?: number; // грн already paid for this parking session
  note?: string;
}

// ---------- Mall bundle (everything data-driven per mall) ----------

export interface MallDataBundle {
  info: MallInfo;
  floors: Floor[];
  categories: Category[];
  stores: MallStore[];
  promotions: Promotion[];
  newsCategories: NewsCategory[];
  news: NewsArticle[];
  parkingLevels: ParkingLevel[];
  quickCategoryIds: string[];
}

// ---------- Navigation / wayfinding ----------

export interface RoutePoint {
  id: string;
  label: string;
  floorId: string;
  mapX: number;
  mapY: number;
  kind: "entrance" | "store" | "parking" | "elevator" | "escalator";
}
