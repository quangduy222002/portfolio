# Graph Report - wt  (2026-12-12)

## Corpus Check
- 128 files · ~166,797 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 333 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 333 of 465 files seen (72%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1270 nodes · 3039 edges · 58 communities (51 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 126 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ddc5297`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- detect.ts
- shopify.ts
- studio/app.ts
- web/package.json
- package.json
- deploy
- chair/model.ts
- three-core/package.json
- ref_three
- compilerOptions
- compilerOptions
- web/tsconfig.json
- artifact.mjs
- .prettierrc.json
- room/stage.ts
- store/README.md
- 4. Danh sách cảnh (bản chính ~88 giây)
- $
- assembly/app.ts
- tattoo/index.astro
- pages/index.astro
- PlanEditor
- graphify.sh
- devDependencies
- room/app.ts
- Plan
- room/ai.ts
- techdraw.ts
- studio/index.astro
- quality.ts
- configurator.ts
- src/textures.ts
- scripts
- createDieline
- setupThree
- .syncStructure
- furniture.ts
- pallet.ts
- plan.ts
- import-packs.mjs
- BaseLayout.astro
- watch/stage.ts
- smoke.spec.ts
- watch/textures.ts
- roomName
- RenderLoop
- record-demo.mjs
- ref_node_fs
- LICENSES.md
- LICENSE.md
- ProjectChapter.astro
- index.ts
- watch/index.astro
- chair/textures.ts

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 63 edges
2. `startStudio()` - 42 edges
3. `PlanEditor` - 39 edges
4. `Plan` - 37 edges
5. `setupThree()` - 29 edges
6. `Vec2` - 28 edges
7. `$` - 28 edges
8. `startStudio()` - 27 edges
9. `nodeMap()` - 24 edges
10. `RenderLoop` - 23 edges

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

## Communities (58 total, 7 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "detect.ts"
Cohesion: 0.15
Nodes (26): addDoorAt(), addPartition(), nearestWall(), nodeAt(), splitWall(), tidy(), uid(), Chord (+18 more)

### Community 2 - "shopify.ts"
Cohesion: 0.07
Nodes (72): CartCtx, CartProvider(), Ctx, load(), save(), useCart(), COLORS, FIXTURE_COLLECTIONS (+64 more)

### Community 3 - "studio/app.ts"
Cohesion: 0.05
Nodes (56): count(), emptyPlan(), SheetHost, SheetView, Stage, startStudio(), withoutMasks(), BlockRef (+48 more)

### Community 4 - "web/package.json"
Cohesion: 0.12
Nodes (22): dependencies, @anthropic-ai/sdk@^1.8.0, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/inter@^5.3.0, @fontsource-variable/playfair-display@^5.3.0, @meridian/three-core@* (+14 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (43): description, devDependencies, eslint@^10.14.0, @eslint/js@^10.0.0, eslint-plugin-astro@^3.2.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.0.0, @playwright/test@1.63.0 (+35 more)

### Community 6 - "deploy"
Cohesion: 0.06
Nodes (34): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, if (+26 more)

### Community 7 - "chair/model.ts"
Cohesion: 0.13
Nodes (17): ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey, FABRICS, FrameKey, FRAMES (+9 more)

### Community 8 - "three-core/package.json"
Cohesion: 0.13
Nodes (17): description, devDependencies, @types/three@~0.187.0, typescript@~5.9.3, exports, ./math, ./support, three (+9 more)

### Community 9 - "ref_three"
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

### Community 15 - "room/stage.ts"
Cohesion: 0.22
Nodes (12): Framing, NUMERIC, Pose, SECTION_OF, Shot, startRoom(), startWatch(), damp() (+4 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "$"
Cohesion: 0.31
Nodes (14): $, announce(), liveRegion, toast(), usd(), press(), startBoxStudio(), applyMaterial() (+6 more)

### Community 20 - "assembly/app.ts"
Cohesion: 0.05
Nodes (58): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+50 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.13
Nodes (9): initReveals(), files, items, reels, studio, Style, STYLES, tags (+1 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.20
Nodes (9): Props, projects, services, stack, steps, UPWORK_URL, initCursor(), initRail() (+1 more)

### Community 23 - "PlanEditor"
Cohesion: 0.14
Nodes (6): RoomcraftOptions, EditorHost, PlanEditor, Item, Vec2, wallEnds()

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, @astrojs/check@^0.9.12, sharp@^0.35.5, @types/three@~0.187.0, typescript@~5.9.3, @types/three, typescript, @astrojs/check (+1 more)

### Community 26 - "room/app.ts"
Cohesion: 0.12
Nodes (34): DrawingShot, esc(), HINTS, rovingToolbar(), startRoomcraft(), renderInspector(), structural(), addStorey() (+26 more)

### Community 27 - "Plan"
Cohesion: 0.12
Nodes (7): Brain, FloorReview, RoomcraftApi, Selection, Plan, Room, DetectResult

### Community 28 - "room/ai.ts"
Cohesion: 0.05
Nodes (59): hostClaude(), HostDownloads, hostDownloads(), HostError, hostFailure(), HostSample, hostUse(), saveFile() (+51 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.11
Nodes (41): add(), Arc, CRC, crc32(), Drawing, esc(), LAYERS, linework() (+33 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.21
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "quality.ts"
Cohesion: 0.15
Nodes (8): BACKDROP, Look, detectTier(), gpuName(), PRESETS, Quality, Tier, RendererOptions

### Community 32 - "configurator.ts"
Cohesion: 0.13
Nodes (10): DISCOUNT, MaterialKey, MATERIALS, QTY, state, View, VIEWS, press() (+2 more)

### Community 33 - "src/textures.ts"
Cohesion: 0.18
Nodes (12): 3D work: performance comes first, After finishing a change: ship it to `main`, Before starting any task: build the graphify graph, Checks, Layout, Project notes for Claude, canPaintInWorker(), exposeTextureWorker() (+4 more)

### Community 34 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, preview, typecheck

### Community 35 - "createDieline"
Cohesion: 0.50
Nodes (3): createDieline(), rebuild(), toVec()

### Community 36 - "setupThree"
Cohesion: 0.12
Nodes (20): setupThree(), onModelLoaded(), createLook(), ceilingOpenings(), centroidOf(), findRooms(), fitIntoRooms(), floorOpenings() (+12 more)

### Community 37 - ".syncStructure"
Cohesion: 0.15
Nodes (6): setFixtureGlow(), House, metreUVs(), openingOutline(), skirtingGeo(), RoomTexture

### Community 38 - "furniture.ts"
Cohesion: 0.09
Nodes (40): Add, artwork(), Build, buildCustom(), builders, buildFurniture(), buildModel(), buildPiece() (+32 more)

### Community 39 - "pallet.ts"
Cohesion: 0.40
Nodes (3): createPallet(), PALLET, PalletPlan

### Community 41 - "plan.ts"
Cohesion: 0.09
Nodes (38): DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, WALLS, OPENING_WIDTH (+30 more)

### Community 42 - "import-packs.mjs"
Cohesion: 0.18
Nodes (7): add(), classify(), entries, [kenneyDir, quatDir], kOut, qOut, root

### Community 43 - "BaseLayout.astro"
Cohesion: 0.17
Nodes (5): astro@^7.4.11, base, canonical, Props, astro

### Community 45 - "watch/stage.ts"
Cohesion: 0.18
Nodes (15): buildWatch(), createInk(), createMaterials(), dauphine(), ExplodedPart, gearShape(), lathe(), sweptStrap() (+7 more)

### Community 46 - "smoke.spec.ts"
Cohesion: 0.25
Nodes (3): Op, pages3d, V

### Community 47 - "watch/textures.ts"
Cohesion: 0.18
Nodes (12): loadWatchTextures(), WatchTextures, brush, cotes, dial(), engrave, grain, perlage (+4 more)

### Community 48 - "roomName"
Cohesion: 0.39
Nodes (7): AUTO, BACK, designLighting(), edgeDistance(), kelvinColor(), pointInPoly(), roomName()

### Community 49 - "RenderLoop"
Cohesion: 0.13
Nodes (12): Hero3D(), sized(), sized(), STEPS, Story(), RenderLoop, AdaptiveResolution, getQuality() (+4 more)

### Community 51 - "record-demo.mjs"
Cohesion: 0.20
Nodes (5): HOME, ROOM_DELAY, ROOMS, server, SHORT

### Community 53 - "ref_node_fs"
Cohesion: 0.20
Nodes (5): budgets, files, walk(), PORT, TYPES

### Community 57 - "ProjectChapter.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 59 - "index.ts"
Cohesion: 0.17
Nodes (10): createStudioEnvironment(), bakeStudio(), DARK_STUDIO, LIGHT_STUDIO, LightCard, FrameCallback, LoopOptions, clamp() (+2 more)

### Community 62 - "watch/index.astro"
Cohesion: 0.11
Nodes (20): initStickyNav(), chapters, configurator, gauges, BASE_PRICE, CaseKey, CaseOption, CASES (+12 more)

### Community 71 - "chair/textures.ts"
Cohesion: 0.16
Nodes (12): boxSpecs(), BoxTexture, buildBackdrops(), chairSpecs(), ChairTexture, noise(), noise(), roomSpecs() (+4 more)

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 387 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `configurator.ts`, `studio/app.ts`, `setupThree`, `assembly/app.ts`, `pages/index.astro`, `room/app.ts`, `watch/index.astro`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `record-demo.mjs`, `smoke.spec.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `detect.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._