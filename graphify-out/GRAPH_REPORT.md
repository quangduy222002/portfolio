# Graph Report - portfolio  (2026-11-30)

## Corpus Check
- 133 files · ~178,126 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 336 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 336 of 475 files seen (71%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1380 nodes · 3117 edges · 56 communities (50 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 129 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `39caa1a3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- $
- shopify.ts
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
- custom.ts
- store/README.md
- 4. Danh sách cảnh (bản chính ~88 giây)
- detect.ts
- assembly/app.ts
- tattoo/index.astro
- pages/index.astro
- PlanEditor
- graphify.sh
- Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms
- claude-host.ts
- nodeMap
- room/ai.ts
- techdraw.ts
- studio/index.astro
- RenderLoop
- box/studio.ts
- setupThree
- Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)
- ScrollDirector
- askJson
- watch/stage.ts
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- Combining vision-language models with geometric parsing for floor plan understanding
- plan.ts
- BaseLayout.astro
- Plan
- room/textures.ts
- index.ts
- index.ts
- room/app.ts
- devDependencies
- Để hình học đếm, để Claude đọc bản vẽ
- quality.ts
- room/look.ts
- LICENSES.md
- LICENSE.md
- ProjectChapter.astro
- Duy Q. — 3D portfolio & product demos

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

## Communities (56 total, 6 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (30): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, three@~0.187.0, devDependencies, @types/react@^19.3.0 (+22 more)

### Community 1 - "$"
Cohesion: 0.21
Nodes (15): $, announce(), initCursor(), initRail(), liveRegion, toast(), usd(), applyMaterial() (+7 more)

### Community 2 - "shopify.ts"
Cohesion: 0.06
Nodes (71): @shopify/hydrogen-react@^2026.4.4, CartCtx, CartProvider(), Ctx, load(), save(), useCart(), COLORS (+63 more)

### Community 3 - "studio/app.ts"
Cohesion: 0.05
Nodes (59): ElevationReading, SheetFloor, DrawingShot, count(), emptyPlan(), SheetHost, SheetView, Stage (+51 more)

### Community 4 - "web/package.json"
Cohesion: 0.13
Nodes (20): dependencies, @anthropic-ai/sdk@^1.8.0, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/inter@^5.3.0, @meridian/three-core@*, pdfjs-dist@^6.5.438 (+12 more)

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
Cohesion: 0.05
Nodes (29): astro, body, bytes, dist, files, head, html, keep (+21 more)

### Community 14 - ".prettierrc.json"
Cohesion: 0.33
Nodes (5): overrides, plugins, printWidth, singleQuote, trailingComma

### Community 15 - "custom.ts"
Cohesion: 0.14
Nodes (17): adoptCustoms(), designObject(), readElevation(), FurnitureDef, CUSTOM_FORMAT, CUSTOM_PARTS, CustomDef, customId() (+9 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "detect.ts"
Cohesion: 0.14
Nodes (25): centroidOf(), findRooms(), roomKey(), signedArea(), splitWall(), tidy(), uid(), Chord (+17 more)

### Community 20 - "assembly/app.ts"
Cohesion: 0.05
Nodes (61): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+53 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.17
Nodes (6): astro@^7.4.11, files, reels, studio, work, astro

### Community 22 - "pages/index.astro"
Cohesion: 0.12
Nodes (13): Props, projects, services, stack, steps, UPWORK_URL, initStickyNav(), initReveals() (+5 more)

### Community 23 - "PlanEditor"
Cohesion: 0.14
Nodes (7): RoomcraftOptions, EditorHost, PlanEditor, Plan, PlanNode, Vec2, DetectResult

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "claude-host.ts"
Cohesion: 0.24
Nodes (8): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses

### Community 27 - "nodeMap"
Cohesion: 0.67
Nodes (5): closestOnSegment(), nodeMap(), snapToWall(), wallEnds(), furnish()

### Community 28 - "room/ai.ts"
Cohesion: 0.16
Nodes (20): AiItem, analyseSheet(), cleanStyle(), compass(), corners(), describeRoom(), furnishRoom(), hexes() (+12 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.11
Nodes (41): add(), Arc, CRC, crc32(), Drawing, esc(), LAYERS, linework() (+33 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.24
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "RenderLoop"
Cohesion: 0.13
Nodes (25): Hero3D(), sized(), Customize(), reducedMotion(), sized(), STEPS, Story(), startBoxStudio() (+17 more)

### Community 32 - "box/studio.ts"
Cohesion: 0.11
Nodes (17): createDieline(), rebuild(), toVec(), createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey (+9 more)

### Community 33 - "setupThree"
Cohesion: 0.12
Nodes (9): setupThree(), onModelLoaded(), setFixtureGlow(), House, metreUVs(), openingOutline(), skirtingGeo(), kelvinColor() (+1 more)

### Community 34 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 36 - "askJson"
Cohesion: 0.50
Nodes (4): hostFailure(), askJson(), parseJson(), toBase64()

### Community 37 - "watch/stage.ts"
Cohesion: 0.10
Nodes (26): BASE_PRICE, CaseKey, CaseOption, CASES, Config, DialKey, DialOption, DIALS (+18 more)

### Community 38 - "furniture.ts"
Cohesion: 0.08
Nodes (40): Add, artwork(), Build, buildCustom(), builders, buildFurniture(), buildModel(), buildPiece() (+32 more)

### Community 39 - "Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)"
Cohesion: 0.06
Nodes (31): Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Cited findings, Commercial products and their approach (what they ask the user, how they handle errors), Datasets and models: input, output, reported metrics, licence, browser feasibility (+23 more)

### Community 40 - "Combining vision-language models with geometric parsing for floor plan understanding"
Cohesion: 0.07
Nodes (26): 1. Measured capabilities and failure modes of VLMs on floor plans and technical drawings, 2. Coordinate grounding techniques (Set-of-Mark, grids, IDs, tiling, image plus structured list), 3. Division of labour between the VLM and the geometry (and existing systems), 4. Prompt patterns, output formats, image budgets, cost and latency, 5. Limits, risks and geometric validation of VLM output, Cited findings, Cited findings, Cited findings (+18 more)

### Community 41 - "plan.ts"
Cohesion: 0.08
Nodes (50): DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, WALLS, OPENING_WIDTH (+42 more)

### Community 42 - "BaseLayout.astro"
Cohesion: 0.14
Nodes (3): base, canonical, Props

### Community 44 - "Plan"
Cohesion: 0.11
Nodes (6): Brain, FacadeOpening, FloorReview, FrontSide, RoomcraftApi, Selection

### Community 45 - "room/textures.ts"
Cohesion: 0.22
Nodes (3): roomSpecs(), RoomTexture, TILE_METRES

### Community 46 - "index.ts"
Cohesion: 0.09
Nodes (25): loadWatchTextures(), WatchTextures, brush, cotes, dial(), engrave, grain, perlage (+17 more)

### Community 47 - "index.ts"
Cohesion: 0.22
Nodes (8): boxSpecs(), BoxTexture, chairSpecs(), noise(), FrameCallback, LoopOptions, rand32(), SpecMap

### Community 48 - "room/app.ts"
Cohesion: 0.07
Nodes (39): AiQuestion, DrawingReading, esc(), HINTS, rovingToolbar(), startRoomcraft(), renderInspector(), structural() (+31 more)

### Community 49 - "devDependencies"
Cohesion: 0.13
Nodes (14): devDependencies, @astrojs/check@^0.9.12, sharp@^0.35.5, @types/three@~0.187.0, typescript@~5.9.3, @types/three, typescript, scripts (+6 more)

### Community 50 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 51 - "quality.ts"
Cohesion: 0.32
Nodes (6): detectTier(), gpuName(), PRESETS, Quality, Tier, RendererOptions

### Community 52 - "room/look.ts"
Cohesion: 0.22
Nodes (3): BACKDROP, createLook(), Look

### Community 57 - "ProjectChapter.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 58 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.50
Nodes (3): Develop, Duy Q. — 3D portfolio & product demos, Stack

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 494 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `box/studio.ts`, `setupThree`, `studio/app.ts`, `configurator.ts`, `room/app.ts`, `assembly/app.ts`, `pages/index.astro`, `RenderLoop`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07954545454545454 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `artifact.mjs`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `shopify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06335204490777867 - nodes in this community are weakly interconnected._