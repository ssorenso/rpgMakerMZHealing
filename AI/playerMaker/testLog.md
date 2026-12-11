# PlayerMaker test log

## 2026-12-08 — Ashlynn Bryers, version 0.2.0

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Project safety | Pass | Used built-in ImageGen and installed tools for asset packing and tests. All engine interactions used an isolated test session. |
| Instruction coverage | Pass | Reviewed the three looks at game size against the costume brief. Corrected the braid in the hood-back walking and seated front views and made it visible over the folded hood in the full-length picture. All three looks include movement, damage, eight expressions, a picture and side-view battle motions. |
| Relevant checks | Pass | In headless Chrome the project engine added actor 13 to the party, changed her graphics through all three outfits, selected 72 map cells and 162 battle cells, drew 24 Show Text expressions and loaded all three Show Picture illustrations. |
| Existing tests | N/A | No playerMaker test runner or package test script exists. Normal boot stops at the project's unset player start. The browser test supplied map 002 as the start in memory. |
| Instruction logging | Pass | Change log records the new actor, all three outfit sets and event tracking at version 0.2.0. |
| Test recording | Pass | Verified PNG dimensions and transparency, distinct walking, expression and battle frames, and repeated fixed damage rows. All 15 runtime PNGs and the featured artwork matched their archives byte for byte. Checked the links in Ashlynn's appearance record and event history. |
| Preservation | Pass | Compared every earlier actor record with Git HEAD. The starting party, classes and collision marker retain their prior project data. |

## 2026-12-04 — Reigna Thompson, version 0.1.0

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Project safety | Pass | Built-in ImageGen supplied the art. Installed image tools packed and checked the PNGs. |
| Instruction coverage | Pass | Reviewed the Priest's single-character walking sheet and all four Vincent assets. Counted and located every occupied Vincent cell: 12 walking, three damage, one face and 54 battle. Recorded the positions in Reigna's character record. |
| Relevant checks | Pass | Used this project's character slicing methods and SV motion table to select Reigna's frames in both observer sets. Each walk has 12 distinct frames. Each damage sheet has three distinct top-row reactions, plus three rows that hold their respective poses across every pattern. Each battler has 54 occupied 64 × 64 frames. Face index 0 is populated and the other seven slots are transparent. |
| Existing tests | N/A | The project has no playerMaker test suite or package test command. Validation ran against the PNGs and engine frame-selection code. An editor playtest was not run. |
| Instruction logging | Pass | Change log records the addition of editor-selectable actor art at version 0.1.0. |
| Test recording | Pass | All seven runtime PNGs matched both archived copies byte for byte. All 18 local links in Reigna's record resolved. |
| Preservation | Pass | Added new runtime assets and versioned copies alongside the prior model sheets. Actor creation remains available to the project author. |

## 2026-12-04 — Reigna Thompson, version 0.0.1

| Evaluation point | Grade | Evidence |
| --- | --- | --- |
| Project safety | Pass | Used installed tools and the built-in image generator. Changes are confined to appearance references and playerMaker records. |
| Instruction coverage | Pass | Reviewed the record and both images against the character brief. The silver rings are individually threaded through the iron loop, and the record identifies three as an illustrative count. |
| Relevant checks | Pass | Both PNGs decoded at 1536 × 1024. The two observer views have distinct SHA-256 hashes. Each image matches its corresponding data template byte for byte. |
| Existing tests | N/A | No playerMaker test suite or package test script was present. |
| Instruction logging | Pass | The playerMaker change log records the appearance archive as a minor change. |
| Test recording | Pass | Results recorded here for the first reference set. |
| Preservation | Pass | The index retains Reigna's identity, class and long-term flag. The versioned templates preserve each observer view for future comparisons. |
