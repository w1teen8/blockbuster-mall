import { blockbusterTheme } from "@/config/themes";
import type { MallInfo } from "@/types";

export const blockbusterInfo: MallInfo = {
  id: "blockbuster",
  name: "Blockbuster Mall",
  shortName: "Blockbuster",
  tagline: "Найбільший ТРЦ у Києві",
  city: "Київ",
  address: "просп. Степана Бандери, 36, Київ, Україна",
  coords: { lat: 50.4989, lng: 30.4571 },
  hours: {
    everyday: "10:00 – 22:00",
    adminOffice: "Пн–Пт, 10:00 – 18:00",
  },
  contact: {
    phoneGeneral: "+38 (067) 567-70-88",
    phoneInfo: "+38 (098) 978-00-00",
    emailMarketing: "marketing@blockbustermall.com.ua",
    emailRental: "rent@blockbustermall.com.ua",
    emailAdmin: "mall.administrator@blockbustermall.com.ua",
    instagram: "instagram.com/blockbustermall.ua",
    facebook: "facebook.com/blockbustermall.ua",
  },
  wifiSsid: "Blockbuster_Free_WiFi",
  wifiPassword: "welcome2019",
  parkingCapacity: 8000,
  parkingFreeMinutes: 90,
  parkingRatePerHour: 20,
  totalStores: 400,
  totalAreaSqm: 450000,
  theme: blockbusterTheme,
};
