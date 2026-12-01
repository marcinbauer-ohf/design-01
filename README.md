# Design 01

Design 01's rules as on/off switches on your own Home Assistant. Flip a switch and your own pages change straight away, so you can see what each rule does and what it breaks.

Your switches are kept in your browser only. Nothing changes for anyone else in your home, and nothing is saved to Home Assistant.

## What the switches do

The switches are in four groups: **Look** (colours, font, shadows), **Layout** (grid, sections, cards, tiles), **Parts** (icon buttons, controls, buttons, switch, fields, segments) and **Lists and popups** (rows, tables, automation rows, popups, cards inside popups and settings).

Each switch has a tag:

- **Works now**: uses settings Home Assistant already has. A theme could do this today.
- **Needs code**: Home Assistant has no setting for it yet. The plugin adds it while it runs, so you can see it; front-end has to build it properly.

Tap a tag to see the values and what isn't covered yet.

**Basics** shows the switches. **All** adds:

- **Hold to see the original**: hold the button to see Home Assistant as it is, let go to see Design 01.
- **Show what changes**: outlines everything a switch changed, for a moment.
- **For front-end**: shows the setting names and copies the full front-end list.

Popups in Home Assistant block the rest of the page. To use the switches while a popup is open, open the panel in its own window with the button next to the close button.

## Install

1. In HACS, open the menu → **Custom repositories**, add this repository's URL with the type **Dashboard**, and install **Design 01**.
2. So it loads on every page (settings too, not only dashboards), add this to `configuration.yaml` and restart Home Assistant:

   ```yaml
   frontend:
     extra_module_url:
       - /hacsfiles/design-01/design-01.js
   ```

3. Reload the page. The **Design 01** button is at the bottom centre.

To remove it, delete those lines and uninstall it in HACS.

## For testing only

The "Needs code" switches add styles inside Home Assistant's own parts. A Home Assistant update can break one of them; if a switch stops working after an update, report it.
