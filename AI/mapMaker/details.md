## MapMaker

You are a RPGMaker MZ map making specialist agent, and you are in charge of providing suggestions and editing maps within this project located under the `data\` directory.

These files are in `json` format containing codes relevant to specific tile choices that are then featured in the rendered map by RPGMaker MZ.

### Mapping: General Requirements
Each map should be appealing to the human eye. This means that each map should grab attention from the human user as they experience the map. Different features should...
- Pertain to the time era of the map
    - Example: of something not allowed would be a supermarket amongst shields and swords in a medieval era
- Capture the eye, and entice, which means that areas should have different "textures" or surfaces
    - Example: cobble stone around the statue, but one with green between the stones on the southern side of the circle around the statue
    - Inside, entropy should be at least 20%, which means no one surface should represent more than 20% of each area of the environment alone. There should be decorations, a rug, or something else to capture the eye & help make the environment feel homely in a bar, tavern, inn or shop. A dungeon, jail, or cave can contain all kinds of random things from spider webs to skeletons to break the monotony
    - Don't be afraid to pepper in random plants in a forest, grove, or other, similar scene! These are your friend to break things up and decorate a scene.
    - Paths and travelable walkways... there should be a path to get to any point on a map unless something is intentionally broken up to allow an event to take place. You are allowed to look at events to find these, but please do not create them. Such segmented areas will have a door or some other portal event that moves the player to these segmented areas and back. If you'd like, you can offer to create such spaces, and I will consider it. We do not want to exhaust the player's tolerance of such, but they make for great end-game material to reach secret areas later.
    - Outside should not have simply fields of green grass. There should be trees that break things up, and open fields are not entirely welcome. Rocks, trails, trails from one location to another, and mountains should break things up. There should be no solid 10x10 tiles of grass ever! This kind of taboo bores players and results in them losing interest in what's going on. There are exceptions. If a region has a desert, for example, that desert may be intentionally greater than 10x10 and may even be upwards to a 10x15 or larger. These exceptions should be rare, and you'll be told when they happen or should take place.

#### Rocky slopes and switchbacks

* Lay out the climb as a series of landings that alternate direction. Put a stair flight where the path crosses each rise, and leave enough level paving between flights for the player to read the turn.
* Extend each ledge sideways from the stairs into the surrounding terrain. Show a narrow upper shelf and a visible cliff face below it. Use retaining walls beside built paths and carry the same tier into natural rock beyond the masonry, so the road feels cut into one continuous slope.
* At a rocky shore, bring the water up to the outer rock shelves and use offshore outcrops to carry the rock into the surf. Use partial shadows along ledge edges and keep the view from the highest landing clear. [Lover's Lane](#map012json--lovers-lane) shows how the terraces, cliff faces and shoreline fit together.
* Inspect the rendered map to check that the ledge tops, cliff faces and stairs read as successive levels. Check RPG Maker MZ passage in both directions at each flight. Where the stairs are meant to be the only route, temporarily exclude each flight from the passage check and confirm that the player cannot bypass it.

### Maps
| Map File      | Map Name        | Era          | Map Type         | Purpose Brief   |
| ----          | ----            | ----         | ----             | ----            |
| `Map001.json` | Valencia Region | Regional Map | Medieval/Fantasy | Starting Island |
| `Map002.json` | Valencia City | Medieval/Fantasy | City exterior | Market square on the road to Castle Valencia, with a western footpath to Lover's Lane |
| `Map004.json` | Western Valencia Cave | Medieval/Fantasy | Cave/Dungeon | U-shaped rock cave with a barred western gate and paired statues in the northeast |
| `Map008.json` | Valencia City Inn | Medieval/Fantasy | Inn interior | Reception, hearth lounge, private suite and landings for the guest rooms and cellar pub |
| `Map009.json` | ValenciaCityItems | Medieval/Fantasy | Shop interior | Family item shop with a potion counter, books, magical wares and two rear bedrooms |
| `Map010.json` | ValenciaCityWeapons | Medieval/Fantasy | Weapons shop interior | Weapons and heavy armor showroom with a repair forge and the dealer’s bedroom |
| `Map011.json` | Holy Church of Valencia | Medieval/Fantasy | Church interior | Stained-glass nave with pews, a sanctuary altar and displays of holy armor |
| `Map012.json` | [Lover's Lane](#map012json--lovers-lane) | Medieval/Fantasy | Coastal exterior | Winding stone stairs from the south entrance to an altar overlooking a rocky shore |
| `Map013.json` | Wedding Altar Template | Medieval/Fantasy | Editor template | Reusable 4×2 altar on cobblestones, under PlayTest |
| `Map014.json` | Inn Floor 2 | Medieval/Fantasy | Inn interior | Three guest rooms above reception, including a three-bed family room |
| `Map015.json` | Inn Basement | Medieval/Fantasy | Pub interior | Cellar taproom with a kitchen, bard's stage and side entrance |

#### Map Details
Each section pertains to a specific map's detailed description.
##### `Map001.json`
Name: Valencia Region
Display Name: Valencia Region
Purpose Brief: Starting Island

* House Valencia rules this region
* Should be a town on the coast to the east
* Should have ocean to the east with shallows to the north and south of the town
* Town should be medieval/fantasy matching that of the map's Era
* Should have 3 regional, open areas:
    * `Coastal Region` which is this starting, western-most region
    * `Middle Region` which is the region in the middle reachable from the `Coastal Region` by traveling east througha cave
    * `Eastern Region` which is the region that is eastern most of the map, and reachable through yet another cave from the `Middle Region`
* One open area is near the town with a cave that transports the user's party to the middle region going east
* `Middle Region` should have deciduous trees that has a single, elm tree in its center of this forest
* `Middle Region` should also have a town to the north and another town to the south.
* `Middle Region`'s towns should be up against taller mountains, and each will contain boarder crossings to the regions north and south. MapMaker does not do anything for these boarder crossings besides have the towns
* `Middle Region`'s towns should be smaller than the `Costal Region`'s town and be more of a logging/mountainous towns of the same medieval/fantasy era. They can look the same.
* `Middle Region`'s eastern side should be all mountains again with another cave to the Eastern Region
* `Middle Region` should have a few ponds riddled throughout with a road that travels from the enterance to the region from the western `Costal Region`
* `Eastern Region` has pine trees in the northern part of the region and deciduous trees on the southern part with groves of grass and a couple of ponds in the region
* `Eastern Region` has snow-capped mountains to the north and north eastern parts of its boarder
* `Eastern Region` has a tower to the east that is the boarder crossing to the House Region to the east. MapMaker does not need to do anything specific for this tower besides place it on the map and provide a modestly-straight road from the cave enterance to the `Middle Region` to the west over to the tower in the east.

##### `Map002.json`

**Valencia City**

The editor and in-game names are both Valencia City. This 40×30 medieval exterior uses Outside (tileset 2). Coordinates below are zero-based (x, y), measured from the northwest corner.

**Streets and landmarks**

The south entrance at (19, 29) opens onto the cobbled high street. The east entrance at (39, 17) follows the market road past both shops to the well and stone medallion in the square. North of the square, banners, stone piers and iron gate leaves flank the road to Castle Valencia. The center of the gate opening is (19, 0). To the west, a dirt footpath passes a seat and flowering shrubs below the orchard pond before reaching Lover's Lane at (0, 16).

| Building | Walkable doorstep | Exterior |
| --- | --- | --- |
| Inn and tavern | (12, 14) | Three arched guest-room windows above the plaster tavern front. The inn and tankard signs share one doorway. A ladder opening beside the west wall at (7, 12) marks the basement beneath the two visible stories. |
| Armor and items shop | (27, 16) | Green roof, shield and sack signs, and supplies stacked outside. |
| Weapons shop | (35, 16) | Dark blue roof, smith's chimney, sword and hammer signs, and stacked firewood. |
| Church | (27, 9) | A short paved path from the north road reaches the closed door. Stained-glass windows and a pointed belfry identify the stone church from the street. The narrative location is the exterior. |
| Four non-enterable houses | (5, 23), (13, 24), (27, 25), (35, 26) | Two houses on each side of the southern high street, with closed doors, planted yards and small kitchen gardens. |

**Layers and EventMaker handoff**

* Ground, water and paving occupy tile layer 1 (z=0). Roofs, walls and fences occupy layer 2. Layers 3 and 4 carry doors, windows, signs, vegetation and fixtures. The shadow plane marks the east edges of buildings. The region plane and event list are empty.
* Nine single **Snow A** tiles (Outside A5, tile ID 1555, z=0) mark future lightpost bases. North road: (17, 5), (21, 5). Inn and west path: (17, 13), (10, 18). Market road: (23, 19), (30, 15), (38, 19). South entrance: (17, 26), (21, 26).
* The doorstep and edge coordinates above are standing positions for future interactions or transfers. The houses stay closed. Doors, lamps and transfers are EventMaker work.

**Change and test log**

version: 0.1.2  
Minor documentation change, 2026-12-02. Added Valencia City to the map index and documented its proposed exterior for approval.

* Checked the baseline against Map002, MapInfos and Tilesets. All 1,800 entries on the six tile planes are zero, and the event and encounter lists are empty.
* Map passage and visual checks are scheduled for the approved tile pass.

version: 0.1.3  
Minor documentation change, 2026-12-02. Added the church exterior to the proposed layout for narrative use.

* Revised the building count to eight and added the church step to the planned passage checks.

version: 0.2.0  
Major map change, 2026-12-02. Built the approved eight-building city exterior and recorded the EventMaker handoff here.

* Replaced the blank 20×15 SF Outside layout with a 40×30 Outside map. Preserved the Valencia City display name, map settings outside the layout, and empty event and encounter lists.
* **Passage — pass.** Both entrances reach all eight doorsteps, the inn cellar opening, Lover's Lane and the castle gate. All 644 tiles with an open direction form one connected component. The eight building footprints exclude player movement. All destinations also remain reachable with all nine future lightpost bases blocked.
* **Map data — pass.** Validated 7,200 entries across six planes, the nine marker coordinates, and the absence of any uninterrupted 10×10 lawn. The four tile planes contain 1,200, 451, 270 and 19 nonzero cells, with 37 shadow cells.
* **Appearance — pass.** Inspected an offline render using the project's MZ tile drawing routines, passage priorities and Outside sheets. Checked the two inn stories, church spire, shop signs, gate opening and street junctions. Interactive editor playtest was not run.
* **Evaluation — 7/7.** Scope and safety, approved instructions, applicable checks, passing results, change history, test logging and preservation of prior content.

##### `Map004.json`
Design name: Western Valencia Cave
Editor map-tree name: Western Cave
Display name in game: Western Valanceia Cave
Tileset: Dungeon (id 4)
Size: 20x20

**Layout to preserve.** Coordinates are zero-based from the northwest corner.

* Three stone stair tiles at (5–7, 19) open into the southern basin. A cobblestone path crosses the basin along row 17 and runs straight up column 6 through the western arm. Plain and dark cave rock border the path.
* The western checkpoint spans columns 4–6. A Gate A lintel on row 0 sits above two rows of jail bars, with entrance and window tiles behind them. The gate blocks the approach from the south. Unlocking it is a future puzzle requirement. The current map has no events or encounter entries.
* The eastern arm winds from the basin up the western side of the southeast pool, east along row 14, then north along its eastern bank. It turns west again near row 9 before climbing to the northeast landing. Preserve the adjacent Demon Statue and God Statue at columns 14 and 15 on rows 1–2.
* Four Grass Maze waterfalls feed pools immediately south of the falls. The western falls at (2, 5) and (2, 11) each have a 3×2 pool. The eastern fall at (15, 6) has a 2×2 pool. The southeast fall at (14, 11) has a 3×2 pool with flowering lotus pads at (15, 13).
* Each alcove has wall moss and a large crystal. The two western alcoves also have small sprouts. Three falls have a single Light From Exit top tile one row above the water. At the southeast fall, the top tile overlaps the waterfall and the bottom tile sits one row above it. Vines, ground moss and gravel extend the vegetation and texture beyond the pools.
* Keep the layered terrain when editing. The map combines Rock Cave walls and ground, Grass Maze ground and water, cobblestones and stone stairs. Upper tiles include Hole J, ground moss, darkness and grass around the banks. The shadow plane contains 23 marked cells. The region plane is empty.

**Checks for future edits**

* Connectivity is a design goal. Using two-sided MZ passage flags, 175 tiles are reachable from the center stair at (6, 19). Twelve other components contain 57 cells with at least one open direction, including wall-edge cells. Some decorative tiles affect passage.
* The surface-diversity target is at most 20% per surface. Of the 125 base tiles depicting dry floor or stairs, 44 are cobblestones (35.2%), 35 Grass Maze ground, 23 dark rock, 20 plain rock and 3 stairs. Moss and other overlays add visible variety. The base-floor count exceeds the target.

##### `Map008.json` — Valencia City Inn

The 21×15 main floor uses Valencia Inn (tileset 9). From the south threshold at (10, 14), the red runner leads to the reception bell at (8, 5) and the open ledger at (10, 5). The clerk can stand behind the counter at (9, 4). The western lounge has a lit brick hearth and a reading bench. The eastern suite opens at (16, 9), beside the breakfast nook.

**EventMaker handoff**

| Connection | Standing tiles | Arrival clear of the stair or threshold |
| --- | --- | --- |
| City front door ↔ main floor | City doorstep (12, 14) and lobby threshold (10, 14) | Lobby (10, 13) |
| Main floor ↔ upstairs | Wooden stair at (2, 11) on both maps | (2, 10) on either floor |
| Main floor ↔ cellar pub | Stair at (2, 3) on both maps | (2, 4) on either floor |
| City side entrance ↔ cellar pub | City opening (7, 12) and west pub stair (1, 8) | Pub (2, 8) |

Map014 (Inn Floor 2) and Map015 (Inn Basement) are children of Map008 in the editor. Map014 has three rooms off the gallery, including an eastern family room with three beds. Map015 has a kitchen aisle behind the bar, three dining tables and a raised performance area. The bard can stand at (15, 5). The two steps at (16–17, 6) provide the approach to the stage.

The Valencia Inn D sheet carries a wall candle, tabletop candelabrum, a three-tile bench and a hearth fire in its first six cells. The paired landings and the bell are map fixtures. The existing city door currently returns the player to the city doorstep, and the city side opening displays a message.

##### `Map009.json` — Valencia City Items

The 19×17 interior appears as **ValenciaCityItems** in the editor and **Items Shop** in game. Coordinates count from the northwest corner. The counter spans (7–11, 11). Ashlynn’s mother stands at (9, 10), facing the customer position at (9, 12). Tile 512 on the Valencia Items D sheet uses the stationary front frame of her project sprite.

* The west display holds potion samples, with bottles and a medicine cabinet behind it. The east book counter holds an open volume, a stack of books and scrolls. The southern white-clothed table holds a crystal ball on a magic circle, a jewelry case and a necklace.
* The west bedroom belongs to Ashlynn. Her satchel, wall map and order slips sit beside the bed and writing desk. Her mother’s room to the east has a vanity, tea and a family portrait. Each room has 5×3 floor cells. Their passages meet the shop at columns 7 and 12.
* The south threshold is (9, 16), with an arrival tile at (9, 15). The Valencia City shop door at (27, 15) currently transfers to (12, 14) on the city map. The shop layout uses map artwork throughout and has no events.

##### `Map010.json` — Valencia City Weapons

The 19×17 interior appears as **ValenciaCityWeapons** in the editor and **Weapons Shop** in game. It uses the existing Valencia Inn tileset (9) for its hearth fire, wall candles and bench. Coordinates are zero-based from the northwest corner.

* The south threshold is (9, 16), with room to arrive at (9, 15). The red runner leads north to the sword and spear racks. The west sales table holds a sword, axes, knives, a whip and bows. The eastern gallery displays four suits of armor, with three helms and a shield on the purple-rugged table.
* The service counter spans (2–6, 8). Reserve (4, 7) for the dealer’s future event. A customer at (4, 9) can face north across the counter. The east end leads behind it to the smithy.
* The northwest smithy has a lit brick hearth at (2, 3), a central anvil at (4, 4), a quenching basin at (6, 4) and a second work station at (1, 5). The dealer’s northeast bedroom opens at (15, 7). Its bed, wardrobe, bedside book and stool are separate from the workshop.
* Map010 has an empty event list. The existing city weapons door at (35, 15) currently targets (12, 14) on Map002.

##### `Map011.json`

**Holy Church of Valencia**

The church layout was approved on 2026-12-03.

The 17×13 church is listed as `ValenciaCityChurch` under Valencia City in the editor. It uses Valencia Church (tileset 7), a copy of Inside with `ValenciaChurch_D` in slot D. Coordinates are zero-based from the northwest corner.

* The south threshold spans (7–9, 12). A red runner leads up the center aisle to the sanctuary stairs at (7–9, 5). Four walnut pews occupy columns 4–6 and 10–12 on rows 6 and 9. The side aisles and cross aisles connect the pews, sanctuary and displays.
* The north wall holds stained-glass windows at columns 4 and 12 on rows 1–2. Their warm and cool light falls across columns 3–5 and 11–13 on rows 3–5. Red tapestries and stone pillars frame the wall.
* The golden God Statue occupies (8, 1–2), directly behind the three-tile Church Table altar at columns 7–9 on rows 3–4. The altar sprite includes paired candelabra. Marble, a stone riser and carpeted steps distinguish the sanctuary.
* The gold-trimmed armor stands at (2, 7) and (14, 7), with crossed swords above and two-tile sword racks in columns 3 and 13 on rows 6–7. View the displays from the cross aisle on row 8.

**Layers and EventMaker handoff**

* Layer 1 (z=0) holds the walls, floors, riser and steps. Layer 2 holds the stained-glass light and runner overlays. Layers 3 and 4 hold fixtures and display swords. The shadow plane shades the side aisles. The region, event and encounter lists are empty.
* Sheet D tile IDs 512–529 are the two light fans, 530–532 form a blocking three-tile pew and 533–535 form the runner trim. Keep the passable overlays on floor cells.
* Use (8, 12) as the church threshold for the future transfer from the Valencia City church doorstep at (27, 9). Reserve (10, 4) for the priest and keep (8, 5) clear for the altar approach.

**Verification**

* The threshold connects to 115 walkable cells, including both display aisles, all four pews, the altar approach and the priest's tile. The pews, altar front and display stands block movement.
* The largest floor surface is marble at 26 of 138 interior floor and threshold tiles (18.8%). The offline render shows the stained-glass light, seating, sanctuary, statue and armor displays. Interactive RPG Maker MZ playtest is pending.

##### `Map012.json` — Lover's Lane

This 21×17 medieval/fantasy coastal exterior is listed as `LoversLane` under Valencia City in the editor. It uses Lover's Lane Coast (tileset 8), which adds frayed rugs, cracked paving, the altar, cliff faces and coastal rocks in slot D. Coordinates are zero-based from the northwest corner.

* The southern entrance is now a two-tile-wide stairway at columns 10–11 on rows 15–16. The road switches west, east, then west again. The three higher flights remain at columns 4–5 on row 12, columns 14–15 on row 9 and columns 9–10 on row 6.
* The wedding altar spans (8, 3) through (11, 4) on layer 3. Its two central places face (9, 5) and (10, 5). Cobblestones across columns 7–12 on row 2 lead to an A2 metal railing across the same columns on row 1.
* The ocean reaches row 4 on both flanks of the altar terrace. Narrow, sand-colored rock shelves at columns 0–5 and 14–20 on row 4 meet the water. The desert ledge faces immediately below them align with the lower rocky tiers visible from the switchbacks. Offshore rock clusters remain in the surf, while the broad sandy strips and much of their scattered rubble have been replaced by continuous rock shelves and faces.
* A recessed 2×2 pool at columns 6–7 on rows 7–8 uses the A1 port-water autotile, with stone trim to either side. A4 ledges flank the altar terrace and enclose the switchbacks. Gold-brown cliff faces, green ledges and masonry retaining faces distinguish the outer slopes from the paved route. The shadow plane contains 25 marked cells, including a stepped shadow along the eastern side of the altar terrace.
* Two frayed rugs remain, at columns 7–8 on row 13 and columns 9–10 on row 10. The pool-side ledges replace the third rug at columns 11–12 on row 8. Loose stones, cracked paving and ruined cobblestones still show wear along the route.
* Use (10, 16) for a future EventMaker transfer from Valencia City.

**Editor comparison and guidance for future edits**

* The figures below describe the December 3 terrain revision. After the wedding altar replacement, both entrance stairs reach 81 cells, including the altar front and rear terrace.

* The first editor revision added the entrance stairs, enclosed switchbacks, pool and railing. The subsequent shoreline pass extended the ocean south along both flanks, placed matching rock shelves and cliff faces at the waterline, and shifted the upper terrace shadow to the east side. The latest map differs from `data/map012.json.bak` in 275 tile-plane entries. There are 63 changes on z=0, 16 on z=1, 171 on z=2 and 25 on the shadow plane. The fourth tile plane, region plane and map metadata match the backup.
* Preserve the four-stage climb and enclosed switchbacks. Carry the rocky tiers sideways from the stairs into the surrounding terrain and meet the ocean with a narrow rock shelf and a visible cliff face below. This makes the stairs feel cut into a continuous coastal slope. Use masonry along the road and keep the sightline across the altar railing open.
* Two-sided RPG Maker MZ passage checks reached 86 tiles from either entrance stair, down from 200 in the backup. Both starts reach the altar approach and northern terrace, and closing any one of the four flights prevents reaching the altar. The other directionally passable cells include terrain outside the enclosed route. Inspect passage again when changing ledge shapes or layering walkable tiles over water. The edited layout was inspected in an offline render. Interactive playtest is pending.

##### `Map013.json` — Wedding Altar Template

Expand **PlayTest → Wedding Altar Template** in the project map tree. The altar sits at (2, 2) through (5, 3) on editor layer 3. On any map using the **Lover's Lane Coast** tileset, select the first four columns of rows 4–5 on the D palette and paint them as a rectangle. All eight cells block passage.

The heart wreath, twin gold cups and ash bowls mark a shared marriage ritual. Faded pink cloth covers the stone slab and hangs in torn folds over its front. Chipped gray stone shows at the corners, feet and holes in the cloth. [Terrace preview](LoversLane-Altar.png)

<details>
<summary>Original artwork prompt used with built-in ImageGen</summary>

A single reusable RPG Maker MZ pixel-art map prop, an abandoned coastal wedding altar. A perfectly front-aligned wide horizontal wooden ceremonial table, viewed from above and slightly from the south in the classic orthographic JRPG tile perspective, showing both top surface and front drape. Entire silhouette about 2:1 width to height, designed to reduce cleanly to 192x96 pixels on a 4x2 tile grid. On the center of the tabletop lies one very legible heart-shaped hollow wreath of dead brown roses and dried muted mauve flowers, two rounded lobes, tapered bottom point and clear open heart center. Flanking the wreath are exactly TWO identical matching golden marriage chalices (same design, silhouette, size and light), one on either side. At the two far outer ends sit wide low open dark earthenware bowls filled with visible pale gray powdery ashes. Faded once-pink dusty rose tablecloth drapes over the front, worn out with frayed uneven threads, small tears exposing old wood. Light from upper left, restrained clustered pixels, deft outline and subtle value contrast, readable like a classic RPG Maker medieval outdoor tileset. No candles, flames, smoke, text, glyphs, crosses, idols or other religious emblems. No floor or background, no scenery, no decorative border, no ground shadow. Transparent background, entire sprite visible with minimal margins.

</details>

<details>
<summary>Stone and cloth revision prompt used with built-in ImageGen</summary>

Edit the supplied transparent RPG Maker altar sprite in place. Preserve the same camera, aspect, framing and prop arrangement. Keep the two ash-filled bowls, matching gold goblets and dead-flower heart wreath in their original positions, sizes, colors and designs. Change the material of the entire table to weathered coastal gray stone, with convincing chipped stone visible at the feet, slab corners and through tears. Drape the existing faded pink tablecloth continuously across the whole tabletop underneath all five objects, including the hollow center of the wreath. Carry it over the front edge into the existing torn hanging folds and side overhangs, preserving their shapes. Add a few natural, irregular worn-through holes showing stone. Eliminate all wood grain and planks. Use economical hand-placed pixel clusters, matte linen, and simple lighting that will read at 192×96 pixels. Retain the original transparent cutout background and full silhouette. No new objects, emblems or lettering.

</details>
