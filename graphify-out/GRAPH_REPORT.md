# Graph Report - portfolio  (2026-12-12)

## Corpus Check
- 146 files · ~196,358 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 342 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 342 of 495 files seen (69%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1507 nodes · 3463 edges · 65 communities (60 shown, 5 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 132 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6277d9e2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- lighting.ts
- shopify.ts
- studio/app.ts
- web/package.json
- package.json
- deploy
- configurator.ts
- three-core/package.json
- ref_three
- compilerOptions
- compilerOptions
- web/tsconfig.json
- artifact.mjs
- .prettierrc.json
- bakery/app.ts
- store/README.md
- 4. Danh sách cảnh (bản chính ~88 giây)
- watch/index.astro
- assembly/app.ts
- tattoo/index.astro
- pages/index.astro
- PlanEditor
- graphify.sh
- Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms
- room/app.ts
- Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)
- room/ai.ts
- techdraw.ts
- studio/index.astro
- plan.ts
- box/studio.ts
- detect.ts
- am/index.astro
- watch/model.ts
- bakery/app.ts
- house.ts
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- setupThree
- editor2d.ts
- sheet.ts
- BaseLayout.astro
- smoke.spec.ts
- watch/textures.ts
- export.ts
- watch/stage.ts
- Combining vision-language models with geometric parsing for floor plan understanding
- bakery/catalog.ts
- LICENSES.md
- LICENSE.md
- vui/index.astro
- Để hình học đếm, để Claude đọc bản vẽ
- import-packs.mjs
- $
- $
- roomName
- ref_node_fs
- tinh/index.astro
- record-demo.mjs
- watch/index.astro
- index.ts
- Tiệm bánh: quản lý danh sách bánh bằng Google Sheet
- Duy Q. — 3D portfolio & product demos

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 63 edges
2. `startStudio()` - 42 edges
3. `PlanEditor` - 39 edges
4. `Plan` - 37 edges
5. `setupThree()` - 36 edges
6. `mountCatalog()` - 30 edges
7. `RenderLoop` - 29 edges
8. `Vec2` - 28 edges
9. `$` - 28 edges
10. `startStudio()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `3D work: performance comes first` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `ScrollDirector`  [INFERRED]
  CLAUDE.md → packages/three-core/src/scroll-director.ts
- `Layout` --references--> `bakeStudio()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/environment.ts
- `3D work: performance comes first` --references--> `getQuality()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/quality.ts

## Import Cycles
- None detected.

## Communities (65 total, 5 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "lighting.ts"
Cohesion: 0.10
Nodes (9): Brain, FloorReview, RoomcraftApi, RoomcraftOptions, CustomDef, Selection, Plan, DesignStyle (+1 more)

### Community 2 - "shopify.ts"
Cohesion: 0.06
Nodes (75): CartCtx, CartProvider(), Ctx, load(), save(), useCart(), COLORS, FIXTURE_COLLECTIONS (+67 more)

### Community 3 - "studio/app.ts"
Cohesion: 0.06
Nodes (53): DrawingShot, count(), emptyPlan(), SheetHost, SheetView, Stage, startStudio(), withoutMasks() (+45 more)

### Community 4 - "web/package.json"
Cohesion: 0.07
Nodes (39): dependencies, @anthropic-ai/sdk@^1.8.0, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/cormorant-garamond@^5.3.1, @fontsource-variable/inter@^5.3.0, @fontsource-variable/nunito@^5.3.1 (+31 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (43): description, devDependencies, eslint@^10.14.0, @eslint/js@^10.0.0, eslint-plugin-astro@^3.2.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.0.0, @playwright/test@1.63.0 (+35 more)

### Community 6 - "deploy"
Cohesion: 0.06
Nodes (34): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, if (+26 more)

### Community 7 - "configurator.ts"
Cohesion: 0.10
Nodes (28): buildBackdrops(), ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey, FABRICS, FrameKey (+20 more)

### Community 8 - "three-core/package.json"
Cohesion: 0.13
Nodes (17): description, devDependencies, @types/three@~0.187.0, typescript@~5.9.3, exports, ./math, ./support, three (+9 more)

### Community 9 - "ref_three"
Cohesion: 0.11
Nodes (20): createFloorShadow(), createLightShafts(), gradientCanvas(), buildRoom(), Hotspot, mat(), rbox(), createDust() (+12 more)

### Community 10 - "compilerOptions"
Cohesion: 0.15
Nodes (12): compilerOptions, isolatedModules, lib, module, moduleResolution, noEmit, noUncheckedIndexedAccess, skipLibCheck (+4 more)

### Community 11 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, jsx, lib, module, moduleResolution, noEmit, skipLibCheck, strict (+2 more)

### Community 12 - "web/tsconfig.json"
Cohesion: 0.22
Nodes (8): compilerOptions, baseUrl, lib, paths, exclude, extends, include, astro/tsconfigs/strict

### Community 13 - "artifact.mjs"
Cohesion: 0.12
Nodes (14): astro, body, bytes, dist, files, head, html, keep (+6 more)

### Community 14 - ".prettierrc.json"
Cohesion: 0.33
Nodes (5): overrides, plugins, printWidth, singleQuote, trailingComma

### Community 15 - "bakery/app.ts"
Cohesion: 0.21
Nodes (16): esc(), mountCatalog(), clear(), hideSuggest(), openCake(), renderFacets(), renderSuggest(), set() (+8 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "watch/index.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 20 - "assembly/app.ts"
Cohesion: 0.06
Nodes (55): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+47 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.12
Nodes (10): astro@^7.4.11, files, items, reels, studio, Style, STYLES, tags (+2 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.23
Nodes (7): Props, projects, services, stack, steps, UPWORK_URL, rail

### Community 23 - "PlanEditor"
Cohesion: 0.13
Nodes (7): EditorHost, paintStair(), PlanEditor, WallView, PlanNode, Vec2, Solid

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.12
Nodes (38): DrawingReading, esc(), HINTS, rovingToolbar(), startRoomcraft(), renderInspector(), structural(), customId() (+30 more)

### Community 27 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 28 - "room/ai.ts"
Cohesion: 0.05
Nodes (54): hostClaude(), HostDownloads, hostDownloads(), HostError, hostFailure(), HostSample, hostUse(), saveFile() (+46 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.21
Nodes (25): Arc, Seg, add(), arc(), axisLetter(), Chain, cluster(), dedupe() (+17 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.21
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "plan.ts"
Cohesion: 0.20
Nodes (17): addStorey(), ceilingOpenings(), centroidOf(), emptyFloor(), findRooms(), fitIntoRooms(), floorOnly(), floorOpenings() (+9 more)

### Community 32 - "box/studio.ts"
Cohesion: 0.13
Nodes (17): createDieline(), rebuild(), toVec(), createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey (+9 more)

### Community 33 - "detect.ts"
Cohesion: 0.16
Nodes (24): addDoorAt(), addPartition(), nodeAt(), splitWall(), uid(), Chord, closeDangles(), curvedBuiltIn() (+16 more)

### Community 34 - "am/index.astro"
Cohesion: 0.11
Nodes (15): cat, hero, themes, ticker, base, designs, optionCount, cakeArt() (+7 more)

### Community 35 - "watch/model.ts"
Cohesion: 0.29
Nodes (10): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+2 more)

### Community 36 - "bakery/app.ts"
Cohesion: 0.50
Nodes (4): Options, FacetId, Sort, State

### Community 37 - "house.ts"
Cohesion: 0.09
Nodes (18): WALLS, setFixtureGlow(), BUMP, House, metreUVs(), openingOutline(), skirtingGeo(), skirtingGeos (+10 more)

### Community 38 - "furniture.ts"
Cohesion: 0.07
Nodes (45): DEFAULT_STYLE, Finish, FurnitureDef, GROUPS, ROOM_DEFAULTS, Add, artwork(), Build (+37 more)

### Community 39 - "Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)"
Cohesion: 0.06
Nodes (31): Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Commercial products and their approach (what they ask the user, how they handle errors), Datasets and models: input, output, reported metrics, licence, browser feasibility (+23 more)

### Community 40 - "setupThree"
Cohesion: 0.22
Nodes (7): setupThree(), onModelLoaded(), createLook(), DOOR_HEIGHT, solidsOf(), Walker, walkStart()

### Community 41 - "editor2d.ts"
Cohesion: 0.19
Nodes (15): FLOORS, FURNITURE, OPENING_WIDTH, Tool, closestOnSegment(), nearestWall(), nodeMap(), Opening (+7 more)

### Community 42 - "sheet.ts"
Cohesion: 0.22
Nodes (14): fold(), Option, PALETTES, cakesFromCsv(), COLUMNS, imageUrl(), PALETTE_NAMES, parseCsv() (+6 more)

### Community 43 - "BaseLayout.astro"
Cohesion: 0.13
Nodes (3): base, canonical, Props

### Community 46 - "smoke.spec.ts"
Cohesion: 0.25
Nodes (3): Op, pages3d, V

### Community 47 - "watch/textures.ts"
Cohesion: 0.10
Nodes (24): loadWatchTextures(), WatchTextures, brush, cotes, dial(), engrave, grain, perlage (+16 more)

### Community 48 - "export.ts"
Cohesion: 0.18
Nodes (16): add(), CRC, crc32(), Drawing, esc(), LAYERS, linework(), opening() (+8 more)

### Community 49 - "watch/stage.ts"
Cohesion: 0.10
Nodes (27): Hero3D(), sized(), Framing, NUMERIC, Pose, SECTION_OF, Shot, startRoom() (+19 more)

### Community 50 - "Combining vision-language models with geometric parsing for floor plan understanding"
Cohesion: 0.07
Nodes (26): 1. Measured capabilities and failure modes of VLMs on floor plans and technical drawings, 2. Coordinate grounding techniques (Set-of-Mark, grids, IDs, tiling, image plus structured list), 3. Division of labour between the VLM and the geometry (and existing systems), 4. Prompt patterns, output formats, image budgets, cost and latency, 5. Limits, risks and geometric validation of VLM output, Cited findings, Cited findings, Cited findings (+18 more)

### Community 51 - "bakery/catalog.ts"
Cohesion: 0.18
Nodes (16): counts(), emptyState(), haystack, indexOf(), matches(), matchesQuery(), Palette, priceBand() (+8 more)

### Community 56 - "vui/index.astro"
Cohesion: 0.24
Nodes (7): cat, confetti(), dots, icons, next(), show(), steps

### Community 57 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 61 - "import-packs.mjs"
Cohesion: 0.18
Nodes (7): add(), classify(), entries, [kenneyDir, quatDir], kOut, qOut, root

### Community 62 - "$"
Cohesion: 0.14
Nodes (16): BASE_PRICE, CaseKey, CaseOption, CASES, Config, DialKey, DialOption, DIALS (+8 more)

### Community 63 - "$"
Cohesion: 0.29
Nodes (10): $, announce(), initCursor(), initRail(), liveRegion, toast(), usd(), refresh() (+2 more)

### Community 64 - "roomName"
Cohesion: 0.23
Nodes (12): AUTO, BACK, designLighting(), edgeDistance(), kelvinColor(), pointInPoly(), roomName(), tidy() (+4 more)

### Community 65 - "ref_node_fs"
Cohesion: 0.20
Nodes (5): budgets, files, walk(), PORT, TYPES

### Community 66 - "tinh/index.astro"
Cohesion: 0.24
Nodes (6): Props, cat, featured, popular, cakeById(), SHOP

### Community 67 - "record-demo.mjs"
Cohesion: 0.20
Nodes (5): HOME, ROOM_DELAY, ROOMS, server, SHORT

### Community 69 - "watch/index.astro"
Cohesion: 0.29
Nodes (5): initStickyNav(), initReveals(), chapters, configurator, gauges

### Community 71 - "index.ts"
Cohesion: 0.15
Nodes (15): assemblySpecs(), AssemblyTexture, paintMesh(), boxSpecs(), BoxTexture, chairSpecs(), noise(), noise() (+7 more)

### Community 72 - "Tiệm bánh: quản lý danh sách bánh bằng Google Sheet"
Cohesion: 0.33
Nodes (5): Cài đặt một lần, Liên hệ, Tiệm bánh: quản lý danh sách bánh bằng Google Sheet, Trang tính Bánh, Trang tính Chủ đề

### Community 73 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.50
Nodes (3): Develop, Duy Q. — 3D portfolio & product demos, Stack

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 534 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `box/studio.ts`, `studio/app.ts`, `watch/index.astro`, `configurator.ts`, `setupThree`, `assembly/app.ts`, `pages/index.astro`, `room/app.ts`, `$`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `astro/tsconfigs/strict` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `sheet.ts`, `record-demo.mjs`, `smoke.spec.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `lighting.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10476190476190476 - nodes in this community are weakly interconnected._