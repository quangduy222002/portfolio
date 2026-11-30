# Graph Report - portfolio  (2026-11-30)

## Corpus Check
- 139 files · ~181,358 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 336 file(s) not represented in the graph (top: .glb 101, .mtl 91, .obj 91)
- WARNING: 336 of 481 files seen (70%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1404 nodes · 3172 edges · 60 communities (53 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 129 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7738584f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/package.json
- math.ts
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
- house.ts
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
- export.ts
- box/studio.ts
- setupThree
- Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)
- drawing.ts
- detect.ts
- setupThree
- furniture.ts
- Learned floor plan understanding and floor-plan-to-model tools (state of the art, transferability, expected accuracy)
- Combining vision-language models with geometric parsing for floor plan understanding
- plan.ts
- store.ts
- BaseLayout.astro
- symbols.ts
- bakeStudio
- loop.ts
- watch/textures.ts
- watch/stage.ts
- Để hình học đếm, để Claude đọc bản vẽ
- Region
- LICENSES.md
- LICENSE.md
- ProjectChapter.astro
- roomName
- scripts
- $
- createDieline
- watch/stage.ts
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
- `Layout` --references--> `RenderLoop`  [INFERRED]
  CLAUDE.md → packages/three-core/src/loop.ts
- `Performance rules for 3D` --references--> `RenderLoop`  [INFERRED]
  README.md → packages/three-core/src/loop.ts
- `Layout` --references--> `ScrollDirector`  [INFERRED]
  CLAUDE.md → packages/three-core/src/scroll-director.ts
- `3D work: performance comes first` --references--> `getQuality()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/quality.ts
- `3D work: performance comes first` --references--> `exposeTextureWorker()`  [INFERRED]
  CLAUDE.md → packages/three-core/src/textures.ts

## Import Cycles
- None detected.

## Communities (60 total, 7 thin omitted)

### Community 0 - "store/package.json"
Cohesion: 0.08
Nodes (31): dependencies, @meridian/three-core@*, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^6.30.6, @shopify/hydrogen-react@^2026.4.4, three@~0.187.0, devDependencies (+23 more)

### Community 1 - "math.ts"
Cohesion: 0.47
Nodes (4): clamp(), smoothstep(), TAU, ScrollSample

### Community 2 - "shopify.ts"
Cohesion: 0.05
Nodes (84): CartCtx, CartProvider(), Ctx, load(), save(), useCart(), Hero3D(), sized() (+76 more)

### Community 4 - "web/package.json"
Cohesion: 0.09
Nodes (29): dependencies, @anthropic-ai/sdk@^1.8.0, dxf-parser@^1.1.2, @fontsource/geist-mono@^5.3.0, @fontsource/instrument-serif@^5.3.0, @fontsource-variable/inter@^5.3.0, @meridian/three-core@*, pdfjs-dist@^6.5.438 (+21 more)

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
Cohesion: 0.07
Nodes (25): createFloorShadow(), createLightShafts(), gradientCanvas(), buildRoom(), Hotspot, mat(), rbox(), createDust() (+17 more)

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
Cohesion: 0.22
Nodes (16): DrawingShot, count(), emptyPlan(), Stage, startStudio(), withoutMasks(), inRegion(), alignTo() (+8 more)

### Community 18 - "4. Danh sách cảnh (bản chính ~88 giây)"
Cohesion: 0.10
Nodes (20): 1. Tóm tắt, 2. Nơi quay, 3. Chuẩn bị trước khi quay, 4. Danh sách cảnh (bản chính ~88 giây), 5. Phong cách hình ảnh khi dựng, 6. Những điều không được làm, 7. Bản ngắn 30 giây (mạng xã hội), 8. Kiểm tra trước khi xuất clip (+12 more)

### Community 19 - "house.ts"
Cohesion: 0.13
Nodes (16): DEFAULT_STYLE, Finish, FLOORS, GROUPS, ROOM_DEFAULTS, WALLS, BUMP, skirtingGeos (+8 more)

### Community 20 - "assembly/app.ts"
Cohesion: 0.06
Nodes (55): AiContext, AiMove, AiStep, generateStep(), Place, PLACES, schema(), systemPrompt() (+47 more)

### Community 21 - "tattoo/index.astro"
Cohesion: 0.11
Nodes (16): drips, Props, initCursor(), files, marquee, reels, studio, Style (+8 more)

### Community 22 - "pages/index.astro"
Cohesion: 0.16
Nodes (9): Props, projects, services, stack, steps, UPWORK_URL, initRail(), initReveals() (+1 more)

### Community 23 - "PlanEditor"
Cohesion: 0.12
Nodes (10): EditorHost, paintStair(), PlanEditor, WallView, closestOnSegment(), PlanNode, Vec2, wallEnds() (+2 more)

### Community 25 - "Geometric / rule-based algorithms for parsing vector floor plans (PDF/DXF segments + text) into walls, openings and rooms"
Cohesion: 0.05
Nodes (36): 1. Wall detection (parallel-line pairing, skeletons, hatch/stroke/layer features, merging, junctions), 2. Openings (door arcs/leaves, windows, gap closing), 3. Room segmentation (noding, planar graph, face extraction, filtering, labels), 4. Annotation separation (dimensions, grids, leaders, hatches, title block, setbacks, furniture), 5. Scale inference, 6. Multi-plan sheets, alignment between floors, rotation, 7. Robustness, performance and evaluation, Cited Findings (+28 more)

### Community 26 - "room/app.ts"
Cohesion: 0.11
Nodes (31): hostClaude(), HostDownloads, hostDownloads(), HostError, HostSample, hostUse(), saveFile(), uses (+23 more)

### Community 27 - "RoomcraftApi"
Cohesion: 0.16
Nodes (4): RoomcraftApi, RoomcraftOptions, Plan, DetectResult

### Community 28 - "room/ai.ts"
Cohesion: 0.06
Nodes (52): hostFailure(), adoptCustoms(), AiItem, AiQuestion, analyseSheet(), askJson(), Brain, cleanStyle() (+44 more)

### Community 29 - "techdraw.ts"
Cohesion: 0.16
Nodes (31): add(), Arc, esc(), linework(), opening(), planToSvg(), Seg, isFloorArea() (+23 more)

### Community 30 - "studio/index.astro"
Cohesion: 0.24
Nodes (4): Props, gl, gl, hasWebGL()

### Community 31 - "export.ts"
Cohesion: 0.16
Nodes (12): FloorReview, CRC, crc32(), Drawing, LAYERS, PLAN_TAG, planToDxf(), toBase64() (+4 more)

### Community 32 - "box/studio.ts"
Cohesion: 0.11
Nodes (20): assemblySpecs(), AssemblyTexture, paintMesh(), createPallet(), PALLET, PalletPlan, DISCOUNT, MaterialKey (+12 more)

### Community 33 - "setupThree"
Cohesion: 0.18
Nodes (6): setFixtureGlow(), House, metreUVs(), openingOutline(), skirtingGeo(), FloorOpening

### Community 34 - "Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus)"
Cohesion: 0.06
Nodes (31): Architectural floor plan drawing conventions for automatic parsing (Vietnamese residential focus), Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cited Findings, Cut walls vs projection lines: line weights, hatches, structure vs masonry, wall thicknesses (+23 more)

### Community 35 - "drawing.ts"
Cohesion: 0.18
Nodes (18): BlockRef, boundsOf(), Drawing, markArcRuns(), markPolylineArcs(), scaleFromDimensions(), segLen(), Segment (+10 more)

### Community 36 - "detect.ts"
Cohesion: 0.18
Nodes (20): splitWall(), uid(), Chord, closeDangles(), curvedBuiltIn(), curvedWalls(), detectWalls(), dropHuggingWalls() (+12 more)

### Community 37 - "setupThree"
Cohesion: 0.18
Nodes (8): setupThree(), onModelLoaded(), createLook(), DOOR_HEIGHT, nodeMap(), solidsOf(), Walker, walkStart()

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
Cohesion: 0.12
Nodes (29): OPENING_WIDTH, Selection, Tool, addStorey(), ceilingOpenings(), centroidOf(), emptyFloor(), findRooms() (+21 more)

### Community 42 - "store.ts"
Cohesion: 0.26
Nodes (12): samplePlan(), autosave(), clearLinkHash(), compact(), fromB64(), isPlan(), loadInitial(), normalise() (+4 more)

### Community 43 - "BaseLayout.astro"
Cohesion: 0.11
Nodes (5): astro@^7.4.11, base, canonical, Props, astro

### Community 44 - "symbols.ts"
Cohesion: 0.15
Nodes (15): fold(), labelOf(), LABELS, Box, fold(), FoundSymbol, ITEM, NAMES (+7 more)

### Community 45 - "bakeStudio"
Cohesion: 0.38
Nodes (5): createStudioEnvironment(), bakeStudio(), DARK_STUDIO, LIGHT_STUDIO, LightCard

### Community 47 - "watch/textures.ts"
Cohesion: 0.12
Nodes (18): loadWatchTextures(), WatchTextures, brush, cotes, dial(), engrave, grain, perlage (+10 more)

### Community 49 - "watch/stage.ts"
Cohesion: 0.17
Nodes (14): startChair(), Framing, NUMERIC, Pose, SECTION_OF, Shot, startRoom(), startWatch() (+6 more)

### Community 50 - "Để hình học đếm, để Claude đọc bản vẽ"
Cohesion: 0.25
Nodes (7): Bản vẽ Việt Nam mã hóa ngữ nghĩa bằng độ dày nét chứ không bằng layer, Claude giỏi đọc chữ và phán đoán, kém đếm ký hiệu, Ghép cặp song song là đúng hướng, nhưng phải dựa trên histogram độ dày, Kết luận, Mô hình học máy đạt 90 điểm trong phòng thí nghiệm nhưng chưa vào được trình duyệt, Mười kỹ thuật xếp theo tác động lên ba lỗi thật của khách, Để hình học đếm, để Claude đọc bản vẽ

### Community 53 - "Region"
Cohesion: 0.48
Nodes (5): Region, findViews(), floorOf(), fold(), PlanView

### Community 57 - "ProjectChapter.astro"
Cohesion: 0.29
Nodes (3): Props, Project, withBase()

### Community 60 - "roomName"
Cohesion: 0.24
Nodes (9): DrawingReading, FURNITURE, AUTO, BACK, designLighting(), edgeDistance(), kelvinColor(), Item (+1 more)

### Community 61 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, preview, typecheck

### Community 62 - "$"
Cohesion: 0.17
Nodes (20): $, announce(), initStickyNav(), liveRegion, toast(), usd(), chapters, configurator (+12 more)

### Community 63 - "createDieline"
Cohesion: 0.50
Nodes (3): createDieline(), rebuild(), toVec()

### Community 70 - "watch/stage.ts"
Cohesion: 0.10
Nodes (25): BASE_PRICE, CaseKey, CaseOption, CASES, DialKey, DialOption, DIALS, StrapKey (+17 more)

### Community 71 - "room/textures.ts"
Cohesion: 0.22
Nodes (3): roomSpecs(), RoomTexture, TILE_METRES

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 500 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `box/studio.ts`, `setupThree`, `configurator.ts`, `studio/app.ts`, `watch/stage.ts`, `assembly/app.ts`, `tattoo/index.astro`, `pages/index.astro`, `room/app.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `startRoomcraft()` (e.g. with `.deleteSelection()` and `.draw()`) actually correct?**
  _`startRoomcraft()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `package.json` to `artifact.mjs`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `startStudio()` (e.g. with `.cancelCalibration()` and `.draw()`) actually correct?**
  _`startStudio()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `shopify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05254378648874062 - nodes in this community are weakly interconnected._