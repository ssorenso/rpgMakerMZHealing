# Ashlynn Bryers

[Featured artwork · all three looks](AshlynnBryers-Looks-v1.png) · [Sprite templates](Sprites-v1/) · [Picture templates](Pictures-v1/) · [Event history](../../../CharacterLogs/ashlynnBryers/history.md)

Ashlynn is a Pathwarden with red hair, fiercely intelligent amber-brown eyes and a ready grin. In town, the leather satchel carries both the individual order slips and the checklist she uses to track them. Checking the list before pushing off with her cart would give her a natural action during a conversation.

## Appearance

| Look | Details to carry into later scenes |
| --- | --- |
| Town | A cream underdress beneath a green-and-black plaid overdress, simple leggings, leather working shoes and a white apron. Her sleeves are pushed back and her waistcoat is tied around her waist from pushing the cart. She wears leather work gloves. One plaid scarf ties her red hair into a bun. A separate solid green scarf at her neck can cover her face. Her staff is absent. |
| Travel, hood back | Her customary traveling look. A navy robe and cloak, the hood folded back, and a long red braid down her back. A simple silver diadem frames a green gem on her forehead. She carries her oak staff. |
| Travel, hood on | The same navy clothes and diadem. The raised hood frames her face and she draws the braid forward over one shoulder. She carries the same staff. |

Two oak branches twist around each other along the shaft, then meet to form a single wooden loop at about head height. The opening is empty. Ashlynn has yet to form the smaller silver rings. The travel staff is part of the artwork in both looks.

## RPG Maker MZ selections

**Actor 0013, Ashlynn Bryers**, starts in the town outfit when added with **Change Party Member**. She uses the default class slot 1 pending a named Pathwarden class. Her starting level and equipment use the defaults for a new actor.

Use **Change Actor Images** to select the face, walking character and SV battler from the same row. The character index is 0. For dialogue, pick the face under **Show Text**, or use **Show Picture** with the matching full-length illustration. Each picture is 280 × 600 and fits the game's 816 × 624 screen at 100%.

| Look | Show Text / actor face | Show Picture | Character | Event damage | SV battler |
| --- | --- | --- | --- | --- | --- |
| Town | [AshlynnBryers-Town](../../../img/faces/AshlynnBryers-Town.png) | [AshlynnBryers-Town](../../../img/pictures/AshlynnBryers-Town.png) | [$AshlynnBryers-Town-Walking](../../../img/characters/$AshlynnBryers-Town-Walking.png) | [$AshlynnBryers-Town-Damage](../../../img/characters/$AshlynnBryers-Town-Damage.png) | [AshlynnBryers-Town-Battler](../../../img/sv_actors/AshlynnBryers-Town-Battler.png) |
| Hood back | [AshlynnBryers-HoodBack](../../../img/faces/AshlynnBryers-HoodBack.png) | [AshlynnBryers-HoodBack](../../../img/pictures/AshlynnBryers-HoodBack.png) | [$AshlynnBryers-HoodBack-Walking](../../../img/characters/$AshlynnBryers-HoodBack-Walking.png) | [$AshlynnBryers-HoodBack-Damage](../../../img/characters/$AshlynnBryers-HoodBack-Damage.png) | [AshlynnBryers-HoodBack-Battler](../../../img/sv_actors/AshlynnBryers-HoodBack-Battler.png) |
| Hood on | [AshlynnBryers-HoodOn](../../../img/faces/AshlynnBryers-HoodOn.png) | [AshlynnBryers-HoodOn](../../../img/pictures/AshlynnBryers-HoodOn.png) | [$AshlynnBryers-HoodOn-Walking](../../../img/characters/$AshlynnBryers-HoodOn-Walking.png) | [$AshlynnBryers-HoodOn-Damage](../../../img/characters/$AshlynnBryers-HoodOn-Damage.png) | [AshlynnBryers-HoodOn-Battler](../../../img/sv_actors/AshlynnBryers-HoodOn-Battler.png) |

**Dialogue expressions.** Read each row left to right. Index 0 is her usual grin.

| Row | First | Second | Third | Fourth |
| --- | --- | --- | --- | --- |
| Top | 0 · Grinning | 1 · Listening | 2 · Focused | 3 · Surprised |
| Bottom | 4 · Concerned | 5 · Wincing | 6 · Relieved | 7 · Amused |

**Map poses.** Walking sheets have three patterns per direction, in the engine's down, left, right and up row order. Damage sheets follow Reigna's layout. The top row previews face-up, seated and face-down poses. For an event that must hold one pose, select row 2 for face-up, row 3 for seated, or row 4 for face-down and enable **Direction Fix**. All three columns in a held row are identical.

**Battle poses.** The 9 × 6 sheets follow the standard 18 side-view motions with three 64 × 64 frames per motion. The project's current front-view battle setting still uses Ashlynn's face in actor status displays.

**Templates.** The [comparison archive](../../../data/playerMaker/AshlynnBryers/) includes the full-resolution costume artwork and native-size copies of the game images. Use the matching hood and braid position as the reference for future damage, status and dialogue art.

<details>
<summary>Version 1 art prompts · built-in ImageGen</summary>

**Costume artwork**

> Use case: stylized-concept. Generate a polished landscape 3:2 production costume lineup on actual transparent alpha, three independent full-length illustrations of Ashlynn Bryers, the same quick-witted smiling red-haired young adult woman, amber-brown eyes, warm expressive face. Match reference Reigna's painterly JRPG rendering, precise fine ink, layered fabric with restrained edging, soft warm modeling, beautifully drawn hands. New character, no glasses. Equally spaced within three EQUAL WIDTH thirds. Full figures including shoes and staff inside respective third, generous empty vertical gutters for separate cropping. Level equal scale and baseline. No ground or shadows, labels, borders or scenery. LEFT: three-quarter front, happy grin, red hair up in work bun tied with green-and-black plaid kerchief, separate solid green face scarf loose around neck; cream underdress, sleeves pushed up, green and black tartan overdress, simple white apron, charcoal waistcoat tied around waist, leggings, women's leather work shoes, leather pushcart gloves, leather satchel open showing order slips and a checklist, fingers resting on satchel. No staff or cart here. CENTER: same face and gentle lively grin, practical navy blue Pathwarden robes similar in silhouette to Reigna, hood DOWN folded on back, simple narrow silver diadem holding one small green stone on forehead, red hair drawn into a single long braid down HER BACK ONLY, pose in a three-quarter turn looking over her shoulder so back braid, face and gem visible. Holds walking staff upright. RIGHT: SAME costume and face turned forward, navy hood UP, long red braid brought forward down ONE shoulder, green gem diadem visible. Holds identical upright oak staff. For both staffs two clearly woody oak branches twist into one shaft, split and rejoin to form ONE open wooden circular loop beside her head, absolutely empty ring, no ornaments or dangling rings. Clean fully isolated figures; enough lower margin for shoes. Faces distinct from Reigna and recognizably the same woman across all three. Show lively intelligent amber eyes. No vignette.

**Hood-back artwork correction**

> Use case: identity-preserve. Edit only the middle figure in the supplied three-look lineup. Ashlynn with hood lowered turns over her shoulder. Bring her long, thick red braid out over the BACK of the folded navy hood and show the braid continuing visibly DOWN THE OUTSIDE OF HER BACK as far as her waist. It must read as one continuous plait from nape to waist, laid across the folded hood and hanging down the middle of her back. Make folded hood stay visible on either side of braid. Preserve exact face, navy robes, diadem with green gem, pose, lighting, feet and twisted oak staff with empty wooden loop. Preserve left town figure and right hooded figure. Retain 3 separated full-length figures in equal thirds and entire silhouettes, true transparent alpha. No new ornaments, no text.

**Per-outfit sprite and portrait prompts**

Each of the three prompts below was used with one of the outfit descriptions that follow.

> Use case: stylized-concept. Production RPG Maker pixel-art character sprite atlas for Ashlynn Bryers, an amber-eyed redhead. Reference A costume lineup for identity: draw ONLY the specified outfit; reference B priest sprite for scale, proportions and 4 directions. Portrait canvas, EXACTLY 3 equal columns and 5 equal rows of individual fully visible separated sprites on a rigid invisible grid, with broad empty gutters, center each sprite in its cell. Clean transparent background (if matte needed use dead flat #FF00FF), NO shadows or frame lines, no captions. Pixel clusters, dark keylines, two-heads-tall chibi miniatures as in reference B. Row 1: exactly three FRONT-facing DOWN walk frames (left foot forward, both together idle, right foot forward). Row 2: three strict LEFT-facing profile walk frames, step, standing, opposite step. Row 3: three strict RIGHT-facing profile walk frames, step, standing, opposite step. Row 4: three straight rear views walking UP, step, standing, opposite step. Row 5: three different DAMAGE reaction sprites: lying on her BACK face up stretched out horizontally; seated dazed head bowed; lying face down horizontally. Preserve outfit and equipment in damage poses. Full silhouette with shoes and props inside each cell. No scenery, no cart. Costume:

> Use case: stylized-concept. RPG Maker MZ Show Text expression faces for Ashlynn Bryers. Reference A provides Ashlynn's face and outfit. Reference B priest face example provides illustrated style. Draw only Ashlynn in the indicated outfit. A single landscape 2:1 transparent sprite sheet, 4 equal columns x 2 equal rows, EXACTLY eight busts, one per square cell, equally spaced with generous empty gutters. Each portrait the same character with consistent camera angle, apparent scale, intelligent amber-brown eyes, red hair, inked painterly JRPG illustration. Keep tops and sides within cells. Cut horizontally below shoulders. Row 1 left to right: characteristic happy open grin; listening neutrally; fiercely focused with narrowed eyes; surprised and wide-eyed. Row 2 left to right: concerned; pained wince; relieved smile with eyes shut; amused sideways smirk. No staff in town; travel busts show the top of her empty oak loop staff beside her shoulder near the outer side of each face if space permits. No labels, accessories borrowed from priest, background, cast shadows or panels. True alpha; if a matte is required, use uniform #FF00FF. Costume:

> Use case: stylized-concept. Make an RPG Maker side-view battle spritesheet. 9 equal columns, 6 equal rows, precisely 54 free-standing miniature sprites on transparent ground with gaps. Copy SECOND reference image's EXACT grid, pose ordering, placement, facing and chibi scale as a motion template; replace every figure with Ashlynn from FIRST reference in the specified outfit. Group columns into three triplets, 3 successive animation frames for each action. Row 1 walk left, thrust forward, escape to right. Row 2 idle, swing, happy victory. Row 3 chant, ranged release, low-health kneel. Row 4 guard, use skill, abnormal stagger. Row 5 take damage, cast spell, sleep. Row 6 evade, use item, lie flat knocked out. All 54 poses with visible feet and staff where applicable, sprite silhouettes separate, no grid or text. Clean dark-outlined fantasy pixel art in Reigna's style, readable clear poses. True alpha, if matte needed solid #FF00FF. No weapons for town. Never depict magic rings. Costume:

> LEFT town worker only. Her red hair is in a GREEN TARTAN scarf-tied bun, solid green scarf loose at neck, rolled cream sleeves, green black tartan work overdress, leggings and brown leather shoes, white apron, gloves, dark waistcoat tied at hips, brown order-slip satchel. Absolutely NO staff.

> MIDDLE travel hood DOWN only: red hair drawn into one long single braid down HER BACK, navy blue Pathwarden robes, hood folded below neck, silver diadem holding green gem, brown shoes. Carry the upright twisted double oak wood walking staff, ONE open wooden loop level with her head with empty center. No metal rings.

> RIGHT travel hood UP only: navy blue Pathwarden hood on her head, red braid down ONE front shoulder, silver diadem with green gem, navy robe, brown shoes. Carry the twisted double oak walking staff, ONE open wooden loop at head height with empty center. No metal rings.

**Hood-back movement and damage correction**

> Precise costume continuity edit of the supplied Ashlynn 3-column 5-row pixel sprite sheet. Braid must run strictly down the middle of HER BACK in every pose. In the first row and the bottom middle seated front view REMOVE every strand or braid from her chest and shoulders, revealing navy cape fabric there. Her forehead, loose temple locks, green gem on silver diadem, pulled-back red hair, back-facing braid and side profile rear braid stay. Front-facing figures have CLEAR navy shoulders and chest, red hair only around head. Keep her hood down. Keep the same 15 frames, preserve same layout, movements, large empty wooden loop oak staff and navy robes. Both stepped front frames should advance opposite feet. Keep transparent background and clean alpha, no scenery or shadows.

</details>
