# Graph Report - portfolio  (2026-12-16)

## Corpus Check
- 158 files · ~204,412 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 324 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 324 of 486 files seen (67%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1749 nodes · 3994 edges · 85 communities (72 shown, 13 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 133 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `64fcf49e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- watch/model.ts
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
- mountCatalog
- store/README.md
- 4. Danh sách cảnh (bản chính ~88 giây)
- watch/index.astro
- assembly/app.ts
- tattoo/index.astro
- pages/index.astro
- PlanEditor
- graphify.sh
- startStudio
- room/app.ts
- ui.tsx
- room/ai.ts
- techdraw.ts
- studio/index.astro
- plan.ts
- startBoxStudio
- detect.ts
- am/index.astro
- studio/app.ts
- drawing.ts
- setupThree
- furniture.ts
- startAssembly
- ref_three
- buildParts
- sheet.ts
- BaseLayout.astro
- watch/textures.ts
- scripts
- smoke.spec.ts
- startRoomcraft
- Plan
- RenderLoop
- Home.tsx
- bakery/catalog.ts
- AssemblyApi
- Duy Q. — 3D portfolio & product demos
- LICENSES.md
- LICENSE.md
- vui/index.astro
- $
- symbols.ts
- dropLightPenWalls
- loop.ts
- import-packs.mjs
- watch/stage.ts
- symbols.ts
- ref_node_fs
- tinh/index.astro
- record-demo.mjs
- store.ts
- startChair
- index.ts
- Tiệm bánh: quản lý danh sách bánh bằng Google Sheet
- pointInPoly
- generateTextures
- assembly/ai.ts
- stairs.ts
- damp
- startStudio
- Ctx
- reducedMotion
- Customize.tsx
- scripts
- Studio
- md
- tiem-banh-google-sheet_be91588a.md

## God Nodes (most connected - your core abstractions)
1. `startRoomcraft()` - 86 edges
2. `$` - 66 edges
3. `startStudio()` - 51 edges
4. `startStudio()` - 41 edges
5. `PlanEditor` - 39 edges
6. `Plan` - 37 edges
7. `detectWalls()` - 36 edges
8. `startBoxStudio()` - 35 edges
9. `startAssembly()` - 35 edges
10. `mountCatalog()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Layout` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Layout` --references--> `ScrollDirector`  [INFERRED]
  CLAUDE.md → packages/three-core/src/scroll-director.ts
- `Layout` --references--> `bakeStudio()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/environment.ts
- `3D work: performance comes first` --references--> `precompile()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/renderer.ts
- `3D work: performance comes first` --references--> `exposeTextureWorker()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/textures.ts

## Import Cycles
- None detected.

## Communities (85 total, 13 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "watch/model.ts"
Cohesion: 0.20
Nodes (13): buildWatch(), add(), gear(), mkHand(), createInk(), createMaterials(), dauphine(), ExplodedPart (+5 more)

### Community 2 - "shopify.ts"
Cohesion: 0.15
Nodes (23): CartCtx, CartProvider(), update(), load(), save(), FIXTURE_COLLECTIONS, FIXTURE_PRODUCTS, garment() (+15 more)

### Community 4 - "web/package.json"
Cohesion: 0.08
Nodes (35): dependencies, @anthropic-ai/sdk@^1.8.0, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/cormorant-garamond@^5.3.1, @fontsource-variable/inter@^5.3.0, @fontsource-variable/nunito@^5.3.1 (+27 more)

### Community 5 - "package.json"
Cohesion: 0.11
Nodes (26): description, devDependencies, eslint@^10.14.0, @eslint/js@^10.0.0, eslint-plugin-astro@^3.2.1, eslint-plugin-react-hooks@^7.1.1, globals@^17.0.0, prettier@^3.10.1 (+18 more)

### Community 6 - "deploy"
Cohesion: 0.06
Nodes (34): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, if (+26 more)

### Community 7 - "configurator.ts"
Cohesion: 0.11
Nodes (21): buildBackdrops(), ARMREST_PRICE, BASE_PRICE, ChairConfig, COLORS, FabricKey, FABRICS, FrameKey (+13 more)

### Community 8 - "three-core/package.json"
Cohesion: 0.13
Nodes (17): description, devDependencies, @types/three@~0.187.0, typescript@~5.9.3, exports, ./math, ./support, three (+9 more)

### Community 9 - "build.ts"
Cohesion: 0.07
Nodes (24): createFloorShadow(), createLightShafts(), gradientCanvas(), buildRoom(), add(), carton(), monitor(), Hotspot (+16 more)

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

### Community 15 - "mountCatalog"
Cohesion: 0.14
Nodes (14): esc(), mountCatalog(), clear(), hideSuggest(), openCake(), renderFacets(), renderSuggest(), set() (+6 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "watch/index.astro"
Cohesion: 0.15
Nodes (7): Props, Project, initStickyNav(), initReveals(), withBase(), chapters, gauges

### Community 20 - "assembly/app.ts"
Cohesion: 0.16
Nodes (22): STUDIO, cloneGuide(), DEFAULT_OFFSETS, DEFAULT_VIEW, defaultMove(), endOf(), EndState, GLASS_ASIDE (+14 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.12
Nodes (10): astro@^7.4.11, files, items, reels, studio, Style, STYLES, tags (+2 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.12
Nodes (13): Props, projects, services, stack, steps, UPWORK_URL, initCursor(), initRail() (+5 more)

### Community 23 - "PlanEditor"
Cohesion: 0.11
Nodes (8): HomeLayout, EditorHost, paintStair(), PlanEditor, Arc, WallView, Vec2, Solid

### Community 25 - "startStudio"
Cohesion: 0.18
Nodes (19): lastPosition(), esc(), pad(), startStudio(), addToStep(), attach(), edited(), fmt() (+11 more)

### Community 26 - "room/app.ts"
Cohesion: 0.08
Nodes (29): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses (+21 more)

### Community 27 - "ui.tsx"
Cohesion: 0.17
Nodes (18): useCart(), COLORS, getProduct(), Img, Variant, Lookbook(), Product, addToCart() (+10 more)

### Community 28 - "room/ai.ts"
Cohesion: 0.06
Nodes (50): hostFailure(), adoptCustoms(), AiItem, AiQuestion, analyseSheet(), askJson(), cleanStyle(), compass() (+42 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.07
Nodes (48): renderStoreys(), add(), esc(), linework(), opening(), leaf(), planToDxf(), line() (+40 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.21
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "plan.ts"
Cohesion: 0.08
Nodes (46): renderInspector(), DEFAULT_STYLE, Finish, FLOORS, FURNITURE, GROUPS, ROOM_DEFAULTS, WALLS (+38 more)

### Community 32 - "startBoxStudio"
Cohesion: 0.16
Nodes (22): press(), startBoxStudio(), applyFold(), applyMaterial(), buildBox(), side(), decal(), drawPrints() (+14 more)

### Community 33 - "detect.ts"
Cohesion: 0.06
Nodes (36): addPartition(), nodeAt(), splitWall(), uid(), Chord, closeDangles(), degree(), dropStubs() (+28 more)

### Community 34 - "am/index.astro"
Cohesion: 0.12
Nodes (12): cat, hero, themes, ticker, base, designs, optionCount, art() (+4 more)

### Community 35 - "studio/app.ts"
Cohesion: 0.18
Nodes (14): DrawingShot, count(), emptyPlan(), Stage, Region, alignTo(), bounds(), floorLabel() (+6 more)

### Community 36 - "drawing.ts"
Cohesion: 0.11
Nodes (24): BlockRef, boundsOf(), Drawing, markArcRuns(), close(), turn(), markPolylineArcs(), scaleFromDimensions() (+16 more)

### Community 37 - "setupThree"
Cohesion: 0.06
Nodes (22): configurator, setupThree(), enterWalk(), frame(), resize(), setMode(), syncStoreys(), updateSun() (+14 more)

### Community 38 - "furniture.ts"
Cohesion: 0.08
Nodes (44): FurnitureDef, Add, artwork(), Build, buildCustom(), builders, buildFurniture(), buildModel() (+36 more)

### Community 39 - "startAssembly"
Cohesion: 0.17
Nodes (25): ease(), esc(), pad(), startAssembly(), animatePower(), arrived(), emitStep(), frame() (+17 more)

### Community 40 - "ref_three"
Cohesion: 0.09
Nodes (21): createDieline(), rebuild(), seg(), toVec(), createPallet(), PALLET, PalletPlan, DISCOUNT (+13 more)

### Community 41 - "buildParts"
Cohesion: 0.12
Nodes (22): ACCENT, globals, Look, newLook(), patchLook(), Saved, setXray(), buildParts() (+14 more)

### Community 42 - "sheet.ts"
Cohesion: 0.22
Nodes (14): fold(), Option, PALETTES, cakesFromCsv(), COLUMNS, imageUrl(), PALETTE_NAMES, parseCsv() (+6 more)

### Community 43 - "BaseLayout.astro"
Cohesion: 0.13
Nodes (3): base, canonical, Props

### Community 44 - "watch/textures.ts"
Cohesion: 0.17
Nodes (10): WatchTextures, brush, cotes, dial(), engrave, grain, perlage, rehaut (+2 more)

### Community 45 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, artifact, budget, build, check, dev, dev:store, format (+7 more)

### Community 46 - "smoke.spec.ts"
Cohesion: 0.17
Nodes (6): @playwright/test@1.63.0, @playwright/test, boxOnSheet(), Op, pages3d, V

### Community 47 - "startRoomcraft"
Cohesion: 0.10
Nodes (22): esc(), rovingToolbar(), startRoomcraft(), ask(), brain(), doubledStair(), history(), needBrain() (+14 more)

### Community 48 - "Plan"
Cohesion: 0.08
Nodes (15): Brain, FloorReview, RoomcraftApi, RoomcraftOptions, Selection, CRC, crc32(), Drawing (+7 more)

### Community 49 - "RenderLoop"
Cohesion: 0.07
Nodes (19): Hero3D(), Customize(), Story(), Framing, NUMERIC, Pose, SECTION_OF, Shot (+11 more)

### Community 50 - "Home.tsx"
Cohesion: 0.22
Nodes (18): sized(), getCollection(), getCollections(), getProducts(), ProductCard, Collection(), price(), Hero3D (+10 more)

### Community 51 - "bakery/catalog.ts"
Cohesion: 0.15
Nodes (24): Options, CAKES, counts(), emptyState(), FacetId, haystack, indexOf(), matches() (+16 more)

### Community 53 - "Duy Q. — 3D portfolio & product demos"
Cohesion: 0.50
Nodes (3): Develop, Duy Q. — 3D portfolio & product demos, Stack

### Community 56 - "vui/index.astro"
Cohesion: 0.13
Nodes (10): Props, name, cat, confetti(), dots, icons, next(), show() (+2 more)

### Community 57 - "$"
Cohesion: 0.16
Nodes (23): $, announce(), liveRegion, toast(), usd(), setBom(), extra(), chooseView() (+15 more)

### Community 58 - "symbols.ts"
Cohesion: 0.15
Nodes (16): addDoorAt(), closestOnSegment(), nearestWall(), nodeMap(), snapToWall(), wallEnds(), Box, fold() (+8 more)

### Community 61 - "import-packs.mjs"
Cohesion: 0.18
Nodes (7): add(), classify(), entries, [kenneyDir, quatDir], kOut, qOut, root

### Community 62 - "watch/stage.ts"
Cohesion: 0.11
Nodes (22): BASE_PRICE, CaseKey, CaseOption, CASES, Config, DialKey, DialOption, DIALS (+14 more)

### Community 64 - "symbols.ts"
Cohesion: 0.14
Nodes (6): findSymbols(), inside(), overlap(), parts(), find(), shapes()

### Community 65 - "ref_node_fs"
Cohesion: 0.20
Nodes (5): budgets, files, walk(), PORT, TYPES

### Community 66 - "tinh/index.astro"
Cohesion: 0.29
Nodes (5): cat, featured, popular, cakeById(), Facet

### Community 67 - "record-demo.mjs"
Cohesion: 0.20
Nodes (5): HOME, ROOM_DELAY, ROOMS, server, SHORT

### Community 68 - "store.ts"
Cohesion: 0.19
Nodes (11): samplePlan(), clearLinkHash(), compact(), fromB64(), isPlan(), loadInitial(), normalise(), pipe() (+3 more)

### Community 69 - "startChair"
Cohesion: 0.26
Nodes (12): priceOf(), press(), startChair(), colorName(), frame(), markActive(), near(), options() (+4 more)

### Community 71 - "index.ts"
Cohesion: 0.16
Nodes (13): assemblySpecs(), AssemblyTexture, paintMesh(), boxSpecs(), BoxTexture, chairSpecs(), heightToNormal(), noise() (+5 more)

### Community 72 - "Tiệm bánh: quản lý danh sách bánh bằng Google Sheet"
Cohesion: 0.33
Nodes (5): Cài đặt một lần, Liên hệ, Tiệm bánh: quản lý danh sách bánh bằng Google Sheet, Trang tính Bánh, Trang tính Chủ đề

### Community 76 - "pointInPoly"
Cohesion: 0.11
Nodes (23): facing(), ends(), nodeAt(), holesIn(), centroidOf(), findRooms(), fitIntoRooms(), inside() (+15 more)

### Community 79 - "generateTextures"
Cohesion: 0.19
Nodes (10): loadWatchTextures(), canPaintInWorker(), Ctx2D, exposeTextureWorker(), GenerateOptions, generateTextures(), onMainThread(), paintFlipped() (+2 more)

### Community 80 - "assembly/ai.ts"
Cohesion: 0.29
Nodes (9): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+1 more)

### Community 82 - "stairs.ts"
Cohesion: 0.40
Nodes (4): circle(), findSpiralStairs(), flush(), inside()

### Community 84 - "damp"
Cohesion: 0.43
Nodes (7): frame(), cutWalls(), frame(), pose(), shot(), damp(), lerp()

### Community 85 - "startStudio"
Cohesion: 0.14
Nodes (12): startStudio(), builtNow(), imageFor(), regionShot(), sheetShot(), shoot(), underFor(), underlay() (+4 more)

### Community 87 - "reducedMotion"
Cohesion: 0.48
Nodes (5): Marquee(), Star(), WORDS, reducedMotion(), useInView()

### Community 88 - "Customize.tsx"
Cohesion: 0.11
Nodes (13): usingSampleData, Collection, Customize, buildCap(), brimGeo(), brimPoint(), Cfg, DEFAULT (+5 more)

### Community 89 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, preview, typecheck

### Community 97 - "md"
Cohesion: 1.00
Nodes (3): md(), esc(), flush()

## Knowledge Gaps
- **2 isolated node(s):** `astro/tsconfigs/strict`, `RFC-4180`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 583 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `startBoxStudio`, `studio/app.ts`, `startChair`, `setupThree`, `startAssembly`, `ref_three`, `configurator.ts`, `startRoomcraft`, `watch/index.astro`, `assembly/app.ts`, `startStudio`, `pages/index.astro`, `startStudio`, `room/app.ts`, `techdraw.ts`, `watch/stage.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict`, `RFC-4180` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `RenderLoop` connect `RenderLoop` to `startBoxStudio`, `startChair`, `setupThree`, `startAssembly`, `ref_three`, `configurator.ts`, `loop.ts`, `Home.tsx`, `assembly/app.ts`, `Customize.tsx`, `room/app.ts`, `room/ai.ts`, `watch/stage.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `shopify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._