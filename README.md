# Museum of Almosts

**Collection No. 01 · v0.9**

A small, invented museum for events that didn't quite occur. Wander three rooms, read the labels, and make a cabinet of the objects you would have taken home. The exit desk has a receipt for you even if you've only seen one room.

## Visit

Download [`visit.html`](visit.html) (on GitHub, use **Download raw file** on its file page), then open the saved file in your browser. This single file contains the whole museum; you do not need to download the other files, install anything, sign in, or be online.

You can also download or clone the full repository and open `index.html`. For more reliable cabinet storage, run `python -m http.server 8000` from the repository folder and visit `http://localhost:8000` at the same address each time. File URL storage behavior varies by browser. If a browser does not keep the cabinet on reload, export your labels before you close it.

- **Floor plan** takes you to any of the three galleries.
- **Keep in my cabinet** saves a copy of the label. Use the same button again to remove it.
- **Download labels** in the cabinet produces a plain-text keepsake, leaving the online collection unchanged.
- **Visit the exit desk** on the floor plan stamps your receipt. There is no required route, countdown, or gate.

Visit counts and saved labels stay in that browser profile at that origin. There are no trackers, remote assets, stories submitted by visitors, or external requests. If storage is unavailable, you can still put items in the cabinet and take a text copy before closing the page.

## Collection and implementation

The twelve objects, their labels, and their vector illustrations are original and fictional. `catalog.js` contains the collection. `museum.js` contains navigation, cabinet and receipt behavior. System fonts and inline SVG are the only graphics dependencies.

Use normal browser navigation: Tab to move, Enter to follow a link, and browser Back to revisit a view. No audio or visual motion is required to understand an exhibit.

## Developer check

After changing a modular source file, run `python tools/standalone.py` from the repository root to regenerate `visit.html`. Run `python tools/standalone.py --check` to verify it matches the sources byte for byte. The builder uses only Python 3 standard library modules.

`python tests/smoke.py` runs the browser checks with Python Playwright and its Chromium installation. Set `CHROMIUM` to an existing Chromium binary to use that instead. The test starts its own loopback server and also verifies opening the museum directly from disk. No deployment is required.
