FAMILY MENU 2027 — FINAL ICON EDITION
===================================

A complete static website, with redesigned food, interface and app icons.
The original seven regional menus, with 365 days in each region, are unchanged.
No npm install, build command, icon font or external icon service is required.

GET STARTED
Extract this ZIP and keep the folder structure intact. Open index.html for a
quick visual preview. For normal use, publish all of the extracted contents
to your existing static website host, with index.html at the site's root.

For local development with Python installed, run this inside the extracted
folder:

    python -m http.server 8000

Then open http://localhost:8000 in your browser. Offline caching and website
installation require a supported browser and an HTTPS site or localhost.

IMPORTANT WHEN UPDATING AN EXISTING WEBSITE
Upload the ENTIRE folder, not just index.html. This release includes new
JavaScript and CSS under assets/ and updated images under icons/.
The service-worker cache has been updated to family-menu-v4-icons so the new
local assets can be cached together. After upload, reload the website; an
already-open or installed copy may need to be closed and reopened. Existing
launcher icons may also need the shortcut to be re-added to show the new art.

Your notes, favourites, meal ticks and settings use the same storage keys.
They are not reset by this update. Keep the same website address and browser
profile to retain data saved there; this ZIP does not contain browser data.

FILES
index.html ...................... Main meal-planning website and menu data
assets/icons.js ................. 33 food illustrations and 36 interface icons
assets/icon-style.css ............ Responsive icon styling and motion rules
icons/app-icon.svg ............... Editable main app-icon source
icons/maskable.svg ............... Editable maskable icon source
icons/*.png ..................... App, home-screen, favicon and badge exports
icons/favicon.svg ............... Small-size vector favicon
favicon.ico ..................... Legacy favicon format
manifest.webmanifest ............ Website installation metadata
sw.js ........................... Offline cache and notification click handler
privacy.html .................... Original privacy policy, with updated favicon
icon-preview.html ............... Visual gallery of the complete icon system
CHANGES.txt ..................... Summary of this release
QA-summary.json ................. Checks performed and their test scope
robots.txt ...................... Original robots file

EDITING THE ICONS
The interface and food illustrations are defined in assets/icons.js.
FamilyMenuIcons.ui(name) returns a decorative interface SVG.
FamilyMenuIcons.food(name) returns a decorative food illustration SVG.
FamilyMenuIcons.meal(text, slot) chooses an illustration for a meal description.
Open icon-preview.html to see the available designs and their names.
The app identity is also supplied as standalone editable SVG files.

The PNG files are pre-exported, so no image-conversion software is needed to
run the website. If you edit the identity SVGs, also regenerate their PNG
counterparts before publishing. Increase CACHE in sw.js on future updates.

ACCESSIBILITY AND DISPLAY
Interface labels are retained; decorative SVGs are hidden from screen readers.
Icons use consistent dimensions, with distinct silhouettes as well as colour.
The layout adapts to small screens and the existing automatic dark theme.
Food animations respect reduced-motion preferences.

VALIDATION
The menu dataset was compared against the uploaded original and is unchanged.
Chromium checks exercised all eight views, all seven regions, key controls,
and layouts at 320, 360, 390, 768 and 1440 pixels. A separate cache/request
harness checked the service worker with simulated offline requests.
See QA-summary.json for the exact scope and results. Physical-device
installation, delivery of notifications, and a live public deployment were
not tested. This archive contains the website/PWA, not native app-store builds.

All original meal and diet guidance is retained. This release changes the
visual icon system; it does not review or certify the nutritional content.
