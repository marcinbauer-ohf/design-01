/*
 * "Needs code" switches: in the tokens lab these were code changes inside
 * Home Assistant's own components. A plugin can't change that code, so it adds
 * the same CSS to each component's shadow root while it runs (the way
 * card-mod does). Every rule reads a new --ha-* setting with Home Assistant's
 * own value as the fallback, so with a switch off nothing changes.
 *
 * This list is also the front-end to-do list: each entry is a component that
 * needs these settings built in.
 */

const TILE_CORNER =
  "var(--ha-tile-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))";
const TILE_CORNER_TALL = `var(--ha-tile-border-radius-tall, ${TILE_CORNER})`;
const AUTOMATION_CORNER =
  "var(--ha-automation-row-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))";

const automationRow = `
  ha-card {
    border-radius: ${AUTOMATION_CORNER};
  }
`;
const automationList = `
  .sortable-ghost {
    border-radius: ${AUTOMATION_CORNER};
  }
`;
const sectionContainer = `
  .section-container.has-background {
    padding: var(--ha-section-padding, var(--ha-space-2));
    --ha-section-inner-gap: var(--ha-section-background-gap);
  }
  .section-container.align-background {
    margin-top: var(--ha-section-padding, var(--ha-space-2));
    margin-bottom: var(--ha-section-padding, var(--ha-space-2));
  }
`;
const waInput = `
  .input::part(label) {
    position: var(--ha-input-label-position, absolute);
    margin-bottom: var(--ha-input-label-gap, 0);
    font-size: var(--ha-input-label-font-size, var(--ha-font-size-m));
  }
  .input::part(base) {
    border-top-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-top-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-bottom-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border-bottom-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border: var(--ha-input-border, none);
    font-size: var(--ha-input-font-size, inherit);
  }
  .input::part(hint) {
    min-height: var(--ha-input-hint-min-height, var(--ha-space-5));
  }
`;

export const PATCHES: Record<string, string> = {
  /* tiles: corner, head padding, icon size, controls */
  "ha-tile-container": `
    .background {
      border-radius: ${TILE_CORNER};
    }
    :host([d01-tall]) .background {
      border-radius: ${TILE_CORNER_TALL};
    }
    .content {
      padding: var(--ha-tile-head-padding, 0 10px);
    }
    :host([d01-tall]) .content {
      padding: var(--ha-tile-head-padding-tall, var(--ha-tile-head-padding, 0 10px));
      align-items: var(--ha-tile-head-align, center);
      flex-grow: var(--ha-tile-head-grow, 1);
      min-height: var(--ha-tile-head-min-height, var(--row-height, 56px));
      /* head + gap to the controls as one box that gives way, so the padding
         round the tile stays equal when the tile is shorter */
      box-sizing: content-box;
      height: var(--ha-tile-head-height-tall, auto);
      flex-shrink: 1;
    }
    :host([d01-tall]) ::slotted([slot="features"]) {
      margin-top: auto;
    }
    ::slotted([slot="features"]) {
      padding: var(--ha-tile-features-padding, 0 var(--ha-space-3) var(--ha-space-3) var(--ha-space-3));
    }
  `,
  "hui-tile-card": `
    ha-card {
      border-radius: ${TILE_CORNER};
    }
    ha-card:has(ha-tile-container[d01-tall]) {
      border-radius: ${TILE_CORNER_TALL};
    }
  `,
  "ha-tile-icon": `
    :host {
      --tile-icon-size: var(--ha-tile-icon-size, 36px);
    }
  `,
  "hui-card-features": `
    :host {
      --feature-height: var(--ha-card-feature-height, 42px);
    }
  `,

  /* a row of view buttons (calendar, history…) drawn as Segments */
  "ha-button-toggle-group": `
    :host([d01~="segments"]) wa-button-group {
      box-sizing: border-box;
      padding: var(--ha-segments-padding);
      border-radius: var(--ha-segments-border-radius);
      background: var(--ha-color-form-background);
      border: 0.4px solid var(--divider-color);
    }
    :host([d01~="segments"]) wa-button-group::part(base) {
      gap: var(--ha-segments-padding);
    }
    /* Figma Segments: only the selected segment has a fill (the card's) */
    :host([d01~="segments"]) ha-button {
      --wa-color-neutral-fill-normal: transparent;
      --wa-color-neutral-on-normal: var(--secondary-text-color);
      --wa-color-neutral-fill-loud: var(--card-background-color);
      --wa-color-neutral-on-loud: var(--primary-text-color);
      --ha-button-height: calc(var(--ha-segments-height) - 2 * var(--ha-segments-padding));
      --_button-start-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-start-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
    }
  `,

  /* calendar: the floating Add event button nests in the card's corner */
  "ha-full-calendar": `
    ha-button[slot="fab"]:not(.below) {
      bottom: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      right: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      inset-inline-end: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
    }
    /* only while the Calendar switch is on (the plugin marks the part) */
    :host([d01~="calendar"]) .prev,
    :host([d01~="calendar"]) .next {
      --ha-icon-button-size: 40px;
    }
    /* Figma Button: the field fill (no colour) */
    :host([d01~="calendar"]) ha-button.today {
      --wa-color-neutral-fill-normal: var(--ha-color-form-background);
      --wa-color-neutral-on-normal: var(--primary-text-color);
      --wa-color-neutral-fill-quiet: var(--ha-color-form-background);
      --wa-color-neutral-on-quiet: var(--primary-text-color);
    }
    :host([d01~="calendar"]) h1 {
      font-size: 18px;
      font-weight: 500;
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    .ha-fc-day-row,
    .ha-fc-table-header > * {
      border-bottom-width: var(--ha-calendar-line-width, 1px);
    }
    .ha-fc-day-row > *,
    .ha-fc-table-header > * > *,
    .ha-fc-table-header > * > * > * {
      border-left-width: var(--ha-calendar-line-width, 1px);
    }
    ha-button.below[slot="fab"] {
      margin-bottom: var(--ha-fab-offset, 0px);
      margin-inline-end: var(--ha-fab-offset, 0px);
    }
  `,
  /* the calendar page: a table on the page, top bar 20 in */
  "ha-panel-calendar": `
    ha-full-calendar {
      --calendar-header-padding: var(--ha-calendar-inset, 12px);
      --calendar-border-width: var(--ha-calendar-line-width, 1px) 0;
    }
  `,
  /* in the calendar card the card's own 8 padding is part of the distance */
  "hui-calendar-card": `
    /* no box inside the card: the grid keeps only its lines */
    ha-full-calendar {
      --calendar-border-width: var(--ha-calendar-frame-width, 1px);
    }
    ha-card {
      padding: 0 var(--ha-calendar-card-padding, 8px) var(--ha-calendar-card-padding, 8px);
    }
    ha-full-calendar {
      --ha-fab-offset: calc(var(--ha-fab-inset) - var(--ha-calendar-card-padding, 8px));
    }
  `,

  /* coloured sections */
  "hui-sections-view": sectionContainer,
  "hui-view-sidebar": sectionContainer,
  "hui-grid-section": `
    :host {
      --row-gap: var(--ha-section-inner-gap, var(--ha-section-grid-row-gap, 8px));
      --column-gap: var(--ha-section-inner-gap, var(--ha-section-grid-column-gap, 8px));
    }
  `,

  /* tables */
  "ha-data-table": `
    :host {
      --_cell-padding-inline: var(--ha-table-cell-padding, 16px);
      --_row-height: var(--ha-table-row-height, var(--data-table-row-height, 52px));
    }
    :host([narrow]) {
      --_cell-padding-inline: var(--ha-table-cell-padding, 8px);
    }
    .mdc-data-table__row {
      height: var(--_row-height);
    }
    .group-header {
      height: var(--_row-height);
    }
    lit-virtualizer.grouped {
      scroll-padding-top: var(--_row-height);
    }
    .mdc-data-table__row,
    :host(:not([narrow])) .mdc-data-table__header-row {
      padding-left: calc(var(--_inset-left) + var(--ha-table-inset, 0px));
      padding-right: calc(var(--_inset-right) + var(--ha-table-inset, 0px));
    }
  `,

  /* popups */
  "ha-dialog-header": `
    .header-bar {
      padding: var(--ha-dialog-header-padding, 0 var(--ha-space-1));
    }
    .header-content {
      padding: var(--ha-dialog-header-content-padding, 10px var(--ha-space-1));
      min-height: var(--ha-dialog-header-min-height, var(--ha-space-12));
    }
    @media all and (min-width: 450px) and (min-height: 500px) {
      .header-bar {
        padding: var(--ha-dialog-header-padding, 0 var(--ha-space-2));
      }
    }
  `,

  /* fields */
  "ha-input": `
    ${waInput}
    :host([appearance="material"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-top, var(--ha-space-5));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label) {
      color: var(--ha-input-label-focus-color, var(--primary-color));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label),
    :host([appearance="material"]) wa-input.has-value::part(label),
    :host([type="date"]) wa-input::part(label),
    :host([type="color"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-raised-top, var(--ha-space-3));
      font-size: var(--ha-input-label-font-size, var(--ha-font-size-xs));
    }
    wa-input::part(base) {
      height: var(--ha-input-height, 56px);
    }
    :host([appearance="outlined"]) wa-input::part(base) {
      border: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-quiet));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-md));
    }
    :host([appearance="material"]) ::part(base)::after {
      height: var(--ha-input-underline-height, 1px);
    }
    /* a fixed prefix ("light.") lines up with the value */
    .prefix.inset {
      margin-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
    :host([appearance="material"]:focus-within) wa-input::part(base)::after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
    :host(:focus-within) wa-input::part(base) {
      border-color: var(--ha-input-focus-border-color, var(--primary-color));
      box-shadow: var(--ha-input-focus-ring, none);
    }
    wa-input.invalid:not([disabled])::part(base) {
      border-color: var(--ha-input-invalid-border-color, inherit);
    }
    wa-input::part(input) {
      padding-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
  `,
  "ha-textarea": waInput,
  /* an entity's Settings form: fields 14 apart */
  "entity-registry-settings-editor": `
    ha-input,
    ha-icon-picker,
    ha-select,
    ha-area-picker {
      margin: var(--ha-form-field-gap, var(--ha-space-2)) 0;
    }
  `,
  /* the labels box under a device's or entity's settings */
  "ha-labels-picker": `
    ha-chip-set {
      background-color: var(--ha-input-background, var(--mdc-text-field-fill-color));
      border: var(--ha-input-border, none);
      border-bottom: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-normal));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm) var(--ha-border-radius-sm) 0 0);
    }
  `,
  "ha-picker-field": `
    .field {
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
      border-end-end-radius: var(--ha-input-border-radius, 0);
      border-end-start-radius: var(--ha-input-border-radius, 0);
      border: var(--ha-input-border, none);
      font-size: var(--ha-input-font-size, inherit);
    }
    ha-combo-box-item {
      --ha-combo-box-item-min-height: var(--ha-input-height, 56px);
      --ha-combo-box-item-two-line-min-height: var(--ha-input-height, 56px);
    }
    .field:after {
      height: var(--ha-input-underline-height, 1px);
    }
    .field:focus-within {
      border-color: var(--ha-input-focus-border-color, transparent);
    }
    .field:focus-within:after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
  `,

  /* automation and script editors */
  "ha-automation-row": `
    .row {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
      min-height: var(--ha-automation-row-min-height, 48px);
      align-items: var(--ha-automation-row-align, flex-start);
      border-radius: ${AUTOMATION_CORNER};
    }
    .link {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
    }
    .leading-icon-wrapper {
      padding-top: var(--ha-automation-row-icon-offset, var(--ha-space-3));
    }
    :host(:not([building-block])) .leading-icon-wrapper {
      flex: none;
      box-sizing: border-box;
      width: var(--ha-automation-row-icon-box, auto);
      height: var(--ha-automation-row-icon-box, auto);
      border-radius: var(--ha-automation-row-icon-box-radius, 0);
      background: var(--ha-automation-row-icon-box-background, none);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    ::slotted([slot="header"]) {
      margin: 0 var(--ha-automation-row-gap, var(--ha-space-3));
    }
  `,
  "ha-automation-action-row": automationRow,
  "ha-automation-condition-row": automationRow,
  "ha-automation-condition-trigger": automationRow,
  "ha-automation-option-row": automationRow,
  "ha-automation-trigger-row": automationRow,
  "ha-script-field-row": automationRow,
  "ha-automation-action": automationList,
  "ha-automation-condition": automationList,
  "ha-automation-option": automationList,
  "ha-automation-trigger": automationList,

  /* list rows: the hover takes the row corner, so it nests in the card */
  ...Object.fromEntries(
    [
      "ha-list-item-base",
      "ha-list-item-button",
      "ha-list-item-option",
      "ha-list-item-value",
      "ha-list-item-switch",
      "ha-media-player-browse-list-item",
    ].map((tag) => [
      tag,
      `:host {
        --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-sm));
      }`,
    ]),
  ),

  /* the side menu is left as Home Assistant has it: the list and icon button
     settings above don't reach it ("initial" = Home Assistant's own value) */
  "ha-sidebar": `
    :host {
      --ha-icon-button-size: initial;
      --ha-icon-button-border-radius: initial;
      --ha-list-row-border-radius: initial;
    }
    ha-list-nav {
      --ha-list-padding: initial;
      --ha-list-gap: initial;
    }
    ha-list-item-button {
      --ha-row-item-gap: initial;
    }
  `,

  /* map: people / devices / zones sheet */
  "hui-map-overview": `
    .panel {
      --avatar-size: var(--ha-list-avatar-size, 48px);
      --sheet-padding: var(--ha-sheet-padding, var(--ha-space-3));
      --segments-padding: var(--ha-segments-padding, var(--ha-space-1));
      --segments-radius: var(--ha-segments-border-radius, var(--ha-border-radius-lg));
      padding: var(--sheet-padding);
      border-radius: var(--ha-sheet-border-radius, var(--ha-border-radius-xl));
    }
    .panel.sheet {
      --sheet-bottom-space: max(var(--sheet-padding), var(--safe-area-inset-bottom));
      padding-top: var(--ha-space-7);
      padding-right: max(var(--sheet-padding), var(--safe-area-inset-right));
      padding-bottom: var(--sheet-bottom-space);
      padding-left: max(var(--sheet-padding), var(--safe-area-inset-left));
    }
    .tabs {
      padding: var(--segments-padding);
      border-radius: var(--segments-radius);
    }
    .tablist {
      gap: var(--segments-padding);
    }
    .tabs .pill {
      --segment-width: calc((100% - (var(--tab-count) + 1) * var(--segments-padding)) / var(--tab-count));
      inset-block: var(--segments-padding);
      inset-inline-start: calc(var(--segments-padding) + var(--tab-index) * (var(--segment-width) + var(--segments-padding)));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    .tabs button {
      min-height: calc(var(--ha-segments-height, 0px) - 2 * var(--segments-padding));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    ha-list-base {
      margin-top: var(--ha-sheet-gap, var(--ha-space-2));
    }
    ha-list-item-button {
      border-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-row-item-gap: var(--ha-list-row-gap, var(--ha-space-3));
      --ha-row-item-padding-inline: var(--ha-list-row-padding, var(--ha-space-2));
    }
    .avatar,
    .activity-icon {
      border-radius: var(--ha-list-avatar-border-radius, var(--ha-border-radius-lg));
    }
  `,
};

/* the page font: Home Assistant's page template types Roboto in directly */
export const PAGE_CSS = `
  body {
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
`;
