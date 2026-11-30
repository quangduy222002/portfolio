# Graph Report - portfolio  (2026-11-30)

## Corpus Check
- 139 files · ~183,502 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 336 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 336 of 481 files seen (70%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1405 nodes · 3176 edges · 56 communities (50 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 129 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1c875f72`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- hero.ts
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
- watch/model.ts
- assembly/app.ts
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
- room/look.ts
- box/studio.ts
- Duy Q. — 3D portfolio & product demos
- Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)
- drawing.ts
- detect.ts
- setupThree
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- Combining vision-language models with geometric parsing for floor plan understanding
- plan.ts
- BaseLayout.astro
- symbols.ts
- bakeStudio
- watch/textures.ts
- watch/stage.ts
- Để hình học đếm, để Claude đọc bản vẽ
- Region
- LICENSES.md
- LICENSE.md
- ProjectChapter.astro
- nodeMap
- $
- watch/index.astro
- room/textures.ts

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 58 edges
2. `startStudio()` - 42 edges
3. `PlanEditor` - 39 edges
4. `Plan` - 37 edges
5. `setupThree()` - 29 edges
6. `$` - 29 edges
7. `RenderLoop` - 27 edges
8. `Vec2` - 27 edges
9. `startStudio()` - 27 edges
10. `nodeMap()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `3D work: performance comes first` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Performance rules for 3D` --references--> `RenderLoop`  [INFERRED]
  README.md → packages/three-core/src/loop.ts
- `Performance rules for 3D` --references--> `AdaptiveResolution`  [INFERRED]
  README.md → packages/three-core/src/quality.ts
- `Layout` --references--> `ScrollDirector`  [INFERRED]
  CLAUDE.md → packages/three-core/src/scroll-director.ts

## Import Cycles
- None detected.

## Communities (56 total, 6 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "hero.ts"
Cohesion: 0.22
Nodes (4): startHeroMachine(), buildMachine(), Card, SHEET

### Community 2 - "shopify.ts"
Cohesion: 0.06
Nodes (78): CartCtx, CartProvider(), Ctx, load(), save(), useCart(), Hero3D(), sized() (+70 more)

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
Cohesion: 0.13
Nodes (22): buildBackdrops(), ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey, FABRICS, FrameKey (+14 more)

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
Cohesion: 0.17
Nodes (18): ElevationReading, SheetFloor, DrawingShot, count(), emptyPlan(), Stage, startStudio(), withoutMasks() (+10 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "watch/model.ts"
Cohesion: 0.29
Nodes (10): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+2 more)

### Community 20 - "assembly/app.ts"
Cohesion: 0.05
Nodes (59): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+51 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.12
Nodes (15): drips, Props, files, marquee, reels, studio, Style, STYLES (+7 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.17
Nodes (8): Props, projects, services, stack, steps, UPWORK_URL, initReveals(), rail

### Community 23 - "PlanEditor"
Cohesion: 0.13
Nodes (10): RoomcraftOptions, EditorHost, paintStair(), PlanEditor, WallView, Plan, PlanNode, Vec2 (+2 more)

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.09
Nodes (40): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses (+32 more)

### Community 27 - "RoomcraftApi"
Cohesion: 0.11
Nodes (7): Brain, FacadeOpening, FloorReview, FrontSide, RoomcraftApi, Selection, Room

### Community 28 - "room/ai.ts"
Cohesion: 0.07
Nodes (47): hostFailure(), adoptCustoms(), AiItem, analyseSheet(), askJson(), cleanStyle(), compass(), corners() (+39 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.12
Nodes (39): add(), Arc, CRC, crc32(), Drawing, esc(), LAYERS, linework() (+31 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.24
Nodes (4): Props, gl, gl, hasWebGL()

### Community 32 - "box/studio.ts"
Cohesion: 0.13
Nodes (13): createDieline(), rebuild(), toVec(), createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey (+5 more)

### Community 33 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.40
Nodes (4): Develop, Duy Q. — 3D portfolio & product demos, Performance rules for 3D, Stack

### Community 34 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 35 - "drawing.ts"
Cohesion: 0.19
Nodes (17): BlockRef, boundsOf(), Drawing, markArcRuns(), markPolylineArcs(), scaleFromDimensions(), segLen(), Text (+9 more)

### Community 36 - "detect.ts"
Cohesion: 0.16
Nodes (23): splitWall(), uid(), Chord, closeDangles(), curvedBuiltIn(), curvedWalls(), DetectResult, detectWalls() (+15 more)

### Community 37 - "setupThree"
Cohesion: 0.14
Nodes (5): setupThree(), onModelLoaded(), House, createLook(), Walker

### Community 38 - "furniture.ts"
Cohesion: 0.09
Nodes (40): Add, artwork(), Build, buildCustom(), builders, buildFurniture(), buildModel(), buildPiece() (+32 more)

### Community 39 - "Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)"
Cohesion: 0.06
Nodes (31): Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Commercial products and their approach (what they ask the user, how they handle errors), Datasets and models: input, output, reported metrics, licence, browser feasibility (+23 more)

### Community 40 - "Combining vision-language models with geometric parsing for floor plan understanding"
Cohesion: 0.07
Nodes (26): 1. Measured capabilities and failure modes of VLMs on floor plans and technical drawings, 2. Coordinate grounding techniques (Set-of-Mark, grids, IDs, tiling, image plus structured list), 3. Division of labour between the VLM and the geometry (and existing systems), 4. Prompt patterns, output formats, image budgets, cost and latency, 5. Limits, risks and geometric validation of VLM output, Cited findings, Cited findings, Cited findings (+18 more)

### Community 41 - "plan.ts"
Cohesion: 0.08
Nodes (45): DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, WALLS, OPENING_WIDTH (+37 more)

### Community 43 - "BaseLayout.astro"
Cohesion: 0.13
Nodes (3): base, canonical, Props

### Community 44 - "symbols.ts"
Cohesion: 0.18
Nodes (12): Box, fold(), FoundSymbol, ITEM, NAMES, Part, parts(), Shape (+4 more)

### Community 45 - "bakeStudio"
Cohesion: 0.16
Nodes (11): createStudioEnvironment(), 3D work: performance comes first, After finishing a change: ship it to `main`, Before starting any task: build the graphify graph, Checks, Layout, Project notes for Claude, bakeStudio() (+3 more)

### Community 47 - "watch/textures.ts"
Cohesion: 0.08
Nodes (27): boxSpecs(), BoxTexture, chairSpecs(), noise(), startWall(), WatchTextures, brush, cotes (+19 more)

### Community 49 - "watch/stage.ts"
Cohesion: 0.12
Nodes (27): usd(), startBoxStudio(), updatePrice(), startChair(), refresh(), Framing, NUMERIC, Pose (+19 more)

### Community 50 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 53 - "Region"
Cohesion: 0.70
Nodes (4): findViews(), floorOf(), fold(), PlanView

### Community 57 - "ProjectChapter.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 60 - "nodeMap"
Cohesion: 0.13
Nodes (22): AUTO, BACK, designLighting(), edgeDistance(), kelvinColor(), centroidOf(), closestOnSegment(), DOOR_HEIGHT (+14 more)

### Community 62 - "$"
Cohesion: 0.25
Nodes (9): $, announce(), initCursor(), initRail(), initStickyNav(), liveRegion, toast(), applyMaterial() (+1 more)

### Community 70 - "watch/index.astro"
Cohesion: 0.12
Nodes (20): chapters, configurator, gauges, BASE_PRICE, CaseKey, CaseOption, CASES, Config (+12 more)

### Community 71 - "room/textures.ts"
Cohesion: 0.22
Nodes (3): roomSpecs(), RoomTexture, TILE_METRES

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 500 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `box/studio.ts`, `setupThree`, `watch/index.astro`, `configurator.ts`, `studio/app.ts`, `watch/stage.ts`, `assembly/app.ts`, `tattoo/index.astro`, `pages/index.astro`, `room/app.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `artifact.mjs`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `shopify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05653912050256996 - nodes in this community are weakly interconnected._