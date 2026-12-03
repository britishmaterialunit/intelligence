# British Material Unit — britishmaterialunit.com

Static site on GitHub Pages. `main` is the published branch; a push goes live in a
minute or two. **No build step, no framework, no external CSS or JS** — every page is
one self-contained HTML file with its CSS in `<style>` and its JS in `<script>`.

## Pages

| File | Is |
|---|---|
| `index.html` | home — the door, button row, Operations/Join/Repository panels |
| `archive.html` | the archive — list view, explore field, garment records. `ITEMS` holds every garment |
| `files.html` | **Files** (the signed-in reviewer's view). Supabase config in `files-config.js`. The Supabase table is still `bmu_collections` — the page was renamed, the database was not |
| `contact.html` `ew.html` `ou.html` `earlyaccess_2.html` `privacy.html` | content pages |
| `earlyaccess.html` | **Early Access** — behind a secret number. `nsn.js` (loaded by every page with the footer) makes the footer's locked Early Access type out an NSN-shaped mask `****-**-***-****` after the padlock, and the home row's `#earlyBtn` does the same on **one press** (centred in the box; any scroll, wheel, swipe, arrow or press elsewhere puts the padlock straight back — `dismiss()`, a focused field left open stalled the ride to the footer). Stars are drawn SVG and hyphens a bar, all on the slot's centre line — the font's own `*` sits high. Digits only (`inputmode=numeric`), Enter checks; on touch the 13th digit checks (iOS number pads have no Enter). Only a SHA-256 of the number is in `nsn.js` (`HASH`). Right number → `sessionStorage bmu.ea=1` (this tab only) → home runs the Repository departure to `/earlyaccess` (`window.bmuEarlyGo` → `goRepo(null,'/earlyaccess')`), other pages go straight there. The page is built from `repository.html` (same fall-in, dock, exit) and a tab without `bmu.ea` (address typed in) gets `html.ea-locked`: the page hidden and a lone locked box (`#eaGate .nsn-gate`, the home box's exact size, centred, rising in like the row) that opens the stars on one press; the right number reloads into the page. The tick reads "Confirm you're not a robot." and cannot be ticked by hand: pressing it turns the exit cross into a loading circle (`.ws-exit.spinning`), fades the page (`body.ea-checking`) and shows `#eaCheck`, a 3×3 grid "Select all squares with camouflage": 1–3 camouflage garments (`check/cNN.jpg`, `CAMO`=47) among plain ones (`check/pNN.jpg`, `PLAIN`=79) — 260px JPEGs of each garment's **primary** photo (the `ITEMS` img), sorted by eye, clothes only. Exactly the camouflage squares must be chosen; a wrong verify shakes, deals a new set and says try again. Then the circle runs again, becomes a tick and the box is ticked. Access is always shown; pressed before the check, the exit mark becomes a padlock (`.locked`) for 1.4s. The mark's faces (cross, `.xa-spin`, `.xa-tick`, `.xa-lock`) are all drawn and cross-fade by opacity; only the arrow on the way home is a cut. No Privacy Policy, no terms panel. Files it expects in `patterns/earlyaccess/`: `parachute.svg`, `parachute-bag.svg`, `pattern.pdf` — until then the frame and the Access button say they are to come. `noindex`, not in the sitemap. Pages load it as `/nsn.js?v=<first 8 of its sha1>` — **after editing nsn.js, bump the `?v=` in all eight pages** or browsers keep the old copy |
| `soframa.html` | the Soframa partner page — built on `ew.html`'s chrome. Soframa is the **Circular Partner**. The Operations sheet links only East West and Soframa (Ramco sits between them as `.ni-parked`, a box that answers a press and goes nowhere); each is a run of two — partner page 01 → `/contact#meeting` 02, whose Back returns to whichever partner the reader came from (`document.referrer`, else Operations). **Ramco is off the site until they agree to be named**: `ou.html` is kept but unlinked (its Operations box links nowhere, the footer's Research & Development is plain text, out of the sitemap and `seo_build.py`). Still `noindex` and out of the sitemap — listed on the site is not the same as asking to be found from outside it. Out of the footer partners reel, which carries marks and has none for Soframa |
| `contact.html` booking | three Cal.com calendars (`data-cal` on each tab, `app.cal.com/.../embed`) in one iframe, no Cal script. The page must answer Cal's `__iframeReady` with `parentKnowsIframeReady` or the calendar stays blank; it reads `__dimensionChanged` (from `type`, `method` or `fullType`) to size the frame, and covers the Cal.com wordmark band (80px) only when the frame is ≥768px wide, the only layout that has it |
| `join.html` | redirect stub to `/#join`. `collections.html` redirects to `/files` — reviewers were emailed the old address |

Other `*.html` at root (`*_1`, `test*`, `home`, `mtpdemo*`, `*_greenscreen`,
`archive_1`) are **old variants — not live. Don't edit them.**

- Garment photos + records: `archive/<nation>/<type>/<garment>/<REF>.png` + `.txt`,
  plus a generated `index.html` — each garment's own crawlable page at
  `/archive/<nation>/<type>/<garment>/`
- Short links: every garment also has `/archive/<n>` (`archive/<n>.html`, the
  preview a pasted link shows). The number belongs to the **ref**, via the
  append-only `NUMBERS` map in `archive.html` — never by position in `ITEMS`,
  never reused, never edited by hand. `seo_build.py` assigns new ones and
  rewrites every `<n>.html`.
- The dock at rest is the search bar, explore (`#dockCircle`, compass
  icon) and a plus (`#dockMore`). The plus adds `.more` to `#dock`, laying
  out list, play, the board (`#dockRefs`, asterisk icon) and save, and
  becomes a minus. Every tool square calls `pressFace(face)`.
  Play opens SoundCloud's own widget in a draggable window (`#scPanel`,
  over everything incl. carried pages); its cross puts it away (music keeps
  playing), and `#dockPlay` pauses it and brings it back. Position kept in
  localStorage `bmu-sc-pos`. There is no folded SoundCloud square any more:
  `#dockPlay` itself wears the colour of the artwork playing (`scTint` →
  `--sc-col`, `html.sc-tinted`, icon inverted on pale covers via `--sc-img`).
  While music plays (`body.music-on`, set in `setPlayFace`) `#dockPlay` stays
  out at rest beside explore and the plus, so the archive has its coloured
  play square too. The dock itself does not move — it cannot be dragged. The old stacked button
  `#dockExplore` is hidden but kept, because the script still speaks to it.
  On a phone the open search bar takes its own row under the squares.
  **Add** on the board (bar button, and the empty board's big plus) opens
  `#refsAddMenu`: Add a file, Add a garment from the archive (opens the saved
  shelf), **Your files** (`#refsFiles`, `openFilesPanel`: the board rows the
  signed-in reader can see, grouped by person for an admin, each opened in
  place via `openSent` — the `?board=<id>` path), or **Create a garment** (`#refsMake`): the reader's own photograph
  with name, nation, type, era, material. Once a photograph is chosen, a quiet
  viewfinder-corners mark (`#mkCrop`) in the well opens a square-locked crop
  (`#mkCropper`: drag to move, corners to size, tick keeps, Escape leaves);
  what it keeps is drawn at 1080×1080 at most, never upscaled. The frame
  may be pulled wider than the photograph: what it takes in beyond the edges
  is plain white, so a product shot cropped tight and then cropped outward
  sits smaller on a continuous white ground. Each open crops the photograph
  as it stands. It becomes a board garment keyed
  `own:<id>` with its record in `it.own` (`cleanOwn`, registered in `OWN` by
  `mountPicture`; `garmentInfo` answers for it via `ownInfo`, flag matched from
  `NATIONS`). It is never in `ITEMS` or the archive: it lives on that board only
  and travels with it (IndexedDB, copy/paste, `row.own` in `references.json`,
  photograph always packed since it has no archive `src`). Its tab's foot reads
  "Own garment · not in the archive" with an **Edit** button (`openEdit`/`keepEdit`):
  the Create panel opens filled in and every field — name, nation, type, era,
  material — can be changed, and so can the photograph: the well opens holding a
  copy of it (`mkBlob`), to crop again or swap (press or drop). Keep changes puts a
  changed one on the piece (`blob`/`url`/`ar`, same width, `putImg`). The garment is redrawn
  (`dressGarment` again, `fits` dropped), the board saved, and its `bmu_garments`
  row PATCHed when it has one (`own.cloud`); a new photograph goes to the maker's
  folder and `photo_path` (`keepCreatedPhoto`, the maker's own rows only). Archive garments have no Edit —
  their record is the archive's.
  **Created garments**: signed in, a created garment is also kept in the
  maker's account (`keepCreated`): photograph in the private bucket
  `bmu-garments` under `<user id>/`, record in `bmu_garments`, and the board
  piece carries `it.own.cloud` = that row's id. Add → **Your created
  garments** (`#refsMine`, `openMine`/`placeMine`) lists them to lay on the
  board — **its menu button is removed for now** (the feature misbehaved;
  the panel and code are kept whole, restore the `data-add="mine"` button
  in `#refsAddMenu` to bring it back). RLS (`setup/collections.sql`, CREATED GARMENTS): a person reads and
  adds only their own; an admin reads everybody's (grouped by maker), so an
  admin adds them to anyone's project by opening that project board from
  Files and laying them on it (saved back as shared boards are). Signed out,
  or before that SQL is run, a created garment stays on its board only.
  **Cluster by nation**: with fewer than two picked, Cluster opens
  `#refsNations` above the bar (on mouse hover, or press): a flag per
  nation on the board, each a switch (`natOn`) gathering that nation into
  its own round cluster beside the rest; the empty flag (`natAll`) makes
  one cluster of everything. The first press remembers the board
  (`natBase`), every press re-lays from it, all flags up restores it.
  **Yes / no** on a garment: a picked garment has one square on its right
  edge (`.rf-out-btn`). The square reads N and greys it out (`it.out`, `.rf-out`: picture,
  header, panel and dots fade to .28 opacity and grayscale over .45s); on a
  greyed one it reads Y and brings it back (`paintOut`; letters, not icons —
  the cross is the delete button's). `out` is
  saved, copied, and `row.out` in `references.json`. It does not change the
  costing sheet. In the exported zip a garment's file name carries it:
  `03 (Y).png` / `07 (N).png`.
  Board garments have three views (squares 1/2/3 down the left edge: photo,
  header, landscape tab); geometry goes through `wOf`/`hOf`. The board's
  Search (`#refsSearch`) asks Wikimedia Commons and Openverse in parallel —
  no keys, both CORS-open; Openverse is slow (10–40s) so it is timed out at
  45s. Each placed result keeps its `credit` (title, creator, licence, page),
  saved and exported.
  **Cut out** (scissors on a picked board image) lifts the background in the
  browser: a plain even ground is flood-filled from the edges; anything else
  goes through U²-Net-p (`models/u2netp.onnx`, Apache-2.0, see
  `models/README.md`) on ONNX Runtime Web 1.22.0 from jsDelivr — **external scripts are loaded only when a reader asks for them** (this,
  PDF.js for a PDF link, obscenity for Search).
  The original is kept (`orig`) so the same button restores it. **Crop**
  (`.rf-crop`, beside the clock; not on garments; `startCrop`/`endCrop`) opens a
  frame with eight handles over the picture; tick, Enter or a press off it keeps
  it, Escape leaves it. Non-destructive: `full` (the uncropped photograph) and
  `crop` (fractions of it) are kept, so cropping again shows the whole photo
  with the frame where it was. The kept part stays exactly where it sat on the
  board. A cut-out picture is cropped as it is (only tighter), and its `orig`
  is cropped with it. While the frame is open, `save()` writes the item's
  pre-crop geometry and `showShot` shows `cropping.url`. **Layers**: a press does not lift a piece (`front` is not called on press); a picked piece's `.rf-up`/`.rf-down` squares (bottom centre, clear of the 1/2/3 view squares) and Cmd/Ctrl-]/[ move it one step past the next overlapping piece, Shift to the very front/back (`layer`, then `restack` renumbers z 1..n). **Turning**: `.rf-rot` above the top edge sets `it.rot` (degrees, `--rot` in the transform; `setTurn`), snapping to right angles within 4°, Shift 15° steps, double-click straightens. A turned piece drops its locks (`unlockOf`), is never offered one (`lockFits`), and sizes about its middle (`tsize`). `rot` is saved, copied and in `references.json`. **Text** (bar button, `addText`) puts a text box on the board: an item with
  `text` (markup cleaned by `cleanText` to b/i/u/br/div) in place of a blob, in
  `--font`, type sized by the box so resizing keeps its shape; `ar` is read off
  the box (`fitText`). B/I/U squares on its top edge; a tap on a picked box
  writes in it. **The clock** (`.rf-stamp`, beside the scissors; not on
  garments) sets `stamp`: day and 24-hour time in italics on the top edge,
  pressed again it re-dates, its cross removes it. Both go in `references.json`
  (text boxes also as a `.txt`). **Draw** (bar button, `startDraw`/`endDraw`) turns the
  board into paper (`#refsInk`, an SVG in the stage; `#refsDraw` panel top-right:
  Undo, Clear, Formulate, Done; Space-drag or two fingers pan). **Formulate**
  (`formulate` → `recognise` per stroke, then `tidy`) reads strokes by shape
  only — no AI, no network: box, circle/oval, diamond, triangle, line, arrow
  (hook or V at an end), elbowed line, dashed/dotted line (short collinear
  pieces); small marks inside a box are writing and kept. `tidy` makes boxes
  alike one size, aligns rows and columns, spaces rows of 3+ evenly, joins
  line ends to boxes (straight if drawn straight, elbowed if drawn with a
  corner). Double-tap a box to type its name (replaces the writing in it).
  Done makes one item with `draw` ({shapes, sw, w0, h0}, read back through
  `cleanDraw`); its pen (`.rf-pen`) reopens it. Exported as `.svg` plus
  `draw` in `references.json`. **Links** (paste on the board, or bar
  button Link → `askLink`; `addLink`/`parseLink`) become cards: YouTube
  (nocookie embed, i.ytimg thumb), Vimeo, Instagram (`/p|reel/<code>/embed/`),
  LinkedIn posts (`/embed/feed/update/urn:li:…`), TikTok (`/player/v1/`) show a
  thumbnail (oEmbed where it answers with CORS, else the player's own preview,
  pointer-events off) and play in place in the service's iframe — third-party
  players, like SoundCloud's, no scripts. LinkedIn profiles and other pages are
  plain cards that open in a new tab. Only `link.url` (+ title/thumb as text and
  a picture) is kept; everything is rebuilt from the URL by `relink`. Exported as
  a `.url` shortcut plus `link` in `references.json`. No service chrome on a card: a
  player shown as the face is cropped to its picture (`LINK_KIND[].crop` —
  Instagram posts `instagram` 1:1, reels `igreel` 9:16, below the embed's 54px
  header) with the site's own play square over it. A link ending `.pdf` is a
  `pdf` card: its front page drawn by PDF.js 4.10.38 (jsDelivr, loaded on the
  first PDF; `pdfCover`), title from the PDF's metadata else the filename. Only
  PDFs served with CORS can be drawn; any other shows page 1 of Google's viewer (`docs.google.com/viewer?…&embedded=true`) cropped to the page (`crop` x16 w368 at base 400). Originally the
  middle dock button had four faces: circle (explore), list, play,
  plus. Play is SoundCloud (`BMU_SOUND` in `archive.html`, driven by
  postMessage, no SoundCloud script). Plus opens **References** — **called Maps from now on**; while open the address reads `/maps` (`mapsUrl`: pushed on open, Back closes, `maps.html` is the archive itself re-addressed — **generated** by `tools/build_maps.py` (run by `seo_build.py`; `check.py` fails if it is stale), never edited; a redirect stub made iMessage's preview fall back to the tiled icon) — (and wears
  a cross while open): the reader's own image board, a separate layer
  (`#refs`, `#refsTools`, `#refsTray`, all `refs`/`rf-` names) that changes
  nothing else. Images lock in groups (`gapOf`: 5px between two images, 14px where a garment meets anything). Stray pixels from a shrunk box are cleared by repainting the whole board (`repaint`/`repaintSoon`, `#refs.rf-flush`). A lock `{p, c, side, d}`
  keeps c on p's side lined up on the line they met at when locked — `at`
  = s (leading edges), m (centres) or e (far edges), `d` the offset there — so
  rows stay top-aligned and a garment centred on a picture stays centred as
  either is resized; `relay()` walks the locks,
  `untangle()` eases apart any two group members that overlap. Locking to a
  group meets its whole flush face (`faceOf`), fits the arrival to the face's
  length when within `FIT` (15%), and locks it to every face image and any
  other neighbour it ends up flush with. Shift-press adds to / takes from a multi-pick (`picked`, `.picked`), Shift-drag on the board draws a box (`.rf-marquee`) that picks what it touches; dragging any picked image carries all of them (`unitOf`), Delete/arrows/Escape act on the pick. **Copy/paste**: Cmd/Ctrl-C (or X) keeps the pick in `clip` with everything about each piece (`COPIED`) and puts `clip.mark` on the clipboard (a single picture also goes as a PNG via `navigator.clipboard.write`); a paste carrying that mark lays copies under the pointer (`pasteClip`), any other pasted image is a new file. **Every cluster is round** (`roundOffsets`, behind
  `packOffsets`, so the archive's field too): 2–6 pieces on a ring, 7–19 on
  rings about a middle one shared out so the outer ring is full, 20+ the
  golden spiral (already a disc). The board's mixed path (groups, kept pieces)
  lays on the same round slots, passing over the ones kept pieces cover. With two or
  more picked, **Cluster** is theirs alone (`clusterPicked`, the bar says
  `Cluster 05`): all fitted to one box (`CBOX`), laid on the archive's golden
  spiral (`packOffsets`) in the archive's own order (garments by `ITEMS`, then
  the rest as they read), where they were or else beside the board; their
  locks let go; Reverse restores. On touch, a half-second hold adds a piece to
  the pick or takes it out (a tap elsewhere lets the pick go). Dragging snaps to nearby edges,
  centres and gap-lines with hairline guides (`snapUnit`; Alt to place
  freely); resizing from the corner holds the opposite corner and snaps its
  far edges the same way. View 3 is one shape for every garment: square photo + panel `PANEL`
  (1.25) × its width, same height, so tabs divide in the same place; a long
  record has its panel type set smaller instead (`panelFit` → `--ps`). Beside the facts (`.rp-body`: facts left, `.rp-calc` right, same type) is the reader's **size calculator**: three rows, each its size number (`SIZE_NAMES` 1 2 3; over a row it reads `SIZE_WORDS` Small/Medium/Large, both in one grid cell so nothing shifts) and a circle holding how many (`.rp-qty`, filled once >0, edited in place by `editSize`, no caret); under them `= N units` (only when >0); then the **price** (`.rp-price`, "£267 per unit": pressed, a currency select + amount field, `editPrice`; Enter or leaving keeps, Escape drops, empty clears) and the total (`.rp-total`, units × price). `it.price = { amount, cur }` (`CURS`, last currency in localStorage `bmu-refs-cur`) and `it.sizes = [{ qty }] × 3` (`cleanSizes`, kept only when any >0) go with the piece everywhere — IndexedDB, copy/paste, `references.json` in the .zip. Nothing set, the list shows only on hover or when picked, and always keeps its room so `panelFit` measures it. Open in the archive stays alone in the foot (`.rp-foot`). **Sheet** (bar button `data-act="sheet"`, reads `Sheet 05` with garments picked) opens `#refsSheet`, the costing sheet: the picked garments, or every garment on the board when none are picked (`sheetItems`, reading order), one row each — photograph (`it.url`), name + nation · type · ref · era · material, the garment's **product code** (`it.code`, typed by anyone, `cleanCode`: one line, upper case, ≤40; the same code on two garments on the board is marked red on both by `dupCodes` but not refused; saved, copied, `row.code` in `references.json`, a column on the sheet card and the .csv), the three sizes, units, currency + per unit, line total; the foot sums each column and the total per currency (`sheetTotals`). Its cells are the garments' own `sizes`/`price` (`sheetEdit` → `paintPrice` + `save`), so tab and sheet always agree. Enter goes down a column, Escape closes it (the board's keys are off while it is open). Download .csv writes `BMU-Costing-<date>.csv` with units, totals and sums as formulas (`=SUM`, `=K2*M2`; Code is column B) so it keeps adding up in Excel/Sheets; text that could start a formula is quoted with `'`. The panel's **tick** (`#shOk`) keeps it on the board as a **sheet card** (`it.sheet = { rows:[board ids] }`, `mountSheet`/`paintSheetCard`): a landscape A4 page (`SHEET_AR` 210/297) drawn round in black like a PDF card, with a `Sheet · N units · £total` strip (reusing `.rf-lk-bar`) and a pen square (`.rs-open`) — or a double-click — that opens the panel on it again; the tick then updates that card rather than making another. It is drawn from its garments every time (`paintSheetsOf`, called by `paintPrice` and `remove`), so it never disagrees with them; rows it cannot fit become `+ N more`. Moved, sized, locked and deleted like any piece; saved in IndexedDB, copied, and in the .zip as `NN.csv` (the spreadsheet) with `references.json` naming its garments by file (`row.sheet.rows`, mapped back to ids on import). ****Bibliography** (bar button `data-act="bib"`, reads `Cite 02` with links
  picked) opens `#refsBib`: the picked links, or every link on the board when
  none are picked (`bibItems`, reading order), each a numbered source with an
  editable name (writes `it.link.title`) and a note underneath (`it.note`,
  `cleanNote` ≤600 chars) — what the visual is and where it is referenced,
  since the board itself is pictures. Name and note live on the link, so
  panel, card and link always agree. The tick (`#bbOk`) keeps it as a
  **bibliography card** (`it.bib = { rows:[board ids] }`, `mountBib`/
  `paintBibCard`): a portrait A4 page (`BIB_AR` 297/210) drawn from its links
  every time (`paintBibsOf` on edits and remove); rows it cannot fit become
  `+ N more`. Like sheets it stays out of clusters, is saved, copied, and in
  the .zip as `NN.txt` (`bibText`, also Download .txt → `BMU-Bibliography-
  <date>.txt`) with `references.json` carrying `row.bib.rows` (by file,
  mapped back on import) and `row.note` on links. **Prices are admin-only** (`admin`, from `checkAdmin` against `bmu_admins`): for anyone else the price on the tab and in the sheet shows with a lock (`LOCK_SVG`, `.rp-price.locked`), pointing at it says `Access denied · admin only`, and `editPrice`/`sheetEdit` refuse; sizes stay open to everyone. `checkAdmin` repaints the prices when it settles. This is a lock on the page, not on the data — a board's prices live in the reader's browser and .zip, so real enforcement needs the shared-board work (Supabase RLS). Garments: no Cut out; extra photographs (`shots`) get dots in
  views 2 and 3. Search is filtered as in the owner's `commons-filter.js`, ported
  inline: `obscenity` 0.4.6 (MIT, jsDelivr `+esm`, fetched when Search
  opens) plus `EXTRA_BLOCK_TERMS`/`WHITELIST`/`BLOCK_CATEGORY_PATTERNS`, and
  The search column has Search / Saved tabs: a bookmark on any result keeps
  it (metadata only, localStorage `bmu-refs-saved`), newest first, placeable
  like a result. `MILITARY_ONLY` is **false** (owner's call: "terrain" should
  mean landscapes) — the steering and relevance code is kept, switched off.
  `BLOCK_GRAPHIC_INJURY` is false.
  Cluster deals everything randomly except the last few pieces moved by
  hand (`touched`, `KEEP`), which stay put and are clustered around. Each
  garment card has a `+` (`.btn-ref-inline`) that queues it in the tray
  (localStorage `bmu-refs-tray`); a square on the button's corner says
  garments are waiting; the save square (`#dockLibrary`) counts saved
  garments the same way. Folded, the plus (`#dockMore`) carries one number,
  the two together (`paintTotalBadge`). On the board a bookmark square
  (`#dockShelf`, beside play, with its own count) opens the saved garments in
  `#refsSaved`, just above the bar; placing one leaves it saved. The board is kept in IndexedDB and exported as
  `BMU-References-NNN.zip` (images + `references.json`, locks included),
  which the plus reads back. **Send** (`#refsSend`) puts that zip in the private Supabase bucket
  `bmu-boards` and names it in a file's `board_path`; `/archive?board=<file
  id>` (Files' "Open reference board") lays it down. A person can have any number of
  **project boards** (one file each, titled by the project). Send groups its
  list by person: Update a board (same file, `board_path` → `<stem>-v<n+1>.zip`,
  the old zip deleted — the version lives in the name, `verOf`), or New project
  board (asks the project's name; a name that person already has is refused).
  **Updating the board that is open** (the label's Update, or Send with it
  picked) is a quick update: a step, V5 → V5.1 → V5.2 (`nextVer`/`quickFor`;
  ten steps roll into V6); sending a board over one from outside stays the
  next whole version. Decimal versions need the widened name patterns in
  `setup/collections.sql` (designer policies) run in Supabase.
  An update's title field is prefilled and live — typed different, the
  project is renamed with the send. The open shared board's label carries
  an Update button straight into Send with itself picked; on Files the
  title has Rename (`#cvRename`, contenteditable, admin always, designer on
  their boards) and a board file's Download Zip sits below Book Meeting.
  **Send for designers (phase 2)**: any signed-in non-admin has Send too — "Send board to BMU": a new project board addressed to themselves (`reviewer_email` = their email, `board_edit` true, zip under `u/<their uid>/` in the bucket, which is what the phase-2 policies in `setup/collections.sql` key on) or Update V<n>→V<n+1> of any board addressed to them — their own or one BMU sent (storage policies match the zip by stem); no email field. Admin keeps the full panel.
  **Shared boards (phase 1)**: a sent board is one board both sides open; view only is gone — admin and designer may both change it (`board_edit` is a dead column, kept; policies no longer read it), and changes are saved into the same zip (`sharedSave`: claim via `bmu_board_claim`, then PUT), label `#refsShare` top left. Send and shared saves are light: garments are named (`row.remote`, `row.src`) and fetched from the archive by `readBoard`, not packed. An admin opening a sent board can add to it and Send it back as the next
  version; Files shows `V<n> · sent <date>` and New version until looked at.
  **A refresh keeps the sent board**: the tab remembers which board it has
  open (sessionStorage `bmu-sent`) and stashes the working state, unsaved
  changes included, in IndexedDB record `sent` (`stashSent`/`heldSent`/
  `layHeld`); on reload it is laid back down and the unsaved part saved up
  — unless somebody else saved meanwhile, when their version is taken.
  Closing the tab, or the board itself (`leaveSent` → `dropSentKeep`),
  lets it go. Files' **Open Archive** (`#cvArchive`, a
  step under the others, compass in its well, an arrow `#cvArchiveMark` that
  turns -45° on press) writes the archive's keys itself (same origin,
  `keepShelf`): the file's garments onto `bmu.archive.saved` (once verified:
  affirmed kept, negatives removed — Verify does the same) and
  `bmu.archive.joined` = their email; then `/archive#saved`. The archive
  re-reads the shelf, holds on the loading gate (`openForShelf` skips
  'saved'), and the reader's press opens it onto the saved cluster.
  (`#keep=<ids>` still works: `keepFromUrl` adds them itself.) Plain fetch with the
  session /files keeps — see `setup/collections.sql` for the rules. The `bank` source (an Instagram-fed reference
  bank under `/references/`) is in code only — `SOURCES.bank.live` false.
- **Music across pages** (`carried` in `archive.html`): once the music has
  been started, the archive is never unloaded. Links to other pages open
  them in a full-window iframe (`#bmuCarry`) over the archive, with the
  address bar, tab title and back button kept in step, and a play/pause
  square (`#hdMusic`) injected into that page's `#siteHead .hd-inner`, just
  before `.hd-tools` — not inside it, because pages carry `.hd-tools` down
  into the footer at the bottom and the footer's plus needs the room. Any way back to `/archive` lifts the frame. No other page
  carries code for this — it is all done from the archive, so pages must
  keep `.hd-tools` / `#hdExplore` in their header for the square to land.
- Icons are loose `.svg` at root; `flags/`, `partners/`, `patterns/` are images only.

## Form submissions

Everything a reader submits is **emailed via FormSubmit and also written to
Supabase** (`bmu_signups`, one table, `kind` = join / early / wholesale /
request). `signups.js` does the write; `files-config.js` carries the keys.

The write is deliberately never waited on — the email is what the reader is
waiting on, so a database that is down cannot stop somebody joining.

**The publishable key is public. `bmu_signups` lets `anon` INSERT and
nothing else** — no SELECT policy, or the key printed on the site would
hand anyone the whole mailing list. See `setup/signups.sql`.

## Shared chrome

The site header and footer are **duplicated in every page**, not shared. A change to
either must be applied across all pages that carry it (`grep -l siteFooter *.html`).

## Working rule

**For small changes, go straight to the relevant file and edit it. Don't explore the
whole project. If unsure which file, ask me.**

Verify by measuring in a browser, not by assuming. Skills: `publish`, `archive-ingest`,
`lambrino-archive`.

## Adding a garment

Name the photograph as the garment and drop it in `_incoming/`:

```
_incoming/German Army 1990s Flecktarn Parka Hood [GA1990FPH].png
_incoming/French Army 1980s Bermuda F2 Shorts {Cotton}.png
_incoming/dutch/Some Jacket.png          # subfolder overrides the nation
```

`[REF]` is the archive code and the filename it is saved as; left off, it is
derived the way the register already spells them. `{Material}` is the
material facet, `Unlisted` when left off. Then:

```bash
python3 tools/ingest.py           # plan — prints what it would do, writes nothing
python3 tools/ingest.py --write   # files it, writes the ITEMS entry, runs seo_build
python3 tools/check.py            # does the register agree with the disk?
```

**A `.txt` record is not required.** The live page holds every record back
behind Sourcing and never fetches it, and `seo_build` falls back to a generic
description. A garment is complete with its photograph and its `ITEMS`
entry; write a record when there is something to say.

**`ITEMS` is still the register** — a folder that is not in it is invisible:
no card, no cluster, no page, no sitemap entry. `ingest.py` writes the entry
so you do not have to, and `check.py` reports any folder that was missed.

## Renaming a garment

The folder — and so the garment's page address — comes from its name, so a
rename moves it. `git mv` the folder, change the name in `ITEMS` and the
record's first line, keep the **ref** (the `/archive/<n>` number belongs to
it), and leave an `index.html` marked `BMU-MOVED` in the old folder that
redirects to the new one (check.py knows it is not a stray). Add the old →
new id to `RENAMED` in archive.html so boards and trays still find it.

## After adding or renaming a garment by hand

```bash
python3 tools/seo_build.py        # --dry-run to see what it would do
```

Rewrites every garment's `index.html`, the `<noscript>` index inside
`archive.html` (between the `BMU-SEO-INDEX` markers), `sitemap.xml` and
`robots.txt`, all from `ITEMS` and the folders on disk. It only writes those;
it never touches a `.txt` record or a photograph. `ITEMS` is the list of what
is published — a folder that is not in it gets no page.
