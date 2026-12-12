# Graph Report - portfolio  (2026-12-12)

## Corpus Check
- 148 files · ~197,610 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 342 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 342 of 497 files seen (69%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1512 nodes · 3470 edges · 66 communities (59 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 132 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `48a91a5f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- lighting.ts
- shopify.ts
- SheetView
- web/package.json
- package.json
- deploy
- configurator.ts
- three-core/package.json
- build.ts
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
- studio/app.ts
- drawing.ts
- house.ts
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- precompile
- Region
- sheet.ts
- BaseLayout.astro
- roomName
- bakeStudio
- smoke.spec.ts
- watch/model.ts
- export.ts
- watch/stage.ts
- Combining vision-language models with geometric parsing for floor plan understanding
- bakery/catalog.ts
- Look
- Duy Q. — 3D portfolio & product demos
- LICENSES.md
- LICENSE.md
- vui/index.astro
- Để hình học đếm, để Claude đọc bản vẽ
- import-packs.mjs
- $
- symbols.ts
- ref_node_fs
- tinh/index.astro
- record-demo.mjs
- index.ts
- Tiệm bánh: quản lý danh sách bánh bằng Google Sheet

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 63 edges
2. `startStudio()` - 42 edges
3. `PlanEditor` - 39 edges
4. `Plan` - 37 edges
5. `setupThree()` - 36 edges
6. `mountCatalog()` - 29 edges
7. `RenderLoop` - 29 edges
8. `Vec2` - 28 edges
9. `$` - 28 edges
10. `startStudio()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Layout` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `ScrollDirector`  [INFERRED]
  CLAUDE.md → packages/three-core/src/scroll-director.ts
- `Layout` --references--> `analyseSheet()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts
- `Layout` --references--> `reviewFloor()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts
- `3D work: performance comes first` --references--> `exposeTextureWorker()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/textures.ts

## Import Cycles
- None detected.

## Communities (66 total, 7 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "lighting.ts"
Cohesion: 0.10
Nodes (9): Brain, FloorReview, RoomcraftApi, RoomcraftOptions, Selection, Drawing, Plan, Room (+1 more)

### Community 2 - "shopify.ts"
Cohesion: 0.06
Nodes (75): CartCtx, CartProvider(), Ctx, load(), save(), useCart(), sized(), COLORS (+67 more)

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
Cohesion: 0.12
Nodes (26): buildBackdrops(), ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey, FABRICS, FrameKey (+18 more)

### Community 8 - "three-core/package.json"
Cohesion: 0.13
Nodes (17): description, devDependencies, @types/three@~0.187.0, typescript@~5.9.3, exports, ./math, ./support, three (+9 more)

### Community 9 - "build.ts"
Cohesion: 0.24
Nodes (12): createFloorShadow(), createLightShafts(), gradientCanvas(), buildRoom(), Hotspot, mat(), rbox(), createDust() (+4 more)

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
Cohesion: 0.22
Nodes (17): esc(), mountCatalog(), clear(), hideSuggest(), openCake(), renderFacets(), renderSuggest(), set() (+9 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "watch/index.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 20 - "assembly/app.ts"
Cohesion: 0.05
Nodes (60): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+52 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.12
Nodes (11): astro@^7.4.11, initReveals(), files, items, reels, studio, Style, STYLES (+3 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.19
Nodes (9): Props, projects, services, stack, steps, UPWORK_URL, initCursor(), initRail() (+1 more)

### Community 23 - "PlanEditor"
Cohesion: 0.13
Nodes (8): EditorHost, paintStair(), PlanEditor, WallView, PlanNode, tidy(), Vec2, Solid

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.09
Nodes (44): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses (+36 more)

### Community 27 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 28 - "room/ai.ts"
Cohesion: 0.07
Nodes (49): hostFailure(), adoptCustoms(), AiItem, AiQuestion, analyseSheet(), askJson(), cleanStyle(), compass() (+41 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.21
Nodes (25): Arc, Seg, add(), arc(), axisLetter(), Chain, cluster(), dedupe() (+17 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.21
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "plan.ts"
Cohesion: 0.10
Nodes (36): DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, OPENING_WIDTH, Tool (+28 more)

### Community 32 - "box/studio.ts"
Cohesion: 0.14
Nodes (20): $, announce(), liveRegion, toast(), usd(), createDieline(), rebuild(), toVec() (+12 more)

### Community 33 - "detect.ts"
Cohesion: 0.16
Nodes (20): Chord, closeDangles(), curvedBuiltIn(), curvedWalls(), DetectResult, detectWalls(), doorsBetweenEnds(), dropHuggingWalls() (+12 more)

### Community 34 - "am/index.astro"
Cohesion: 0.12
Nodes (15): cat, hero, themes, ticker, base, designs, optionCount, cakeArt() (+7 more)

### Community 35 - "studio/app.ts"
Cohesion: 0.17
Nodes (20): DrawingShot, count(), emptyPlan(), Stage, startStudio(), setErasing(), withoutMasks(), Drawing (+12 more)

### Community 36 - "drawing.ts"
Cohesion: 0.19
Nodes (17): BlockRef, boundsOf(), markArcRuns(), markPolylineArcs(), scaleFromDimensions(), segLen(), Segment, Text (+9 more)

### Community 37 - "house.ts"
Cohesion: 0.10
Nodes (12): setupThree(), onModelLoaded(), House, metreUVs(), openingOutline(), skirtingGeo(), kelvinColor(), createLook() (+4 more)

### Community 38 - "furniture.ts"
Cohesion: 0.08
Nodes (42): FurnitureDef, Add, artwork(), Build, buildCustom(), builders, buildFurniture(), buildModel() (+34 more)

### Community 39 - "Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)"
Cohesion: 0.06
Nodes (31): Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Commercial products and their approach (what they ask the user, how they handle errors), Datasets and models: input, output, reported metrics, licence, browser feasibility (+23 more)

### Community 40 - "precompile"
Cohesion: 0.19
Nodes (9): PALLET, PalletPlan, BACKDROP, detectTier(), gpuName(), PRESETS, Quality, Tier (+1 more)

### Community 41 - "Region"
Cohesion: 0.23
Nodes (6): SheetHost, Region, findViews(), floorOf(), fold(), PlanView

### Community 42 - "sheet.ts"
Cohesion: 0.22
Nodes (14): fold(), Option, PALETTES, cakesFromCsv(), COLUMNS, imageUrl(), PALETTE_NAMES, parseCsv() (+6 more)

### Community 43 - "BaseLayout.astro"
Cohesion: 0.13
Nodes (3): base, canonical, Props

### Community 44 - "roomName"
Cohesion: 0.33
Nodes (8): DrawingReading, AUTO, BACK, designLighting(), edgeDistance(), Item, pointInPoly(), roomName()

### Community 45 - "bakeStudio"
Cohesion: 0.20
Nodes (9): createStudioEnvironment(), After finishing a change: ship it to `main`, Before starting any task: build the graphify graph, Checks, Layout, Project notes for Claude, bakeStudio(), DARK_STUDIO (+1 more)

### Community 46 - "smoke.spec.ts"
Cohesion: 0.25
Nodes (3): Op, pages3d, V

### Community 47 - "watch/model.ts"
Cohesion: 0.26
Nodes (11): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+3 more)

### Community 48 - "export.ts"
Cohesion: 0.16
Nodes (19): add(), CRC, crc32(), esc(), LAYERS, linework(), opening(), PLAN_TAG (+11 more)

### Community 49 - "watch/stage.ts"
Cohesion: 0.10
Nodes (26): Hero3D(), Story(), Framing, NUMERIC, Pose, SECTION_OF, Shot, startRoom() (+18 more)

### Community 50 - "Combining vision-language models with geometric parsing for floor plan understanding"
Cohesion: 0.07
Nodes (26): 1. Measured capabilities and failure modes of VLMs on floor plans and technical drawings, 2. Coordinate grounding techniques (Set-of-Mark, grids, IDs, tiling, image plus structured list), 3. Division of labour between the VLM and the geometry (and existing systems), 4. Prompt patterns, output formats, image budgets, cost and latency, 5. Limits, risks and geometric validation of VLM output, Cited findings, Cited findings, Cited findings (+18 more)

### Community 51 - "bakery/catalog.ts"
Cohesion: 0.16
Nodes (17): counts(), emptyState(), haystack, indexOf(), matches(), matchesQuery(), Palette, priceBand() (+9 more)

### Community 53 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.50
Nodes (3): Develop, Duy Q. — 3D portfolio & product demos, Stack

### Community 56 - "vui/index.astro"
Cohesion: 0.15
Nodes (11): Props, cat, confetti(), dots, icons, next(), show(), steps (+3 more)

### Community 57 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 61 - "import-packs.mjs"
Cohesion: 0.18
Nodes (7): add(), classify(), entries, [kenneyDir, quatDir], kOut, qOut, root

### Community 62 - "$"
Cohesion: 0.12
Nodes (21): initStickyNav(), chapters, configurator, gauges, BASE_PRICE, CaseKey, CaseOption, CASES (+13 more)

### Community 64 - "symbols.ts"
Cohesion: 0.14
Nodes (25): addDoorAt(), addPartition(), closestOnSegment(), nearestWall(), nodeAt(), nodeMap(), snapToWall(), splitWall() (+17 more)

### Community 65 - "ref_node_fs"
Cohesion: 0.20
Nodes (5): budgets, files, walk(), PORT, TYPES

### Community 66 - "tinh/index.astro"
Cohesion: 0.16
Nodes (5): name, cat, featured, popular, cakeById()

### Community 67 - "record-demo.mjs"
Cohesion: 0.20
Nodes (5): HOME, ROOM_DELAY, ROOMS, server, SHORT

### Community 71 - "index.ts"
Cohesion: 0.09
Nodes (28): boxSpecs(), BoxTexture, noise(), noise(), roomSpecs(), TILE_METRES, loadWatchTextures(), brush (+20 more)

### Community 72 - "Tiệm bánh: quản lý danh sách bánh bằng Google Sheet"
Cohesion: 0.33
Nodes (5): Cài đặt một lần, Liên hệ, Tiệm bánh: quản lý danh sách bánh bằng Google Sheet, Trang tính Bánh, Trang tính Chủ đề

## Knowledge Gaps
- **2 isolated node(s):** `astro/tsconfigs/strict`, `RFC-4180`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 537 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `box/studio.ts` to `studio/app.ts`, `house.ts`, `configurator.ts`, `assembly/app.ts`, `pages/index.astro`, `room/app.ts`, `$`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict`, `RFC-4180` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `sheet.ts`, `record-demo.mjs`, `smoke.spec.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `lighting.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1038961038961039 - nodes in this community are weakly interconnected._