# History Icons for EspoCRM

**The History panel gets the same icon buttons as the Activities panel: an envelope, a calendar and a phone.**

[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
![EspoCRM 10.0.3+](https://img.shields.io/badge/EspoCRM-10.0.3%2B-5c7cfa.svg)

![Before and after: without the extension, the History panel only has its ⋯ menu; with it, History has the same envelope, calendar and phone buttons as Activities](docs/screenshots/before-after.png)

## What it does

In EspoCRM, the Activities panel has quick buttons in its header, but the History panel only has its "…" menu. This extension adds the buttons to the History panel too:

| Button | Opens | Same as the menu item |
|---|---|---|
| Envelope | An archived email linked to the record | Archive Email |
| Calendar | A new meeting, already marked as held | Log Meeting |
| Phone | A new call, already marked as held | Log Call |

It only changes how the panel looks. The buttons repeat items of the panel's own menu, which stays as it is, so they open the same forms with the same pre-filled values.

The rules are the ones the Activities panel uses, so both panels always show the same set of buttons:

- An entity you add to the History panel in the settings, and that can be logged from it, gets a button with its own icon.
- The `activitiesCreateButtonMaxCount` setting in `data/config.php` caps the number of buttons on both panels (3 by default, `0` for none).
- It works on every entity that has a History panel: Accounts, Contacts, Leads, Opportunities, Cases, and custom entities.

## Access rights

A button is only shown to users who can create that kind of record. A user who cannot create calls gets no phone, exactly as on the Activities panel.

## Installation

1. Download `history-icons-x.y.z.zip`.
2. In EspoCRM, go to **Administration → Extensions**, upload the file and click **Install**.
3. Reload the page in your browser.

Requirements: EspoCRM 10.0.3 or later. There is nothing to set up. Uninstalling the extension gives you back the native panel.

## Development

Requires Node.js 20 or later.

```bash
npm install
npm run sync         # copy src/ into the EspoCRM instance in ../site
npm run clear-cache
npm run extension    # build build/history-icons-x.y.z.zip
```

## License

GNU Affero General Public License v3.0 or later, like EspoCRM. See [LICENSE](LICENSE).
