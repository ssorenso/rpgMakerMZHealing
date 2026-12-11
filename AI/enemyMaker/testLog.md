# Enemy maker test log

## Valencia Fisherman, version 0.4.1

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Scope and safety | Pass | Added the requested 0 HP map graphic, its template, and its source master. |
| Character and walking poses | Pass | Visual review showed the smiling fisherman with clear shoulders, green cap, blue coat, and net floats. Rows face down, left, right, and up. |
| Format and runtime copy | Pass | Decoded the 144 × 192 PNG. Each row has three distinct occupied 48 × 48 frames with transparent borders and boots on row 46. Template and runtime SHA-256 hashes match. |
| Existing behavior and history | Pass | Recorded the asset in the design record and change log. Verified the sheet directly. No rendered event playtest was run. |

## Valencia Fisherman, version 0.4.0

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Scope, safety, and instructions | Pass | Added reusable image assets to the requested project. The new event graphic and dialogue faces are available for selection in the editor. |
| Identity and progression | Pass | Reviewed both portraits at dialogue size. The healed face smiles with clear shoulders. The possessed face has white eyes, tar streaks, and two distinct smoke faces. The map character carries the cap, beard, coat and shoulder spirits through four directions. |
| Faces | Pass | Decoded the 576 × 288 PNG. Only indices 0 and 1 have visible pixels. The template and runtime export have matching SHA-256 hashes. |
| Map sprite | Pass | Decoded the 144 × 192 single-character sheet. Each direction has three distinct occupied frames with a clear one-pixel outer border. Inspected the sheet visually. |
| Existing features and history | Pass | Changes comprise artwork and maker records. The character design record identifies template and runtime files. No rendered event playtest was run. |

## Valencia Fisherman, version 0.3.0

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Scope and instructions | Pass | Confirmed enemy 0006 has 1,000 max HP. The open MZ Enemies tab showed Attack, Rime Lash, and Undertow Shadow with the intended ratings and conditions. |
| Action selection | Pass | Exercised the project's MZ action selector with deterministic rolls. Checked all weighted outcomes at 1,000, 751, 750, 501, 500, 251, 250, 100, and 1 HP. Confirmed no actions at zero and percentage scaling with a test maximum of 997. |
| Queued actions | Pass | Damage and recovery across boundaries updated pending choices. Verified two independent fishermen, an ordinary Goblin, a forced action, and a sealed shadow skill in the final phase. |
| Skill tuning | Pass | The engine evaluated base damage as 8, 11, and 14 against DEF 16. Confirmed Ice and Darkness elements, existing animation references, single-target scope, and usability with zero MP and TP. |
| Existing behavior | Pass | All five battler images switched at their expected cutoffs. HP recovery and defeat collapse passed. Verification used engine methods and editor inspection. No rendered battle was played for this revision. |
| Logging and history | Pass | The enemy design record documents the current HP, odds, damage, and tuning controls. The change log retains the earlier art and plugin revisions. |

## Valencia Fisherman, version 0.2.0

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Scope, safety, and instructions | Pass | Created enemy 0006 in the MZ editor, enabled its plugin through Plugin Manager, and used the approved five front-view exports. |
| HP progression | Pass | A Node harness using the project's MZ enemy and sprite methods checked full HP, both sides of all four cutoffs, 1 HP, 0 HP, multi-stage damage, and recovery. |
| Asset and database integration | Pass | Confirmed the saved plugin registration and entry, inspected the possessed image in the database, and matched all five runtime PNGs byte-for-byte against their templates. |
| Existing behavior | Pass | Verified independent sprites for two fishermen, ordinary Goblin artwork, transformation both ways, delayed image readiness, defeat collapse, and reappearance. |
| Existing tests | N/A | No existing enemy runtime suite was present. The plugin passed Node syntax validation and the targeted engine-method checks. A rendered battle playtest was not run. |
| Logging and history | Pass | Recorded the cutoffs, database binding, and runtime copies in the fisherman's design record and maker change log. |

## Valencia Fisherman, version 0.1.0

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Safety and task scope | Pass | Work was limited to enemy artwork, its design record, and maker documentation. |
| Instructions and ambiguity | Pass | The user confirmed MZ art direction, the coastal net fisherman design, and the fisherman's forward lunge at full possession. |
| Identity and stage progression | Pass | Side-by-side inspection at export size showed a consistent face, cap, coat, and hip net. The smile, frown, defensive arm grip, raised fists, and lunge distinguish the stages. Shoulder wisps develop into horned silhouettes and then two legible smoke faces. |
| Relevant tests | Pass | Opened all five import PNGs and measured their alpha bounds. Each is 320 × 320, contains opaque artwork, and has a fully transparent outer border. Lowest visible pixels at alpha 32 or greater were on rows 310, 312, 313, 312, and 312 in ascending HP order. Reviewed them on charcoal and ivory backgrounds. |
| Existing tests | N/A | This is a standalone art set. No runtime test or in-engine playtest was run. |
| Logging and history | Pass | The maker change log and the per-enemy Images section record this first set. Full-resolution masters are retained for subsequent edits. |
| Existing features | Pass | All new battler files are under the maker directory. The encounter and runtime asset references are outside the scope of this art revision. |
