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

## Settings

**Administration → Customization → History Icons** turns History Icons on or off and sets its option for everyone. **Users can change it** decides whether users may choose for themselves.

| Option | Default | Users can change it |
| --- | --- | --- |
| Show the quick buttons on the History panel | On | Yes |

- **Each user, if allowed.** The option shows in their **Preferences → User Interface**. A user who has not chosen follows the administrator's value, even after the administrator changes it; only a different choice is kept.
- **Not allowed: the same for everyone.** When **Users can change it** is unticked, the option leaves the Preferences and the administrator's value applies to everyone, whatever they had chosen before.
- **History Icons off, or buttons hidden.** The History panel is EspoCRM's own: its "…" menu only.

The settings are stored under these configuration keys:

| Setting | Key | Default |
| --- | --- | --- |
| Enable History Icons | `historyIconsEnabled` | `true` |
| Show the quick buttons on the History panel | `historyIconsVisible` | `true` |
| Users can change it | `historyIconsVisibleUserEditable` | `true` |

Upgrading from 0.1 changes nothing for users: the buttons still show. Uninstalling removes these settings; the users' own choices stay and apply again after a reinstallation.

## Access rights

A button is only shown to users who can create that kind of record. A user who cannot create calls gets no phone, exactly as on the Activities panel.

## Installation

1. Download `history-icons-x.y.z.zip`.
2. In EspoCRM, go to **Administration → Extensions**, upload the file and click **Install**.
3. Reload the page in your browser.

Requirements: EspoCRM 10.0.3 or later. There is nothing to set up: the buttons show for everyone until you change the [settings](#settings). Uninstalling the extension gives you back the native panel.

## Development

Requires Node.js 20 or later.

```bash
npm install
npm run sync         # copy src/ into the EspoCRM instance in ../site
npm run clear-cache
npm run extension    # build build/history-icons-x.y.z.zip
npm test             # unit tests of the settings and the Preferences layout
```

## License

GNU Affero General Public License v3.0 or later, like EspoCRM. See [LICENSE](LICENSE).
