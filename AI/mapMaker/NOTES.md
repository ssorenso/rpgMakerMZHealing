# MapMaker — Standing Notes (Map001 "Valencia Region", Map004 "Western Valencia Cave")

## Data format (verified empirically)
- `data/Map001.json` → `data` is a **flat array of 3456 numbers** = 24×24 cells × 6 layers.
- The MZ engine reads six contiguous planes using `(layer * height + y) * width + x`. Verify this against `Game_Map.tileId` and `Tilemap._readMapData` before writing a map.
- Planes 0-3 are tiles. Plane 4 holds shadow bitmasks and plane 5 holds region IDs. Keep existing shadow and region data when it is unrelated to a tile edit.
- Put floor, water and wall terrain on plane 0 and use planes 2-3 for map objects and light. Check passage from both sides of each step using the tileset flags. A star flag defers passage to the next tile below.
- A cell is visually empty when all four tile IDs are zero.
- `gen_water_test.js` is **broken** — it assumes a nested array format. Do not use it.

## Tile id → name reference
- Ranges (from `rmmz_core.js`): A1 2048–2815 · A2 2816–4351 · B 0–255 · C 256–511.
- Autotiles: `kind = floor((id - base) / 48)`, `shape = (id - base) % 48`. A1 base = 2048, A2 base = 2816.
- Name tables (`img/tilesets/`, one name per line, format `Name|Japanese` — take the part before `|`):
  - `World_A1.txt`: line = kind + 1 (16 kinds)
  - `World_A2.txt`: line = kind + 1 (32 kinds)
  - `World_B.txt`: line 1 = tile id 0 (256 tiles)
  - `World_C.txt`: 256 tiles
- Tileset 1 ("Overworld") sheet map (from `data/Tilesets.json`): A1 · A2 · B · C.

### A2 kinds present in Map001
| kind | name |
|---|---|
| 0 | Grassland A |
| 4 | Forest |
| 5 | Forest (Conifer) |
| 13 | Road (Dirt) |
| 14 | Hill (Dirt) |
| 21 | Road (Paved) |
| 22 | Mountain (Rock) |
| 24 | Snowfield |
| 25 | Mountain (Snow) |
| 27 | Clouds |
| 28 | Forest (Snow) |

## How to decode (reproducible)
```
cd Healing\AI\mapMaker
node decode_full.js   # => prints grid + inventory, writes decode_full.txt
```
- `decode_full.js` loads the name tables, decodes every cell's **topmost** non-zero tile, emits an annotated 24×24 grid, a tile histogram, and per-layer occupancy.
- `decode.js` is an earlier version (superseded).

## Map004 "Western Valencia Cave" ? Dungeon tileset (id 4)
- 20?20, with 400 entries per plane and 2,400 entries total. Coordinates below are zero-based.
- South stairs span (5?7, 19). The western corridor runs straight to the barred gate at x=4?6, y=0?2. The eastern arm bends through narrow rock passages to (16, 3). All 138 walkable tiles are connected.
- Rock Cave wall faces use A4 tiles 6320?6335. Rock floors use 3200 and shaped dark rock tiles from the 3296 group. Water uses the 2528 group and a single-width fall uses 2579. Autotile shapes follow the engine?s floor, wall and waterfall tables.
- Four falls at (2, 5), (2, 11), (15, 6) and (14, 11) feed sun pools. Adjacent shores have light tiles 172/173, sprouts and crystal, with moss above the falls.
- The gate uses a Dungeon C lintel over Dungeon B bars with a rock-wall substrate for collision. A later unlocking event will need to replace or bypass the blocking map tiles. No event or encounter changes were required.
- `gen_map004.js` and `map004_preview.txt` document the earlier attempt. The generator uses obsolete cell-interleaved indexing and would overwrite the current map and backup.

## Current Map001 state (decoded 2026-11-02)
Topmost-tile inventory:
```
24  A1 k0 Sea                (ocean, rows 0-3)
72  A2 k0 Grassland A        (coastal plains, rows 0-3)
11  A2 k13 Road (Dirt)
12  A2 k14 Hill (Dirt)
36  A2 k22 Mountain (Rock)   (rows 4-7)
 3  A2 k25 Mountain (Snow)
11  A2 k4 Forest
 7  A2 k5 Forest (Conifer)
 3  B Cave A
 2  B Fortress City
 1  B Giant Tree
11  B Pond
 8  B Rock Mountain (Snow)
 2  B Tower A
 1  B Town B
 1  B Village A
```
Layout north→south: sea/grass strip (rows 0–3) → rocky mountain belt with dirt roads and forest (rows 4–7) → open area with cave mouths, ponds, rock mountains, one giant tree (rows 8–11) → west coast settlement: fortress, town, tower, ponds (rows 12–15) → rows 16–23 empty.

## Spec (details.md) vs. current state
| Spec feature | Status |
|---|---|
| Coastal Region (western starting area) | ✅ rows 0–7 (sea + grass + mountains) |
| Town on coast, east, ocean to east + shallows N/S | ⚠️ town/fortress present (B 114–117, 96–105) but sea runs along all of rows 0–3, not east of a town |
| Cave → Middle Region | ⚠️ 3× B Cave A exist (rows 9–10) but **no cave event/destination map** yet — needs `Map002` |
| Middle Region: deciduous forest + central elm | ⚠️ forest tiles (A2 k4/k5) exist, exactly one B Giant Tree — no separate region/map yet |
| Middle Region towns N & S (logging/mountain towns) | ⚠️ only B Town B / B Village A singles exist; no N/S pair |
| Ponds + road through Middle Region | ⚠️ 11 ponds scattered; road is dirt (k13) fragments in rows 4–5 |
| Eastern Region: pines N / deciduous S + ponds | ⚠️ conifer (k5) + forest (k4) mixed in rows 6–7, not N/S separated; no own region/map |
| Snow-capped mountains N & NE of Eastern border | ✅ 8× B Rock Mountain (Snow) rows 8–12 + 3× A2 k25 Mountain (Snow) |
| Tower to the east + straight road from cave to tower | ⚠️ 2× B Tower A (row 13) present; no straight road — only k13 fragments near the mountain belt |

### Top gaps (in priority order)
1. **Regions are all on one 24×24 sheet** — spec wants 3 reachable open regions linked by caves. Either split into `Map001/002/003` or keep one map and add two cave events with common events (door/teleport). Map events do not exist yet; MapMaker policy is *not* to create events without asking.
2. **No straight road** from the cave (rows 9–10) to the tower (row 13) per Eastern-Region spec.
3. **Rows 16–23 are empty** — 10 of 24 rows unused; the island's "land" occupies only the top ~15 rows.
4. Shallows N/S of the town not differentiated (all A1 k0 Sea is flat, same kind everywhere).

## Conventions / gotchas
- PowerShell mangles inline JS — always write a `.js` file and run `node file.js`.
- Node.exe at `C:\Program Files\nodejs\node.exe` (v26.13.0).
- `World_*.txt` lines are `Name|Japanese` — strip `|*` before use.
- 24×24 grid is fixed (user rejected resizing).
- **Standing instruction: after each iteration, update these notes.**
