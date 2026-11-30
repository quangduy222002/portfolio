# Graph Report - portfolio  (2026-11-30)

## Corpus Check
- 141 files · ~184,048 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 336 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 336 of 483 files seen (70%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1435 nodes · 3216 edges · 69 communities (63 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 129 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a909151`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- ink.ts
- shopify.ts
- startStudio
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
- studio/app.ts
- store/README.md
- 4. Danh sách cảnh (bản chính ~88 giây)
- watch/catalog.ts
- assembly/studio.ts
- tattoo/index.astro
- pages/index.astro
- PlanEditor
- graphify.sh
- Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms
- room/app.ts
- RoomcraftApi
- room/ai.ts
- techdraw.ts
- studio/index.astro
- RenderLoop
- box/studio.ts
- setupThree
- Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)
- drawing.ts
- detect.ts
- roomName
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- Combining vision-language models with geometric parsing for floor plan understanding
- plan.ts
- tattoo-design.mjs
- BaseLayout.astro
- symbols.ts
- src/textures.ts
- index.ts
- watch/textures.ts
- claude-host.ts
- export.ts
- Để hình học đếm, để Claude đọc bản vẽ
- custom.ts
- room/look.ts
- Region
- LICENSES.md
- LICENSE.md
- watch/model.ts
- ProjectChapter.astro
- assembly/ai.ts
- adoptCustoms
- startStudio
- parts.ts
- $
- library.ts
- assembly/app.ts
- bakeStudio
- Studio
- watch/index.astro
- room/textures.ts

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 58 edges
2. `startStudio()` - 42 edges
3. `PlanEditor` - 39 edges
4. `Plan` - 37 edges
5. `setupThree()` - 29 edges
6. `$` - 28 edges
7. `RenderLoop` - 27 edges
8. `Vec2` - 27 edges
9. `startStudio()` - 27 edges
10. `nodeMap()` - 22 edges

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

## Communities (69 total, 6 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "ink.ts"
Cohesion: 0.18
Nodes (8): startHeroMachine(), radiusAt(), RECT, startInk(), buildMachine(), Card, clamp(), smoothstep()

### Community 2 - "shopify.ts"
Cohesion: 0.07
Nodes (70): CartCtx, CartProvider(), Ctx, load(), save(), useCart(), COLORS, FIXTURE_COLLECTIONS (+62 more)

### Community 3 - "startStudio"
Cohesion: 0.17
Nodes (3): SheetHost, SheetView, Region

### Community 4 - "web/package.json"
Cohesion: 0.07
Nodes (36): dependencies, @anthropic-ai/sdk@^1.8.0, astro@^7.4.11, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/inter@^5.3.0, @meridian/three-core@* (+28 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (43): description, devDependencies, eslint@^10.14.0, @eslint/js@^10.0.0, eslint-plugin-astro@^3.2.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.0.0, @playwright/test@1.63.0 (+35 more)

### Community 6 - "deploy"
Cohesion: 0.06
Nodes (34): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, if (+26 more)

### Community 7 - "configurator.ts"
Cohesion: 0.12
Nodes (26): usd(), updatePrice(), buildBackdrops(), ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey (+18 more)

### Community 8 - "three-core/package.json"
Cohesion: 0.13
Nodes (17): description, devDependencies, @types/three@~0.187.0, typescript@~5.9.3, exports, ./math, ./support, three (+9 more)

### Community 9 - "build.ts"
Cohesion: 0.15
Nodes (18): createFloorShadow(), createLightShafts(), gradientCanvas(), buildRoom(), Hotspot, mat(), rbox(), createDust() (+10 more)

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
Cohesion: 0.05
Nodes (29): astro, body, bytes, dist, files, head, html, keep (+21 more)

### Community 14 - ".prettierrc.json"
Cohesion: 0.33
Nodes (5): overrides, plugins, printWidth, singleQuote, trailingComma

### Community 15 - "studio/app.ts"
Cohesion: 0.16
Nodes (19): ElevationReading, SheetFloor, DrawingShot, count(), emptyPlan(), Stage, startStudio(), setErasing() (+11 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "watch/catalog.ts"
Cohesion: 0.15
Nodes (16): BASE_PRICE, CaseKey, CaseOption, CASES, Config, DialKey, DialOption, DIALS (+8 more)

### Community 20 - "assembly/studio.ts"
Cohesion: 0.17
Nodes (18): DEFAULT_OFFSETS, DEFAULT_VIEW, defaultMove(), endOf(), EndState, GLASS_ASIDE, INSTALLED, lastPosition() (+10 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.15
Nodes (7): drips, Props, files, reels, studio, work, initBleeds()

### Community 22 - "pages/index.astro"
Cohesion: 0.16
Nodes (9): Props, projects, services, stack, steps, UPWORK_URL, initCursor(), initRail() (+1 more)

### Community 23 - "PlanEditor"
Cohesion: 0.12
Nodes (13): RoomcraftOptions, EditorHost, paintStair(), PlanEditor, WallView, closestOnSegment(), Item, Plan (+5 more)

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.10
Nodes (38): esc(), HINTS, rovingToolbar(), startRoomcraft(), renderInspector(), structural(), customId(), addStorey() (+30 more)

### Community 27 - "RoomcraftApi"
Cohesion: 0.12
Nodes (5): Brain, FacadeOpening, FloorReview, FrontSide, RoomcraftApi

### Community 28 - "room/ai.ts"
Cohesion: 0.13
Nodes (22): hostFailure(), AiItem, AiQuestion, analyseSheet(), askJson(), cleanStyle(), compass(), corners() (+14 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.21
Nodes (25): Seg, isFloorArea(), add(), arc(), axisLetter(), Chain, cluster(), dedupe() (+17 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.24
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "RenderLoop"
Cohesion: 0.10
Nodes (25): Hero3D(), sized(), buildCap(), Customize(), drawEmbroidery(), sized(), Story(), startBoxStudio() (+17 more)

### Community 32 - "box/studio.ts"
Cohesion: 0.11
Nodes (13): createDieline(), rebuild(), toVec(), createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey (+5 more)

### Community 33 - "setupThree"
Cohesion: 0.11
Nodes (12): setupThree(), onModelLoaded(), setFixtureGlow(), House, metreUVs(), openingOutline(), skirtingGeo(), nodeMap() (+4 more)

### Community 34 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 35 - "drawing.ts"
Cohesion: 0.18
Nodes (18): BlockRef, boundsOf(), Drawing, markArcRuns(), markPolylineArcs(), scaleFromDimensions(), segLen(), Segment (+10 more)

### Community 36 - "detect.ts"
Cohesion: 0.17
Nodes (21): splitWall(), uid(), Chord, closeDangles(), curvedBuiltIn(), curvedWalls(), DetectResult, detectWalls() (+13 more)

### Community 37 - "roomName"
Cohesion: 0.18
Nodes (16): AUTO, BACK, designLighting(), edgeDistance(), kelvinColor(), centroidOf(), findRooms(), pointInPoly() (+8 more)

### Community 38 - "furniture.ts"
Cohesion: 0.10
Nodes (36): Add, artwork(), Build, buildCustom(), builders, buildFurniture(), buildModel(), buildPiece() (+28 more)

### Community 39 - "Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)"
Cohesion: 0.06
Nodes (31): Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Commercial products and their approach (what they ask the user, how they handle errors), Datasets and models: input, output, reported metrics, licence, browser feasibility (+23 more)

### Community 40 - "Combining vision-language models with geometric parsing for floor plan understanding"
Cohesion: 0.07
Nodes (26): 1. Measured capabilities and failure modes of VLMs on floor plans and technical drawings, 2. Coordinate grounding techniques (Set-of-Mark, grids, IDs, tiling, image plus structured list), 3. Division of labour between the VLM and the geometry (and existing systems), 4. Prompt patterns, output formats, image budgets, cost and latency, 5. Limits, risks and geometric validation of VLM output, Cited findings, Cited findings, Cited findings (+18 more)

### Community 41 - "plan.ts"
Cohesion: 0.09
Nodes (40): DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, WALLS, OPENING_WIDTH (+32 more)

### Community 42 - "tattoo-design.mjs"
Cohesion: 0.07
Nodes (30): at(), closed, dropSmall(), front, grown, h, inside, lines (+22 more)

### Community 43 - "BaseLayout.astro"
Cohesion: 0.18
Nodes (3): base, canonical, Props

### Community 44 - "symbols.ts"
Cohesion: 0.18
Nodes (12): Box, fold(), FoundSymbol, ITEM, NAMES, Part, parts(), Shape (+4 more)

### Community 45 - "src/textures.ts"
Cohesion: 0.18
Nodes (12): 3D work: performance comes first, After finishing a change: ship it to `main`, Before starting any task: build the graphify graph, Checks, Layout, Project notes for Claude, canPaintInWorker(), exposeTextureWorker() (+4 more)

### Community 46 - "index.ts"
Cohesion: 0.19
Nodes (8): boxSpecs(), BoxTexture, chairSpecs(), noise(), FrameCallback, LoopOptions, rand32(), ScrollSample

### Community 47 - "watch/textures.ts"
Cohesion: 0.12
Nodes (19): KEYS, Pose, ShotKey, SHOTS, loadWatchTextures(), WatchTextures, brush, cotes (+11 more)

### Community 48 - "claude-host.ts"
Cohesion: 0.24
Nodes (8): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses

### Community 49 - "export.ts"
Cohesion: 0.19
Nodes (15): add(), Arc, CRC, crc32(), Drawing, esc(), LAYERS, linework() (+7 more)

### Community 50 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 51 - "custom.ts"
Cohesion: 0.20
Nodes (10): FurnitureDef, CUSTOM_FORMAT, CUSTOM_PARTS, CustomDef, CustomPart, MATERIALS, PartMaterial, PartShape (+2 more)

### Community 52 - "room/look.ts"
Cohesion: 0.22
Nodes (3): BACKDROP, createLook(), Look

### Community 53 - "Region"
Cohesion: 0.70
Nodes (4): findViews(), floorOf(), fold(), PlanView

### Community 56 - "watch/model.ts"
Cohesion: 0.29
Nodes (10): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+2 more)

### Community 57 - "ProjectChapter.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 58 - "assembly/ai.ts"
Cohesion: 0.29
Nodes (9): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+1 more)

### Community 59 - "adoptCustoms"
Cohesion: 0.29
Nodes (10): adoptCustoms(), designObject(), furnishRoom(), quarterTurn(), readDrawing(), readElevation(), reviewFloor(), num() (+2 more)

### Community 60 - "startStudio"
Cohesion: 0.20
Nodes (5): AssemblyApi, Guide, esc(), pad(), startStudio()

### Community 61 - "parts.ts"
Cohesion: 0.21
Nodes (14): ACCENT, globals, Look, newLook(), patchLook(), Saved, setXray(), buildParts() (+6 more)

### Community 62 - "$"
Cohesion: 0.50
Nodes (5): $, announce(), liveRegion, toast(), applyMaterial()

### Community 63 - "library.ts"
Cohesion: 0.29
Nodes (4): bundles, LIBRARY, libraryDefs(), POLY_HAVEN

### Community 64 - "assembly/app.ts"
Cohesion: 0.21
Nodes (13): ease(), esc(), pad(), startAssembly(), STUDIO, cloneGuide(), partsOf(), assemblySpecs() (+5 more)

### Community 65 - "bakeStudio"
Cohesion: 0.38
Nodes (5): createStudioEnvironment(), bakeStudio(), DARK_STUDIO, LIGHT_STUDIO, LightCard

### Community 70 - "watch/index.astro"
Cohesion: 0.25
Nodes (6): initStickyNav(), initReveals(), chapters, configurator, gauges, initMetalButtons()

### Community 71 - "room/textures.ts"
Cohesion: 0.22
Nodes (3): roomSpecs(), RoomTexture, TILE_METRES

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 524 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `assembly/app.ts`, `box/studio.ts`, `setupThree`, `watch/index.astro`, `configurator.ts`, `studio/app.ts`, `watch/catalog.ts`, `assembly/studio.ts`, `pages/index.astro`, `room/app.ts`, `startStudio`, `RenderLoop`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `artifact.mjs`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `shopify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06818181818181818 - nodes in this community are weakly interconnected._