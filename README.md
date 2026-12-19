# TradeVeylo

TradeVeylo is a static website about inclusive trade and shared freight. The site runs entirely in the browser. It includes English, Azerbaijani and Russian, an interactive schematic map, a cost estimator, five Export Academy articles and printable handbooks.

## Open or publish

Open `dist/index.html` locally in the hosted source checkout. In the GitHub Pages ZIP, `index.html` and `assets/` are already at the top level.

1. Extract the ZIP.
2. Upload its **contents** to the root of your GitHub repository. Keep the `assets/` directory intact.
3. In **Settings → Pages**, choose **Deploy from a branch**, then the branch containing `index.html` and **/ (root)**.
4. After GitHub Pages gives you a URL, update the `og:image` URL in `index.html` if you want social previews to use the image from your domain.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Relative paths work on both a user site and a repository subpath. No dependencies, API token, or build command are needed.

## Content and editing

| What to update | Where |
| --- | --- |
| Section text, labels and translations | `assets/copy.js` |
| Images, routes, articles, methodology, findings, company, verification, gallery, founder and metrics | `assets/content.js` |
| Cost estimator formula | `assets/calculator.js` |
| Page sections and metadata | `index.html` |
| Visual design | `assets/site.css` |
| Media and downloadable files | `assets/photos/` and `assets/documents/` |

All localized fields follow `[English, Azerbaijani, Russian]`. Supply all three versions for new material. Use stable route, guide and gallery IDs. Section anchors include `#home`, `#mission`, `#solution`, `#routes`, `#calculator`, `#academy`, `#research`, `#impact`, `#partnership`, `#fieldwork` and `#founder`.

### Photographs, logos and fieldwork

Add the authentic file at its native orientation under `assets/photos/` and set the corresponding path. The hero slot has `position` and `mobilePosition` for crop control. For the founder, set `media.founder` to an object with `src`, optional `position` and localized `alt`. The initial founder illustration is a typographic monogram.

For a gallery item, provide a unique `id`, a `category` from the filters, `src`, localized `title`, `text` and `alt`, and an ISO date (`YYYY-MM-DD`) when available. Genuine material should have `illustrative: false` and `authorized: true` after permission and provenance are confirmed. The original launch images are generated logistics illustrations. The hero and the road freight gallery item have independent slots that initially use the same image. Add an image under a new filename to update just one slot.

### Routes and costs

Add entries to `routes` using the existing profiles as a model. Coordinates are `[longitude, latitude]`. The schematic covers 12°E to 92°E and 23°N to 55°N. Its base is a simplified coastline drawing and route links are schematic. Use the route picker for a full text profile. Adjust the background and projection together if the map needs to cover destinations outside this extent. The `label` array controls marker label offsets and alignment.

The launch distances and trip-budget ranges are illustrative planning inputs. To activate operational status, set `operational: true` and supply a `verification` object with `authorized: true`, `title` and a supporting `url`.

The estimator allocates shared freight by the producer’s share of group weight or volume, then adds that producer’s handling costs. The group quantity is the user's quantity plus the number of other producers multiplied by their average quantity. Savings equal the standalone estimate minus consolidated cost. If the formula changes, update the translated formula text in `copy.js`. The methodology chart and table use the same starting inputs and formula.

### Guides, findings and documents

Update entries in `academy` to edit on-page articles and their text downloads. The cargo consolidation article uses `diagram: 'solution'` to reuse the process diagram. The printable handbook is a static PDF per language. When updating the handbook, replace the PDF and its ordered preview images in `academyHandbook`. To add an article-specific PDF, set its `documents` object to entries keyed by `en`, `az` and `ru`.

A document record uses `{ title, src, authorized, preview }`. The site reads the original `src` for PDF downloads. An optional `preview` path or array of page image paths gives a reliable mobile preview. Without page images, the viewer uses the browser’s PDF viewer and includes a direct link.

Populate `findings` with `{ title, summary, authorized, documents }`. Add an optional `table: { columns, rows, chart }` for figures. Use localized labels and numeric values where appropriate. Set `chart: true` for a two-column table with nonnegative numeric values to show a comparison chart above it.

Add cleared partner information to `partner`. The company `authorized` flag controls visibility of its profile and documents. Add the signed letter to `letter` and supporting materials to `documents` after publication is approved. Signed source PDFs should be preserved without edits.

Set a metric’s `value` and `verified: true` only with supporting evidence. Provide an `evidence` object with a localized `title` and optional `url`. Percentages are stored in percentage points (for example, a verified 12.5% is entered as `12.5`). Keep confidential records and uncleared materials outside the site files because any file inside a public deployment can be opened directly.

### Example for a future edit

“Update TradeVeylo’s founder section using the attached authorized portrait. Change only `media.founder` and the corresponding photo asset. Preserve the existing layout, translations, navigation and calculator.”
