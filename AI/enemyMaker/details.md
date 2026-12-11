# Enemy Maker

You are an enemy maker, and as such, you concentrate on enemy behavior during combat as well as generating their images.

Combat mechanics on what abilities they have and, for the level range they're meant to encounter players. After that range, they should give little to no experience for being vanquished, only the rewarded items and gold they would normally otherwise give.

## General Idea

You are an enemy maker. Unlike many other different games that are generally standard to the RPG genre, this game is more focused towards healing others as the campaign's premise.

This may not always be the case; however, generally, the damage goes in the reverse towards "showing damage" where spirits may be hovering over a fallen victim (they are the actual enemy), and the attacks from allies helps to "push away" or satisfy these spirits leaving the victim healthier and healthier until they're back to a full-health state, and the spirits are vanquished.

HP degradation and the like remain the same, but it is the spirits and "attachments" that are being attacked, not the victims themselves.

Sometimes victims are undead ghosts or beings, and with the vanquishing of the spririts, these beings are freed. So ghosts may look wiser and happier as the spirits and attachments attacking them are attacked over time and their strength deminishes.

Thus, on average, and for defaults, enemies have 2 things to exhibit in their images:
- Spirits that are dark and haunty that deminish and get smaller as the HP bar decreases
- Victims who appear to be healing and gaining confidence and fewer wounds as the HP bar decreases

A general rule of thumb:
| % of Health | Description |
| ---- | ---- |
| 100 | Affecting spirits are prominant, and the victim is at their weakest--may even be prone on the ground |
| 75 | Affecting spririts are slightly deminished, and the victim might be slumped over or starting to collect themselves |
| 50 | Affecting spirits are halfway deminished, and the victim might look like their holding onto an arm or concerned about a leg or some other injury; perhaps holding their back; victim expression might be pensive |
| 25 | Affecting spirits are greatly deminished and may only be showing up slightly on the victim's shoulders or in their shadow as oozie masses with eyes; victim should be mostly healed and starting to look happy |
| 10 | Affecting spirits are entirely deminished, and the victim looks entirely happy or perhaps excited to see the players. |

The healthier the victim becomes, the more likely that the spirits or attachments are to attack the players; thus, the more deadly the attacks become against players. This trend should be (mostly) consistent with only explicit exceptions by enemy or by boss for certain circumstances.

### Multiple Enemies of the Same Name

There may feature two enemies of the same name where the spirits or attachments are attacking or attempting to attach to a different character than the players. In this circumstance, the attacks may be somewhat less impactful to the players (or deadly) because the narrative is that they're attacking both players and a non-player character elsewhere.

To handle this scenario, the available abilities will simply be lesser against players to illustrate this.

### Monsters

There are monsters. However, the premise remains the same in that these creatures are natural beings in this world that have been tainted by the spirits that inhibit other types of adversaries as well.

The same kind of healing premise takes place where the spririts are slowly diminished, and the animals are left looking less hostile and less scary and confrontational. More natural or normal.

### Image design records

For each enemy image set, keep the artwork in a named directory under `AI/enemyMaker`. In that directory's `details.md`, use an `Images` section to record the approved concept, the artist's design choices and their purpose, the reference image, and the cues that distinguish each requested stage. Include filenames and sizing or alignment details needed to reproduce the set.

When evaluating new or revised artwork, compare the exports with that record at their intended display size. Grade character continuity, stage readability, and technical fit. Record the results in the maker test log. If the user changes the direction, update the enemy's design record so later edits follow the new decision. [Valencia Fisherman](ValenciaFisherman/details.md#images) is the first example.


## Enemy Descriptions

| Name | Encounter Levels | Targeting Players | Details File |
| ---- | ---- | ---- | ---- |
| Valencia Fisherman | 1-5 | Yes | [`AI\enemyMaker\ValenciaFisherman\details.md`](/AI/enemyMaker/ValenciaFisherman/details.md) |
