# Grouplink Website

The public-facing website and future browser client for Grouplink.

**Live project status:** Early public website preview. This repository currently contains a static informational website only. It does not provide accounts, live location sharing, messaging, routing, or a connection to the private Android app.

## Project structure

- `index.html` — page content and structure
- `styles.css` — responsive visual design
- `app.js` — small client-side interactions

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server.

## Deploy with GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save and wait for the Pages deployment to finish.

The expected project URL is:

`https://phoenix7377.github.io/Grouplink-website/`

## Architecture boundary

The Android application is developed separately in the private `Phoenix7377/Grouplink` repository. This public repository must never contain Android source code, private credentials, signing keys, backend secrets, user location data, or private family information.

The future web client and Android app should communicate with a separately hosted backend through authenticated APIs. Public browser code must be treated as visible to everyone. Any secret that must remain secret belongs on the backend, never in JavaScript shipped to the browser.

## Current limitations

- The map and family cards on the homepage are illustrative only.
- No location is collected or transmitted by this site.
- No login or registration is implemented.
- No messaging or navigation service is connected.
- No APK is published yet.

These limitations are intentional: the public preview must not imply that unfinished services are already operational.