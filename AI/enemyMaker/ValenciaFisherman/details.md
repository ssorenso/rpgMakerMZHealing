# Valencia Fisherman

## Images

Remaining HP measures the spirits' hold on the fisherman. Players first meet him at 100%, when the spirits can drive his body toward them. By 0–10%, the attachments have lifted and he can greet the party with a smile.

### Character and art direction

The approved design is an older coastal net fisherman with a silver beard, a green knit cap, and a net with cork floats. The battle uses a front view. At full possession, the fisherman himself lunges toward the party.

Use the healed master as the identity reference. His broad nose, heavy silver eyebrows, worn blue oilskin, red sash, and three ochre floats on his left hip (the viewer's right) make him recognizable as his expression changes. The warm floats keep his trade legible even when tar covers the shoulders. Sea-glass skin and light at the boots keep him visibly a ghost after he is healed. Crisp outlines and broad cel-shaded shapes carry the expressions at the scale of the project's MZ battlers.

### Stage references

| Remaining HP | Import template | Expression, pose, and attachments |
| --- | --- | --- |
| 0–10% | [HP010 Healed](ValenciaFisherman-HP010-Healed.png) | Open smile, lifted cheeks, loose hands. The shoulders and air around his head are clear. His pale boots retain a spectral glow. |
| 25% | [HP025 Frustrated](ValenciaFisherman-HP025-Frustrated.png) | Furrowed brow, tight mouth, curling fingers. A small pool of black ooze sits on each shoulder, with two narrow wisps rising beside the cap. |
| 50% | [HP050 Distressed](ValenciaFisherman-HP050-Distressed.png) | Wide eyes and an open mouth show fear. He grabs his opposite forearm as if trying to control it. Tar runs down both sleeves and curls of smoke crowd his head. |
| 75% | [HP075 Angry](ValenciaFisherman-HP075-Angry.png) | He bares his teeth and raises his fists. His skin turns grey. Dark streaks cross his cheeks and hands and join the shoulder ooze. Paired horned profiles emerge in the smoke, with their features barely suggested. |
| 100% | [HP100 Possessed](ValenciaFisherman-HP100-Possessed.png) | White eyes and a screaming mouth convey blind fury. His hand reaches toward the viewer and his leading boot breaks forward. Tar follows his arm from the shoulders. Grey smoke etches eye sockets and teeth into both demon faces. |

### Dialogue faces and map sprite

The [ghosts face template](../../../data/faces/ghosts.png) uses MZ's four-column, two-row layout with 144 × 144 cells. In Show Text, select `ghosts`. The first face (index 0) is the smiling, sea-glass fisherman at 0 HP. The second (index 1) is the white-eyed fisherman at 100% HP, with a smoke face beside each cheek. Keep both portraits close enough to read the eyes at dialogue size. The other six cells are available for future ghosts. After editing the template, copy it to [img/faces](../../../img/faces/ghosts.png).

Select [the possessed walking sprite](../../../img/characters/$ValenciaFisherman-Possessed.png) as an event image. Its three columns are the two strides around a neutral middle pose. Its four rows face down, left, right, and up. Keep the wisps close to the shoulders and the boots on a common baseline within each 48 × 48 frame. The portrait and walk references are in Masters. For revisions, match the final sheet's alternating stride and transparent cell edges.

At 0 HP, choose [the healed walking sprite](../../../img/characters/$ValenciaFisherman-Healed.png) for the fisherman's map event. The [data template](../../../data/characters/$ValenciaFisherman-Healed.png) uses the same three-step, four-direction layout as the possessed sheet. The happy face, clear shoulders, and sea-green boots show that the spirits have lifted. The knit cap, silver beard, and floats link both forms. Preserve the foot baseline at row 46 of each 48-pixel cell when revising the sheet.

### Files and revision checks

The five linked PNGs share a transparent 320 × 320 canvas. Keep a bottom-center anchor and place the lowest visible boot near row 312 (zero-based). The upright fisherman stands about 240 pixels tall, close to the project's stock Sailor. Keep the baseline steady as the silhouette widens during the lunge.

The [Masters](Masters/) directory holds the full-resolution outputs from the built-in image generator, with matching filenames. For an edit, use the healed master to preserve identity and the neighboring stage to match how the tar spreads. Export the revision on the common canvas.

Evaluate the exports in both directions, from possession through healing and back again. At display size on light and dark backgrounds, check the face and hip net, the change in shoulder coverage and smoke, and the transition from raised fists to the forward lunge. Verify that every PNG decodes with transparency, all outer-edge pixels are clear, and the boots stay aligned. Record grades in the [enemy maker test log](../testLog.md).

## Battle behavior

Enemy **0006 Valencia Fisherman** uses the full-possession image in the MZ database. The enabled [ValenciaFisherman plugin](../../../js/plugins/ValenciaFisherman.js) recognizes that image in front-view battles. Each fisherman uses his own current HP divided by his current maximum HP. Damage can skip stages and HP recovery can move back through them.

| Remaining HP | Battle image |
| --- | --- |
| Above 75% | Possessed |
| Above 50% through 75% | Angry |
| Above 25% through 50% | Distressed |
| Above 10% through 25% | Frustrated |
| 0% through 10% | Healed, including during the standard defeat collapse |

The five runtime PNGs live in `img/enemies`. When revising an export, update its matching runtime copy. Keep the full-possession filename assigned to the database entry.

### Spirit attacks

As the party frees the fisherman, the spirits lose control of his body and strike the party directly. Enemy 0006 currently has 1,000 max HP. Action Patterns use percentages, so the behavior scales with his max HP.

| Remaining HP | At 1,000 max HP | Action choice |
| --- | --- | --- |
| Above 75% | 751–1,000 | The fisherman uses Attack. |
| Above 50% through 75% | 501–750 | 75% Attack, 25% Rime Lash. |
| Above 25% through 50% | 251–500 | 60% Rime Lash, 40% Undertow Shadow. |
| Above 0% through 25% | 1–250 | Undertow Shadow only, including while the healed image is visible. |
| 0% | 0 | The fisherman is defeated and takes no further actions. |

Rime Lash (skill 0042, Ice) strikes with freezing brine. Undertow Shadow (skill 0043, Darkness) pulls one party member into a shadowy undertow. They use the basic attack's ATK and DEF calculation, floored at zero, then add 3 or 6 base damage respectively. Both use physical hit mechanics, can crit, have 20% damage variance, and cost zero MP and TP. Elemental resistance and the damage roll affect the final hit.

To tune frequency, edit enemy 0006's Action Patterns. The initial ratings are 5 for Attack, 3 for Rime Lash, and 2 for Undertow Shadow. The plugin treats a positive lower HP limit as exclusive. When HP crosses a pattern boundary between action selection and execution, it asks MZ to choose again from the eligible patterns.
