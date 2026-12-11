# Enemy maker change log

------------------------------------------------------------------------
version: 0.4.1

Minor. Completed the Valencia Fisherman's map artwork with a healed walking sprite for his 0 HP state.

- Added the template under `data/characters`, its matching event graphic under `img/characters`, and the generated master alongside the previous art references.

------------------------------------------------------------------------
version: 0.4.0

Major. Added dialogue and map artwork for the Valencia Fisherman.

- Created the ghosts face template with healed and possessed portraits and copied it into MZ's face library.
- Added a four-direction possessed walking sheet, retained its art references, and documented the portrait slots and frame order.

------------------------------------------------------------------------
version: 0.3.0

Major. Added HP-dependent spirit attacks to the Valencia Fisherman's 1,000-HP encounter.

- Added Rime Lash and Undertow Shadow to the enemy skills section and configured their HP patterns and ratings on enemy 0006.
- Matched attack cutoffs to the battler images and refreshed queued choices when damage or recovery crosses a cutoff.
- Recorded the attack odds, damage formulas, and verification results.

------------------------------------------------------------------------
version: 0.2.0

Major. Added Valencia Fisherman as enemy 0006 and connected his five images to remaining HP in front-view battles.

- Added the runtime battler PNGs and enabled the ValenciaFisherman plugin through the MZ editor.
- Documented the inclusive HP cutoffs and recorded the engine-method test results.

------------------------------------------------------------------------
version: 0.1.0

Major. Created the first enemy art template set and established the per-enemy image design record.

- Added five Valencia Fisherman battlers and their full-resolution masters.
- Recorded the approved appearance, possession stages, export choices, and revision checks in the fisherman's Images section.
- Added the design-record and evaluation pattern to the enemy maker instructions.
