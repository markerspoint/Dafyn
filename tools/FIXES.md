# Fix pass before publishing

Every icon below was flagged as weak in review. Redraw each so it reads clearly at 24px in all three styles.

General rules for this pass (on top of STYLE.md and BRIEF.md):
- The two-tone style no longer outlines its soft fill (tools/dafyn.py). Re-render your sheet before judging the duo row.
- Fill the frame: a weak icon is usually too thin, too small, or too busy. Prefer one bold silhouette with at most 2–3 details.
- Solid must have a real filled body. Line-only glyphs may have a thicker solid, but not a blob.
- Keep the same names, order and file. Only change the icons listed for your category (fix an obvious problem elsewhere if you spot one).
- Keep your helper scripts in your own folder: /tmp/claude-1000/s/927899239881/scratchpad/agents2/<category>/ (create it if your old scripts are gone; you may edit the JSON directly).
- Run `python3 -I tools/sheet.py src/icons/<category>.json`, look at the PNG (and a zoomed render), do two passes, then report what changed in one short paragraph.

| Category | Icons to fix |
| --- | --- |
| navigation | explore (busy binoculars), history (solid becomes a disc) |
| arrows | reply-all (crowded), reply vs corner-up-left (too alike: make reply a curved arrow, corner a right angle) |
| actions | attach (solid is a slitted pill), lasso (heavy knot), select (busy dashes) |
| files | file-lock, folder-lock (blobby solid), books (busy), file-zip (zipper unreadable) |
| communication | phone-off, translate (busy), antenna and broadcast (thin solid) |
| people | handshake (solid reads as a shield), family (cramped), chef (tiny hat), teacher (board reads as a bubble), person-standing / walking / running / waving / child (too thin next to the rest: thicker, rounder figures) |
| time | clock-in, clock-out (solid loses the clock face), overtime (too close to clock-plus), countdown (too close to timer), clock-history (solid becomes a disc) |
| money | payment / payroll / salary (corner coin reads as a notification dot), pos (ambiguous), petty-cash (reads as a briefcase) |
| construction | crane (reads as a "T": add a lattice mast and hook), ear-protection (reads as headphones), welding (reads as a lighter), pliers (reads as tongs) |
| buildings | stadium (reads as a tyre), dam (thin wall), office (reads as a briefcase), floor-plan (too close to window), construction-site (stripey solid), site-office (tiny details) |
| transport | tire (reads as a lifebuoy), tow-truck (busy), helicopter (odd solid window), speedometer (needle detached) |
| maps | satellite (narrow, chain-like), roundabout (small), area (heavy solid square), earth (squiggly land), intersection (line style is only curbs) |
| devices | fingerprint (abstract), cctv (busy), bluetooth (small line glyph) |
| media | waveform and live (solid same as line), cast (faint waves), record (line and solid too alike) |
| weather | rainbow (sits low and flat), wind-turbine (slim), palm (thin fronds), humidity and thermometer-hot (crowded) |
| safety | evacuation and wheelchair (solid is only a head), injury (blobby bone), lockout (tiny tag) |
| data | pivot, graph (bell curve reads as a tent), kpi (too close to chart-line), spreadsheet (small grid) |
| commerce | store-front (notches in solid awning), crate (brace reads as "Z"), coupon (busy), stock / dispatch / restock (boxes small) |
| security | privacy (solid loses the pupil), token (reads as a nut), api-key (nothing says API), camera-security (odd mount) |
| home-life | fan (loose blades), toothbrush, glasses (arms point up), toilet, teapot / tea and fish (small in frame) |
| editor | find-replace (reads as a Q), quote-block (reads as 66), marker and crayon (small on the diagonal) |
| layout | stepper and progress (small in frame), tabs (loose second tab), badge-ui / button / filter-chip (too alike) |
| development | webhook (reads as a J), api (solid is a bow-tie), debug (solid same as line), cloud-function (tiny ƒ), test-tube-code (cramped) |
| business | quotation and customer (duo fill shows past the shape), handshake-deal and strategy (busy), desk (tiny details) |
| health | yoga (thin figure), pregnancy (narrow), nose (reads as a bell), cast-arm (reads as a bandage), microscope (thin arm) |
| education | whiteboard (reads as a monitor), learn, abc-blocks (tiny letters), atom (weak solid), seminar (busy), course |
| travel | statue (reads as a chess pawn), car-rental (key crowds wheels), airport (narrow tower), taxi-stand / bus-stop (tiny pictures) |
| food-drink | shrimp (busy), pepper (reads as a bottle), taco (reads as a pie), orange (crowded spokes), watermelon (short), teapot-cup (small) |
| animals | lion (mane reads as a flower), crocodile (low and wide), sheep (tiny head), ant (thin), parrot (weak beak) |
| nature | waterfall (reads as a bent pipe), hive (reads as an igloo), bush (cloud-like), moon-phase (line and solid alike), rainbow-cloud (sits low), web (solid reads as a snowflake) |
| office | water-cooler (weak), projector-office (lens ring), paperclip (slitted solid), desk-lamp (small), copier (generic) |
| music | bass vs electric-guitar (too alike), tambourine (reads as a speaker), triangle-music (closed triangle, thin solid), rest (small), concert (weak) |
| gaming | bow-arrow (busy), puzzle (faint knobs), trophy-game and achievement (lost star cut-outs), console (generic) |
| sports | high-jump (weak), wrestling (reads as a ladder), surfboard (leaf-like), goal-net (waffle solid), karate, jump-rope (ear-like handles), fencing (tiny guards) |
| fashion | needle (reads as a pen), bracelet (reads as a spinner), cap (busy solid), measuring-tape (duo shows through) |
| celebration | photo-booth (reads as "8"), rose-love (reads as a tulip), garland (plain), dove (leaf-like wing), fireworks (line and solid alike) |
| science | formula-science (H2O loses its 2), black-hole (reads as a hurricane), weather-station (busy), periodic-table (reads as a fence), solar-system (too close to orbit) |
| farming | sprinkler (reads as a sunrise), harvest (solid heads merge), soil, field (plain), rice-plant |
| energy | power-line (reads as a rope barrier), wind-farm (stubby blades), coal (blobby), carbon (add the 2: CO2), ev-plug (tiny pins), circuit-breaker |
| logistics | stock-level (weak meaning), bill-of-lading (tiny ship), driver-route (add a route), cargo-plane (awkward wing), dock-door (duo edge line) |
