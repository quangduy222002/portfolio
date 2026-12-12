# Graph Report - portfolio  (2026-12-12)

## Corpus Check
- 142 files · ~192,360 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 337 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 337 of 485 files seen (69%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1485 nodes · 3355 edges · 62 communities (55 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 128 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3987f5dd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- bakery/catalog.ts
- shopify.ts
- startStudio
- web/package.json
- scripts
- deploy
- configurator.ts
- three-core/package.json
- build.ts
- compilerOptions
- compilerOptions
- web/tsconfig.json
- artifact.mjs
- .prettierrc.json
- bakery/catalog.ts
- store/README.md
- 4. Danh sách cảnh (bản chính ~88 giây)
- detect.ts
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
- Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)
- store.ts
- symbols.ts
- house.ts
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- plan.ts
- symbols.ts
- BaseLayout.astro
- startChair
- watch/model.ts
- smoke.spec.ts
- studio/app.ts
- SheetView
- watch/stage.ts
- Combining vision-language models with geometric parsing for floor plan understanding
- devDependencies
- library.ts
- @playwright/test
- LICENSES.md
- LICENSE.md
- chair/model.ts
- Để hình học đếm, để Claude đọc bản vẽ
- Duy Q. — 3D portfolio & product demos
- watch/stage.ts
- $
- index.ts

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 63 edges
2. `startStudio()` - 42 edges
3. `PlanEditor` - 39 edges
4. `Plan` - 37 edges
5. `setupThree()` - 29 edges
6. `Vec2` - 28 edges
7. `$` - 28 edges
8. `startStudio()` - 27 edges
9. `mountCatalog()` - 24 edges
10. `nodeMap()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `Layout` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `ScrollDirector`  [INFERRED]
  CLAUDE.md → packages/three-core/src/scroll-director.ts
- `3D work: performance comes first` --references--> `precompile()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/renderer.ts
- `Layout` --references--> `analyseSheet()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts
- `Layout` --references--> `reviewFloor()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts

## Import Cycles
- None detected.

## Communities (62 total, 7 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "bakery/catalog.ts"
Cohesion: 0.16
Nodes (24): addPartition(), nodeAt(), splitWall(), uid(), Chord, closeDangles(), curvedBuiltIn(), curvedWalls() (+16 more)

### Community 2 - "shopify.ts"
Cohesion: 0.07
Nodes (70): CartCtx, CartProvider(), Ctx, load(), save(), useCart(), COLORS, FIXTURE_COLLECTIONS (+62 more)

### Community 3 - "startStudio"
Cohesion: 0.10
Nodes (42): toast(), isFloorArea(), storeyHeight(), storeysOf(), count(), emptyPlan(), Stage, startStudio() (+34 more)

### Community 4 - "web/package.json"
Cohesion: 0.09
Nodes (31): dependencies, @anthropic-ai/sdk@^1.8.0, astro@^7.4.11, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/inter@^5.3.0, @meridian/three-core@* (+23 more)

### Community 5 - "scripts"
Cohesion: 0.05
Nodes (43): description, devDependencies, eslint@^10.14.0, @eslint/js@^10.0.0, eslint-plugin-astro@^3.2.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.0.0, @playwright/test@1.63.0 (+35 more)

### Community 6 - "deploy"
Cohesion: 0.06
Nodes (34): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, if (+26 more)

### Community 7 - "configurator.ts"
Cohesion: 0.13
Nodes (13): buildBackdrops(), ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey, FABRICS, FrameKey (+5 more)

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

### Community 15 - "bakery/catalog.ts"
Cohesion: 0.06
Nodes (65): @fontsource-variable/playfair-display@^5.3.0, base, hero, themes, base, designs, optionCount, base (+57 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "detect.ts"
Cohesion: 0.29
Nodes (11): $, announce(), initCursor(), initRail(), liveRegion, usd(), press(), startBoxStudio() (+3 more)

### Community 20 - "assembly/app.ts"
Cohesion: 0.05
Nodes (58): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+50 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.14
Nodes (9): initReveals(), files, items, reels, studio, Style, STYLES, tags (+1 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.23
Nodes (7): Props, projects, services, stack, steps, UPWORK_URL, rail

### Community 23 - "PlanEditor"
Cohesion: 0.12
Nodes (11): RoomcraftOptions, EditorHost, paintStair(), PlanEditor, WallView, Item, Plan, PlanNode (+3 more)

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.08
Nodes (49): hostClaude(), HostDownloads, hostDownloads(), HostError, hostUse(), saveFile(), uses, AiQuestion (+41 more)

### Community 27 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 28 - "room/ai.ts"
Cohesion: 0.05
Nodes (47): hostFailure(), HostSample, adoptCustoms(), AiItem, analyseSheet(), askJson(), Brain, cleanStyle() (+39 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.12
Nodes (38): add(), Arc, CRC, crc32(), Drawing, esc(), LAYERS, linework() (+30 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.21
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "drawing.ts"
Cohesion: 0.15
Nodes (8): BACKDROP, createLook(), Look, detectTier(), gpuName(), PRESETS, Quality, Tier

### Community 32 - "box/studio.ts"
Cohesion: 0.12
Nodes (10): createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey, MATERIALS, QTY, state (+2 more)

### Community 33 - "detect.ts"
Cohesion: 0.15
Nodes (13): After finishing a change: ship it to `main`, Before starting any task: build the graphify graph, Checks, Layout, Project notes for Claude, canPaintInWorker(), Ctx2D, exposeTextureWorker() (+5 more)

### Community 34 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.40
Nodes (5): scripts, build, dev, preview, typecheck

### Community 35 - "store.ts"
Cohesion: 0.50
Nodes (3): createDieline(), rebuild(), toVec()

### Community 36 - "symbols.ts"
Cohesion: 0.12
Nodes (26): addDoorAt(), centroidOf(), closestOnSegment(), findRooms(), nearestWall(), nodeMap(), roomKey(), signedArea() (+18 more)

### Community 37 - "house.ts"
Cohesion: 0.11
Nodes (10): setupThree(), House, metreUVs(), openingOutline(), skirtingGeo(), RoomTexture, Solid, solidsOf() (+2 more)

### Community 38 - "furniture.ts"
Cohesion: 0.09
Nodes (40): CUSTOM_PARTS, CustomPart, Add, artwork(), Build, buildCustom(), builders, buildFurniture() (+32 more)

### Community 39 - "Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)"
Cohesion: 0.06
Nodes (31): Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Commercial products and their approach (what they ask the user, how they handle errors), Datasets and models: input, output, reported metrics, licence, browser feasibility (+23 more)

### Community 41 - "plan.ts"
Cohesion: 0.07
Nodes (45): FloorReview, DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, WALLS (+37 more)

### Community 42 - "symbols.ts"
Cohesion: 0.18
Nodes (7): add(), classify(), entries, [kenneyDir, quatDir], kOut, qOut, root

### Community 43 - "BaseLayout.astro"
Cohesion: 0.13
Nodes (6): Props, Project, base, canonical, Props, withBase()

### Community 44 - "startChair"
Cohesion: 0.29
Nodes (5): priceOf(), press(), startChair(), refresh(), createMaterials()

### Community 45 - "watch/model.ts"
Cohesion: 0.29
Nodes (10): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+2 more)

### Community 46 - "smoke.spec.ts"
Cohesion: 0.25
Nodes (3): Op, pages3d, V

### Community 47 - "studio/app.ts"
Cohesion: 0.19
Nodes (11): WatchTextures, brush, cotes, dial(), engrave, grain, perlage, rehaut (+3 more)

### Community 49 - "watch/stage.ts"
Cohesion: 0.12
Nodes (19): Hero3D(), sized(), buildCap(), Customize(), drawEmbroidery(), sized(), Story(), Framing (+11 more)

### Community 50 - "Combining vision-language models with geometric parsing for floor plan understanding"
Cohesion: 0.07
Nodes (26): 1. Measured capabilities and failure modes of VLMs on floor plans and technical drawings, 2. Coordinate grounding techniques (Set-of-Mark, grids, IDs, tiling, image plus structured list), 3. Division of labour between the VLM and the geometry (and existing systems), 4. Prompt patterns, output formats, image budgets, cost and latency, 5. Limits, risks and geometric validation of VLM output, Cited findings, Cited findings, Cited findings (+18 more)

### Community 51 - "devDependencies"
Cohesion: 0.20
Nodes (5): HOME, ROOM_DELAY, ROOMS, server, SHORT

### Community 52 - "library.ts"
Cohesion: 0.25
Nodes (6): FurnitureDef, bundles, LIBRARY, libraryDefs(), LibraryModel, POLY_HAVEN

### Community 53 - "@playwright/test"
Cohesion: 0.20
Nodes (5): budgets, files, walk(), PORT, TYPES

### Community 56 - "chair/model.ts"
Cohesion: 0.32
Nodes (7): LegKey, buildChair(), Chair, ChairMaterials, LEG_PROFILES, legGeometry(), piping()

### Community 57 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 58 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.50
Nodes (3): Develop, Duy Q. — 3D portfolio & product demos, Stack

### Community 59 - "watch/stage.ts"
Cohesion: 0.12
Nodes (19): createStudioEnvironment(), KEYS, Pose, ShotKey, SHOTS, startWatch(), loadWatchTextures(), bakeStudio() (+11 more)

### Community 62 - "$"
Cohesion: 0.12
Nodes (21): initStickyNav(), chapters, configurator, gauges, BASE_PRICE, CaseKey, CaseOption, CASES (+13 more)

### Community 71 - "index.ts"
Cohesion: 0.18
Nodes (11): boxSpecs(), BoxTexture, chairSpecs(), noise(), noise(), roomSpecs(), TILE_METRES, FrameCallback (+3 more)

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 521 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@playwright/test` connect `scripts` to `devDependencies`, `smoke.spec.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `$` connect `detect.ts` to `box/studio.ts`, `startStudio`, `house.ts`, `configurator.ts`, `startChair`, `assembly/app.ts`, `pages/index.astro`, `room/app.ts`, `$`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `shopify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06818181818181818 - nodes in this community are weakly interconnected._