# Character Makers

Are responsible for generating new characters that are non-enemies and non-players. These are characters that can be interacted with throughout the game by players. As such, Character Makers are allowed to generate events on maps and can modify `data/Map*.json` files as instructed.

## Key Characters

| Name | Player Relationship | AI Details | Character Details |
| ---- | ---- | ---- | ---- |
| Priest of Valencia | None | [`AI/characterMaker/PriestOfValencia/details.md`](/AI/characterMaker/PriestOfValencia/details.md) | [`CharacterLogs/priestOfValencia/details.md`](/CharacterLogs/PriestOfValencia/details.md) |

- Player Relationship - how players relate to the character
- AI Details - `details.md` file location containing key aspects the AI should keep in regards to the character
- Character Details - `history.md` file that tracks, in human terms, what the character has done and how they have interacted with the party

## Generic NPCs

| Role and template | Apparent age | Asset name |
| --- | --- | --- |
| [Innkeeper's daughter](InnkeeperDaughter/details.md) | 16 | `InnkeeperDaughter` |
| [Innkeeper's son](InnkeeperSon/details.md) | 17 | `InnkeeperSon` |
| [Innkeeper](Innkeeper/details.md) | 48 | `Innkeeper` |
| [Innkeeper's wife](InnkeeperWife/details.md) | 41 | `InnkeeperWife` |
| [Ashlynn's mother](AshlynnMother/details.md) | 56 | `AshlynnMother` |
| [Weapons trader](WeaponsTrader/details.md) | 42 | `WeaponsTrader` |
| [Traveler in olive](TravelerOlive/details.md) | 31 | `TravelerOlive` |
| [Traveler in slate](TravelerSlate/details.md) | 36 | `TravelerSlate` |
| [Traveler in rust](TravelerRust/details.md) | 58 | `TravelerRust` |
| [Traveler in umber](TravelerUmber/details.md) | 24 | `TravelerUmber` |

Choose the asset name in **Show Text** or **Show Picture**. The face sheet's first three slots are neutral, smiling and concerned. For **Event Image**, choose the same name with a leading `$` and use character index 0. Walking rows are down, left, right and up. Each row has two steps around an idle frame.

### Art prompt

Built-in ImageGen used each template's appearance as the character design for a three-column, five-row game atlas. The first row requested matching painted fantasy JRPG busts with neutral, smiling and concerned expressions. Four rows requested 16-bit chibi walk cycles facing down, left, right and up, with two steps around an idle pose. The prompt requested consistent clothes, hair and gear, transparent backgrounds and clear gutters.
