/* HomeCore rules as switches: values from the HomeCore rules doc and Figma Components page. */

export interface HomeCoreRule {
  key: string;
  name: string;
  rule: string;
  vars: Record<string, string>;
  misses?: string;
  font?: boolean;
  /** extra variables per colour mode */
  dark?: Record<string, string>;
  light?: Record<string, string>;
}

export const RULES: HomeCoreRule[] = [
  {
    key: "cards",
    name: "Cards",
    rule: "Corner 34, hairline edge 0.4",
    vars: {
      "--ha-card-border-radius": "34px",
      "--ha-card-border-width": "0.4px",
    },
    misses:
      "Card padding 10 is fixed in each card. Tiles keep the card corner unless Tile layout is on.",
  },
  {
    key: "icons",
    name: "Icon buttons",
    rule: "40 × 40, corner 16",
    vars: {
      "--ha-icon-button-size": "40px",
      "--ha-icon-button-border-radius": "16px",
      "--ha-tile-icon-border-radius": "16px",
    },
    misses:
      "54 components set their own icon button size. Tile icons follow Tile layout.",
  },
  {
    key: "tiles",
    name: "Tile layout",
    rule: "One row: corner 24, padding 10, icon 40. With controls: corner 28, padding 18, head at the top, controls 46 tall and 14 apart",
    vars: {
      "--ha-tile-border-radius": "24px",
      "--ha-tile-border-radius-tall": "28px",
      "--ha-tile-icon-size": "40px",
      "--ha-tile-head-padding": "0 10px",
      "--ha-tile-head-padding-tall": "18px 18px 0",
      "--ha-tile-head-height-tall": "54px",
      "--ha-tile-head-align": "flex-start",
      "--ha-tile-head-grow": "0",
      "--ha-tile-head-min-height": "0px",
      "--ha-tile-features-padding": "0 18px 18px",
      "--ha-card-feature-gap": "14px",
      "--ha-card-feature-height": "46px",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-tile-border-radius(-tall), --ha-tile-icon-size, --ha-tile-head-padding(-tall), --ha-tile-head-height-tall (head 40 + 14 gap, gives way when the tile is shorter so the padding stays 18 all round), --ha-tile-head-align, --ha-tile-head-grow, --ha-tile-head-min-height, --ha-tile-features-padding, --ha-card-feature-height.",
  },
  {
    key: "controls",
    name: "Controls",
    rule: "Corner 16 (tracks, buttons, segments)",
    vars: {
      "--ha-card-features-border-radius": "16px",
    },
    misses:
      "Controls in more-info set their own corner. Card control height follows Tile layout.",
  },
  {
    key: "grid",
    name: "Grid",
    rule: "Rows 60, gaps 16",
    vars: {
      "--ha-section-grid-row-height": "60px",
      "--ha-section-grid-row-gap": "16px",
      "--ha-section-grid-column-gap": "16px",
      "--ha-view-sections-column-gap": "16px",
      "--ha-view-sections-row-gap": "16px",
    },
  },
  {
    key: "sections",
    name: "Sections",
    rule: "A coloured section is a card: corner 34, padding 10, cards 10 apart",
    vars: {
      "--ha-section-border-radius": "34px",
      "--ha-section-padding": "10px",
      "--ha-section-background-gap": "10px",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-section-padding, --ha-section-background-gap. The colour stays the one picked for the section.",
  },
  {
    key: "shadows",
    name: "Shadows",
    rule: "None; edges are the 0.4 hairline",
    vars: {
      "--ha-box-shadow-s": "none",
      "--ha-box-shadow-m": "none",
      "--ha-box-shadow-l": "none",
    },
    misses:
      "Components that write their own shadow instead of using these three keep it.",
  },
  {
    key: "segments",
    name: "Segments",
    rule: "46 tall, corner 16, 4 padding, each segment corner 12",
    vars: {
      "--ha-segments-height": "46px",
      "--ha-segments-border-radius": "16px",
      "--ha-segments-padding": "4px",
    },
    misses:
      "Uses new tokens added in this lab only (map page so far): --ha-segments-height, --ha-segments-border-radius, --ha-segments-padding.",
  },
  {
    key: "rows",
    name: "Rows",
    rule: "Corner 24, padding 10, gap 10, picture 40 with corner 16",
    vars: {
      "--ha-list-row-border-radius": "24px",
      "--ha-list-row-padding": "10px",
      "--ha-list-row-gap": "10px",
      "--ha-list-avatar-size": "40px",
      "--ha-list-avatar-border-radius": "16px",
      // every list (settings, popups): 10 inside its card, rows 60 with 10 padding
      "--ha-list-padding": "10px",
      "--ha-row-item-min-height": "60px",
      "--ha-row-item-padding-block": "10px",
      "--ha-row-item-padding-inline": "10px",
      "--ha-row-item-gap": "10px",
    },
    misses:
      "Uses new tokens added in this lab only (map page so far): --ha-list-row-border-radius, --ha-list-row-padding, --ha-list-row-gap, --ha-list-avatar-size, --ha-list-avatar-border-radius.",
  },
  {
    key: "tables",
    name: "Tables",
    rule: "Rows 60, content 20 in, cells 10 each side, hairline 0.4 between rows (corners unchanged)",
    vars: {
      "--ha-table-row-height": "60px",
      "--ha-table-cell-padding": "10px",
      "--ha-table-inset": "10px",
      "--data-table-row-border-width": "0.4px",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-table-row-height (wins over the 52 / 60 / 72 each page sets), --ha-table-cell-padding, --ha-table-inset. The header row stays 56.",
  },
  {
    key: "automationRows",
    name: "Automation rows",
    rule: "Figma Row: corner 24, 60 tall, padding 10, icon in a 40 box (corner 16), 10 to the title",
    vars: {
      "--ha-automation-row-border-radius": "24px",
      "--ha-automation-row-min-height": "60px",
      "--ha-automation-row-padding": "10px",
      "--ha-automation-row-gap": "10px",
      "--ha-automation-row-align": "center",
      "--ha-automation-row-icon-offset": "0px",
      "--ha-automation-row-icon-box": "40px",
      "--ha-automation-row-icon-box-radius": "16px",
      "--ha-automation-row-icon-box-background":
        "var(--ha-color-fill-neutral-quiet-resting)",
    },
    misses:
      "Triggers, conditions, actions, options and script fields. Uses new tokens added in this lab only: --ha-automation-row-border-radius, -min-height, -padding, -gap, -align, -icon-offset, -icon-box, -icon-box-radius, -icon-box-background. Before, the rows took the card corner, so with Cards on they became pills.",
  },
  {
    key: "calendar",
    name: "Calendar",
    rule: "On its page a table: no card, 0.4 lines, top bar 20 in. As a card: padding 10, Add event 18 from the corner (34 − 16)",
    vars: {
      "--ha-calendar-line-width": "0.4px",
      "--ha-calendar-frame-width": "0px",
      "--ha-calendar-inset": "20px",
      "--ha-calendar-card-padding": "10px",
      "--ha-fab-inset": "18px",
    },
    misses:
      "Uses new tokens: --ha-calendar-line-width, --ha-calendar-inset, --ha-calendar-card-padding, --ha-fab-inset. The week and list views keep their own lines.",
  },
  {
    key: "popups",
    name: "Popups",
    rule: "Corner 34, padding 20, gap 14",
    vars: {
      "--ha-dialog-border-radius": "34px",
      "--ha-bottom-sheet-border-radius": "34px",
      "--dialog-content-padding": "20px",
      "--ha-sheet-border-radius": "34px",
      "--ha-sheet-padding": "20px",
      "--ha-sheet-gap": "14px",
      "--ha-dialog-header-padding": "20px 20px 0",
      "--ha-dialog-header-content-padding": "4px 0 4px 10px",
      "--ha-dialog-header-min-height": "40px",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-sheet-border-radius, --ha-sheet-padding, --ha-sheet-gap (map sheet), --ha-dialog-header-padding, --ha-dialog-header-content-padding, --ha-dialog-header-min-height (every dialog header).",
  },
  {
    key: "buttons",
    name: "Buttons",
    rule: "46 tall, corner 16, padding 0 16",
    vars: {
      "--ha-button-height": "46px",
      "--ha-button-border-radius": "16px",
    },
    misses:
      "The bright fill only once the action can go ahead is behaviour, not a theme setting. Every button size becomes 46.",
  },
  {
    key: "switch",
    name: "Switch",
    rule: "42 × 24, knob 20",
    vars: {
      "--ha-switch-width": "42px",
      "--ha-switch-size": "24px",
      "--ha-switch-thumb-size": "20px",
    },
    misses:
      "The D-shaped knob and the on colour (accent, white knob) aren't theme settings.",
  },
  {
    key: "inputs",
    name: "Fields",
    rule: "Figma Input: label above (12, muted, 8 gap), field 46, corner 16, hairline, text 16 centred; focus blue ring, error red edge",
    vars: {
      "--wa-form-control-height": "46px",
      "--wa-form-control-border-radius": "16px",
      "--ha-input-search-height": "46px",
      "--ha-input-search-border-radius": "16px",
      "--ha-input-height": "46px",
      "--ha-input-border-radius": "16px",
      "--ha-input-border": "0.4px solid var(--divider-color)",
      "--ha-input-background": "var(--ha-color-form-background)",
      // fields 14 apart (popup gap); an empty hint takes no room
      "--ha-form-field-gap": "14px",
      "--ha-input-hint-min-height": "0px",
      "--ha-input-padding-bottom": "0px",
      "--ha-input-underline-height": "0px",
      "--ha-input-underline-focus-height": "0px",
      "--ha-input-focus-border-color": "var(--primary-color)",
      "--ha-input-font-size": "16px",
      "--ha-input-label-position": "static",
      "--ha-input-label-top": "0px",
      "--ha-input-label-raised-top": "0px",
      "--ha-input-label-gap": "8px",
      "--ha-input-label-font-size": "12px",
      "--ha-input-label-focus-color": "var(--secondary-text-color)",
      "--ha-input-value-offset": "0px",
      "--ha-input-focus-ring": "0 0 0 1px var(--primary-color)",
      "--ha-input-invalid-border-color": "var(--error-color)",
    },
    misses:
      "Search height and corner already have tokens. The rest uses new tokens added in this lab only: --ha-input-height, --ha-input-border-radius, --ha-input-border, --ha-input-underline-height, --ha-input-underline-focus-height, --ha-input-focus-border-color, --ha-input-font-size, --ha-input-label-top, --ha-input-label-raised-top. --ha-input-label-position, -label-gap, -label-font-size, -label-focus-color, -value-offset, -focus-ring, -invalid-border-color. Pickers (area, entity…) still float their label inside: their label is part of the row, not before the box.",
  },
  {
    key: "colours",
    name: "Colours",
    rule: "HomeCore page, card and text colours; #03A9F4 the one accent in both modes",
    vars: {
      "--primary-color": "#03a9f4",
      "--ha-color-primary-40": "#03a9f4",
      "--ha-color-primary-50": "#03a9f4",
      "--rgb-primary-color": "3, 169, 244",
    },
    dark: {
      "--primary-background-color": "#090909",
      "--card-background-color": "#222222",
      "--ha-dialog-surface-background": "#222222",
      "--ha-color-form-background": "#2b2b2b",
      "--ha-color-form-background-hover": "#333333",
      "--primary-text-color": "#d9d9d9",
      "--secondary-text-color": "#969696",
      "--divider-color": "rgba(255, 255, 255, 0.14)",
    },
    light: {
      "--primary-background-color": "#eeebe8",
      "--card-background-color": "#fbf9f6",
      "--ha-dialog-surface-background": "#fbf9f6",
      "--ha-color-form-background": "#f3efea",
      "--ha-color-form-background-hover": "#ebe5de",
      "--primary-text-color": "#26221e",
      "--secondary-text-color": "#6a625a",
      "--divider-color": "rgba(38, 34, 30, 0.12)",
    },
    misses:
      "The greyer title colour for names (light mode) has no single theme setting.",
  },
  {
    key: "type",
    name: "Type",
    rule: "Geist only",
    vars: {
      "--ha-font-family-body": "Geist, sans-serif",
      "--ha-font-family-heading": "Geist, sans-serif",
    },
    misses:
      "The page font was fixed to Roboto in the HTML template, so dialogs and anything else that inherits it stayed Roboto. The lab's template now reads --ha-font-family-body (a code change).",
    font: true,
  },
];

/* ---------- how the panel shows the rules ---------- */

/*
 * "Works now" = everything this switch shows uses settings Home Assistant
 * already has, so a theme could ship it today. "Needs code" = what you see
 * only works because this lab added something to Home Assistant's code.
 * `todo` is the plain-words detail shown when the tag is tapped.
 */
export type GroupKey = "look" | "layout" | "parts" | "lists";
export interface RuleInfo {
  group: GroupKey;
  changes: string;
  works: boolean;
  todo?: string;
}
export const GROUPS: { key: GroupKey; name: string }[] = [
  { key: "look", name: "Look" },
  { key: "layout", name: "Layout" },
  { key: "parts", name: "Parts" },
  { key: "lists", name: "Lists and popups" },
];
export const INFO: Record<string, RuleInfo> = {
  colours: {
    group: "look",
    changes: "Page, card and text colours; one blue",
    works: true,
    todo: "Not covered yet: the greyer colour for names in light mode.",
  },
  type: {
    group: "look",
    changes: "Font: Geist everywhere",
    works: false,
    todo: "The page font was fixed to Roboto, so popups ignored the font setting. One line of code fixes it.",
  },
  shadows: {
    group: "look",
    changes: "Shadows under cards and menus",
    works: true,
    todo: "Not covered yet: parts that draw their own shadow.",
  },
  grid: {
    group: "layout",
    changes: "Row height, space between cards",
    works: true,
  },
  sections: {
    group: "layout",
    changes: "Corners, padding, space between cards",
    works: false,
    todo: "Home Assistant has no setting for the padding inside a coloured section or the space between its cards.",
  },
  cards: {
    group: "layout",
    changes: "Corners, edge",
    works: true,
    todo: "Not covered yet: the 10 padding inside a card. Each card sets its own. Tiles copy the card corner unless Tile layout is on.",
  },
  tiles: {
    group: "layout",
    changes: "Corners, padding, icon size, control height",
    works: false,
    todo: "Tiles have no settings of their own for corner, padding, icon size or control height.",
  },
  icons: {
    group: "parts",
    changes: "Size, corners",
    works: true,
    todo: "Not covered yet: 54 parts set their own icon button size.",
  },
  controls: {
    group: "parts",
    changes: "Corners of tile controls",
    works: true,
    todo: "Not covered yet: controls in more-info popups set their own corners.",
  },
  buttons: {
    group: "parts",
    changes: "Height, corners",
    works: true,
    todo: "Not covered yet: the bright fill only once a button's action can go ahead.",
  },
  switch: {
    group: "parts",
    changes: "Size",
    works: true,
    todo: "Not covered yet: the D-shaped knob and the on colour.",
  },
  inputs: {
    group: "parts",
    changes: "Height, corners, edge, label above",
    works: false,
    todo: "Only the search field's height and corner have settings. The rest of the field needs new settings. Pickers (area, entity) still put the label inside.",
  },
  segments: {
    group: "parts",
    changes: "Height, corners, padding",
    works: false,
    todo: "Segments have no settings of their own (done on the map page so far).",
  },
  rows: {
    group: "lists",
    changes: "Corners, padding, spacing, picture size",
    works: false,
    todo: "Every list's inset, row height, padding and gap work now. The row corner (24, so the hover nests in the card) needs a new setting, and so does the map's list.",
  },
  tables: {
    group: "lists",
    changes: "Row height, padding, lines",
    works: false,
    todo: "Only the line between rows has a setting. Each page sets its own row height.",
  },
  automationRows: {
    group: "lists",
    changes: "Corners, height, padding, icon",
    works: false,
    todo: "Triggers, conditions and actions took the card corner, so they became pills. They need settings of their own.",
  },
  calendar: {
    group: "lists",
    changes: "Lines, inset, card padding, Add event",
    works: false,
    todo: "Follows the table rule on its own page and the card rule on a dashboard. Home Assistant has no settings for the calendar's lines, inset or card padding, or for where Add event sits.",
  },
  popups: {
    group: "lists",
    changes: "Corners, padding, header",
    works: false,
    todo: "Popup corners work now. The header, close button and sheet padding need new settings.",
  },
};
/* the two card removers, shown as switches in Lists and popups */
export const STRIP: {
  key: "stripPopups" | "stripSettings";
  name: string;
  changes: string;
  todo: string;
}[] = [
  {
    key: "stripPopups",
    name: "No cards in popups",
    changes: "Cards inside popups",
    todo: "The lab removes these with a script. Each popup needs its cards taken out in code.",
  },
  {
    key: "stripSettings",
    name: "No cards in settings",
    changes: "Cards on settings pages",
    todo: "The lab removes these with a script. Each page needs its cards taken out in code.",
  },
];
