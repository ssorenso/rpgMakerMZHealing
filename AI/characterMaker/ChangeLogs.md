------------------------------------------------------------------------
version: 0.0.1
Minor change. Added two town guard NPC walking sheets for RPG Maker MZ. Both guards wear plain steel armor and a forest-green tabard bearing an ivory star.

- Added `$StarGuardMale.png` and `$StarGuardFemale.png` to `data/characters` and identical copies to `img/characters` for event image selection.
- Used built-in ImageGen to create the artwork. The shared prompt requested a transparent three-column, four-row walking sheet with an open-faced steel helmet, mail sleeves, green tabard, centered ivory star, brown belt, and leather boots. The male guard has short dark facial hair. The female guard wears a low russet braid.
- Aligned the feet across all 48×48 frames and refined the front-facing stars at game resolution.

------------------------------------------------------------------------
version: 0.0.2
Minor change. Added the Priest of Valencia as a selectable walking NPC and filled in his indexed character profile.

- Created a transparent four-direction sheet with three 48×48 poses per direction and matching copies in `data/characters` and `img/characters`.
- The built-in ImageGen prompt described a kindly older priest with a silver beard, receding hairline, round spectacles, plain brown wool robes, and a lowered hood.

------------------------------------------------------------------------
version: 0.0.3
Minor change. Added the Priest of Valencia's dialogue portrait to the Show Text face picker.

- Used built-in ImageGen with the walking sprite as the reference for a smiling, three-quarter portrait with round spectacles, a full silver beard, and a lowered brown hood.
- Placed the 144×144 portrait in the top-left slot of `PriestOfValencia.png` under both `data/faces` and `img/faces`.

------------------------------------------------------------------------
version: 0.0.4
Minor change. Added reusable character templates and RPG Maker MZ artwork for the innkeeper's family, Ashlynn's shopkeeper mother, a weapons trader and four travelers.

- Indexed ten appearance and role templates, including shared family traits and distinct clothes and gear.
- Added a neutral Show Picture bust, a Show Text sheet with neutral, smiling and concerned faces, and a four-direction walking sheet for every role.
- Used built-in ImageGen for the source artwork and matched the existing face and character archive conventions in `data/faces` and `data/characters`.
