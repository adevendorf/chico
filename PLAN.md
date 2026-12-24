# Chico and the Missing Moonbone

At midnight, the Moon Clock scatters its ten glowing bones across the city. The Puppy Robot Catchers mistake them for stolen treats and chase every pup in sight. Detective Chico has until sunrise to put the clock back together. The dawn deadline is part of the story. Players can take their time.

## Playtest gates

Each phase ends with a playable build. Wait for player feedback and approval before beginning the next phase.

1. **First case** — Title, controls, one house course, jump and stomp, biscuit trail, shield, lives, checkpoint, music, sound effects and first Moonbone. Test jump distance, enemy readability, touch comfort and whether the level feels fun to replay.
2. **Neighborhood** — Refine movement from feedback. Add cases 2–4, a case map, local saves, level replay and optional clues. Introduce extra lives, speed and invincibility. Test difficulty and whether new players understand buffs.
3. **Harbor** — Add cases 5–7, moving decks, swimming, currents and a bubble shield. Test changing movement modes and checkpoint placement.
4. **Sky and finale** — Add cases 8–10, gliding and flight, the clock repair and ending. Test the complete story and difficulty curve. Each new case ships with a distinct music loop and environmental sounds.
5. **Tablet release candidate** — Tune for real iPad and Android screens, landscape safe areas, simultaneous touches, audio interruptions, offline install and accessible controls. Test with ages 8–12, including restarting and resuming without help. Decide on store packaging after device tests.

## The ten cases

| # | Place | Clue and action |
|---|---|---|
| 1 | Moonlit Manor | A crash wakes Chico. Follow the biscuit trail across bookshelves to a Moonbone by the window. Tire marks lead outside. |
| 2 | Pawprint Street | Follow the tracks over delivery carts. A red collar tag points to the market. |
| 3 | Midnight Market | Race rolling fruit and hop awnings. Find a muddy park ticket. |
| 4 | Firefly Park | Bounce between tree houses and dodge sprinklers. A ferry whistle answers the fourth bone. |
| 5 | Biscuit Pier | Cross swinging crates and gulls. Spot the robots loading a tugboat. |
| 6 | The Salty Slipper | Climb the bobbing deck. A loose crate tips a glowing bone overboard. |
| 7 | Bubble Bay | Swim through kelp and bubble currents. A waterproof map shows a secret lighthouse entrance. |
| 8 | Lantern Lighthouse | Ride updrafts past rotating beams. Find a glider and the robot dispatch log. |
| 9 | Cloud Patrol | Fly between balloons. Learn that the clock's broken signal sent the robots chasing pups. |
| 10 | The Moon Clock | Cross sky gears and bounce on the chief Catcher to switch it off. Return all ten bones and turn the Catchers into rescue helpers. |

## Rules to carry forward

Moonlit Manor spans 2,040 world pixels. Cases 2–4 are about 20% longer. The harbor cases increase in both distance and challenge. Use the harbor playtest to set the pace for cases 8–10, accounting for flight speed.

| Harbor case | Length | Gaps | Flags | Challenge |
|---|---:|---:|---:|---|
| Biscuit Pier | 3,300 | 3 | 3 | Swinging crates, diving gulls and quicker robots |
| Salty Slipper | 3,680 | 4 | 4 | Bobbing decks, rolling barrels and wider jumps |
| Bubble Bay | 4,050 | 2 | 5 | Dive through twelve reef openings with moving hazards and eight currents |

Phase 5 and the two additional adventures are available for playtesting. Underwater, hold Up to rise, release it to sink slowly and hold Down to dive. Upward currents slow an idle descent. The tablet puts these buttons together on the right. Swimming has no breath timer. A flag saves one resumable checkpoint per slot. Completed cases, best scores and clues persist locally.

## Sky and finale playtest

| Case | Length | What to try |
|---|---:|---|
| Lantern Lighthouse | 4,220 | Hold jump in blue wind, glide over the five gaps and release to land. Dodge the red tips of rotating beams. |
| Cloud Patrol | 4,540 | Cross both launch gaps and steer with Up and Down. Fly between balloons and try the eight-second biscuit magnet. |
| The Moon Clock | 4,820 | Cross the gear works and land on the Chief Catcher until the switch shuts off. Each stomp turns off one red light. |

The map opens every case for testing. Winning the last case first leaves the other Moonbones available. Collect all ten in any order and choose Fix Clock to see the ending. The first ending is preserved as Book 1. See PLAY.md for the added books, difficulty, save slots and offline setup.

## Course rules

Every level must include at least one open gap that requires a jump, with a clear landing area and an arc of biscuits. Test that walking or sprinting alone cannot cross it and a normal running jump can. Use a broken floor after the manor flag, a street excavation, a gap between market roofs, a broken park bridge, missing pier planks, an open cargo hatch, a split rock ledge before diving, a missing lighthouse landing, a gap between launch decks before flight, and a break between clock gears.

Single player. Left and right move, Up or Space jumps, Down drops through shelves. Hold jump for height. Hold either Shift key to sprint or tap RUN on touchscreens to toggle sprint. In water and air use Up and Down for vertical control. Keep a touch equivalent for every action. Stomp from above, avoid side contact. A shield absorbs one hit. Extra Life adds a retry, Super Speed boosts running, Invincibility protects on contact, and Magnet draws biscuits closer. Give temporary powers visible countdowns. Keep main routes possible without powers and put optional rewards on trickier paths.

## Release candidate

The game now includes 20 independent books, each with ten cases. Book 2 follows the runaway Star Rail. Book 3 restores the northern rescue beacons. The original cases and saves remain in the first book. All 200 cases can be replayed individually.

Run `node tests/neighborhood.cjs` from the project directory for progression, gap, movement, slot isolation, reset and resume checks. Normal-mode runs cover all 200 cases. The other settings have automated gap and enemy-count checks. Physical tablet checks, playtesting with ages 8–12 and store submission remain outside the verified build.


## Mobile and campaign expansion

Books 4–10 add 70 cases built from new and existing route sections. The new obstacles and movement features include lanterns, bees, meteor strikes, conveyors and drums. Use the map heading to navigate directly to a book. Each book has an independent completion screen. Slot progress and saved flags retain their original case numbers.

Test both thumb layouts in landscape and portrait. Check held directions, diagonal movement, sliding between arrows, simultaneous jumping and steering, interruption and rotation. See PLAY.md for the controls and book list.


## Books 11–20

Cases 101–200 introduce ten more mysteries, 60 tower crossings and ten new bosses. The Paw Shop saves equipment per slot. Across both halves of the campaign, 81 red doghouses lead to bonus vaults. Six 24-second music cues were edited from an original Sound recording, with short fades for transitions. The service worker includes the WAV files in each offline release.
