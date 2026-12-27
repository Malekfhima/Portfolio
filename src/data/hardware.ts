export type ComponentId = "mcu" | "devboard" | "sensor" | "radio" | "power";

/** Parts of the 3D scene. Their text is translated in src/i18n; the models are illustrative only. */
export const hardwareComponents: { id: ComponentId; ref: string; href: string }[] = [
  { id: "mcu", ref: "U1", href: "/technologies" },
  { id: "devboard", ref: "U2", href: "/lab" },
  { id: "sensor", ref: "S1", href: "/lab" },
  { id: "radio", ref: "RF1", href: "/lab" },
  { id: "power", ref: "PWR", href: "/about" },
];
