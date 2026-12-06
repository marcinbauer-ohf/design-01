/*
 * Icon colours:
 *
 * - A device that's on has its kind's colour: a soft tint of it as the chip
 *   (mixed 55% with white, so it stays clean) and the icon a richer version
 *   of the same hue, as light as it can be while it still reads (3:1).
 * - A light is its own colour when it's set to one; a white light (warm to
 *   cool, or brightness only) is the brightness bar's amber, not its kelvin's
 *   peach.
 * - Alerts are a solid red chip with a white icon.
 * - A summary's icon is its colour, with no chip (only soft shading); a grey summary
 *   keeps the text colour.
 */

type Rgb = [number, number, number];
export interface EntityState {
  state: string;
  attributes: Record<string, unknown>;
}

const SOFTEN = 0.55;
const WHITE_LIGHT: Rgb = [255, 170, 0];
const COLOUR_MODES = ["hs", "xy", "rgb", "rgbw", "rgbww"];
const CLIMATE_RGB: Record<string, Rgb> = {
  heat: [255, 111, 34],
  cool: [33, 150, 243],
  heat_cool: [255, 193, 7],
  auto: [76, 175, 80],
  dry: [255, 152, 0],
  fan_only: [0, 188, 212],
};
const ALERT_CLASSES = new Set([
  "battery", "carbon_monoxide", "gas", "heat", "lock", "moisture",
  "problem", "safety", "smoke", "sound", "tamper",
]);
/* the bars: brightness is a light amber to the amber, warmth runs from
 * that same amber through warm white to cool blue, so the two oranges match */
export const BRIGHTNESS_BAR = "linear-gradient(90deg, #ffc247, #ffaa00)";
export const WARMTH_BAR = "#ffaa00, #ffc247 25%, #fff7ee 55%, #d7e7ff";
export const ALERT_FILL = "#e53935";
export const ALERT_INK = "#ffffff";

const lin = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};
const lum = (rgb: number[]) =>
  0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
const ratio = (a: number[], b: number[]) => {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const hueRgb = (h: number, sat: number): Rgb =>
  [5, 3, 1].map((n) => {
    const k = (n + h / 60) % 6;
    return 255 * (1 - (sat / 100) * Math.max(0, Math.min(k, 4 - k, 1)));
  }) as Rgb;

/* the richest version of a colour that reads (3:1) on the chip under it */
const richInk = (rgb: Rgb, on: number[], up = false) => {
  const [r, g, b] = rgb.map((v) => v / 255);
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const d = mx - mn;
  const h = !d
    ? 0
    : (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  const l0 = (mx + mn) / 2;
  const s0 = !d ? 0 : d / (1 - Math.abs(2 * l0 - 1));
  const s = d < 0.1 ? Math.min(s0, 0.25) : 1; // a white light stays soft, not pink
  const hsl = (l: number) => {
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    return [0, 8, 4].map((n) =>
      Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))),
    );
  };
  for (let l = 0.5; up ? l < 0.96 : l > 0.04; l += up ? 0.01 : -0.01) {
    const c = hsl(l);
    if (ratio(c, on) >= 3) return `rgb(${c.join(",")})`;
  }
  return up ? "#ffffff" : "#26221e";
};

const lightRgb = (a: Record<string, unknown>): Rgb => {
  const coloured = COLOUR_MODES.includes(String(a.color_mode));
  const rgb =
    coloured && Array.isArray(a.rgb_color)
      ? (a.rgb_color as Rgb)
      : coloured && Array.isArray(a.hs_color)
        ? hueRgb(...(a.hs_color as [number, number]))
        : WHITE_LIGHT;
  return rgb.map((v) => Math.round(Math.max(0, Math.min(255, v)))) as Rgb;
};

/* the colour a device has while it's on, or null while it's off */
const kindRgb = (domain: string, st: EntityState): Rgb | null => {
  const s = st.state;
  if (s === "unavailable" || s === "unknown") return null;
  if (domain === "light") return s === "on" ? lightRgb(st.attributes) : null;
  if (domain === "climate") return CLIMATE_RGB[s] || null;
  if (domain === "cover") return s !== "closed" ? [146, 107, 199] : null;
  if (domain === "media_player")
    return ["playing", "paused", "on", "buffering"].includes(s) ? [3, 169, 244] : null;
  if (domain === "humidifier" || domain === "valve")
    return ["on", "open", "opening", "closing"].includes(s) ? [33, 150, 243] : null;
  if (domain === "vacuum") return ["cleaning", "returning"].includes(s) ? [0, 150, 136] : null;
  if (domain === "alarm_control_panel")
    return s !== "disarmed" && s !== "triggered" ? [76, 175, 80] : null;
  if (domain === "fan") return s === "on" ? [0, 188, 212] : null;
  if (domain === "switch" || domain === "input_boolean")
    return s === "on" ? [255, 193, 7] : null;
  return null;
};

const isAlert = (domain: string, st: EntityState) =>
  (domain === "binary_sensor" &&
    st.state === "on" &&
    ALERT_CLASSES.has(String(st.attributes.device_class))) ||
  (domain === "alarm_control_panel" && st.state === "triggered") ||
  (domain === "lock" && ["unlocked", "jammed", "open"].includes(st.state)) ||
  (domain === "siren" && st.state === "on") ||
  (["vacuum", "lawn_mower"].includes(domain) && st.state === "error");

export interface Tone {
  tone: "" | "on" | "alert";
  vars: Record<string, string>;
}

/* a tile's chip: soft tint + rich ink while on, red for an alert */
export const toneFor = (entityId: string, st: EntityState | undefined): Tone => {
  if (!st) return { tone: "", vars: {} };
  const domain = entityId.split(".")[0];
  if (isAlert(domain, st)) return { tone: "alert", vars: {} };
  const rgb = kindRgb(domain, st);
  if (!rgb) return { tone: "", vars: {} };
  const soft = rgb.map((v) => Math.round(v + (255 - v) * SOFTEN));
  const white = domain === "light" && rgb.join() === WHITE_LIGHT.join();
  return {
    tone: "on",
    vars: {
      "--d01-rgb": `rgb(${rgb.join(",")})`,
      "--d01-soft": `rgb(${soft.join(",")})`,
      "--d01-ink": richInk(rgb, soft),
      // the brightness bar for a white light
      ...(white ? { "--d01-bar": BRIGHTNESS_BAR } : {}),
    },
  };
};

/* a summary's icon: its colour, readable on the grey chip (dark #3a3a3a,
 * light #e6e6e6); a grey colour has no hue, so it keeps the text colour */
export const summaryInk = (colour: string, dark: boolean): string => {
  let rgb: Rgb;
  const hex = colour.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].replace(/./g, "$&$&") : hex[1];
    rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
  } else {
    const m = colour.match(/\d+(\.\d+)?/g);
    if (!m || m.length < 3) return "";
    rgb = m.slice(0, 3).map(Number) as Rgb;
  }
  if (Math.max(...rgb) - Math.min(...rgb) < 26) return "";
  return richInk(rgb, dark ? [58, 58, 58] : [230, 230, 230], dark);
};
