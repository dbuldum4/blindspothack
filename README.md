<img src="public/mark.svg" width="50" alt="">

# Last Registrar

[Open Last Registrar](https://denizbuldum.org/blindspothack/)

An independent guide to finding academic records after a college closes, changes names, or merges. The directory also helps students at operating colleges find their registrar’s instructions. There are 6,660 searchable listings across the 50 states and DC.

- 110 historical listings from Massachusetts, New York, Pennsylvania, and Tennessee.
- 113 colleges marked **Operating** across all 50 states and DC. This means the listing is for the school’s own students and alumni. It makes no claim about the school’s financial health or past name changes.
- 6,437 additional listings drawn from [NCES IPEDS](https://nces.ed.gov/ipeds/datacenter/DataFiles.aspx?gotoReportId=7&year=2024). The **IPEDS 2024** badge identifies a federal directory entry with unconfirmed present status. Dated campus closures carry a **Closed** badge. Both display the limits of the guidance.

Coverage is partial. The site routes visitors to outside providers and does not hold, verify, order, or issue academic records.

## Run locally

Use Node.js 22.13 or later in the 22.x line, or Node.js 24, and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm test` for the directory and routing checks, `npm run build` for type checking and a static production build, and `npm run preview` to serve it locally. No API key is needed.

## GitHub Pages

Pushes to `main` run the [Pages workflow](.github/workflows/pages.yml). It tests the app, builds with the project path supplied by GitHub Pages and publishes only `dist/`. To reproduce the current hosting path locally, run `npm run build -- --base /blindspothack/` followed by `npm run preview -- --base /blindspothack/`.

## One-minute demo

1. Select **Scan a document → Try a sample document**. The sample is fictional and passes through the actual OCR process. Confirm ITT Technical Institute, Tennessee and 2000.
2. Choose **View guidance**. Tennessee holds the pre-2001 records. Switch to 2001 for Parchment, then inspect the official source.
3. Search for **Moore College**. Its blue **Operating** badge identifies the route for Moore’s own alumni. Follow the **University of the Arts** link to see a separate route for the closed school. Switch from Transcript to Syllabus to see what Moore did not receive.
4. Try **Briarcliff** in search. Compare Briarcliff Manor with Briarcliffe College’s Long Island campuses, including the earlier Lynbrook closure. Try **Nyack** to look up Alliance University by its former name.
5. Bookmark a school, print the guide, or edit and copy a request email. The app never sends email.

## Explore the national directory

- Open `#/map` and filter for Philadelphia in 2024. Select University of the Arts to follow its transcript transfer. Each marker is a campus. A single record guide may cover multiple markers.
- Open `#/paths?id=alliance` for the Nyack College name history and Houghton University handoff. Try Pace University to compare the individual schools it serves.
- Look up TCU. College Navigator provides a starting point when registrar instructions are unconfirmed. Federal records of closed schools link to [state contacts](https://www.ed.gov/about/contact-us/state-contacts) following [Department of Education guidance](https://www.ed.gov/about/contact-us/faqs).
- Choose **Español** on a school page to switch the request form, guidance, draft and text download to Spanish. Navigation, history and source information are in English. The **Print** button also supports saving as PDF through the browser.
- Open `#/links` for a dated snapshot of 230 curated links. The status reflects the original response, with separate web review notes where available. Blocked requests, timeouts, redirects and pages requiring review are distinct from missing pages. HTTP success does not establish record availability. There is no local crawler, background check or automatic refresh.
- **Report a problem** and **Suggest a missing school** generate local text files. There is no submission backend.

## Federal data

The included [institution data](src/ipeds.json) was generated from the NCES IPEDS HD2015 through HD2024 annual directories. No downloads are needed to run the app. To rebuild from an existing folder of ten local ZIP archives, run `python3 scripts/import-ipeds.py /path/to/archives` with Python 3.10 or newer. The script reads local files only.

The importer keeps the latest row per UNITID for postsecondary institutions. It includes 2024 active directory rows without a closure date and rows marked D with a closure date in 2015–2024. Names are grouped by UNITID. Years indicate first observations in these files, not necessarily legal renaming dates. Administrative changes, campuses that stopped reporting, and late closures can be missing. Federal identities are matched to curated records by normalized school name and state, with explicit main campus mappings. ITT campuses share one guide. The 894 closure markers use IPEDS coordinates and Census state boundaries via US Atlas. Official name changes alone do not establish a transfer of records.

## Data and maintenance

The December 2026 snapshot is curated from published government and registrar sources. [Routing rules and additional listings](src/records.ts) link each result to evidence. [Massachusetts listings](src/massachusetts.json) use the individual pages under the [Massachusetts closed institution directory](https://www.mass.edu/forstufam/diplomas/closedinst.asp). An entry can represent a campus or historic name. Confirm current contact information and eligibility before submitting a request or paying a fee. Listings do not automatically refresh.

[Operating colleges](src/operating.json) link to school instructions. Open `#/directory?status=Operating` to filter the directory. An exact match between the current college name and a historical record holder links the two listings. Keep these names consistent when editing.

Each school needs a stable ID, school and location, a status, a transcript contact, and a source link. Add any exceptions to the guidance function with a corresponding [test](tests/records.test.mjs). Source links are reviewed separately from the matching logic. Keep unverified record types marked as unconfirmed.

## Privacy and limits

- Searches and guide selections appear in the URL and may remain in browser history. Use school names and cities only. Bookmarks store only school IDs in local storage.
- The first page of a PDF or an image up to 15 MB is read on this device. PDF.js extracts text, and Tesseract.js handles images using a locally served English model. The file and recognized text are not uploaded. Model files may be cached. Clear print works best. Confirm every match.
- Official links open external services with their own data handling. The draft stays in the browser until copied. Avoid including personal identifiers in a first inquiry.

[Illustrations and prompts](ARTWORK.md)
