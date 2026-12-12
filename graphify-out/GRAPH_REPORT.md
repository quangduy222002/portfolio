# Graph Report - portfolio  (2026-12-12)

## Corpus Check
- 146 files · ~195,110 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 341 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 341 of 493 files seen (69%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1499 nodes · 3436 edges · 74 communities (68 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 132 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bfce9bc5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- lighting.ts
- ui.tsx
- studio/app.ts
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
- drawing.ts
- box/studio.ts
- detect.ts
- am/index.astro
- main.tsx
- claude-host.ts
- house.ts
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- setupThree
- plan.ts
- sheet.ts
- BaseLayout.astro
- shopify.ts
- Home.tsx
- smoke.spec.ts
- watch/stage.ts
- export.ts
- watch/stage.ts
- Combining vision-language models with geometric parsing for floor plan understanding
- bakery/catalog.ts
- custom.ts
- Story.tsx
- LICENSES.md
- LICENSE.md
- vui/index.astro
- Để hình học đếm, để Claude đọc bản vẽ
- adoptCustoms
- src/textures.ts
- nodeMap
- import-packs.mjs
- $
- $
- pointInPoly
- ref_node_fs
- tinh/index.astro
- record-demo.mjs
- fixtures.ts
- watch/index.astro
- Look
- index.ts
- Tiệm bánh: quản lý danh sách bánh bằng Google Sheet
- Duy Q. — 3D portfolio & product demos

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 63 edges
2. `startStudio()` - 42 edges
3. `PlanEditor` - 39 edges
4. `Plan` - 37 edges
5. `setupThree()` - 36 edges
6. `RenderLoop` - 29 edges
7. `Vec2` - 28 edges
8. `$` - 28 edges
9. `mountCatalog()` - 27 edges
10. `startStudio()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `3D work: performance comes first` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `ScrollDirector`  [INFERRED]
  CLAUDE.md → packages/three-core/src/scroll-director.ts
- `Layout` --references--> `analyseSheet()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts
- `Layout` --references--> `reviewFloor()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts

## Import Cycles
- None detected.

## Communities (74 total, 6 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.11
Nodes (21): devDependencies, @types/react@^19.3.0, @types/react-dom@^19.3.0, @types/three@~0.187.0, typescript@~5.9.3, vite@^8.3.8, @vitejs/plugin-react@^6.3.0, @types/three (+13 more)

### Community 1 - "lighting.ts"
Cohesion: 0.11
Nodes (5): Brain, FacadeOpening, FloorReview, FrontSide, RoomcraftApi

### Community 2 - "ui.tsx"
Cohesion: 0.20
Nodes (21): useCart(), getProduct(), Money, buildCap(), Cfg, Customize(), DEFAULT, drawEmbroidery() (+13 more)

### Community 3 - "studio/app.ts"
Cohesion: 0.05
Nodes (55): ElevationReading, SheetFloor, DrawingShot, count(), emptyPlan(), SheetHost, SheetView, Stage (+47 more)

### Community 4 - "web/package.json"
Cohesion: 0.07
Nodes (40): dependencies, @anthropic-ai/sdk@^1.8.0, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/cormorant-garamond@^5.3.1, @fontsource-variable/inter@^5.3.0, @fontsource-variable/nunito@^5.3.1 (+32 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (43): description, devDependencies, eslint@^10.14.0, @eslint/js@^10.0.0, eslint-plugin-astro@^3.2.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.0.0, @playwright/test@1.63.0 (+35 more)

### Community 6 - "deploy"
Cohesion: 0.06
Nodes (34): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, if (+26 more)

### Community 7 - "configurator.ts"
Cohesion: 0.13
Nodes (25): buildBackdrops(), ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey, FABRICS, FrameKey (+17 more)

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
Nodes (19): esc(), mountCatalog(), clear(), hideSuggest(), openCake(), renderSuggest(), set(), update() (+11 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "watch/index.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 20 - "assembly/app.ts"
Cohesion: 0.05
Nodes (58): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+50 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.12
Nodes (10): astro@^7.4.11, files, items, reels, studio, Style, STYLES, tags (+2 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.23
Nodes (7): Props, projects, services, stack, steps, UPWORK_URL, rail

### Community 23 - "PlanEditor"
Cohesion: 0.13
Nodes (9): RoomcraftOptions, EditorHost, paintStair(), PlanEditor, WallView, Plan, PlanNode, Vec2 (+1 more)

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.11
Nodes (41): esc(), HINTS, rovingToolbar(), startRoomcraft(), renderInspector(), structural(), GROUPS, customId() (+33 more)

### Community 27 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 28 - "room/ai.ts"
Cohesion: 0.13
Nodes (23): hostFailure(), AiItem, AiQuestion, askJson(), compass(), corners(), describeRoom(), furnishRoom() (+15 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.21
Nodes (25): Arc, Seg, add(), arc(), axisLetter(), Chain, cluster(), dedupe() (+17 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.21
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "drawing.ts"
Cohesion: 0.16
Nodes (12): BACKDROP, createStudioEnvironment(), bakeStudio(), DARK_STUDIO, LIGHT_STUDIO, LightCard, detectTier(), gpuName() (+4 more)

### Community 32 - "box/studio.ts"
Cohesion: 0.11
Nodes (16): createDieline(), rebuild(), toVec(), createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey (+8 more)

### Community 33 - "detect.ts"
Cohesion: 0.15
Nodes (25): addDoorAt(), addPartition(), nodeAt(), splitWall(), uid(), Chord, closeDangles(), curvedBuiltIn() (+17 more)

### Community 34 - "am/index.astro"
Cohesion: 0.13
Nodes (11): hero, themes, ticker, base, designs, optionCount, cakeArt(), tier() (+3 more)

### Community 35 - "main.tsx"
Cohesion: 0.11
Nodes (15): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, @meridian/three-core (+7 more)

### Community 36 - "claude-host.ts"
Cohesion: 0.24
Nodes (8): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses

### Community 37 - "house.ts"
Cohesion: 0.19
Nodes (5): House, metreUVs(), openingOutline(), skirtingGeo(), RoomTexture

### Community 38 - "furniture.ts"
Cohesion: 0.08
Nodes (40): Add, artwork(), Build, buildCustom(), builders, buildFurniture(), buildModel(), buildPiece() (+32 more)

### Community 39 - "Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)"
Cohesion: 0.06
Nodes (31): Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Commercial products and their approach (what they ask the user, how they handle errors), Datasets and models: input, output, reported metrics, licence, browser feasibility (+23 more)

### Community 40 - "setupThree"
Cohesion: 0.14
Nodes (13): setupThree(), onModelLoaded(), createLook(), ceilingOpenings(), fitIntoRooms(), floorOpenings(), isSpiral(), itemCorners() (+5 more)

### Community 41 - "plan.ts"
Cohesion: 0.10
Nodes (32): DrawingReading, DEFAULT_STYLE, Finish, FLOORS, FURNITURE, ROOM_DEFAULTS, WALLS, OPENING_WIDTH (+24 more)

### Community 42 - "sheet.ts"
Cohesion: 0.19
Nodes (12): fold(), matchesQuery(), Option, PALETTES, cakesFromCsv(), COLUMNS, imageUrl(), PALETTE_NAMES (+4 more)

### Community 43 - "BaseLayout.astro"
Cohesion: 0.13
Nodes (3): base, canonical, Props

### Community 44 - "shopify.ts"
Cohesion: 0.23
Nodes (16): CartCtx, CartProvider(), Ctx, load(), save(), Attr, Cart, cartAdd() (+8 more)

### Community 45 - "Home.tsx"
Cohesion: 0.25
Nodes (16): sized(), Collection, getCollection(), getCollections(), getProducts(), ProductCard, Collection(), price() (+8 more)

### Community 46 - "smoke.spec.ts"
Cohesion: 0.25
Nodes (3): Op, pages3d, V

### Community 47 - "watch/stage.ts"
Cohesion: 0.10
Nodes (27): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+19 more)

### Community 48 - "export.ts"
Cohesion: 0.18
Nodes (16): add(), CRC, crc32(), Drawing, esc(), LAYERS, linework(), opening() (+8 more)

### Community 49 - "watch/stage.ts"
Cohesion: 0.12
Nodes (21): Hero3D(), Story(), startBoxStudio(), Framing, NUMERIC, Pose, SECTION_OF, Shot (+13 more)

### Community 50 - "Combining vision-language models with geometric parsing for floor plan understanding"
Cohesion: 0.07
Nodes (26): 1. Measured capabilities and failure modes of VLMs on floor plans and technical drawings, 2. Coordinate grounding techniques (Set-of-Mark, grids, IDs, tiling, image plus structured list), 3. Division of labour between the VLM and the geometry (and existing systems), 4. Prompt patterns, output formats, image budgets, cost and latency, 5. Limits, risks and geometric validation of VLM output, Cited findings, Cited findings, Cited findings (+18 more)

### Community 51 - "bakery/catalog.ts"
Cohesion: 0.15
Nodes (14): CAKES, emptyState(), haystack, Palette, priceBand(), readState(), Row, ROWS (+6 more)

### Community 52 - "custom.ts"
Cohesion: 0.20
Nodes (10): FurnitureDef, CUSTOM_FORMAT, CUSTOM_PARTS, CustomDef, CustomPart, MATERIALS, PartMaterial, PartShape (+2 more)

### Community 53 - "Story.tsx"
Cohesion: 0.25
Nodes (10): Img, Lookbook(), Marquee(), Star(), WORDS, reducedMotion(), useStickyProgress(), sized() (+2 more)

### Community 56 - "vui/index.astro"
Cohesion: 0.20
Nodes (9): cat, confetti(), dots, icons, next(), show(), steps, Options (+1 more)

### Community 57 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 58 - "adoptCustoms"
Cohesion: 0.21
Nodes (12): adoptCustoms(), analyseSheet(), cleanStyle(), designObject(), hexes(), readElevation(), reviewFloor(), styleFromPhoto() (+4 more)

### Community 59 - "src/textures.ts"
Cohesion: 0.18
Nodes (12): 3D work: performance comes first, After finishing a change: ship it to `main`, Before starting any task: build the graphify graph, Checks, Layout, Project notes for Claude, canPaintInWorker(), exposeTextureWorker() (+4 more)

### Community 60 - "nodeMap"
Cohesion: 0.27
Nodes (11): AUTO, BACK, designLighting(), edgeDistance(), kelvinColor(), closestOnSegment(), nearestWall(), nodeMap() (+3 more)

### Community 61 - "import-packs.mjs"
Cohesion: 0.18
Nodes (7): add(), classify(), entries, [kenneyDir, quatDir], kOut, qOut, root

### Community 62 - "$"
Cohesion: 0.14
Nodes (17): BASE_PRICE, CaseKey, CaseOption, CASES, Config, DialKey, DialOption, DIALS (+9 more)

### Community 63 - "$"
Cohesion: 0.24
Nodes (11): $, announce(), initCursor(), initRail(), initStickyNav(), liveRegion, toast(), usd() (+3 more)

### Community 64 - "pointInPoly"
Cohesion: 0.31
Nodes (10): centroidOf(), findRooms(), pointInPoly(), roomKey(), signedArea(), tidy(), fold(), labelOf() (+2 more)

### Community 65 - "ref_node_fs"
Cohesion: 0.20
Nodes (5): budgets, files, walk(), PORT, TYPES

### Community 66 - "tinh/index.astro"
Cohesion: 0.27
Nodes (5): Props, featured, popular, cakeById(), SHOP

### Community 67 - "record-demo.mjs"
Cohesion: 0.20
Nodes (5): HOME, ROOM_DELAY, ROOMS, server, SHORT

### Community 68 - "fixtures.ts"
Cohesion: 0.29
Nodes (7): COLORS, FIXTURE_COLLECTIONS, FIXTURE_PRODUCTS, garment(), make(), S, Product

### Community 69 - "watch/index.astro"
Cohesion: 0.33
Nodes (4): initReveals(), chapters, configurator, gauges

### Community 71 - "index.ts"
Cohesion: 0.18
Nodes (11): boxSpecs(), chairSpecs(), noise(), noise(), roomSpecs(), TILE_METRES, FrameCallback, LoopOptions (+3 more)

### Community 72 - "Tiệm bánh: quản lý danh sách bánh bằng Google Sheet"
Cohesion: 0.40
Nodes (4): Cài đặt một lần, Các cột, Liên hệ, Tiệm bánh: quản lý danh sách bánh bằng Google Sheet

### Community 73 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.50
Nodes (3): Develop, Duy Q. — 3D portfolio & product demos, Stack

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 531 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `box/studio.ts`, `studio/app.ts`, `watch/index.astro`, `configurator.ts`, `setupThree`, `watch/stage.ts`, `assembly/app.ts`, `pages/index.astro`, `room/app.ts`, `$`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `astro/tsconfigs/strict` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10869565217391304 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `sheet.ts`, `record-demo.mjs`, `smoke.spec.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `lighting.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._