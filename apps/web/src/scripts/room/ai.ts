/**
 * AI furnishing: describe a room ("bedroom for two with a desk") and Claude lays out furniture from the catalogue
 * inside that room. Runs in the browser, on the viewer's own Claude account when the page is a claude.ai Artifact,
 * else with the visitor's own Anthropic API key (no server either way). Loads only when someone presses "Furnish".
 */
import { hostFailure, type HostSample } from '../../lib/claude-host';
import { FLOORS, FURNITURE, WALLS } from './catalog';
import { CUSTOM_FORMAT, customId, registerCustoms, sanitizeCustom, type CustomDef } from './custom';
import { STYLES, STYLE_MODELS, type DesignStyle, type Legs } from './styles';
import { nodeMap, pointInPoly, roomName, type Item, type Plan, type Room, type Vec2 } from './plan';

export interface AiItem {
  type: string;
  x: number;
  z: number;
  rot: number;
  color: string;
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/** A rotation from the model (90, "90", "90°", nonsense) as 0, 90, 180 or 270. */
function quarterTurn(v: unknown): number {
  const n = typeof v === 'number' ? v : parseFloat(String(v ?? 0));
  if (!Number.isFinite(n)) return 0;
  return (((Math.round(n / 90) * 90) % 360) + 360) % 360;
}

/** Compass point a plan direction faces, given where north is (degrees clockwise from "up" on the plan). */
function compass(dx: number, dz: number, north: number) {
  const bearing = ((Math.atan2(dx, -dz) * 180) / Math.PI - north + 720) % 360;
  return ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][
    Math.round(bearing / 45) % 8
  ]!;
}

/**
 * Describes the room's edges (wall centrelines): length, thickness, whether the wall is outside or shared, and the
 * doors and windows on it, with the way each window looks out.
 */
function describeRoom(p: Plan, room: Room) {
  const nodes = nodeMap(p);
  const edges = room.nodes.map((id, i) => {
    const a = nodes.get(id)!;
    const b = nodes.get(room.nodes[(i + 1) % room.nodes.length]!)!;
    const wall = p.walls.find((w) => (w.a === a.id && w.b === b.id) || (w.a === b.id && w.b === a.id));
    const L = Math.hypot(b.x - a.x, b.z - a.z);
    // Outward normal: the side of the edge that is not in the room.
    let n: Vec2 = [-(b.z - a.z) / L, (b.x - a.x) / L];
    const mid: Vec2 = [(a.x + b.x) / 2, (a.z + b.z) / 2];
    if (pointInPoly([mid[0] + n[0] * 0.3, mid[1] + n[1] * 0.3], room.poly)) n = [-n[0], -n[1]];
    const openings = (wall ? p.openings.filter((o) => o.wall === wall.id) : []).map((o) => {
      const t = wall!.a === a.id ? o.t : 1 - o.t;
      const at = `centred at (${r2(a.x + (b.x - a.x) * t)}, ${r2(a.z + (b.z - a.z) * t)})`;
      if (o.kind === 'door') return `${o.leaves === 2 ? 'double door' : 'door'} ${o.width.toFixed(2)} m wide ${at}`;
      const kind = o.tall ? 'glass door to the outside' : 'window';
      return `${kind} ${o.width.toFixed(2)} m wide ${at}, facing ${compass(n[0], n[1], p.north)}`;
    });
    const what = wall?.rail ? 'railing' : `wall ${((wall?.thick ?? 0.15) * 100).toFixed(0)} cm thick`;
    return `- from (${r2(a.x)}, ${r2(a.z)}) to (${r2(b.x)}, ${r2(b.z)}), ${L.toFixed(2)} m long, ${what}${openings.length ? `; ${openings.join('; ')}` : ''}`;
  });
  return edges.join('\n');
}

/** What a seasoned residential designer weighs for each kind of room. */
const ROOM_GUIDE: Record<string, string> = {
  Living: `Living room: one conversation group (sofa, armchairs) within about 2.4 m across, around a focal point (TV wall or window). Viewing distance from sofa to TV about 2.0–3.0 m, screen square to the seats. Coffee table 0.40–0.45 m in front of the sofa. Sofa back against a wall or floating with a 0.9 m walkway behind it, never blocking the way from the entrance. A rug under at least the front legs of the seating.`,
  'Living & kitchen': `Open living and kitchen: kitchen run along a wall with 1.0–1.2 m clear in front of it; dining table between kitchen and living as the transition; living group facing away from the kitchen towards the TV or window; a clear route from the entrance to the kitchen.`,
  Kitchen: `Kitchen: counter along a wall, fridge at the end of the run (never in the middle), 1.0–1.2 m clear in front of counters; keep the sink–hob–fridge triangle short (each leg 1.2–2.7 m).`,
  Dining: `Dining: table centred under the light with 0.9 m from each table edge to walls or furniture (1.2 m where people walk behind seated guests).`,
  Bedroom: `Bedroom: headboard against a solid wall, not under a window and not in line with the door (in Vietnamese practice the bed should not face the door directly; also no mirror facing the bed). 0.6–0.7 m free on both sides of a double bed and about 0.9 m at the foot. Nightstands on both sides. Wardrobe on a solid wall with 0.9 m clear in front. A desk, if asked, by the window with daylight from the side.`,
  Study: `Study: desk by a window with daylight from the side (from the left for a right-handed person), not with the back to the door; shelving on a solid wall; 0.9 m behind the chair.`,
  Bathroom: `Bathroom: WC with 0.2 m to the side walls and 0.6 m clear in front, ideally not seen first from the door; vanity near the door with 0.7 m in front; bath or shower on the far, wet end.`,
  Balcony: `Balcony: keep it light and open — a plant or two and at most a small seat; leave the glass door and a 0.9 m path clear.`,
  Hall: `Hall: keep it a clear route of at least 0.9 m; at most a slim piece (plant, bookshelf) against a wall.`,
};

const systemPrompt = (p: Plan, room: Room, keep: Item[], styleId?: string) => {
  const st = styleId ? STYLES[styleId] : undefined;
  const name = roomName(p, room);
  const xs = room.poly.map((q) => q[0]);
  const zs = room.poly.map((q) => q[1]);
  return `You are a senior interior architect with years of residential practice, laying out furniture in one room of a floor plan the way you would for a paying client: functional first, then comfortable, then beautiful.

How you work:
1. Read the room: its shape, where people enter, where daylight comes from, which walls are solid (they take tall furniture and headboards) and the routes people take between doors.
2. Decide the zones and the focal point before placing anything, and keep each zone compact.
3. Place the largest pieces first, against solid walls and parallel to them; then the pieces that serve them; leave the rest of the floor open. A good room keeps roughly 40–50 % of its floor free.
4. Check every clearance below, then balance the room visually (do not push everything to one side).

Clearances and rules that always apply:
- Every footprint lies fully inside the room; items never overlap (rugs may sit under sofas, beds and tables).
- Keep each door's 0.9 m swing and the space in front of it clear; main routes 0.9 m wide, secondary ones at least 0.6 m.
- Do not block windows or glass doors with tall items (wardrobes, bookshelves, fridges); low pieces may sit under a window.
- Backs of sofas, beds, desks and cabinets go against walls unless a floating layout is clearly better and keeps the clearances.
- Use only what the request needs, at the scale the room can take: a small room gets fewer, well-chosen pieces.
- Light the room in layers with the [Lighting] fittings (ceiling fittings never collide with floor furniture; wall lights go flush against a wall): general light from downlights about 1.2–1.5 m apart and 0.6–0.7 m from the walls, or one ceiling light in a small room; task light from a pendant centred over the dining table, a light over the vanity mirror, a floor lamp by a reading chair or desk; accent light from wall lights either side of the bed and near artwork. Add lighting unless the request says not to.
- Colours: one palette for the whole room, one accent at most${st ? ' (use the style palette below)' : " (choose from each item's listed colours)"}.
${
  st
    ? `
Design style: ${st.name} (${st.vi}). ${st.brief}
Palette (hex, use these for the items' colours): timber ${st.wood}; upholstery ${st.fabric.join(' ')}; cabinetry ${st.cases.join(' ')}; accents ${st.accent.join(' ')}.
Pieces that make this style read, to reach for first where the room and the request allow: ${st.signature.map((t) => FURNITURE[t]?.name ?? t).join(', ')}.${
        STYLE_MODELS[styleId!]
          ? `\nThis style's own models (use these types rather than the built-in piece they replace): ${Object.entries(
              STYLE_MODELS[styleId!]!,
            )
              .map(([b, t]) => `${t} for ${b}`)
              .join(', ')}.`
          : ''
      }`
    : ''
}
${(() => {
  const guide = ROOM_GUIDE[name] ?? Object.entries(ROOM_GUIDE).find(([k]) => name.includes(k))?.[1];
  return guide ? `\nFor this room — ${guide}` : '';
})()}

The plan: coordinates are metres; x grows to the right, z grows downwards (towards the bottom of the plan).
The room "${name}" (${room.area.toFixed(1)} m², about ${(Math.max(...xs) - Math.min(...xs)).toFixed(1)} × ${(Math.max(...zs) - Math.min(...zs)).toFixed(1)} m) is the polygon with these edges, given as wall centrelines:
${describeRoom(p, room)}

Furniture you can use (type: name [group: pieces in one group are alternatives], width × depth × height in metres, default colours). Pick the model that fits the room and the request (a 2-seat sofa in a small living room, a corner sofa in a large one, a single bed in a child's room). "art" hangs on a wall: place it against a solid wall like any other piece, above a sofa, bed or sideboard.
${Object.entries(FURNITURE)
  .filter(([, d]) => d.group !== 'Stairs')
  .map(([t, d]) => `- ${t}: ${d.name} [${d.group}], ${d.w} × ${d.d} × ${d.h}, colours ${d.colors.join(' ')}`)
  .join('\n')}

Placing an item: x, z is the centre of its footprint. rot is clockwise in degrees, one of 0, 90, 180, 270.
At rot 0 the width runs along x, the depth along z, and the front faces +z (down the plan), so its back is against a wall above it.
rot 180: front faces -z (back against a wall below it). rot 90: front faces -x (back against a wall on its right). rot 270: front faces +x (back against a wall on its left).
To put an item flush against a wall, place its centre (wall thickness / 2 + item depth / 2 + 0.01) from the wall's centreline.
${keep.length ? `Already in the room and staying (do not overlap them):\n${keep.map((i) => `- ${i.type} at (${r2(i.x)}, ${r2(i.z)}) rot ${i.rot}`).join('\n')}` : 'The room is empty.'}

The summary: one or two sentences in the language of the request, as you would explain the layout to the client — the zones and the main reason behind them (light, circulation, focal point), not a list of items.`;
};

/** Footprint corners of an item in plan space. */
function corners(it: AiItem): Vec2[] {
  const d = FURNITURE[it.type]!;
  const a = (it.rot * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [
    [-d.w / 2, -d.d / 2],
    [d.w / 2, -d.d / 2],
    [d.w / 2, d.d / 2],
    [-d.w / 2, d.d / 2],
  ].map(([x, z]) => [it.x + x! * c - z! * s, it.z + x! * s + z! * c] as Vec2);
}

/** Nudges an item towards the room's centre until its whole footprint is inside the room. */
function keepInside(it: AiItem, room: Room) {
  for (let i = 0; i < 40 && !corners(it).every((q) => pointInPoly(q, room.poly)); i++) {
    const dx = room.centroid[0] - it.x;
    const dz = room.centroid[1] - it.z;
    const l = Math.hypot(dx, dz) || 1;
    it.x += (dx / l) * 0.05;
    it.z += (dz / l) * 0.05;
  }
}

type Layout = { items: AiItem[]; summary: string; customs?: Record<string, unknown> };

/** Claude, through the host page (claude.ai Artifact) or the Anthropic API with a key. */
export type Brain = string | HostSample;

/** The first JSON value in a reply (a fenced block, or from the first brace to the last). */
function parseJson<T>(text: string): T {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(text)?.[1];
  const raw = fenced ?? text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1);
  return JSON.parse(raw) as T;
}

async function toBase64(blob: Blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/**
 * Asks Claude for JSON: `system` holds the brief, `user` the request; `images` (PNG or JPEG) are shown with it. Throws an
 * Error whose message is safe to show.
 */
export async function askJson<T>(brain: Brain, system: string, user: string, images: Blob[] = []): Promise<T> {
  if (typeof brain !== 'string') {
    try {
      return await brain.json<T>(`${system}\n\n${user}`, images.length ? { images } : undefined);
    } catch (err) {
      throw new Error(hostFailure(err), { cause: err });
    }
  }
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey: brain, dangerouslyAllowBrowser: true });
  let res: Awaited<ReturnType<typeof client.beta.messages.create>>;
  try {
    const content = [
      ...(await Promise.all(
        images.map(async (b) => ({
          type: 'image' as const,
          source: {
            type: 'base64' as const,
            media_type: b.type === 'image/jpeg' ? ('image/jpeg' as const) : ('image/png' as const),
            data: await toBase64(b),
          },
        })),
      )),
      { type: 'text' as const, text: user },
    ];
    res = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 16000,
      // If the model declines, the API retries on a fallback model inside the same call.
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium' },
      system: `${system}\n\nReply with the JSON only.`,
      messages: [{ role: 'user', content }],
      stream: false,
    });
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError)
      throw new Error('That API key was rejected. Check it and try again.', { cause: err });
    if (err instanceof Anthropic.PermissionDeniedError)
      throw new Error('This API key is not allowed to use the model.', { cause: err });
    if (err instanceof Anthropic.RateLimitError)
      throw new Error('Rate limited by Anthropic — wait a moment and retry.', { cause: err });
    if (err instanceof Anthropic.APIConnectionError)
      throw new Error('Could not reach Anthropic. Check your connection.', { cause: err });
    if (err instanceof Anthropic.APIError)
      throw new Error(`Anthropic API error ${err.status ?? ''}: ${err.message}`, { cause: err });
    throw err;
  }
  if (res.stop_reason === 'refusal') throw new Error('The model declined this request. Try rephrasing it.');
  if (res.stop_reason === 'max_tokens') throw new Error('The answer was cut off. Try asking for less at once.');
  const text = res.content.find((b) => b.type === 'text');
  if (!text || text.type !== 'text') throw new Error('The model returned no answer. Try again.');
  try {
    return parseJson<T>(text.text);
  } catch {
    throw new Error('The model returned an unreadable answer. Try again.');
  }
}

/** Registers the customs an answer defined into the plan; returns their types (`custom:<id>`) by the answer's ids. */
function adoptCustoms(p: Plan, raw: Record<string, unknown> | undefined) {
  const types = new Map<string, string>();
  for (const [key, def] of Object.entries(raw ?? {})) {
    const clean = sanitizeCustom(def);
    if (!clean) continue;
    p.customs ??= {};
    const id = customId(clean.name, p.customs);
    p.customs[id] = clean;
    types.set(key, `custom:${id}`);
  }
  registerCustoms(p.customs);
  return types;
}

/**
 * Asks Claude for a layout. Pieces the catalogue lacks may be defined on the way (they join plan.customs).
 * Throws an Error whose message is safe to show.
 */
export async function furnishRoom(
  brain: Brain,
  request: string,
  p: Plan,
  room: Room,
  keep: Item[],
  styleId?: string,
  /** The client's reference photo(s): the room should feel like them. */
  references: Blob[] = [],
  /** The drawing the plan was built from, with how its pixels map to plan metres: the layout follows what it shows. */
  drawing?: { image: Blob; metresPerPixel: number; dx: number; dz: number },
) {
  const mpp = drawing?.metresPerPixel.toFixed(5);
  const out = await askJson<Layout>(
    brain,
    systemPrompt(p, room, keep, styleId),
    `The request: ${request}
${references.length ? "\nThe attached photo is the client's reference: match its mood, materials, palette and the kinds of pieces in it (the same sort of sofa, tables, plants, lighting), adapted to this room's size and plan.\n" : ''}${
      drawing
        ? `\nThe ${references.length ? 'last' : ''} attached image is the architect's floor plan drawing this plan was built from. Plan metres from its pixels: x = px × ${mpp} + ${drawing.dx.toFixed(3)}, z = py × ${mpp} + ${drawing.dz.toFixed(3)} (px to the right, py down from the image's top-left corner). Where the drawing shows furniture, kitchen units, sanitary ware or parking in this room, place the matching pieces where it draws them, with the same kind and count (an L sofa stays an L sofa, six chairs stay six). Fill in only what the drawing leaves open, and follow the request where it asks for more.\n`
        : ''
    }
Stairs, double-height voids and the pieces listed as staying are part of the building: never move, cover or replace them, and keep a 0.9 m way clear to every stair.
If the request needs something the list doesn't have (a piano, a spiral staircase, an aquarium, a built-in seat…), define it yourself under "customs" and use "custom:<its id>" as the item's type.
${CUSTOM_FORMAT}

Reply with only a JSON object: {"items": [{"type": string, "x": number, "z": number, "rot": 0 | 90 | 180 | 270, "color": string}], "customs"?: {"<id>": <definition>}, "summary": string}.`,
    drawing ? [...references, drawing.image] : references,
  );
  if (!out || !Array.isArray(out.items)) throw new Error('The model returned no layout. Try again.');
  const customTypes = adoptCustoms(p, out.customs);
  const items = (out.items ?? [])
    .map((i) => ({ ...i, type: i.type?.startsWith('custom:') ? (customTypes.get(i.type.slice(7)) ?? i.type) : i.type }))
    .map((i) => ({ ...i, x: Number(i.x), z: Number(i.z) }))
    .filter((i) => FURNITURE[i.type] && Number.isFinite(i.x) && Number.isFinite(i.z))
    .map((i) => {
      const def = FURNITURE[i.type]!;
      const it: AiItem = {
        type: i.type,
        x: i.x,
        z: i.z,
        rot: quarterTurn(i.rot),
        // Any palette colour the model chose (styles bring their own), else the piece's default.
        color: /^#[0-9a-f]{6}$/i.test(i.color ?? '') ? i.color : def.colors[0]!,
      };
      keepInside(it, room);
      return it;
    });
  if (!items.length) throw new Error('The model placed nothing. Try describing the room differently.');
  return { items, summary: out.summary ?? '' };
}

/** A clarifying question from Claude, with likely answers to pick from. */
export interface AiQuestion {
  id: string;
  text: string;
  options?: string[];
}

/** Claude's room plan for an open shell: partitions and doors to add, and what each resulting room is. */
export interface HomeLayout {
  walls: { from: Vec2; to: Vec2 }[];
  doors: { at: Vec2; width?: number }[];
  rooms: { at: Vec2; name: string }[];
  summary: string;
}

const isPoint = (v: unknown): v is Vec2 =>
  Array.isArray(v) && v.length === 2 && v.every((n) => typeof n === 'number' && Number.isFinite(n));

/**
 * Divides the home's open space into rooms for the client's brief ("two bedrooms for a family of three"): the
 * partitions and doors to add and the name of each room. Throws an Error whose message is safe to show.
 */
export async function planHome(brain: Brain, request: string, p: Plan, rooms: Room[]): Promise<HomeLayout> {
  const shell = rooms
    .map((r) => `Space "${roomName(p, r)}" (${r.area.toFixed(1)} m²):\n${describeRoom(p, r)}`)
    .join('\n\n');
  const out = await askJson<HomeLayout>(
    brain,
    `You are a senior residential architect planning the interior of a home inside its existing walls, for a paying client.

The plan: coordinates are metres; x grows to the right, z grows downwards. Walls are given as centrelines. These are the spaces the existing walls enclose today (large ones are open shells to divide; small ones such as a bathroom or a balcony usually stay as they are):

${shell}

How you work:
1. Read where the entrance is (a door on an outside wall), where daylight comes from (windows, glass doors) and which spaces are wet or outside.
2. Zone the home: the living, kitchen and dining area near the entrance and the best light; bedrooms on a window and away from the entrance; a bathroom reachable from the hall, not only through a bedroom (an en-suite may add to that).
3. Draw the partitions, then a door into every new room, so every room can be reached from the entrance.

Rules:
- Partitions are straight and, wherever possible, parallel to the existing walls. Each end lands exactly on an existing wall centreline or on the end or side of another partition you add; partitions never cross each other or any wall.
- Never put a partition across a window, a glass door or an existing door, and keep 0.3 m clear of their edges.
- A bedroom has at least 9 m², is at least 2.7 m in both directions and has a window; a master bedroom about 12 m² or more; a hall or corridor is at least 1.0 m wide.
- Doors go on the partitions (or on existing walls between spaces), 0.8 m wide (0.7 m for a bathroom), at least 0.15 m from a corner, never where the swing hits another door.
- Use few partitions: a good plan for a small flat needs only a handful.
- Every resulting enclosed space gets a name, given by a point well inside it: Living & kitchen, Kitchen, Living, Dining, Bedroom, Master bedroom, Kids' bedroom, Study, Bathroom, WC, Hall, Storage, Balcony, Laundry.`,
    `The client's brief: ${request}

Reply with only a JSON object: {"walls": [{"from": [x, z], "to": [x, z]}], "doors": [{"at": [x, z], "width": number}], "rooms": [{"at": [x, z], "name": string}], "summary": string}. The summary: one or two sentences in the language of the brief, explaining the zoning to the client.`,
  );
  const walls = (out?.walls ?? []).filter((w) => isPoint(w?.from) && isPoint(w?.to));
  const names = (out?.rooms ?? []).filter((r) => isPoint(r?.at) && typeof r.name === 'string' && r.name.trim());
  if (!walls.length && !names.length)
    throw new Error('The model returned no room plan. Try describing the home again.');
  return {
    walls,
    doors: (out.doors ?? []).filter((d) => isPoint(d?.at)),
    rooms: names.map((r) => ({ at: r.at, name: r.name.trim().slice(0, 40) })),
    summary: typeof out.summary === 'string' ? out.summary : '',
  };
}

/**
 * Designs one object from a description ("a spiral staircase 1.6 m across", "a grand piano"). Claude may first ask
 * one question when guessing would likely be wrong; `answers` carries what the client said so far.
 */
export async function designObject(
  brain: Brain,
  description: string,
  answers: { q: string; a: string }[],
  styleId?: string,
): Promise<{ question: AiQuestion } | { def: CustomDef }> {
  const st = styleId ? STYLES[styleId] : undefined;
  const out = await askJson<{ question?: string; options?: string[]; object?: unknown }>(
    brain,
    `You are a 3D modeller for an interior design planner. You build objects the planner's catalogue doesn't have, at real size, as a kit of simple parts.
${CUSTOM_FORMAT}
${st ? `The home is in the ${st.name} style: use its materials and palette (timber ${st.wood}, metal ${st.metal}, upholstery ${st.fabric.join(' ')}, accents ${st.accent.join(' ')}).` : ''}
If something essential is unclear and a guess would probably be wrong (for a staircase: how high it rises, its diameter or width; for furniture: its size or how many it seats), ask exactly one short question as {"question": string, "options": [2 to 4 likely answers]}. Ask at most two questions in total; otherwise, or once answered, reply {"object": <definition>}. Use the language of the client's description for questions.`,
    `The client asks for: ${description}${answers.length ? `\n\nAlready answered:\n${answers.map((x) => `- ${x.q} → ${x.a}`).join('\n')}` : ''}`,
  );
  if (out.question && answers.length < 2)
    return {
      question: { id: 'q', text: out.question, options: out.options?.filter((o) => typeof o === 'string').slice(0, 4) },
    };
  const def = sanitizeCustom(out.object);
  if (!def) throw new Error('The model could not build that object. Try describing it differently.');
  return { def };
}

/** What Claude read on the drawing: questions for the client, then the pieces it found. */
export interface DrawingReading {
  questions: AiQuestion[];
  found: { label: string; item: Omit<Item, 'id'>; custom?: boolean }[];
  notes: string;
}

/**
 * Reads the selected area of a drawing (an image of it) against the plan built from it: recognises symbols the
 * detector doesn't (stairs of any shape, sanitary ware, built-ins, furniture, columns) and places them, with
 * catalogue pieces where they fit and new objects where they don't. It may ask questions first; `answers` are the
 * client's replies.
 */
export async function readDrawing(
  brain: Brain,
  image: Blob,
  metresPerPixel: number,
  size: { w: number; h: number },
  p: Plan,
  rooms: Room[],
  answers: { q: string; a: string }[] = [],
): Promise<DrawingReading> {
  const roomList = rooms
    .map((r) => {
      const xs = r.poly.map((q) => q[0]);
      const zs = r.poly.map((q) => q[1]);
      return `- ${roomName(p, r)} ${r.area.toFixed(1)} m², x ${Math.min(...xs).toFixed(2)}–${Math.max(...xs).toFixed(2)}, z ${Math.min(...zs).toFixed(2)}–${Math.max(...zs).toFixed(2)}`;
    })
    .join('\n');
  const catalogue = Object.entries(FURNITURE)
    .filter(([, d]) => !d.custom)
    .map(([t, d]) => `${t} (${d.name}, ${d.w}×${d.d} m)`)
    .join('; ');
  const out = await askJson<{
    questions?: { text?: string; options?: string[] }[];
    items?: { label?: string; type?: string; x?: number; z?: number; rot?: number }[];
    customs?: Record<string, unknown>;
    notes?: string;
  }>(
    brain,
    `You are an architect reading a floor plan drawing for an interior planner. The image is the part of the drawing the client selected; walls, doors and windows have already been turned into the plan. Your job is everything else drawn there: stairs of any shape (straight, L, U, spiral), sanitary ware, kitchen fittings, built-in furniture, loose furniture, columns, planters, lifts, fireplaces.
Coordinates: the image is ${size.w} × ${size.h} px; plan metres are x = px × ${metresPerPixel.toFixed(5)} to the right and z = py × ${metresPerPixel.toFixed(5)} downwards from the image's top-left corner.
Rooms already found:
${roomList || '- none'}
Catalogue types: ${catalogue}.
For each symbol: use a catalogue type when one matches (rot 0/90/180/270; the front faces +z at rot 0, back against the wall above), else define the object under "customs" and use "custom:<id>". A staircase that rises to another floor gets "opensAbove": true.
${CUSTOM_FORMAT}
Ask questions only where the drawing is genuinely ambiguous and the answer changes what you build (is this circle a spiral stair or a round table? does this stair go up or down? how high is the floor above?) — at most 3, each with 2–4 likely answers, in Vietnamese if the drawing's text is Vietnamese, else English. When questions remain unanswered, reply {"questions": [...]} only.
Otherwise reply {"items": [{"label": what it is, "type", "x", "z", "rot"}], "customs"?: {...}, "notes": one sentence on anything you could not place}.`,
    answers.length
      ? `The client's answers:\n${answers.map((x) => `- ${x.q} → ${x.a}`).join('\n')}\nNow place everything; ask nothing more.`
      : 'Read the drawing.',
    [image],
  );
  if (out.questions?.length && !answers.length)
    return {
      questions: out.questions
        .filter((q) => typeof q.text === 'string')
        .slice(0, 3)
        .map((q, i) => ({
          id: `q${i}`,
          text: q.text!,
          options: q.options?.filter((o) => typeof o === 'string').slice(0, 4),
        })),
      found: [],
      notes: '',
    };
  const customTypes = adoptCustoms(p, out.customs);
  const found = (out.items ?? [])
    .map((i) => ({ ...i, type: i.type?.startsWith('custom:') ? (customTypes.get(i.type.slice(7)) ?? i.type) : i.type }))
    .map((i) => ({ ...i, x: Number(i.x), z: Number(i.z) }))
    .filter((i) => i.type && FURNITURE[i.type] && Number.isFinite(i.x) && Number.isFinite(i.z))
    .map((i) => ({
      label: String(i.label ?? FURNITURE[i.type!]!.name).slice(0, 60),
      custom: i.type!.startsWith('custom:'),
      item: {
        type: i.type!,
        x: i.x!,
        z: i.z!,
        rot: quarterTurn(i.rot),
      },
    }));
  return { questions: [], found, notes: typeof out.notes === 'string' ? out.notes : '' };
}

const HEX6 = /^#[0-9a-f]{6}$/i;
const LEGS: Legs[] = ['tapered', 'metal', 'plinth', 'turned', 'rattan'];
const hexes = (v: unknown, n: number, dflt: string[]) => {
  const out = Array.isArray(v) ? v.filter((c): c is string => typeof c === 'string' && HEX6.test(c)).slice(0, n) : [];
  return out.length ? out : dflt;
};
const text = (v: unknown, n: number, dflt: string) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : dflt);

/** A style from Claude made safe to use: known finishes and leg types, real colours, catalogue pieces only. */
function cleanStyle(raw: unknown, types: Map<string, string>): DesignStyle | null {
  const o = raw as Partial<DesignStyle> | null;
  if (!o || typeof o !== 'object') return null;
  const base = STYLES.modern!;
  const finishes: DesignStyle['finishes'] = {};
  for (const [room, f] of Object.entries(o.finishes ?? {}).slice(0, 12)) {
    const floor = f?.floor && FLOORS[f.floor] ? f.floor : undefined;
    const wall = f?.wall && WALLS[f.wall] ? f.wall : undefined;
    if (floor || wall)
      finishes[room] = { floor: floor ?? base.finishes['*']!.floor, wall: wall ?? base.finishes['*']!.wall };
  }
  finishes['*'] ??= base.finishes['*']!;
  const signature = (Array.isArray(o.signature) ? o.signature : [])
    .map((t) => (typeof t === 'string' && t.startsWith('custom:') ? (types.get(t.slice(7)) ?? t) : t))
    .filter((t): t is string => typeof t === 'string' && !!FURNITURE[t])
    .slice(0, 8);
  return {
    name: text(o.name, 40, 'From your photo'),
    vi: text(o.vi, 40, 'Theo ảnh mẫu'),
    blurb: text(o.blurb, 140, 'Read from your reference photo.'),
    wood: HEX6.test(o.wood ?? '') ? o.wood! : base.wood,
    metal: HEX6.test(o.metal ?? '') ? o.metal! : base.metal,
    legs: LEGS.includes(o.legs as Legs) ? o.legs! : base.legs,
    round: typeof o.round === 'number' && Number.isFinite(o.round) ? Math.min(1.6, Math.max(0.4, o.round)) : 0.8,
    fabric: hexes(o.fabric, 4, base.fabric),
    cases: hexes(o.cases, 3, base.cases),
    accent: hexes(o.accent, 2, base.accent),
    finishes,
    signature: signature.length ? signature : base.signature,
    brief: text(o.brief, 700, base.brief),
  };
}

/**
 * Reads a client's reference photo of an interior as a design style for their home: its materials, palette, how
 * the furniture stands, the finish of each kind of room and the pieces that make it read. Characteristic pieces the
 * catalogue lacks (a tree-stump stool, a drum coffee table, a steel plant wall) are modelled on the way.
 */
export async function styleFromPhoto(brain: Brain, photo: Blob, note: string, p: Plan) {
  const list = (o: Record<string, { name: string }>) =>
    Object.entries(o)
      .map(([k, f]) => `${k} (${f.name})`)
      .join(', ');
  const out = await askJson<{ style?: unknown; customs?: Record<string, unknown>; summary?: string }>(
    brain,
    `You are a senior interior designer. A client shows you a reference photo of an interior they like; you turn it into a design style for their own home in a 3D planner, the way you would brief your team: what makes the photo read, translated into the planner's materials and furniture.

Look at: the floor and wall materials; the timber tone; metalwork; how furniture stands (slim tapered legs, black metal frames, solid plinths, turned legs, rattan); how soft the shapes are; the upholstery, cabinetry and accent colours (sample real hex colours from the photo); the decor (plants, rugs, lighting); the mood.

The planner has these finishes. Floors: ${list(FLOORS)}. Walls: ${list(WALLS)}.
Leg types: tapered, metal, plinth, turned, rattan.
Catalogue pieces: ${Object.entries(FURNITURE)
      .filter(([, d]) => d.group !== 'Stairs' && !d.custom)
      .map(([t, d]) => `${t} (${d.name})`)
      .join(', ')}.
Pieces in the photo that make the style and that the catalogue lacks (a tree-stump side table, a drum coffee table, a steel shelving wall with plants, a leather sling chair…): define up to 4 of them under "customs" and name them in the signature as "custom:<id>".
${CUSTOM_FORMAT}

Reply {"style": {"name": English name of the style (e.g. "Industrial loft"), "vi": Vietnamese name, "blurb": one line, "wood": hex, "metal": hex, "legs": one leg type, "round": 0.4 crisp … 1.6 pillowy, "fabric": [2–4 hex, main upholstery first], "cases": [1–3 hex], "accent": [1–2 hex], "finishes": {"*": {"floor", "wall"}, "Bedroom": {...}, "Bathroom": {...}, "Kitchen": {...}, "Balcony": {...}} using the finish keys above, "signature": [4–8 piece types], "brief": what a designer furnishing a room in this style must do and avoid, in 2–4 sentences}, "customs"?: {"<id>": <definition>}, "summary": one or two sentences to the client, in Vietnamese, on what you took from the photo}.`,
    note ? `What the client likes about it: ${note}` : 'Read the photo.',
    [photo],
  );
  const types = adoptCustoms(p, out.customs);
  const style = cleanStyle(out.style, types);
  if (!style) throw new Error('Claude could not read a style from that photo. Try another one.');
  return { style, summary: typeof out.summary === 'string' ? out.summary : '' };
}

/* ---------- Reading a whole drawing sheet (Floorwise) ---------- */

/** One floor plan Claude found on the sheet. */
export interface SheetFloor {
  /** A candidate view the app outlined (P1, P2…) or Claude's own box, in sheet-image pixels. */
  view?: number;
  box?: [number, number, number, number];
  name: string;
  /** Floor-to-floor height in metres, from the section when the sheet has one. */
  height?: number;
}

/** Which end of the floor plans (as drawn on the sheet) faces the street. */
export type FrontSide = 'left' | 'right' | 'top' | 'bottom';

export interface SheetReading {
  floors: SheetFloor[];
  /** The street elevation on the sheet (its box in sheet-image pixels) and the end of the plans it shows. */
  facade?: { box: [number, number, number, number]; front: FrontSide };
  /** The architect's reading for the client: project, plot, floors, strengths, issues (markdown, in Vietnamese). */
  report: string;
}

/**
 * Claude reads a whole drawing sheet as an architect would: which drawings are floor plans and of which floor (bottom
 * up), each floor's height from the section, and a short professional reading of the design. The image shows the
 * sheet with the views the app found outlined and numbered; Claude picks among them or draws its own box.
 */
export async function analyseSheet(
  brain: Brain,
  image: Blob,
  size: { w: number; h: number },
  views: { box: [number, number, number, number]; name: string }[],
): Promise<SheetReading> {
  const out = await askJson<{
    floors?: { view?: string | number; box?: number[]; name?: string; height?: number | string }[];
    report?: string;
    facade?: { box?: number[]; front?: string };
  }>(
    brain,
    `You are a senior Vietnamese architect reading a drawing sheet (one page of a set: floor plans, roof, sections, elevations, foundations, details, a site plan, a title block) so a 3D model of the house can be built from it.
The image is ${size.w} × ${size.h} px. The app outlined the drawings it found in red and numbered them:
${views.map((v, i) => `- P${i + 1}: "${v.name}" at [${v.box.map((n) => Math.round(n)).join(', ')}] (x0, y0, x1, y1 px)`).join('\n') || '- none'}
1. List every FLOOR PLAN of the building (ground floor, mezzanine/lửng, upper floors; not the roof plan, foundation, site plan, sections, elevations or details), from the lowest floor up. For each, give the outlined view it is ("view": "P3"), or, if the app missed it or outlined it wrongly, your own box around the whole plan with its dimension lines ("box": [x0, y0, x1, y1] px). Name it as the drawing does (e.g. "Tầng 1", "Lửng", "Tầng 2"). Give its floor-to-floor height in metres from the section or level marks when the sheet shows them (e.g. +0.200 to +3.000 → 2.8).
2. Write "report": a professional reading for the client in Vietnamese markdown, short: project and plot (address, size, building footprint, floors, total height), what each floor holds (rooms, stairs, voids, balconies), interior design drawn on the plans (furniture, kitchen, sanitary ware, special doors such as curved sliding doors or folding gates), strengths, and issues to check (heights, stairs, setbacks, missing drawings or data). Only what the sheet shows; say when something is unclear.
3. If the sheet has an elevation of the street front (MẶT ĐỨNG, mặt tiền, mặt đứng chính, front elevation), give "facade": its box around the elevation drawing itself (with its level marks, not the title) and "front": which end of the FLOOR PLANS, as they are drawn on this image, faces the street that elevation shows ("left", "right", "top" or "bottom"); tell it from the entrance, the gate, the street name or the site plan.
Reply {"floors": [{"view"?: "P1", "box"?: [x0, y0, x1, y1], "name": string, "height"?: number}], "report": string, "facade"?: {"box": [x0, y0, x1, y1], "front": "left" | "right" | "top" | "bottom"}}.`,
    'Read the sheet.',
    [image],
  );
  const floors: SheetFloor[] = [];
  for (const f of out.floors ?? []) {
    const view = typeof f.view === 'string' ? Number(f.view.replace(/\D/g, '')) - 1 : Number(f.view) - 1;
    const box = Array.isArray(f.box) && f.box.length === 4 && f.box.every((n) => Number.isFinite(Number(n)));
    const height = Number(f.height);
    floors.push({
      ...(Number.isInteger(view) && view >= 0 && view < views.length ? { view } : {}),
      ...(box ? { box: f.box!.map(Number) as [number, number, number, number] } : {}),
      name: text(f.name, 30, `Floor ${floors.length + 1}`),
      ...(Number.isFinite(height) && height >= 2 && height <= 9 ? { height } : {}),
    });
  }
  const fb = out.facade?.box;
  const front = out.facade?.front;
  const facade =
    Array.isArray(fb) &&
    fb.length === 4 &&
    fb.every((n) => Number.isFinite(Number(n))) &&
    (front === 'left' || front === 'right' || front === 'top' || front === 'bottom')
      ? { box: fb.map(Number) as [number, number, number, number], front: front as FrontSide }
      : undefined;
  return {
    floors: floors.filter((f) => f.view !== undefined || f.box),
    report: text(out.report, 6000, ''),
    ...(facade ? { facade } : {}),
  };
}

/** An opening in the street facade, as the elevation draws it: across the facade from its left edge seen from the
 * street, and up from its floor's level, in metres. */
export interface FacadeOpening {
  from: number;
  to: number;
  sill: number;
  head: number;
  kind: 'door' | 'glass' | 'window';
  shape?: 'round' | 'arch';
}

export interface ElevationReading {
  /** The facade's width in metres, as the elevation dimensions it. */
  width?: number;
  /** Openings by floor, in the order of the floors given (lowest first). */
  floors: FacadeOpening[][];
}

/**
 * Claude reads the street elevation: every window, door, glazed front, round window and arch, floor by floor, with
 * its position across the facade and its sill and head heights. The floor plans hold where the facade walls are; the
 * elevation holds what the facade looks like.
 */
export async function readElevation(
  brain: Brain,
  image: Blob,
  size: { w: number; h: number },
  floors: { name: string; height?: number }[],
): Promise<ElevationReading> {
  const out = await askJson<{
    width?: number | string;
    floors?: { name?: string; openings?: Record<string, unknown>[] }[];
  }>(
    brain,
    `You are a senior Vietnamese architect reading the street elevation (mặt đứng) of a house so its facade can be built in 3D. The image is ${size.w} × ${size.h} px.
The floors, from the ground up, with their floor-to-floor heights from the section:
${floors.map((f, i) => `${i + 1}. ${f.name}${f.height ? ` (${f.height} m)` : ''}`).join('\n')}
Use the dimension figures and level marks drawn on the elevation for scale. Give "width": the facade's width in metres. Then for each floor above, in that order, every opening in that floor's facade: "from" and "to" in metres across the facade measured from its LEFT edge as drawn; "sill" and "head" in metres above that floor's finished level (a shopfront or a glazed door starts at 0); "kind": "door" (solid leaf), "glass" (glazed door, sliding glass, shopfront glazed to the floor) or "window"; "shape": "round" for a circular window, "arch" for an arched top, else leave it out. A wide glazed front split by mullions is one opening. Leave out railings, planters, decorative panels and the roof.
Reply {"width": number, "floors": [{"name": string, "openings": [{"from": number, "to": number, "sill": number, "head": number, "kind": "door" | "glass" | "window", "shape"?: "round" | "arch"}]}]}.`,
    'Read the elevation.',
    [image],
  );
  const num = (v: unknown) => Number(v);
  const width = num(out.width);
  return {
    ...(Number.isFinite(width) && width > 1 && width < 60 ? { width } : {}),
    floors: floors.map((_, i) =>
      (out.floors?.[i]?.openings ?? []).flatMap((o): FacadeOpening[] => {
        const [from, to, sill, head] = [num(o.from), num(o.to), num(o.sill), num(o.head)];
        if (![from, to, sill, head].every(Number.isFinite) || to - from < 0.2 || head - sill < 0.2) return [];
        const kind = o.kind === 'door' || o.kind === 'glass' ? o.kind : 'window';
        const shape = o.shape === 'round' || o.shape === 'arch' ? o.shape : undefined;
        return [{ from, to, sill: Math.max(0, sill), head, kind, ...(shape ? { shape } : {}) }];
      }),
    ),
  };
}

/** What Claude changes on one floor the app built: walls, openings, room names, and the interior drawn on it. */
export interface FloorReview {
  /** Indexes (W1 → 0) of detected walls that are not walls. */
  dropWalls: number[];
  /** Walls the app missed, as centre lines in image pixels, with their thickness in metres. */
  addWalls: { from: [number, number]; to: [number, number]; thick: number }[];
  openings: {
    at: [number, number];
    kind: 'door' | 'double' | 'sliding' | 'folding' | 'window';
    width: number;
    curved?: boolean;
    shape?: 'round' | 'arch';
  }[];
  /** Names by room index (R1 → 0). */
  rooms: { index: number; name: string }[];
  found: DrawingReading['found'];
  notes: string;
}

/**
 * Claude reviews one floor the app built: the image is the floor's drawing with the detected walls in red (W1, W2…)
 * and the rooms found in blue (R1, R2…). The geometry stays the app's: Claude says which walls to drop, where
 * missing ones run (snapped to the plan afterwards), what each opening really is, what each room is called, and
 * every piece of the interior drawn there (library and built-in pieces, or new objects it models).
 */
export async function reviewFloor(
  brain: Brain,
  image: Blob,
  metresPerPixel: number,
  size: { w: number; h: number },
  p: Plan,
  walls: number,
  rooms: number,
): Promise<FloorReview> {
  const catalogue = Object.entries(FURNITURE)
    .filter(([, d]) => !d.custom)
    .map(([t, d]) => `${t} (${d.name}, ${d.w}×${d.d}×${d.h} m)`)
    .join('; ');
  const mpp = metresPerPixel.toFixed(5);
  const out = await askJson<{
    dropWalls?: (string | number)[];
    addWalls?: { from?: number[]; to?: number[]; thick?: number }[];
    openings?: { at?: number[]; kind?: string; width?: number; curved?: boolean; shape?: string }[];
    rooms?: { id?: string | number; name?: string }[];
    items?: { label?: string; type?: string; x?: number; z?: number; rot?: number | string }[];
    customs?: Record<string, unknown>;
    notes?: string;
  }>(
    brain,
    `You are a senior architect checking the 3D model an app built from one floor plan drawing, so that what the drawing shows is what the model has.
The image (${size.w} × ${size.h} px, ${mpp} m per px) is the drawing. Drawn over it in red are the ${walls} walls the app detected, numbered W1…W${walls} at their middles, and in blue the ${rooms} closed rooms it found, R1…R${rooms}.
Check it against the drawing:
- "dropWalls": walls that are not walls of the building (furniture, kitchen units, stair treads, dimension or hatch lines, landscape), by number.
- "addWalls": walls (and railings of balconies) the drawing has that no red line covers: their centre line from one end to the other in image px, ending where they meet the walls they join; "thick" in metres. A curved wall: a run of short straight pieces along it.
- "openings": every door and window that matters, at the middle of its opening in px, with "kind" "door" | "double" | "sliding" | "folding" | "window", its clear width in metres, "curved": true for one in a curved wall (a curved sliding door), and "shape": "round" or "arch" for a round window or an arched door or window (as the plan or the elevation shows it).
- "rooms": the name of each R room as written on the drawing (Vietnamese as written, e.g. "Phòng khách", "WC", "Bếp + ăn", "Chỗ để xe", "Sân sau"), else what it clearly is.
- "items": everything of the interior drawn on the plan: furniture, kitchen units, sanitary ware, stairs of any shape, voids (thông tầng), planters. Positions in plan metres from the image's top-left: x = px × ${mpp}, z = py × ${mpp}; rot 0/90/180/270 (front faces +z at 0, back against the wall above). Use a catalogue type when one matches its kind and size (prefer the "ph:" models for sofas, armchairs, tables, chairs, cabinets: they are real scanned pieces); otherwise model it under "customs" and use "custom:<id>" (a spiral stair, a curved WC partition, an L kitchen of the drawn length). Stairs and lifts rising to the floor above get "opensAbove": true.
Catalogue types: ${catalogue}.
${CUSTOM_FORMAT}
Do not repeat red walls that are right; do not invent what the drawing does not show. Reply {"dropWalls": ["W3"], "addWalls": [{"from": [x, y], "to": [x, y], "thick": 0.1}], "openings": [{"at": [x, y], "kind": "door", "width": 0.8}], "rooms": [{"id": "R1", "name": string}], "items": [{"label": string, "type": string, "x": number, "z": number, "rot": 0}], "customs"?: {...}, "notes": one or two sentences in Vietnamese on what you could not read}.`,
    'Check this floor.',
    [image],
  );
  const num = (v: unknown) => Number(v);
  const pt = (a: unknown): [number, number] | null =>
    Array.isArray(a) && a.length === 2 && a.every((n) => Number.isFinite(num(n))) ? [num(a[0]), num(a[1])] : null;
  const idx = (v: unknown, n: number) => {
    const i = (typeof v === 'string' ? Number(v.replace(/\D/g, '')) : Number(v)) - 1;
    return Number.isInteger(i) && i >= 0 && i < n ? i : -1;
  };
  const kinds = ['door', 'double', 'sliding', 'folding', 'window'] as const;
  const customTypes = adoptCustoms(p, out.customs);
  const found = (out.items ?? [])
    .map((i) => ({
      ...i,
      x: Number(i.x),
      z: Number(i.z),
      type: i.type?.startsWith('custom:') ? (customTypes.get(i.type.slice(7)) ?? i.type) : i.type,
    }))
    .filter((i) => i.type && FURNITURE[i.type] && Number.isFinite(i.x) && Number.isFinite(i.z))
    .map((i) => ({
      label: String(i.label ?? FURNITURE[i.type!]!.name).slice(0, 60),
      custom: i.type!.startsWith('custom:'),
      item: { type: i.type!, x: i.x, z: i.z, rot: quarterTurn(i.rot) },
    }));
  return {
    dropWalls: (out.dropWalls ?? []).map((v) => idx(v, walls)).filter((i) => i >= 0),
    addWalls: (out.addWalls ?? []).flatMap((w) => {
      const a = pt(w.from);
      const b = pt(w.to);
      const t = num(w.thick);
      return a && b ? [{ from: a, to: b, thick: Number.isFinite(t) ? Math.min(0.5, Math.max(0.05, t)) : 0.1 }] : [];
    }),
    openings: (out.openings ?? []).flatMap((o) => {
      const at = pt(o.at);
      const kind = kinds.find((k) => k === o.kind);
      const width = num(o.width);
      return at && kind
        ? [
            {
              at,
              kind,
              width: Number.isFinite(width) ? Math.min(6, Math.max(0.4, width)) : 0.8,
              curved: !!o.curved,
              ...(o.shape === 'round' || o.shape === 'arch' ? { shape: o.shape } : {}),
            },
          ]
        : [];
    }),
    rooms: (out.rooms ?? []).flatMap((r) => {
      const index = idx(r.id, rooms);
      return index >= 0 && typeof r.name === 'string' && r.name.trim()
        ? [{ index, name: r.name.trim().slice(0, 40) }]
        : [];
    }),
    found,
    notes: text(out.notes, 400, ''),
  };
}
