# Graph Report - portfolio  (2026-12-03)

## Corpus Check
- 134 files · ~185,454 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 336 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 336 of 476 files seen (71%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1401 nodes · 3175 edges · 63 communities (57 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 130 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1cb3f303`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- Customize.tsx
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
- watch/index.astro
- store/README.md
- 4. Danh sách cảnh (bản chính ~88 giây)
- Home.tsx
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
- quality.ts
- box/studio.ts
- src/textures.ts
- Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)
- store.ts
- setupThree
- setupThree
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- Combining vision-language models with geometric parsing for floor plan understanding
- plan.ts
- import-packs.mjs
- BaseLayout.astro
- claude-host.ts
- watch/model.ts
- smoke.spec.ts
- index.ts
- roomName
- watch/stage.ts
- Để hình học đếm, để Claude đọc bản vẽ
- record-demo.mjs
- Look
- ref_node_fs
- LICENSES.md
- LICENSE.md
- Project notes for Claude
- ProjectChapter.astro
- Story.tsx
- src/environment.ts
- Duy Q. — 3D portfolio & product demos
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
8. `RenderLoop` - 27 edges
9. `startStudio()` - 27 edges
10. `nodeMap()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `Layout` --references--> `analyseSheet()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts
- `Layout` --references--> `reviewFloor()`  [INFERRED]
  CLAUDE.md → apps/web/src/scripts/room/ai.ts
- `3D work: performance comes first` --references--> `exposeTextureWorker()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/textures.ts
- `3D work: performance comes first` --references--> `generateTextures()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/textures.ts
- `Layout` --references--> `generateTextures()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/textures.ts

## Import Cycles
- None detected.

## Communities (63 total, 6 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "Customize.tsx"
Cohesion: 0.12
Nodes (20): useCart(), getProduct(), usingSampleData, Collection, Customize, Product, buildCap(), Cfg (+12 more)

### Community 2 - "shopify.ts"
Cohesion: 0.15
Nodes (23): CartCtx, CartProvider(), Ctx, load(), save(), COLORS, FIXTURE_COLLECTIONS, FIXTURE_PRODUCTS (+15 more)

### Community 3 - "studio/app.ts"
Cohesion: 0.07
Nodes (42): ElevationReading, SheetFloor, DrawingShot, count(), emptyPlan(), SheetHost, SheetView, Stage (+34 more)

### Community 4 - "web/package.json"
Cohesion: 0.07
Nodes (38): dependencies, @anthropic-ai/sdk@^1.8.0, astro@^7.4.11, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/inter@^5.3.0, @fontsource-variable/playfair-display@^5.3.0 (+30 more)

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
Cohesion: 0.12
Nodes (14): astro, body, bytes, dist, files, head, html, keep (+6 more)

### Community 14 - ".prettierrc.json"
Cohesion: 0.33
Nodes (5): overrides, plugins, printWidth, singleQuote, trailingComma

### Community 15 - "watch/index.astro"
Cohesion: 0.22
Nodes (6): initStickyNav(), chapters, configurator, gauges, Config, WatchStage

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "Home.tsx"
Cohesion: 0.23
Nodes (22): Collection, getCollection(), getCollections(), getProducts(), Money, ProductCard, Lookbook(), Collection() (+14 more)

### Community 20 - "assembly/app.ts"
Cohesion: 0.06
Nodes (55): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+47 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.13
Nodes (9): initReveals(), files, items, reels, studio, Style, STYLES, tags (+1 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.19
Nodes (7): Props, projects, services, stack, steps, UPWORK_URL, rail

### Community 23 - "PlanEditor"
Cohesion: 0.06
Nodes (61): RoomcraftOptions, EditorHost, OPENING_WIDTH, paintStair(), PlanEditor, addDoorAt(), addPartition(), closestOnSegment() (+53 more)

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.09
Nodes (30): AiQuestion, DrawingReading, esc(), HINTS, rovingToolbar(), startRoomcraft(), renderInspector(), structural() (+22 more)

### Community 27 - "RoomcraftApi"
Cohesion: 0.11
Nodes (6): Brain, FacadeOpening, FloorReview, FrontSide, RoomcraftApi, Selection

### Community 28 - "room/ai.ts"
Cohesion: 0.08
Nodes (44): hostFailure(), adoptCustoms(), AiItem, analyseSheet(), askJson(), cleanStyle(), compass(), corners() (+36 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.12
Nodes (39): add(), Arc, CRC, crc32(), esc(), LAYERS, linework(), opening() (+31 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.24
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "quality.ts"
Cohesion: 0.32
Nodes (6): detectTier(), gpuName(), PRESETS, Quality, Tier, RendererOptions

### Community 32 - "box/studio.ts"
Cohesion: 0.11
Nodes (16): createDieline(), rebuild(), toVec(), createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey (+8 more)

### Community 33 - "src/textures.ts"
Cohesion: 0.31
Nodes (7): canPaintInWorker(), exposeTextureWorker(), GenerateOptions, generateTextures(), paintFlipped(), TextureSpec, WorkerScope

### Community 34 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 35 - "store.ts"
Cohesion: 0.26
Nodes (12): samplePlan(), autosave(), clearLinkHash(), compact(), fromB64(), isPlan(), loadInitial(), normalise() (+4 more)

### Community 36 - "setupThree"
Cohesion: 0.13
Nodes (14): setupThree(), onModelLoaded(), kelvinColor(), ceilingOpenings(), fitIntoRooms(), floorOpenings(), isSpiral(), itemCorners() (+6 more)

### Community 37 - "setupThree"
Cohesion: 0.16
Nodes (6): setFixtureGlow(), House, metreUVs(), openingOutline(), skirtingGeo(), RoomTexture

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
Cohesion: 0.10
Nodes (33): DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, WALLS, Drawing (+25 more)

### Community 42 - "import-packs.mjs"
Cohesion: 0.18
Nodes (7): add(), classify(), entries, [kenneyDir, quatDir], kOut, qOut, root

### Community 43 - "BaseLayout.astro"
Cohesion: 0.13
Nodes (3): base, canonical, Props

### Community 44 - "claude-host.ts"
Cohesion: 0.24
Nodes (8): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses

### Community 45 - "watch/model.ts"
Cohesion: 0.26
Nodes (11): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+3 more)

### Community 46 - "smoke.spec.ts"
Cohesion: 0.25
Nodes (3): Op, pages3d, V

### Community 47 - "index.ts"
Cohesion: 0.13
Nodes (15): brush, cotes, dial(), engrave, grain, perlage, rehaut, specs() (+7 more)

### Community 48 - "roomName"
Cohesion: 0.48
Nodes (6): AUTO, BACK, designLighting(), edgeDistance(), pointInPoly(), roomName()

### Community 49 - "watch/stage.ts"
Cohesion: 0.10
Nodes (29): Hero3D(), sized(), startBoxStudio(), startChair(), Framing, NUMERIC, Pose, SECTION_OF (+21 more)

### Community 50 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 51 - "record-demo.mjs"
Cohesion: 0.20
Nodes (5): HOME, ROOM_DELAY, ROOMS, server, VERTICAL

### Community 53 - "ref_node_fs"
Cohesion: 0.20
Nodes (5): budgets, files, walk(), PORT, TYPES

### Community 56 - "Project notes for Claude"
Cohesion: 0.40
Nodes (4): After finishing a change: ship it to `main`, Before starting any task: build the graphify graph, Checks, Project notes for Claude

### Community 57 - "ProjectChapter.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 58 - "Story.tsx"
Cohesion: 0.24
Nodes (10): Img, Marquee(), Star(), WORDS, reducedMotion(), useInView(), useStickyProgress(), sized() (+2 more)

### Community 59 - "src/environment.ts"
Cohesion: 0.50
Nodes (3): DARK_STUDIO, LIGHT_STUDIO, LightCard

### Community 60 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.50
Nodes (3): Develop, Duy Q. — 3D portfolio & product demos, Stack

### Community 62 - "$"
Cohesion: 0.11
Nodes (26): $, announce(), initCursor(), initRail(), liveRegion, toast(), usd(), applyMaterial() (+18 more)

### Community 71 - "index.ts"
Cohesion: 0.20
Nodes (10): assemblySpecs(), AssemblyTexture, paintMesh(), chairSpecs(), noise(), noise(), roomSpecs(), TILE_METRES (+2 more)

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 503 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `box/studio.ts`, `studio/app.ts`, `setupThree`, `configurator.ts`, `watch/index.astro`, `watch/stage.ts`, `assembly/app.ts`, `pages/index.astro`, `room/app.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `record-demo.mjs`, `smoke.spec.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `Customize.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12307692307692308 - nodes in this community are weakly interconnected._