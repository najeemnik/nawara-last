# NawAra public website recovery

Run from this directory with Node.js 20 or newer. The build and server need no package installation. Browser libraries are already bundled.

```sh
node site.js dev
```

Open http://127.0.0.1:4188/ for Persian or http://127.0.0.1:4188/en/ for English. Use a different PORT if a preview is running. In PowerShell, run `$env:PORT=4189` before starting a second server. Refresh after edits. Use HTTP so modules, workers and fonts resolve.

```sh
node site.js build
node site.js start
```

The npm equivalents are `npm run dev`, `npm run build` and `npm start`. The build copies src into dist and injects the critical CSS into each HTML page. Build from a fresh checkout for releases because the copy step retains previously generated files. Deploy dist as a static site at the domain root or import this project directory into Vercel using vercel.json. No deployment was made. Update canonical links, sitemap.xml, robots.txt and social metadata for a different domain. The original panel link points to an unavailable route. Remove or replace that link before launch if you do not restore the backend.

## Editing guide

| File under src | Purpose |
| --- | --- |
| assets/content.js | Company contacts, built-in catalog, scroll captions, menu, service and process text, room names, finishes and translations |
| assets/camera.js | Camera path, time progression and project entry views. Each path row contains normalized progress, eye XYZ, target XYZ, field of view and side factor. Sn converts orbital coordinates. Hours above 24 wrap into the next morning. |
| projects/list.json | Static gallery additions. Keep poster, quick and model filenames in sync with projects/. The binary format is custom. |
| index.html and en/index.html | Prerendered HTML, head metadata, preload and script tags |
| fa.css and en.css | Critical styles inlined at build time |
| assets/src-DhjMpJjr.css | Shared CSS loaded by the application |
| assets/src-DiA8kKUS.js | Shared runtime, SVG icon definitions, locale selection, plans, room coordinates and interpolation |
| assets/main-ZaseXd5A.js | React entry, navigation, gallery, sections, scroll triggers and query routing |
| assets/Viewer-DIfeNEUi.js | Interactive project dialog and controls |
| assets/World-DKT6vSUj.js | React Three Fiber renderer, GLSL, lighting, weather, animation and camera updates |
| assets/prep.worker-D4Mm6Khj.js | Plaza and crane data, terrain and building geometry |
| assets/darulaman-tower-5KXNqaF5.js and assets/villa-oTqeWzQv.js | Building parts, elevations and material palettes |
| assets/interior.worker-BgmV9hCX.js | Layouts, furniture generation, surface buffers and collision grid |
| assets/parcel.worker-DJ-aooFn.js | Compressed public model decoding and spatial queries |

React hydrates existing markup. Synchronize visible copy edits with the prerendered HTML in both languages to avoid a hydration mismatch. For extensive edits, empty the contents of the root div in each template while retaining the div and all scripts. The recovered bootstrap then renders on the client. This changes first paint and indexing. Keep hashed filenames stable unless updating all imports, preload references and the service worker. The worker is disabled on loopback to simplify development.

Try [/en/?work=kabul-plaza-12&floor=6&room=salon&hour=20&sky=rain](http://127.0.0.1:4188/en/?work=kabul-plaza-12&floor=6&room=salon&hour=20&sky=rain). Floor values are internal indices. The UI displays the corresponding level numbers.

## GLB exports

Open models/*.glb in a glTF editor such as Blender. Exteriors and interiors are separate local coordinate systems. The website reads the original geometry data directly. Editing an export does not change the website. Modify the worker data or building modules to edit its geometry. To regenerate the GLBs, install the optional sharp package with `npm install --include=optional` and run `npm run export`. The exporter executes the included geometry workers in Node. Only use it with trusted files. It overwrites matching GLBs.

The adjacent recovery report documents scope, comparisons and missing functionality.
