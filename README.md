# Healing

Featured AI work using ChatGPT to generate gaming features to quickly release a prologue to a game that I've written as a side project. Please see [LICENSING](/LICENSING) for full details on what can, should, or otherwise be taken from this project for outside work by outside parties. Please note that as I used AI to generate much of this artwork and game features as well as RPG Maker MZ's default templates for maps and generated content that it's ultimately a "use at your own risk" standpoint.

![A wreath of dead flowers and two gold chalices on the altar at Lover’s Lane](AI/mapMaker/LoversLane-Altar.png) is a featured showcase of an AI-driven map feature for a template. This and several of the characters, their emotions, and their positions were generated using AI as well.

## AI Agentry

Is governed through several different AI Agent roles:
* [`characterMaker`](/AI/characterMaker/details.md)
    * 
* [`enemyMaker`](/AI/enemyMaker/details.md)
* [`mapMaker`](/AI/mapMaker/details.md)
* [`playerMaker`](AI/playerMaker/details.md)
* [`general.md`](AI/general.md)
    * Consumed by all and sets the general rules and boundaries for all AI Agents including general safety standards
 
Each AI maker Agent type has its own means to track what has been done historically using their own `changelog` locations and historical data to help drive quality moving forward. Will also perform tweaks, for example to maps for `mapMaker`, and have the AI compare previous versions that it created to learn more about expectations surrounding maps and how they work effectively to capture users' attention adequately.


### How the project came together

The [shared agent instructions](AI/general.md) set the ground rules for working in the MZ project and recording changes. Four maker roles carry those rules into specific design tasks. Their briefs describe the intended result, their change logs record revisions, and their test logs say what was checked in the editor or offline.

The altar above is one example. Open the [wedding altar brief](AI/mapMaker/details.md) and expand the two prompt sections under **Wedding Altar Template**. The first calls for a wooden table. The revision asks for chipped stone and a continuous cloth beneath the wreath, with the goblets and ash bowls held in place. The [map test log](AI/mapMaker/testLog.md) records the visual check at game scale and the passage checks for the eight tiles. For a character example, expand **Version 1 art prompts** in [Ashlynn’s brief](AI/playerMaker/AshlynnBryers/details.md) to see how the same outfit and staff were described for portraits and walking poses.

| Maker role | Design brief and example | Revisions | Verification |
| --- | --- | --- | --- |
| Maps | [Mapping instructions and location briefs](AI/mapMaker/details.md) | [Map change log](AI/mapMaker/ChangeLogs.md) | [Map test log](AI/mapMaker/testLog.md) |
| Enemies | [Enemy design instructions](AI/enemyMaker/details.md) and [the fisherman’s five stages of possession](AI/enemyMaker/ValenciaFisherman/details.md) | [Enemy change log](AI/enemyMaker/ChangeLogs.md) | [Enemy test log](AI/enemyMaker/testLog.md) |
| Playable characters | [Player design instructions](AI/playerMaker/details.md) and [Reigna’s design and art prompts](AI/playerMaker/Reigna/details.md) | [Player change log](AI/playerMaker/ChangeLogs.md) | [Player test log](AI/playerMaker/testLog.md) |
| Town characters | [NPC briefs and shared art prompt](AI/characterMaker/details.md#art-prompt) and [the innkeeper’s appearance brief](AI/characterMaker/Innkeeper/details.md) | [Character change log](AI/characterMaker/ChangeLogs.md) | [Character test log](AI/characterMaker/testLog.md) |

You can adapt the original written instructions and prompts for your own project under CC BY 4.0. The license explains how to credit them and which materials are available for showcase viewing. [Showcase license](LICENSE.md)

### Explore the showcase

| Files | What’s inside |
| --- | --- |
| [Map data](data/) | Fifteen numbered MZ maps containing tile placements, layers, map properties and event commands. [Lover’s Lane](data/Map012.json) is the coastal climb. The [Wedding Altar Template](data/Map013.json) isolates the altar on a small map. |
| [Valencia Fisherman](AI/enemyMaker/ValenciaFisherman/) | Five illustrations of the fisherman, from possessed to healed. The [battle plugin](js/plugins/ValenciaFisherman.js) selects his image according to his remaining HP. |
| [Ashlynn Bryers](AI/playerMaker/AshlynnBryers/Pictures-v1/) and [Valencia residents](img/pictures/) | Three views of Ashlynn and ten town character illustrations. The project uses AI-assisted character art. |
| [Priest of Valencia dialogue](CharacterLogs/priestOfValencia/details.md) | Reigna’s conversation with the priest about the fisherman’s visits to the lane. |

### Import a map into RPG Maker MZ

Start with a fresh MZ project using **48 × 48 pixel tiles**. The numbered JSON files describe where to place tiles. Your project supplies the artwork, tileset settings and map-tree index. Map 013 is a small first import that lets you check the floor, the table and collision in one room-sized space.

1. **Prepare the tileset.** Put your MZ-compatible tile images in your project’s `img/tilesets/` folder. Open **Database → Tilesets** and assign the images to the appropriate A1–A5 and B–E slots. For map 013, use **Change Maximum** if needed to make room for entry **0008**, copy your own **Outside** tileset entry into that slot, and assign your altar sheet to **D**.
2. **Register a blank map.** In the editor’s map tree, create a new map named **Wedding Altar**. Note its map ID, save the project and close the editor. MZ has now registered your new map in your project’s `data/MapInfos.json`.
3. **Copy the layout.** Suppose your new blank map has ID **002**. Copy the showcase’s `data/Map013.json` over that **blank** map’s `data/Map002.json`, keeping the destination filename. Keep the map index created by your editor. If your replacement tileset uses a database slot other than 8, change the top-level `tilesetId` in the copied file to that number.
4. **Check the art in the editor.** A map refers to each tile by sheet slot and position. For example, replacing an object in the D sheet changes its appearance everywhere that tile is used. If a floor or object looks wrong, put the intended art in the corresponding position or repaint those cells. For A1–A4, use the MZ autotile format so edges and corners join correctly. [MZ tileset settings](https://rpgmakerofficial.com/product/MZ_help-en/01_08_10.html)
5. **Set a player start and playtest.** Place the starting position on open ground and choose **New Game**. Walk around the table to check passage. When importing the larger maps, update **Transfer Player** commands to use your destination map IDs and coordinates. Review any event references to switches, actors, troops, common events, images and sounds against your own project.

#### Tileset IDs used by the included maps

| Tileset ID | Map numbers | Starting point for your replacement |
| --- | --- | --- |
| 1 | 001, 003, 005, 006, 007 | Overworld |
| 2 | 002 | Outside |
| 4 | 004 | Dungeon |
| 7 | 011 | Inside, with a D sheet for the church |
| 8 | 012, 013 | Outside, with a D sheet for Lover’s Lane |
| 9 | 008, 010, 014, 015 | Inside, with a D sheet shared by the inn and weapons shop |
| 10 | 009 | Inside, with a D sheet for the item shop |

#### Fit your own altar to the existing layout

Place a **192 × 96 pixel** altar on a **768 × 768 pixel** D sheet. Its upper-left corner goes at **x = 0, y = 144 pixels**. In the D palette, that fills the first four columns of rows four and five. In **Database → Tilesets → Passage**, mark all eight altar cells **×** to block movement and the surrounding paving **○** to allow it.

On map 013 the altar spans **(2, 2) through (5, 3)** on editor layer 3, counting map coordinates from zero at the upper left. On map 012 it spans **(8, 3) through (11, 4)**. Assign the same tileset to both maps and your altar appears in both places.

## Story

In *Healing*, Reigna, a PathWarden, travels to Valencia City to help the town with a haunting problem! Great House Valencia whose local Pathwarden perished upon the road some 5-10 years prior. A deceased fisherman whose grief has drawn malicious spirits to him at Lover’s Lane, a place the dearly departed once considered sacred to him and his departed wife. As the spirits lose their hold on him in battle, his posture and expression change featuring the spirits loosing grip over the ghost of the fisherman. This RPG Maker MZ showcase includes the encounter artwork, some of its dialogue, and the map layouts behind Valencia City, capital of the Great House Valencia.

### Background and Classes
The fabled Pathwardens go by several different names including Waykeepers for [the paths of the dead (akin to medieval Corps Roads)](https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://en.wikipedia.org/wiki/Corpse_road&ved=2ahUKEwik1bOMicyYAxXOIDQIHTf_D78QFnoECCUQAQ&usg=AOvVaw1hfq_zUQeCmtrj3RZWS-ns) who specialize in aiding the dearly departed to find ease in the afterlife to move on away from worldly attachments (like the Fisherman of Valencia City's Lover's Lane). Another name is Attuners who channel the energy of people's emotions into temporal rings looped upon their staves that become so power laden that the common folk can see them, and such energy can then be channeled into magical rights and services on behalf of the Attuner such as archaic fireballs against their enemies, or simply influencing the behavior of those within a room and charming crowds to be more harmonious.

In contrast, there are several other different classes planned such as:
* Weavers (or traditionally elementalists) who manipulate the world and environs about them using latent magical energy found throughout the world
* Blade Dancers who use such latent energy channeled within their blades and arms to cut through unimaginable things (up to and including time!)
* Palimpcests who channel divine influences into their work towards healing the physical ailments of those around them
* Krafters who use the spirits and other mystical entities around them to do their bidding summoning them to enact their will for good or evil or influences between

### Future AI Work
There are other class concepts in consideration as well, and the plan is to have AI agents perform vet and play testing against ever-increasingly difficult enemies and status effects. I'm hoping to expand sustainably the user experience up to epic levels of 60 or higher for end-game kind of content as I build things out.
