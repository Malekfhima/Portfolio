import type { TechnologyGroup } from "@/types";

const t = (name: string, ...usedIn: string[]) => ({ name, usedIn });

/** Candidate stack: remove anything that does not reflect real experience. */
export const technologyGroups: TechnologyGroup[] = [
  { id: "mcu", code: "U1", items: [t("ESP32", "smart-gym"), t("Arduino")] },
  {
    id: "lang", code: "U2",
    items: [t("C/C++", "smart-gym"), t("Python"), t("Java", "station"), t("JavaScript", "smart-chef", "eduhub", "fixnow"), t("TypeScript", "smart-gym", "tawla", "fixnow", "eduhub"), t("PHP", "smart-chef"), t("Dart", "fixnow")],
  },
  { id: "proto", code: "J1", items: [t("MQTT", "smart-gym"), t("HTTP", "smart-gym", "tawla", "smart-chef", "eduhub", "fixnow"), t("Wi-Fi", "smart-gym"), t("Bluetooth")] },
  { id: "sensors", code: "S1", items: [t("Ultrasonic sensors", "smart-gym"), t("Temperature sensors"), t("Humidity sensors")] },
  { id: "platforms", code: "P1", items: [t("ThingsBoard"), t("ThingSpeak"), t("Wokwi")] },
  {
    id: "apps", code: "M1",
    items: [t("Android", "station"), t("Flutter", "fixnow"), t("React Native", "fixnow", "smart-gym"), t("Next.js", "tawla", "eduhub"), t("React", "smart-gym", "tawla", "eduhub"), t("Node.js", "smart-gym", "eduhub", "fixnow"), t("Laravel")],
  },
  { id: "data", code: "D1", items: [t("Firebase", "station", "fixnow"), t("MySQL", "smart-chef"), t("MongoDB", "smart-gym", "eduhub", "fixnow"), t("SQLite"), t("Supabase", "tawla")] },
  { id: "tools", code: "T1", items: [t("Arduino IDE", "smart-gym"), t("PlatformIO"), t("VS Code"), t("Android Studio"), t("GitHub", "smart-gym", "tawla", "fixnow", "eduhub")] },
];
