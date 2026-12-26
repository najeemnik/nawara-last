# NawAra recovery and test report

Recovered from https://nawara-group.vercel.app/ on 26 December 2026. This is a public production snapshot and an editable reconstruction. The original repository, development components and hosting account remain unavailable.

## Contents and provenance

- original/ holds 122 files totaling 13,637,740 bytes. manifest.json maps each local path to its public URL, size and SHA-256 hash. Both HTML pages, robots.txt, sitemap.xml and sw.js are included.
- All 110 filenames declared by the deployed service worker are present. These comprise 20 JavaScript files, one CSS file, four WOFF2 fonts, 41 AVIFs, 42 WebPs and two WebAssembly modules. Inline critical CSS, SVGs, data URIs and shader strings remain in their parent files. The two public gallery entries contributed one JSON response, two JPEG posters and four compressed binary models.
- project/src is the editable working copy. project/dist is the tested static output. project/models includes 12 GLBs. tests includes 32 screenshots, measurement JSON, requested URL lists, interaction logs and test scripts.
- The public HTML, script references, service worker inventory, sitemap, Chrome DevTools Protocol network events and Playwright response bodies supplied the file list. All observed live tour asset paths were accounted for. No independent HDR, external GLSL or downloadable original GLB request was observed. Catalog strings ending in .glb do not by themselves establish a public file URL.

## Implementation

Vercel serves Vite-built ES modules with React 19.3.1 hydration, Tailwind 4.3.5, GSAP and ScrollTrigger 3.15.1, Three.js and React Three Fiber 9.8.2. These versions come from the served bundles. The original dependency lockfile was unavailable. The root is fa-AF RTL and /en/ is English LTR. The runtime also checks lang=en. Responsive rules, portrait renders, coarse-pointer and low-memory behavior, reduced motion and both font families are retained.

The production scripts were formatted and their original import relationships preserved. The shared module now imports named content and camera settings. The executable vendor decoders are preserved as supplied. The two public gallery fetches now read projects/list.json and projects/<filename> on the same origin. The static gallery does not sync future changes. On deployed hosts the service worker refreshes editable scripts, CSS and project data from the network with cached fallback. Loopback skips registration. The public source files remain separately available in original/.

The opening sequence uses normalized scroll progress, interpolated eye positions, unwrapped yaw and pitch, field of view, time and assembly progress. The construction interval runs from 0.09 to 0.475. The worker generates position, normal, index, piece-center and timing attributes for staged construction. Material names, dimensions, elevation and location influence how slabs, columns, glazing and facade pieces appear. Separate line data supports drawings. Terrain uses generated land and instanced box buildings. The three built-in projects reuse procedural floor layouts with varying elevations. The villa has three distinct interiors. The interior worker computes furniture and surface groups, UVs and walkable grids. The two additional projects use gzip-compressed mesh data with quantized coordinates and embedded images. World handles their rendering, daylight transitions, exposure, shadows and weather. Viewer controls the plan, floor, apartment, rooms, finishes and camera modes. The original AR, USDZ and Draco modules remain available.

## Model exports

The exporter ran the recovered geometry workers. It preserved available indexed geometry, material grouping, vertex colors, UVs and crane parent transforms. Town instances were expanded into boxes. Embedded gallery WebP textures were converted to PNG for portability. Normals were normalized with an up-vector fallback for zero-length normals. The twelve files contain 974,533 triangles in total. Khronos glTF Validator 2.0.0-dev.3.10 reported zero errors and zero warnings on every file. See tests/glb.json for counts and informational notes.

The five exterior files are kabul-plaza-12, darulaman-tower, villa, work-1xijv and work-13yuz. Interior files cover plaza, darulaman and villa0 through villa2. Crane and landscape complete the set. These are static editable mesh conversions. Material factors and glass transparency are approximations. Shader lighting, projected prints, baked maps, dynamic sky, rain, snow, interactive controls, navigation grids, animation tracks and camera paths are not baked into the GLBs. The browser implementation retains those systems. Structural elements may share a material mesh. No original CAD/BIM layers, authoring hierarchy or parametric construction history was recovered.

## Browser verification

Playwright drove installed Chromium-based Chrome with software WebGL enabled and service workers blocked for clean comparisons. All screenshot pairs used matching CSS viewport sizes and scroll offsets. The table shows the percentage of pixels where at least one RGB channel differed by more than 10 on a 0–255 scale. Values are rounded to three decimal places. Zero at this precision does not establish file equality.

| Final render | Hero | Projects |
| --- | ---: | ---: |
| 1366 × 850 English | 1.541% | 0.003% |
| 1366 × 850 Persian | 0.049% | 0.003% |
| 820 × 1100 English | 0.031% | 0.000% |
| 820 × 1100 Persian | 0.052% | 0.000% |
| 390 × 844 English | 0.012% | 0.001% |
| 390 × 844 Persian | 0.034% | 0.001% |

The desktop English Kabul Plaza viewer differed at 0.113% of pixels. All 13 final reduced-motion pairs matched in scroll Y, document height, direction, canvas count and button count. No local page errors or HTTP errors were recorded in these captures. tests/final.json stores those values in that order. tests/results.json describes the earlier run before content extraction. Its maximum was 0.190%. The screenshots correspond to the final run. Moving figures and render timing make the opening image variable. The precise cause of every differing pixel was not isolated.

With motion enabled, the 960 × 640 English comparison at scroll Y 2600, 4900 and 6550 measured 0.403%, 0.042% and 0.000% respectively. Both WebGL2 drawing buffers were 960 pixels wide at each sample. See tests/motion.json. These are sampled frames. Frame-by-frame timing, numerical lighting equivalence and physical mobile GPU behavior remain unverified.

The separate English tour scrolled the page and opened every gallery project at hour 20 in rain. It invoked 200 local and 205 live controls including level selectors, room buttons, plan, inside, outside, zoom, weather and finishes. Counts include duplicate labels in different modes. The villa exposed different room buttons as loading progressed. The tour selected rendered controls by label and did not verify each resulting state. It did not exhaust every room on every floor, every mobile menu, drag gesture or configuration. External contact actions, sharing, device AR, administrative operations and offline caching were not exercised.

Rapid switches produced four intermittent null-style errors locally across the two additional projects and two on the live second project. Individual local replays with stack logging did not reproduce the error. Its cause remains unresolved. The full tour preceded the final module split. The final screenshot suite and motion checks followed it. See tests/controls.json and the two request inventories.

## Missing items and deployment limits

Conventional adjacent map URLs returned 404 for all 20 JavaScript bundles and the external CSS. Original JSX, TypeScript, comments, many symbol names, unbundled dependencies, build plugins and exact authoring boundaries could not be verified. Some modules still use short compiled names. No private source, database, secrets, upload service, login system or Vercel project settings were retrieved. Automatic approval review rejected a request that included the administrative /panel/ route because it might access restricted content. It was excluded. The gallery data was obtained through the ordinary public homepage and its published model links. The administrative link has no local backend. No authentication bypass or external deployment was performed.

## Repeating checks

Start the build at port 4188 as described in project/README.md. From a copy of tests/ install playwright and pngjs with npm and use an installed Google Chrome browser. Run node check.cjs for paired screenshots, node motion.cjs for scroll comparisons and node tour.cjs for the interactive console log. These scripts contact the live site and overwrite matching screenshot and measurement files. The initial comparison script writes results.json. For model validation install gltf-validator@2.0.0-dev.3.10 and run node validate.cjs from tests/ beside project/.
