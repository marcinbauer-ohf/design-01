/*
 * Overview title: the greeting on a small grey line, the house name under it
 * as the page title (Figma Pages › Home · 1440, "Title"). Edit overview ›
 * Personalize gets a House name switch next to Welcome message.
 *
 * Home Assistant has no page title on Overview, so this is all "Needs code":
 * the plugin swaps the overview header card for its own while it runs. With
 * the switch off (or while holding to see the original) the header shows
 * Home Assistant's own greeting card again.
 */
import { html, nothing, render } from "lit";

interface Hass {
  user?: { name?: string };
  config: { location_name: string };
  localize: (key: string, values?: Record<string, string>) => string;
  connection: {
    subscribeMessage: <T>(
      cb: (msg: T) => void,
      msg: Record<string, unknown>,
    ) => Promise<() => void>;
  };
}

interface HomeData {
  hide_house_name?: boolean;
  hide_welcome_message?: boolean;
  [key: string]: unknown;
}

interface StockCard extends HTMLElement {
  hass?: Hass;
  config?: unknown;
}

interface TitleConfig {
  type: string;
  welcome: boolean;
  stock?: Record<string, unknown>;
}

const TAG = "design-01-home-title";
const HOUSE_LABEL = "House name";
const HOUSE_HELPER = "Show your home's name as the page title.";

let isOn: () => boolean = () => false;

/* the overview's saved settings: one subscription shared by every title */
let homeData: HomeData = {};
let subscribed = false;
const titles = new Set<HomeTitle>();
const subscribe = (hass: Hass) => {
  if (subscribed) return;
  subscribed = true;
  hass.connection
    .subscribeMessage<{ value: HomeData | null }>(
      ({ value }) => {
        homeData = value || {};
        for (const t of titles) t.refresh();
      },
      { type: "frontend/subscribe_system_data", key: "home" },
    )
    .catch(() => {
      subscribed = false;
    });
};

class HomeTitle extends HTMLElement {
  private _hass?: Hass;

  private _config?: TitleConfig;

  private _stock?: StockCard;

  private _root = this.attachShadow({ mode: "open" });

  setConfig(config: TitleConfig) {
    this._config = config;
    this._stock = undefined;
    this.refresh();
  }

  set hass(hass: Hass) {
    this._hass = hass;
    subscribe(hass);
    if (this._stock) this._stock.hass = hass;
    this.refresh();
  }

  connectedCallback() {
    titles.add(this);
    this.refresh();
  }

  disconnectedCallback() {
    titles.delete(this);
  }

  getCardSize() {
    return 2;
  }

  /* Home Assistant's own greeting card, for the switch off (hui-card loads it) */
  private _stockCard(): StockCard | undefined {
    if (!this._config?.stock) return undefined;
    if (!this._stock) {
      const card = document.createElement("hui-card") as StockCard;
      card.config = this._config.stock;
      this._stock = card;
    }
    if (this._hass) this._stock.hass = this._hass;
    return this._stock;
  }

  refresh() {
    const hass = this._hass;
    const config = this._config;
    if (!hass || !config) return;
    if (!isOn()) {
      const stock = this._stockCard();
      this.style.display = stock ? "" : "none";
      render(stock ?? nothing, this._root);
      return;
    }
    const welcome = config.welcome;
    const house = !homeData.hide_house_name && hass.config.location_name;
    this.style.display = welcome || house ? "" : "none";
    render(
      html`<style>
          :host {
            display: block;
          }
          .title {
            display: flex;
            flex-direction: column;
            gap: var(--ha-space-2, 8px);
            font-family: var(--ha-font-family-heading, inherit);
          }
          .greeting {
            margin: 0;
            font-size: 16px;
            font-weight: 400;
            line-height: 18px;
            color: var(--secondary-text-color);
          }
          h1 {
            margin: 0;
            font-size: 52px;
            font-weight: 700;
            line-height: 1.05;
            letter-spacing: -0.055em;
            color: var(--primary-text-color);
            overflow-wrap: anywhere;
          }
          @media (max-width: 600px) {
            h1 {
              font-size: 46px;
              line-height: 0.92;
            }
          }
        </style>
        <div class="title">
          ${welcome
            ? html`<p class="greeting">
                ${hass.localize("ui.panel.lovelace.strategy.home.welcome_user", {
                  user: hass.user?.name ?? "",
                })}
              </p>`
            : nothing}
          ${house ? html`<h1>${house}</h1>` : nothing}
        </div>`,
      this._root,
    );
  }
}

/* ---------- the overview: always our header, which can show HA's own ---------- */

type ViewConfig = {
  header?: { layout?: string; card?: Record<string, unknown> };
  [key: string]: unknown;
};
type StrategyClass = CustomElementConstructor & {
  generate: (config: { hide_welcome_message?: boolean }, hass: unknown) =>
    Promise<ViewConfig>;
  __d01?: boolean;
};

/* the Favourites and Summaries sections, so the "Grouped" switch can draw
 * each as one card (hui-grid-section gets d01-group="…") */
type Section = { cards?: { type?: string; heading?: string }[]; d01_group?: string };
const markGroups = (view: ViewConfig, hass: Hass) => {
  const names: Record<string, string> = {
    favourites: hass.localize("ui.panel.lovelace.strategy.home.favorites"),
    summaries: hass.localize("ui.panel.lovelace.strategy.home.summaries"),
  };
  const sidebar = (view.sidebar as { sections?: Section[] } | undefined)?.sections ?? [];
  for (const section of [...((view.sections as Section[]) ?? []), ...sidebar]) {
    const heading = section.cards?.find((c) => c.type === "heading")?.heading;
    for (const [group, name] of Object.entries(names)) {
      if (heading && heading === name) section.d01_group = group;
    }
  }
};

const patchStrategy = () =>
  customElements.whenDefined("home-overview-view-strategy").then(() => {
    const cls = customElements.get(
      "home-overview-view-strategy",
    ) as StrategyClass;
    if (!cls || cls.__d01) return;
    cls.__d01 = true;
    // Home Assistant swaps in its own element registry after the plugin
    // loads; a card defined before that is never found, so define it now
    if (!customElements.get(TAG)) customElements.define(TAG, HomeTitle);
    const generate = cls.generate.bind(cls);
    cls.generate = async (config, hass) => {
      const view = await generate(config, hass);
      markGroups(view, hass as Hass);
      return {
        ...view,
        header: {
          ...view.header,
          layout: view.header?.layout ?? "responsive",
          card: {
            type: `custom:${TAG}`,
            welcome: !config.hide_welcome_message,
            stock: view.header?.card,
          },
        },
      };
    };
    // Installed as a HACS dashboard resource, the plugin can arrive after
    // Overview was built (Overview doesn't load dashboard resources), so
    // rebuild any Overview already on the page
    rebuildOverview();
  });

type HomePanel = HTMLElement & { _setLovelace?: () => Promise<void> };
const rebuildOverview = () => {
  const walk = (root: Document | ShadowRoot) => {
    for (const el of root.querySelectorAll<HTMLElement>("*")) {
      if (el.localName === "ha-panel-home") {
        (el as HomePanel)._setLovelace?.().catch(() => undefined);
      }
      if (el.shadowRoot) walk(el.shadowRoot);
    }
  };
  walk(document);
};

/* ---------- Edit overview › Personalize: a House name switch ---------- */

type FormSchema = { name: string; selector: Record<string, unknown> }[];
interface HaForm extends HTMLElement {
  schema: FormSchema;
  data: Record<string, boolean>;
  computeLabel: (s: { name: string }) => string;
  computeHelper: (s: { name: string }) => string;
}
interface EditDialog extends HTMLElement {
  _params?: { config: HomeData };
  _state?: Record<string, unknown> & { show_house_name?: boolean };
  _initDirtyTracking?: (opts: unknown, state: unknown) => void;
  _updateDirtyState?: (state: unknown) => void;
}
type DialogClass = CustomElementConstructor & {
  prototype: EditDialog & {
    showDialog: (params: { config: HomeData }) => void;
    updated?: (changed: Map<string, unknown>) => void;
    _welcomeChanged: (ev: CustomEvent<{ value: Record<string, boolean> }>) => void;
    _save: () => Promise<void>;
    __d01?: boolean;
  };
};

const welcomeForm = (dialog: EditDialog): HaForm | undefined =>
  [...(dialog.shadowRoot?.querySelectorAll<HaForm>("ha-form") ?? [])].find(
    (f) => f.schema?.some((s) => s.name === "show_welcome_message"),
  );

const patchDialog = () =>
  customElements.whenDefined("dialog-edit-home").then(() => {
    const cls = customElements.get("dialog-edit-home") as DialogClass;
    const proto = cls?.prototype;
    if (!proto || proto.__d01) return;
    proto.__d01 = true;

    const showDialog = proto.showDialog;
    proto.showDialog = function (params) {
      showDialog.call(this, params);
      if (!this._state) return;
      this._state = {
        ...this._state,
        show_house_name: !params.config.hide_house_name,
      };
      this._initDirtyTracking?.({ type: "shallow" }, this._state);
    };

    const welcomeChanged = proto._welcomeChanged;
    proto._welcomeChanged = function (ev) {
      const house = ev.detail.value.show_house_name;
      welcomeChanged.call(this, ev);
      if (house !== undefined && this._state) {
        this._state = { ...this._state, show_house_name: house };
        this._updateDirtyState?.(this._state);
      }
    };

    const save = proto._save;
    proto._save = function () {
      if (this._params && this._state && isOn()) {
        this._params = {
          ...this._params,
          config: {
            ...this._params.config,
            hide_house_name: this._state.show_house_name ? undefined : true,
          },
        };
      }
      return save.call(this);
    };

    const updated = proto.updated;
    proto.updated = function (changed) {
      updated?.call(this, changed);
      const form = welcomeForm(this);
      if (!form || !this._state) return;
      const on = isOn();
      const has = form.schema.some((s) => s.name === "show_house_name");
      if (on) {
        if (!has) {
          form.schema = [
            ...form.schema,
            { name: "show_house_name", selector: { boolean: {} } },
          ];
        }
        const label = form.computeLabel;
        const helper = form.computeHelper;
        if (!(label as { __d01?: boolean }).__d01) {
          const newLabel = (s: { name: string }) =>
            s.name === "show_house_name" ? HOUSE_LABEL : label(s);
          const newHelper = (s: { name: string }) =>
            s.name === "show_house_name" ? HOUSE_HELPER : helper(s);
          (newLabel as { __d01?: boolean }).__d01 = true;
          form.computeLabel = newLabel;
          form.computeHelper = newHelper;
        }
        if (form.data.show_house_name !== this._state.show_house_name) {
          form.data = {
            ...form.data,
            show_house_name: this._state.show_house_name !== false,
          };
        }
      } else if (has) {
        form.schema = form.schema.filter((s) => s.name !== "show_house_name");
      }
    };
  });

/* the Edit overview popup re-renders when a switch changes */
export const refreshHomeTitle = (el: HTMLElement) => {
  if (el.localName === "hui-grid-section") {
    const group = (el as unknown as { _config?: Section })._config?.d01_group;
    if (group && el.getAttribute("d01-group") !== group) el.setAttribute("d01-group", group);
  } else if (el.localName === TAG) (el as HomeTitle).refresh();
  else if (el.localName === "dialog-edit-home") {
    (el as unknown as { requestUpdate?: () => void }).requestUpdate?.();
  }
};

export const setupHomeTitle = (on: () => boolean) => {
  isOn = on;
  patchStrategy();
  patchDialog();
};
