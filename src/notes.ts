/*
 * What each switch changes, in plain words: was → now. For "Needs code"
 * switches, the files in Home Assistant's frontend that need the change.
 */

const REPO = "https://github.com/home-assistant/frontend/blob/dev/";

export interface Note {
  /** what, was, now */
  was: [string, string, string][];
  /** files in home-assistant/frontend that need the change */
  code?: string[];
}

export const codeLink = (path: string) => `${REPO}${path}`;

export const NOTES: Record<string, Note> = {
  colours: {
    was: [
      ["Page (dark)", "#111111", "#090909"],
      ["Card (dark)", "#1C1C1C", "#222222"],
      ["Text (dark)", "#E1E1E1", "#D9D9D9"],
      ["Muted text (dark)", "#9B9B9B", "#969696"],
      ["Page (light)", "#FAFAFA", "#EEEBE8"],
      ["Card (light)", "#FFFFFF", "#FBF9F6"],
      ["Text (light)", "#212121", "#26221E"],
      ["Accent", "#009AC7", "#03A9F4, both modes"],
    ],
  },
  type: {
    was: [["Font", "Roboto", "Geist"]],
    code: ["src/html/_style_base.html.template"],
  },
  shadows: {
    was: [["Shadows", "soft", "none"]],
  },
  grid: {
    was: [
      ["Row height", "56", "60"],
      ["Space between cards", "8", "16"],
      ["Space between sections", "32 across, 24 down", "16"],
    ],
  },
  sections: {
    was: [
      ["Corner", "16", "34"],
      ["Padding", "8", "10"],
      ["Space between cards inside", "8", "10"],
    ],
    code: [
      "src/panels/lovelace/sections/section-container.ts",
      "src/panels/lovelace/sections/hui-grid-section.ts",
    ],
  },
  cards: {
    was: [
      ["Corner", "12", "34"],
      ["Edge", "1", "0.4"],
    ],
  },
  tiles: {
    was: [
      ["Corner, one row", "12", "24"],
      ["Corner, with controls", "12", "28"],
      ["Icon", "36", "40"],
      ["Padding, with controls", "10 sides, 0 top", "18 all round"],
      ["Controls", "42 tall", "46 tall"],
      ["Space between controls", "12", "14"],
    ],
    code: [
      "src/components/tile/ha-tile-container.ts",
      "src/panels/lovelace/cards/hui-tile-card.ts",
      "src/components/tile/ha-tile-icon.ts",
      "src/panels/lovelace/card-features/hui-card-features.ts",
    ],
  },
  icons: {
    was: [
      ["Size", "48", "40"],
      ["Shape", "round", "corner 16"],
      ["Tile icon shape", "round", "corner 16"],
    ],
  },
  controls: {
    was: [["Corner", "12", "16"]],
  },
  segments: {
    was: [
      ["Height", "set by the content", "46"],
      ["Corner", "12", "16"],
      ["Each segment's corner", "8", "12"],
      ["Selected segment", "blue", "card fill"],
    ],
    code: [
      "src/panels/lovelace/cards/map/hui-map-overview.ts",
      "src/components/ha-button-toggle-group.ts",
    ],
  },
  buttons: {
    was: [
      ["Height", "40", "46"],
      ["Shape", "pill", "corner 16"],
    ],
  },
  switch: {
    was: [
      ["Size", "48 × 24", "42 × 24"],
      ["Knob", "18", "20"],
    ],
  },
  inputs: {
    was: [
      ["Height", "56", "46"],
      ["Shape", "underlined, no corners", "corner 16, 0.4 hairline"],
      ["Label", "inside the field", "above it, 12, 8 apart"],
      ["Focus", "blue underline", "blue ring"],
      ["Search", "40, corner 10", "46, corner 16"],
      ["Space between fields", "8", "14"],
      ["Empty warning area", "28", "0"],
    ],
    code: [
      "src/components/input/wa-input-mixin.ts",
      "src/components/input/ha-input.ts",
      "src/components/ha-picker-field.ts",
      "src/components/ha-labels-picker.ts",
      "src/panels/config/entities/entity-registry-settings-editor.ts",
    ],
  },
  rows: {
    was: [
      ["Row height", "48", "60"],
      ["Padding", "12 / 16", "10"],
      ["Gap", "16", "10"],
      ["Corner (and hover)", "4", "24"],
      ["List inside its card", "0", "10 in"],
      ["Map pictures", "48, corner 12", "40, corner 16"],
    ],
    code: [
      "src/components/item/ha-list-item-base.ts",
      "src/panels/lovelace/cards/map/hui-map-overview.ts",
    ],
  },
  tables: {
    was: [
      ["Row height", "52 / 60 / 72", "60"],
      ["Cell padding", "16", "10"],
      ["Content from the edge", "16", "20"],
      ["Line between rows", "1", "0.4"],
    ],
    code: ["src/components/data-table/ha-data-table.ts"],
  },
  automationRows: {
    was: [
      ["Corner", "12 (34 with Cards on)", "24"],
      ["Height", "48", "60"],
      ["Padding", "12", "10"],
      ["Icon", "bare, at the top", "40 box, corner 16, centred"],
    ],
    code: [
      "src/components/automation/ha-automation-row.ts",
      "src/panels/config/automation/styles.ts",
    ],
  },
  calendar: {
    was: [
      ["Lines", "1", "0.4"],
      ["Box inside the card", "edge, corner 4", "none"],
      ["Card padding", "8", "10"],
      ["Add event from the card's corner", "24", "18"],
      ["Buttons and views", "blue", "neutral"],
      ["Arrows", "32", "40"],
      ["Title", "24", "18"],
      ["Top bar on its page", "12 in", "20 in"],
    ],
    code: [
      "src/panels/calendar/ha-full-calendar.ts",
      "src/panels/lovelace/cards/hui-calendar-card.ts",
      "src/panels/calendar/ha-panel-calendar.ts",
      "src/resources/fullcalendar-theme.ts",
    ],
  },
  popups: {
    was: [
      ["Corner", "20", "34"],
      ["Padding", "24", "20"],
      ["Header sides", "4–8", "20"],
      ["Header height", "48", "40"],
      ["Map sheet corner", "16", "34"],
    ],
    code: [
      "src/components/ha-dialog-header.ts",
      "src/panels/lovelace/cards/map/hui-map-overview.ts",
    ],
  },
  stripPopups: {
    was: [["Cards inside popups", "background and edge", "none"]],
  },
  stripSettings: {
    was: [["Cards on settings pages", "background and edge", "none"]],
  },
};
