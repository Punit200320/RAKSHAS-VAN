# RAKSHAS VAN — YUGON KA SANGRAM
## The Chronicles of Dharma • Championship 2D Edition

**Live Demo:** [Play Rakshas Van](https://rakshas-van-five.vercel.app/)

This is a **2D** side-scrolling belt-action adventure, based on the supplied Definitive project. No 3D block models. Inspired by Indian mythology; the player's encounters are fictional shadow manifestations, not replacements for divine heroes or claims of historical events.

### Run and deploy
- Open `PLAY_CHAMPIONSHIP.html` directly in a browser. All art, JS and CSS are embedded; offline, no backend or paid API.
- For development, Node 18+ is needed only for build/local server: `npm run build`, `npm run dev`, or `npm run preview`.
- Vercel: project root frontend, framework Other, build npm run build, output directory dist. Included vercel.json sets these values.
- Render static site: root frontend, build npm run build, publish dist.
- No runtime external dependencies.

### Play
WASD/arrows move along two ground axes; Shift sprint; Space sword combo (hold to repeat); X heavy; C dash attack; Q dodge; F guard/parry; E divine Astra; G activate nearby glowing ward; Esc pause; R restart. Mobile touch buttons included but no device validation here. Story difficulty recommended for first play.

Each realm: fight two guardians, activate the ward with G, fight the boss, recover a fragment (or cosmic light in final realm), finish reward and map scene. Follow the eastbound road/arrow. The first five fragments lead to sixth realm Kaalmaya. Checkpoints persist by chapter in browser localStorage where supported.

- Green Sanjeevani: +25 HP and +40% sprint speed for 8s.
- Purple Maran Shraap: −15 HP and movement slow for 5s; avoid by changing lane.
- Amrit: +25 HP and +25 energy. Vajra: 10s damage reduction.
- Vayu improves dodge recovery after first fragment; Vajra grants shield on subsequent fragment pickup; Agni increases Astra radius and damage after third fragment. Divya is a story/codex unlock, not a complete illusion-reveal mechanic.
- Three difficulties alter damage, enemy HP and recovery duration.
- Boss Rush: consecutive boss encounters; Judging Demo: one chapter with insights; chapter select and codex unlock with progression.
- AI Insights available in Settings; toggle Adaptive AI to compare weighted vs baseline behavior.

### Modules
`campaign.js` defines six regions and mythology adaptation notes. `ai.js` implements decaying player-action profile and weighted intent decisions, reaction delays, variation and cooldowns. `game.js` fixed-step state, stamina, status effects, directional attack hit events and progression. `camera.js` handles camera bounds and map freeze. `animation.js` clip events and frame timelines. `art.js` render 2D character sprites, scrolling landscapes, atmospheric effects and cinematic art. `ui.js` menus, cutscene controls, HUD, codex and save/continue. `audio.js` original synthesized audio with master/music/ambient/effect gains and compressor. `build.cjs` creates embedded standalone and dist.

### QA
See qa/championship-tests.txt (source, real native raster Canvas screenshots), qa/standalone-tests.txt (same logic in generated HTML in VM), qa/browser-report.txt (browser startup failure). Test suite checks loaded assets and frame references, animation event once, 40s eight-scene intro, pause/resume wiring, active frames, directional hitboxes, parry, death/fragment, three boss phases, six environments, item effects, sprint/curse expiration, adaptive decision reason, checkpoint and ward, full Story-mode simulated run, boss rush transition and idle loss/restart. Browser executable missing in this execution environment; real Chrome DOM, audio output, performance, touch, fullscreen and complete manual play not verified. No FPS claim. To run raster QA locally install optional @napi-rs/canvas; browser smoke requires Playwright plus browser, e.g. set CHROMIUM_PATH.

### Cultural source notes
Tadaka and Meghnad draw on the Valmiki Ramayana; Bakasura on Mahabharata; Mahishasura on Devi Mahatmya; Hiranyakashipu on Bhagavata Purana and Vishnu Purana. These are broad source attributions, not scholarly verse citations or direct retellings. Vir, Dharma Mani, Kaalmaya, shadow manifestations, abilities and realm events are original fictional adaptations. Sanjeevani sprint effects and Maran damage are fictional game mechanics. No unsupported quotations or historical assertions. Codex includes source labels and gameplay strategy.

### Asset credits
Original user-provided Definitive project art retained for Vir, Tadaka, Hiranyakashipu and earlier opening scenes; original generated artwork added for six realms, chapter cinematics, four boss designs and eight poses each, item icons and map. No commercial game characters or music copied. Audio uses original synthesized tones, no samples. Generated art may contain slight pose/style discrepancies. No external asset licenses claimed.

### Scope
This is a substantial playable 2D upgrade, not a full AAA production or guarantee of contest victory. Some clips reuse poses (not 8–12 distinct drawings for every movement), Mahishasura phase changes size/charge instead of a full separate buffalo transformation, all ward objectives use a shared interaction system, and not all bespoke puzzles/destructible objects/voice narration/advanced audio or gamepad features in the large brief were implemented. Environment has a scrolling artwork layer and separate moving foreground effects, not independently hand-authored depth layers. See audit for comparison.
