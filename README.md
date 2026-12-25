# Knowing India — Interactive India Map Explorer

Knowing India is a BCA final-project starter built with **HTML, CSS and vanilla JavaScript**. It uses Leaflet to display a map whose state/UT shapes can be selected individually.

## Features in this starter
- Subtle cursor-follow hover: the region under the pointer lifts about 4 px with a soft shadow; other regions stay in place
- India map with individually selectable GeoJSON features
- Search and suggestions for states and union territories
- State/UT profile cards with capital, languages, highlights, places, food and short overview
- Responsive Indian-inspired saffron/cream/green visual design
- Mobile-friendly layout and keyboard-friendly search
- Global Explorer placeholder for a future phase
- Source links and error handling if map data cannot load

## Run it (Windows + VS Code)
Because the map is loaded from a public GeoJSON URL, run the folder through a local web server:
1. Extract `Knowing_India_BCA_Project.zip` to a folder you can find easily.
2. Open VS Code, choose **File → Open Folder**, and select `Knowing_India`.
3. In VS Code, open **Extensions** (`Ctrl + Shift + X`), search for **Live Server** by Ritwick Dey, and install it if needed.
4. Open `index.html`, then click **Go Live** in the bottom-right corner.
5. Your browser should open the site. Save code changes with `Ctrl + S`; Live Server usually refreshes the page automatically.

Alternative: open a terminal in the `Knowing_India` folder, run `python -m http.server 8000`, then visit `http://localhost:8000`.

An internet connection is needed for the map data, Leaflet, and Google Fonts.

## Project files
- `index.html` — page structure
- `style.css` — visual design and responsive layouts
- `app.js` — map loading, state data, search, selection, profile rendering
- `SOURCES.md` — source and data notes

## Data and accuracy notes
- The list of 28 states and 8 union territories is cross-checked against the National Portal of India / Integrated Government Online Directory.
- State/UT boundaries are loaded from the public `udit-001/india-maps-data` GeoJSON collection through jsDelivr. This is third-party open data, not an official Survey of India map. Review the source's current license and attribution requirements before public deployment.
- State profile descriptions are an educational first draft. Capitals, language descriptions, official links, place names, and food examples should be individually checked against relevant state government or tourism sources before final submission.
- Population and area figures are intentionally omitted in v1 rather than presenting potentially outdated or mismatched numbers. Add dated statistics with a clear source in a later pass.
- This project is informational and not a navigation or legal-boundary product.

## Suggested next milestones
1. Test all 36 state/UT shapes against the profile directory and fix any name mismatches.
2. Add source citations and last-updated dates to every state profile.
3. Add district-level pages and state-specific photo galleries.
4. Add a saved/favourite list and state comparison.
5. Add a Global Explorer module using a country-level dataset.
6. Optional later backend: user accounts, admin editing and a database.

## Academic presentation suggestion
Explain the project as a responsive educational atlas using a GeoJSON data layer, a JavaScript state directory, event-driven map interactions, and a data-driven profile panel. Be transparent that this version uses third-party map boundaries and that detailed facts are a starter dataset.
