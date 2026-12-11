# Character Logs

Details, for each character, how they have interacted with the players in the past. This is a human entry log that can be filled in by AI that assists in tracking when things have changed for a particular character that is deemed important enough to track long-term.

## Entry Tracking

Each new character of this type should follow by the instructions of:
1. Create a directory following the character's name in PeakCode
2. Under that directory, create a `history.md`, and track the event history

### Format

Of each entry should follow:
```md
# <Name>
## Events

### <human terms of what the event covered>
#### Dialogue
- <entry0 of dialogue in the event>
- <entry1>
- ...
- <entryN>
#### Actions
- <action character took or event covered>
```
Dialogue can include player dialogue as well, and that is to be expected! Prompts can be handled by nested bullets covering which decision lead to which dialogue tree. Other characters' dialogue can also show up in an event. These things are okay, and either a Character Maker or an Event Maker can add an event to such files.

Outside tools such as `grep` and other can capture who actually sent such dialogue across multiple characters' events; thus, it is not entirely important that all characters for a particular event feature that event. This helps to track which character's image was used to stimulate the event from the player's prospective.

For those events that do not feature a particular character, the first character that is not a player that provides dialogue will feature the event.