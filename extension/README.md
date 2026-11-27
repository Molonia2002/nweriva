# Nweriva Page Guide

An early Manifest V3 extension prototype for Chrome and Edge. It performs **user-initiated** structural inspection only; it does not click controls, fill fields or submit forms.

## Load locally

1. Open `chrome://extensions` or `edge://extensions`.
2. Enable Developer mode.
3. Select **Load unpacked** and choose this `extension/` folder.
4. Open an ordinary webpage, choose the Nweriva Page Guide icon and select **Inspect current page**.
5. Select **Explain with Nweriva** to send the selected summary to the Nweriva service.

## What it reads

Visible page title, heading text, control type and accessible name, required/disabled state, and a limited list of visible link labels and paths. It intentionally does not read typed values. Password, file and hidden inputs are excluded. URLs are reduced to origin and pathname, omitting query strings and fragments.

The page snapshot is only sent after the user separately selects **Explain with Nweriva**.

## Configuration

The popup currently uses `https://portal.suntechglobal.co.ke`. For a different staging host, change `APP_ORIGIN` in `popup.js` and update `host_permissions` in `manifest.json`. Set the matching `EXTENSION_ID` environment variable on the server to allow the extension origin.

## Limitations

Page snapshots are incomplete. Complex custom widgets, hidden menus, canvas interfaces and poorly labelled controls may be missed. Accessible-name extraction is heuristic. The extension does not interact with third-party forms. Test with blind and low-vision participants and assistive technologies before production use.
