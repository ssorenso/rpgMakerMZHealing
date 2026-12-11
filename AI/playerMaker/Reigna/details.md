# Reigna Thompson

Reigna is a PathWarden. Her level gaze and composed expression give her a confident, self-assured countenance. Her piercing green eyes are visible above a pair of half-moon spectacles.

## Hood, hair and medallion

Reigna usually wears the hood of her emerald robes up. Most of her flowing brown hair is tucked beneath it, with locks cascading out of the front and around her neck for warmth. With the hood down, her hair reaches the lower tips of her shoulder blades. A blue stone encased in silver hangs at her neck and is visible between the front locks.

## Staff and ring visibility

Reigna keeps her long cast-iron staff with her. When the staff stands upright beside her, its large circular loop sits at about head height. The loop is the bend of a single iron bar. Below it, the two sides of the bar twist together for the length of the shaft and merge into one blunt iron orb at the foot.

The iron loop is visible to everyone. To an ordinary observer it appears empty. Someone who can perceive the PathWarden rings sees several smaller silver rings threaded individually through the large loop. Both views depict Reigna at the same moment. The reference uses three silver rings to make the threading clear. Their exact number is an illustration choice.

## Comparison sheets

| Observer | Current character image | Version 1 comparison template |
| --- | --- | --- |
| Ordinary sight | [Reigna with an empty iron loop](Reigna-Ordinary-v1.png) | [Ordinary sight baseline](../../../data/playerMaker/Reigna/Reigna-Ordinary-v1.png) |
| Can see the silver rings | [Reigna with visible silver rings](Reigna-SilverRings-v1.png) | [Silver rings baseline](../../../data/playerMaker/Reigna/Reigna-SilverRings-v1.png) |

Each sheet reads from left to right. The full-length view establishes the staff's height, spiral and blunt foot. The hooded portrait shows the lenses, eyes, front locks and medallion. The rear three-quarter view shows where the loose hair ends when her hood is down.

For a damage or status appearance, compare the new art with the sheet for the same observer. Check that the pose accounts for her staff, the hood position accounts for the visible hair, and the expression still reads as Reigna. Keep the dated revisions traceable by giving each new template its own version.

## Playable sprites

In **Database → Actors → Images**, select the following graphics. The silver-ring set uses the same frame positions as the ordinary set, so an event can switch views without changing the pose.

| MZ image field | Ordinary sight | Silver rings visible |
| --- | --- | --- |
| Face | [ReignaThompson](../../../img/faces/ReignaThompson.png), upper-left portrait (index 0) | Same portrait |
| Character | [$ReignaThompsonWalking](../../../img/characters/$ReignaThompsonWalking.png), index 0 | [$ReignaThompsonWalking-SilverRings](../../../img/characters/$ReignaThompsonWalking-SilverRings.png), index 0 |
| SV Battler | [ReignaThompsonBattler](../../../img/sv_actors/ReignaThompsonBattler.png) | [ReignaThompsonBattler-SilverRings](../../../img/sv_actors/ReignaThompsonBattler-SilverRings.png) |
| Event damage pose | [$ReignaThompsonDamage](../../../img/characters/$ReignaThompsonDamage.png) | [$ReignaThompsonDamage-SilverRings](../../../img/characters/$ReignaThompsonDamage-SilverRings.png) |

**Map damage.** In an event's image picker, the top row reads face-up, seated and dazed, then face-down. For a held pose, select any column of row 2 for face-up, row 3 for seated, or row 4 for face-down. Those rows repeat the selected pose across all three patterns. Enable Direction Fix to hold that row when the event turns toward the player. The SV battler has its own damage and knockout motions.

**Archive.** [Current sprite set](Sprites-v1/) · [Comparison templates](../../../data/playerMaker/Reigna/Sprites-v1/). Both folders hold the seven editor-ready PNGs at their native resolution. The supplied sprite art uses Reigna's customary raised hood.

### Vincent Val Lacete's frame positions

Rows and columns below start at 1 from the upper left. MZ's actor and face indices start at 0.

| Vincent sheet | Geometry | Occupied positions |
| --- | --- | --- |
| [Walking](../../../img/characters/VincentValLaceteWalking.png) | 576 × 384, 48 × 48 cells | Character index 0, rows 1–4 and columns 1–3. Rows face down, left, right, and up. Each row contains step, standing, opposite step. MZ cycles columns 1, 2, 3, 2. The other seven character slots are empty. |
| [Damage](../../../img/characters/VincentValLaceteDamage.png) | 576 × 384, 48 × 48 cells | Index 0, row 1 only. Column 1 shows Vincent face-up with his head tipped back, column 2 shows him slumped with his head bowed, and column 3 shows him fallen forward. All other cells are empty. |
| [Face](../../../img/faces/VincentValLacete.png) | 576 × 288, 144 × 144 cells | Portrait index 0 at row 1, column 1. Indices 1–7 are empty. |
| [SV battler](../../../img/sv_actors/VincentValLaceteBattler.png) | 576 × 384, 64 × 64 cells | All nine columns and six rows are populated. Each group below is one motion with three frames read from left to right. |

| SV row | Columns 1–3 | Columns 4–6 | Columns 7–9 |
| --- | --- | --- | --- |
| 1 | Walk | Thrust | Escape |
| 2 | Wait | Swing | Victory |
| 3 | Chant | Missile | Dying (low HP) |
| 4 | Guard | Skill | Abnormal status |
| 5 | Damage | Spell | Sleep |
| 6 | Evade | Item | Dead (knocked out) |

Reigna uses Vincent's battle layout. Her map sheets use the single-character format of [$PriestOfValencia](../../../img/characters/$PriestOfValencia.png). The leading `$` tells MZ to divide each 144 × 192 sheet into three columns and four rows of 48 × 48 cells.

<details>
<summary>Version 1 art prompts (built-in ImageGen)</summary>

**Model sheet**

> Create a landscape painterly JRPG character model sheet for Reigna Thompson, a PathWarden, on a plain warm ivory ground. Three views of a single consistent character from left to right: full-length three-quarter front in her usual emerald hood and robes, close hooded face and collar portrait, and a rear three-quarter waist-up study with hood lowered onto her shoulders so we see flowing brown hair ending exactly at the lower tips of the shoulder blades. Clean RPG Maker fantasy illustration, fine ink lines, soft restrained shadows, simple travel robes. Show her half-moon spectacles as shallow semicircular lenses with straight top edges, worn low, revealing piercing green eyes above them; steady self-assured gaze. Locks of brown hair spill forward from her raised hood around the neck. At her throat is a silver bezel enclosing a distinctly blue stone pendant. In the full-length view she holds her long cast-iron staff upright by her side, both ends wholly visible. The top is a single large EMPTY circular iron loop beside her head, made from the bend of a single bar. Its two sides unite below the loop and twist together in a visible spiral all the way down to a single blunt iron ball where they merge at the bottom, at ground level. Show the iron as dark metal with soft highlights. This is the ordinary observer's view: the empty opening of the staff loop is very important. No gemstones or additional rings on the staff. The staff can be outside the crop on the two close views. Space the three studies apart, keep the entire staff and silhouette inside the canvas, neutral even lighting, no text, no labels, no border.

**Emerald fabric and eye color pass**

> Color correction on this exact reference sheet. Recolor the hood, cloak and green robe fabric in all three views to unmistakable rich EMERALD green, a saturated blue-leaning jewel green with deep pine shadows and verdant highlights. Make both irises a distinct piercing clear green. Preserve the existing materials, face, half-moon glasses, pendant, body, empty staff loop, bottom orb, brown hair, three original compositions, light background and all other details. Avoid an overall sepia color grade. Maintain landscape format.

**Silver rings edit, using the finished ordinary sheet as the reference**

> Precise object edit to the reference sheet for the PathWarden ring-sight view. Only in the upper left corner of the sheet, thread THREE smaller, shiny SILVER metal rings individually through the lower arc of the staff's existing dark iron loop. Arrange the three smaller rings side by side like loose key rings all hanging from the same large iron loop. Each silver ring must visibly encircle the iron bar, hanging downward under gravity. Keep the central iron opening easy to recognize. Preserve the rest of the entire reference sheet including the exact scale, framing, face, costume, emerald fabric color, iron staff shape, spacing and poses. No text.

</details>
