# Chico and the Missing Moonbone

Open index.html to play. Select **Case Map**, then choose a case. **Prev** and **Next** switch books. Tap the book title or press **B** on the map to jump directly to any of the 20 books. All cases are open for playtesting. Complete any book's ten cases in any order to see its ending.

| Book | Cases | Mystery |
|---|---|---|
| Missing Moonbone | 1–10 | Repair the Moon Clock and stop the Catchers chasing pups. |
| Star Rail | 11–20 | Track down the runaway train and restore its brakes. |
| Aurora Rescue | 21–30 | Light the beacons and guide the lost scouts home. |
| Bellwood Fair | 31–40 | Bring back the music at the fair. |
| Coral Crown | 41–50 | Find the missing crown on the reef. |
| Ghost Library | 51–60 | Recover the missing pages. |
| Wildflower Way | 61–70 | Help the queen restore bee mail. |
| Volcano Vault | 71–80 | Start the cooling pumps. |
| Orbit Express | 81–90 | Fix the runaway satellite. |
| Moonbone Legend | 91–100 | Restore the rescue stations and reach Century Tower. |
| Clockwork Bay | 101–110 | Fix the tide clock. |
| Jelly Jungle | 111–120 | Rescue the tree pups. |
| Lantern Lake | 121–130 | Recover the festival lights. |
| Frost Peaks | 131–140 | Unbury the ski lodge. |
| Dino Dig | 141–150 | Recover the museum skeletons. |
| Neon Arcade | 151–160 | Rescue the high scores. |
| Storm Post | 161–170 | Track down the missing mail. |
| Toy Factory | 171–180 | Free the toymakers. |
| Crystal Caves | 181–190 | Restore the colors of the crystals. |
| Lunar Capital | 191–200 | Power the moon with the last ten bones. |

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Move | Left and Right | Left and Right on the cross |
| Jump | Up or Space | Up on the cross or JUMP |
| Sprint | Hold Shift | Tap RUN to toggle |
| Drop through platforms | Down | Down on the cross |
| Swim and fly | Up and Down | Up and Down on the cross |
| Enter a red doghouse | Down at the door | Down on the cross |
| Paw Shop | T on the title or map, arrows and Enter | Shop, then Buy |
| Use rocket pack or call pals | X | Jet or Pals |
| Pause | Escape or P | Pause icon |
| Sound | M | Speaker icon |
| Choose a case | Arrows and Enter | Tap a card |
| Change books | Page Up and Page Down | Prev and Next |
| Saves and difficulty | S and D on the map | Slot and difficulty buttons |
| Resume a saved flag | C on the map or title | Resume button |

Hold jump for height. Land on robots from above. Hold jump in blue updrafts to glide, then release to land. Chico slowly sinks in water unless you hold Up. The red-tipped spinning lights, bats, puffers and electric rails are hazards. Watch for red flashes and use the higher paths.

Slide one thumb around the cross to change direction or hold diagonally. Use the other thumb for JUMP or tap RUN to toggle sprinting. Rotation pauses play. To switch hands, pause and tap the jump-side button to swap hands. Rotate to landscape for the largest game view. In portrait, buttons move below the game.

## Towers and treasure

On the map, open the book title, choose **101–200**, then try **Clockwork Bay**. In a Tower case, the road leads straight to a wall of staggered platforms. Climb from the first flag, cross the glowing beacon at the top, then descend to the next flag. Tap Down to drop through each ledge. Sparkling biscuits on the way down are worth five coins.

Look for a red doghouse in Case 1. Press Down at the door to enter a vault with 88 double coins worth up to 176 coins. Leave through the bottom right door to rejoin the case farther ahead. You can enter once per run. Each regular biscuit adds one coin to the active slot.

## Paw Shop

Each upgrade stays in its slot until you erase that slot. Select an owned item to take it off or equip it again for free.

| Gear | Coins | Effect |
|---|---:|---|
| Puppy Boots | 85 | Run and sprint 15% faster. |
| Big Bone | 135 | Grow bigger and block one hit per life. |
| Extra Life | 175 | Start every case with one more life. |
| Rocket Pack | 270 | Fly briefly on ground routes. Steer with the arrows and land to recharge. |
| Puppy Pals | 325 | Call six pups for two hits once per boss encounter. |

Bosses take four hits on Easy, five on Normal, six on Hard and seven on Extreme. Jump on the red switch. Wait until it turns red again before the next stomp.

## Saves and starting over

Select **Slot** on the title screen or map. Each of the three slots has separate Moonbones, clues, best scores, difficulty and one saved flag. Original progress uses Slot 1 when opened at the same location in the same browser.

Each flag replaces the previous checkpoint for that slot. Resume restores the case at that flag with its saved difficulty, lives, biscuits and collected items. Temporary powers and moving obstacles restart. Finishing the saved case or losing its last life clears the checkpoint. Starting a case from the map plays it from the beginning.

To erase one slot, select it first, reopen **Slot**, choose **Start Over** and verify the slot number. Choose **Erase Slot** to confirm or **Cancel** to keep the save. On a keyboard, R opens the warning, Y confirms and Escape cancels. Difficulty stays selected. Sound and control layout are shared across slots.

## Difficulty

Choose a difficulty on the map before starting a case. Easy gives five lives, shorter jumps and fewer enemies. Normal keeps the original routes. Hard adds wider jumps and more patrols. On Extreme, jump at the colored edge and hold for the full jump. Blue signs allow a regular run. Red signs call for sprint speed before takeoff. A book can be completed across different settings.

## Tablet and offline use

Keep the game files together, including the music folder. Direct file play uses local assets. For the installable version, serve the folder as a static site over HTTPS, open it while online and use the browser's install or home screen option. Allow the first load to finish before going offline. Localhost also works for development. A local file URL does not install the service worker.

Progress uses browser storage. A different browser, device, installed app or site address can have separate saves. Clearing site data can erase them.

## Publishing an update

Run `node scripts/version.cjs` after editing the game and before publishing the folder. It updates the script URLs in `index.html` and the offline cache in `offline.js` with the same content-based release ID. Publish both files along with the game assets. Configure any hosting cache to revalidate HTML and respect query strings.
