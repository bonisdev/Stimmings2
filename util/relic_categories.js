//  = = = = = = = = =   THE RELIC CATEGORIES   = = = = = = = = =
//
//  What KIND of relic each one is, and the sound it makes the moment a tier relic BECOMES it.
//
//  CPU side only. Nothing here reaches the GPU, the sim, the input log or a save, so it can be
//  retuned freely: no save, replay or map changes with it.
//
//      the CATEGORY    is how a relic is drawn in the relic HUD - the picture behind its sprite
//                      on its card, on a key it is bound to and in flight (index2.html, THE
//                      RELIC CATEGORIES) - and the label over its HELP-mode hover text.
//      the COLLAPSE    is the sound for the moment the census turns a tier relic into one
//                      specific relic (catalogRelicType() in src/examples/Ex9_Stimmings2.js, off
//                      relicPickHash - deterministic, so a replay makes it on the same tick). It
//                      is NOT the relic's own sound on the map, which is its entity row's: that
//                      one plays when it is dropped, this one when it is found.
//
//  Who reads it:
//      util/scruncher.js        checks every name below, and RELIC_POOLS, before anything is written, and
//                               bundles the collapse sounds RELIC_KINDS names (and only those)
//      compile.js               puts this file at the top of the bundle, with each category's
//                               art baked in beside it as RELIC_CATEGORY_ART
//                               (util/relic_category_sheet.js) - so index2.html has all of it
//                               from page load, before any world exists
//
//  ADDING A RELIC, two lines, and the build stops and names it if either is missing:
//      1. a row in RELIC_KINDS, in its category's section (each section says what belongs in it)
//      2. its name in RELIC_POOLS (src/examples/Ex9_Stimmings2.js), in its category's THEMED tier - THE
//         TIERS below say which. It may be in any of the mixed tiers 1 to 5 as well
//  ADDING A CATEGORY: a row in RELIC_CATEGORIES, its picture in util/relic_category_art/, and its id in
//  the list "of" of one themed tier. The HUD builds its styles from this list.
//  THE ORDER OF THIS TABLE IS THE ORDER ON SCREEN: a player's stash is drawn category by category, and in a
//  category in the order of its rows here.


//  THE CATEGORIES
//      id      what a relic names below (and the HUD's class: relic-cat-<id in lower case>)
//      name    what the HUD calls it
//      art     its picture, util/relic_category_art/<art>: a 22 x 22 PNG, every pixel opaque or
//              clear, drawn at a whole 3x, 2x or 1x (4x on a key) behind the relic's sprite,
//              which covers its middle 16 x 16 - so the outer three pixels all round are the
//              frame a category is known by
//      best    where its relics are best dropped, one of RELIC_PLACES' ids, for every relic of it that
//              does not say best itself
var RELIC_CATEGORIES = [
    { id: 'ECONOMY',   name: 'Economy',   art: 'economy.png',   best: 'HOME' },
    { id: 'WARRIOR',   name: 'Warrior',   art: 'warrior.png',   best: 'FRONT' },
    { id: 'EXPLOSIVE', name: 'Explosive', art: 'explosive.png', best: 'STRIKE' },
    { id: 'WILD',      name: 'Wild',      art: 'wild.png',      best: 'STRIKE' },
    { id: 'KING',      name: 'King',      art: 'king.png',      best: 'KING' },
    { id: 'UTILITY',   name: 'Utility',   art: 'utility.png',   best: 'HOME' },
    { id: 'MYSTERY',   name: 'Mystery',   art: 'mystery.png',   best: 'KING' }
];


//  THE TIERS - what a relic casing can hold, 1 to 10 in order. A higher tier is NOT a better one: a tier is a
//  hand-picked list, and a find is one relic drawn from it, each as likely as the next. The lists themselves are
//  RELIC_POOLS in src/examples/Ex9_Stimmings2.js, one per row here, in this order.
//      relic   the tier relic that comes out of its casing
//      name    what the tier is about. '' for tiers 1 to 5, which are mixed
//      of      the categories a THEMED tier holds: every relic of these, and no other. The build checks it, and
//              every category has exactly one such tier - so a new relic always has a tier it belongs in
//      label, icon, color, weight     the find's row in the feed. weight: 'minor', 'normal' or 'major'
//  Their casings are NU_RELIC_CASING_ENT rows (util/all_ents.js), laid on the map by RELIC_TILE_RELICS (src/mapgenner.js).
var RELIC_TIERS = [
    { relic: 'ent_relic_tier_one',   name: '',             of: [],                               label: 'Tier One',   icon: '✦',  color: '#9fd2e4', weight: 'minor'  },
    { relic: 'ent_relic_tier_two',   name: '',             of: [],                               label: 'Tier Two',   icon: '✧',  color: '#6fd7ff', weight: 'minor'  },
    { relic: 'ent_relic_tier_three', name: '',             of: [],                               label: 'Tier Three', icon: '💎', color: '#c9a6ff', weight: 'normal' },
    { relic: 'ent_relic_tier_four',  name: '',             of: [],                               label: 'Tier Four',  icon: '🔷', color: '#ffcf6f', weight: 'major'  },
    { relic: 'ent_relic_tier_five',  name: '',             of: [],                               label: 'Tier Five',  icon: '👑', color: '#ff6fae', weight: 'major'  },
    { relic: 'ent_relic_tier_six',   name: 'Demolition',   of: [ 'EXPLOSIVE' ],                  label: 'Tier Six',   icon: '💥', color: '#ff8a4d', weight: 'normal' },
    { relic: 'ent_relic_tier_seven', name: 'Homestead',    of: [ 'ECONOMY' ],                    label: 'Tier Seven', icon: '🏡', color: '#ffd35a', weight: 'normal' },
    { relic: 'ent_relic_tier_eight', name: 'Warpath',      of: [ 'WARRIOR' ],                    label: 'Tier Eight', icon: '⚔',  color: '#ff5d6c', weight: 'normal' },
    { relic: 'ent_relic_tier_nine',  name: 'Wilds',        of: [ 'WILD' ],                       label: 'Tier Nine',  icon: '🌿', color: '#7fd18f', weight: 'normal' },
    { relic: 'ent_relic_tier_ten',   name: 'Crown Jewels', of: [ 'KING', 'UTILITY', 'MYSTERY' ], label: 'Tier Ten',   icon: '⚜',  color: '#c58bff', weight: 'normal' }
];


//  THE COLLAPSE SOUNDS - every sound a relic below may name (STAD keys, util/ents_consts.js) and
//  how loud it plays, from just above 0 to 2. The sounds were made at very different levels;
//  these bring the loudest moment of each to about the same place (-22 dB, measured), so no relic
//  shouts over another. Listed whether a relic uses it or not - only the used ones are bundled.
var RELIC_COLLAPSE_SOUNDS = {
    sfx_relic_quirky_one:   1.00,
    sfx_relic_quirky_two:   0.32,
    sfx_relic_quirky_four:  0.35,
    sfx_relic_nature:       0.56,
    sfx_relic_forgotten:    1.25,
    sfx_relic_synth_one:    0.22,
    sfx_relic_synth_four:   0.25,
    sfx_relic_anvil_one:    0.40,
    sfx_relic_anvil_four:   0.63,
    sfx_relic_drums_one:    0.56,
    sfx_relic_drums_three:  0.32,
    sfx_relic_bongo_two:    0.45,
    sfx_relic_bongo_four:   0.56,
    sfx_relic_deep_bass:    0.32,
    sfx_relic_thud_three:   0.45,
    sfx_relic_thud_four:    0.13
};


//  THE PLACES - where on the map a relic is best dropped (THE BEST SPOT in index2.html). A HELP-mode hint
//  on the page: it reads the board and never writes it. Of the cells its team may place on now, the best
//  is the one with the most points, all of them whole numbers; a draw goes to the one nearest the king,
//  then to the lowest y, then x. So the same board always has the same answer, wherever the camera is.
//      say     the hint's words
//      bare    ...instead, when there is nothing at all of the first thing it counts
//      none    ...and when there is nothing of `need` to be had: then no mark is drawn
//      need    what the place is about: without any of it in reach there is no best place
//      near    points off for every cell between it and the king
//      count   what is counted round the cell: [ what, how far, points each, the most that count ]. How far is
//              cells every way, or [ left, down, right, up ], 0 or more each; null is the relic's own blast,
//              or 8. A relic with a line counts `foe` along the line instead
//      toward  points off for every step from it to the nearest shut portal, round the walls. With none known, `other`
//              is the place instead
//  WHAT can be counted, on cells the team can see:
//      foe     what is hostile: gaia's, and the other teams' fighters and homes
//      home    the team's own buildings       mine    anything of the team's
//      wood    trees        metal   metal that is not the team's        mymetal  metal that is
//      dead    the dead     casing  relic casings       rock  walls nobody owns
//      open    empty cells  dark    cells the team can NOT see
//  A relic with a `size` goes where all of its ground is empty, if there is such a place.
var RELIC_PLACES = {
    HOME:    { say: 'Among your own buildings, away from the fight.', bare: 'You have no buildings here yet: near your king.', near: 1,
               count: [ [ 'home', 8, 12, 6 ], [ 'open', 3, 2, 49 ], [ 'foe', 14, -40, 20 ] ] },
    FRONT:   { say: 'Between your king and the enemy.', bare: 'No enemies in sight: near your king.', near: 2,
               count: [ [ 'foe', 18, 10, 30 ], [ 'foe', 3, -30, 9 ], [ 'open', 2, 3, 25 ], [ 'home', 6, -5, 6 ] ] },
    STRIKE:  { say: 'Where the most enemies are in reach.', none: 'No enemies near any ground you hold. Keep it.', need: 'foe', near: 1,
               count: [ [ 'foe', null, 20, 60 ], [ 'mine', null, -15, 40 ] ] },
    KING:    { say: 'Beside your king.', near: 8,
               count: [ [ 'open', 3, 2, 49 ] ] },
    HAVEN:   { say: 'Safe ground, among your own buildings.', bare: 'You have no buildings here yet: open ground of yours.', near: 0,
               count: [ [ 'home', 10, 10, 8 ], [ 'open', 2, 2, 25 ], [ 'foe', 18, -40, 30 ] ] },
    // A king set down beside anything hostile dies on the spot, so never next to the portal's spikes
    PORTAL:  { say: 'On the way to the portal, clear of its spikes.', toward: 1000, other: 'HAVEN', near: 0,
               count: [ [ 'foe', 1, -100000, 8 ], [ 'open', 1, 2, 9 ] ] },
    WOOD:    { say: 'In the thickest wood you hold.', none: 'No wood near any ground you hold. Keep it.', need: 'wood', near: 1,
               count: [ [ 'wood', 10, 6, 200 ] ] },
    METAL:   { say: 'Where the most loose metal is.', none: 'No loose metal near any ground you hold. Keep it.', need: 'metal', near: 1,
               count: [ [ 'metal', 14, 6, 60 ], [ 'mymetal', 14, -40, 20 ] ] },
    DEAD:    { say: 'Where the most dead lie.', none: 'Nothing dead near any ground you hold. Keep it.', need: 'dead', near: 1,
               count: [ [ 'dead', 10, 8, 60 ] ] },
    CASING:  { say: 'Near the most casings nobody has opened.', none: 'No casings near any ground you hold. Keep it.', need: 'casing', near: 1,
               count: [ [ 'casing', 20, 20, 20 ] ] },
    ROCK:    { say: 'With the most rock to its right.', none: 'No rock to the right of any ground you hold.', need: 'rock', near: 1,
               count: [ [ 'rock', [ 0, 2, 24, 2 ], 5, 125 ] ] },
    DARK:    { say: 'At the edge of what you can see.', need: 'dark', none: 'You can see all of it already.', near: 1,
               count: [ [ 'dark', 14, 1, 841 ] ] },
    CROWD:   { say: 'In the thick of your own team.', need: 'mine', none: 'Nobody of yours to hide.', near: 1,
               count: [ [ 'mine', 10, 10, 80 ] ] }
};


//  EVERY RELIC - keyed by its STAD name:
//      category    one of RELIC_CATEGORIES' ids
//      sfx         its collapse sound, one of RELIC_COLLAPSE_SOUNDS
//      pitch       in semitones, -12 to 12. Relics that share a sound are told apart by it
//      does        what happens when it is dropped, in 45 characters at most: the line a player reads on
//                  the find's row, in the hover box and at the cursor while it is armed
//      size,start  the ground it needs, in cells: [ across, down ], and which of those cells the click is, counted
//                  from the top left: [ 8, 15 ] is 8 to its left and 15 above it. Drawn on the ground while it is armed
//      blast       how many cells every way a blast of its goes, where it is dropped. Drawn too, in orange
//      line        [ how far, how wide to each side ]: the same for one that is aimed
//      aim         true: it lands pointing away from its king. Its row has to say so as well (aim: true, all_ents.js)
//      best        where it is best dropped, one of RELIC_PLACES' ids, when that is not its category's
//      later       true: a relic that waits to be built. It turns into nothing yet, and no tier has it. None today
//      copy        true: what it turns into may be copied with the eye dropper, and may look like
//                  something else. Without it the build wants a picture of its own for that, and a cost
//                  nobody can pay (CL.BP_UNN_BUILD_COST): a relic is an event, not a cheap building
var RELIC_KINDS = {

    // ECONOMY - what makes more: builders, homes, town centers, goods and gold. A relic goes here if you are richer after it.
    ent_relic_super_auto_builder:                   { category: 'ECONOMY',   sfx: 'sfx_relic_quirky_four',  pitch:   0, copy: true, does: "A builder walks out a yard of odd things." },
    ent_relic_super_auto_std_farm_builder:          { category: 'ECONOMY',   sfx: 'sfx_relic_synth_one',    pitch:   0, copy: true, does: "A builder walks out a whole farm." },
    ent_relic_super_auto_std_church_builder:        { category: 'ECONOMY',   sfx: 'sfx_relic_synth_four',   pitch:   0, copy: true, does: "A builder walks out a church and its yard." },
    ent_relic_qbuildtent:                           { category: 'ECONOMY',   sfx: 'sfx_relic_anvil_one',    pitch:   0, copy: true, does: "A tent that makes builders." },
    ent_relic_eco:                                  { category: 'ECONOMY',   sfx: 'sfx_relic_synth_one',    pitch:   6, does: "A garden of 80 things. Copy what you like.", size: [ 24, 24 ], start: [ 8, 15 ] },
    ent_relic_qstdtc:                               { category: 'ECONOMY',   sfx: 'sfx_relic_anvil_four',   pitch:   0, copy: true, does: "A town center sets itself up here." },
    ent_relic_loot_run:                             { category: 'ECONOMY',   sfx: 'sfx_relic_quirky_one',   pitch:   4, does: "Six chests make a run for it. Catch them!" },
    ent_relic_qetc:                                 { category: 'ECONOMY',   sfx: 'sfx_relic_anvil_four',   pitch:   3, copy: true, does: "A better town center sets itself up here." },
    ent_relic_population_bomb:                      { category: 'ECONOMY',   sfx: 'sfx_relic_thud_three',   pitch:   5, does: "Boom: 40 homes, wherever it lands." },
    ent_relic_town_box:                             { category: 'ECONOMY',   sfx: 'sfx_relic_drums_one',    pitch:   4, does: "A whole town unpacks itself. Stand clear.", size: [ 25, 25 ], start: [ 12, 12 ] },
    ent_relic_midas_wood:                           { category: 'ECONOMY',   sfx: 'sfx_relic_synth_four',   pitch:   5, does: "The wood turns to gold. Harvest it, fast.", best: 'WOOD' },
    ent_relic_clan_banner:                          { category: 'ECONOMY',   sfx: 'sfx_relic_drums_three',   pitch:   2, does: "A goblin clan of your own. It wants a wood.", best: 'WOOD' },
    ent_relic_trophy_banner:                        { category: 'ECONOMY',   sfx: 'sfx_relic_drums_three',   pitch:  -5, copy: true, does: "It stood over the longhouse: the Clan Banner.", best: 'WOOD' },
    ent_relic_dynamo:                               { category: 'ECONOMY',   sfx: 'sfx_relic_anvil_one',   pitch:   2, does: "Robots fetch metal, ingots come out.", best: 'METAL' },
    ent_relic_trophy_dynamo:                        { category: 'ECONOMY',   sfx: 'sfx_relic_anvil_one',   pitch:  -7, copy: true, does: "It stood in the plating: the Dynamo.", best: 'METAL' },
    ent_relic_three_hermits:                        { category: 'ECONOMY',   sfx: 'sfx_relic_quirky_four',   pitch:   6, does: "Crabs in tier 3 casings, and two with axes." },

    // WARRIOR - who fights for you: knights, wizards, towers, commanders, and what makes them. A relic goes here if it takes your side and hits.
    ent_relic_qbarracks:                            { category: 'WARRIOR',   sfx: 'sfx_relic_drums_one',    pitch:   0, copy: true, does: "A barracks sets itself up and trains knights.", best: 'HOME' },
    ent_relic_super_auto_std_barracks_builder:      { category: 'WARRIOR',   sfx: 'sfx_relic_drums_one',    pitch:   3, copy: true, does: "A builder walks out a whole barracks.", best: 'HOME' },
    ent_relic_super_auto_metal_distractor_builder:  { category: 'WARRIOR',   sfx: 'sfx_relic_drums_three',  pitch:   3, copy: true, does: "Metal on spikes. Robots walk onto it." },
    ent_relic_qwizone:                              { category: 'WARRIOR',   sfx: 'sfx_relic_bongo_two',    pitch:   0, copy: true, does: "A wizard who charges, bolts first." },
    ent_relic_qguardtower:                          { category: 'WARRIOR',   sfx: 'sfx_relic_drums_three',  pitch:   0, copy: true, does: "A tower that shoots at your enemies." },
    ent_relic_holyseer:                             { category: 'WARRIOR',   sfx: 'sfx_relic_bongo_four',   pitch:   0, copy: true, does: "It calls holy knights until it ascends." },
    ent_relic_qwiztower:                            { category: 'WARRIOR',   sfx: 'sfx_relic_bongo_two',    pitch:   3, copy: true, does: "A tower that makes wizards.", best: 'HOME' },
    ent_relic_grave_bell:                           { category: 'WARRIOR',   sfx: 'sfx_relic_forgotten',    pitch: -12, does: "Three tolls. Each time, the dead get up.", best: 'DEAD' },
    ent_relic_dwarcmdr:                             { category: 'WARRIOR',   sfx: 'sfx_relic_drums_three',  pitch:  -3, copy: true, does: "A commander. Knights rally round him." },
    ent_relic_masterleader:                         { category: 'WARRIOR',   sfx: 'sfx_relic_bongo_four',   pitch:  -3, copy: true, does: "A master fighter who leads for you.", best: 'KING' },
    ent_relic_trophy_bell:                          { category: 'WARRIOR',   sfx: 'sfx_relic_forgotten',    pitch: -12, copy: true, does: "The Bell Ringer kept it: the Grave Bell.", best: 'DEAD' },
    ent_relic_seal_druid:                           { category: 'WARRIOR',   sfx: 'sfx_relic_nature',        pitch:   3, does: "The Druid comes: throws pines, wakes woods." },
    ent_relic_seal_sapper:                          { category: 'WARRIOR',   sfx: 'sfx_relic_anvil_one',     pitch:  -4, does: "The Sapper comes: powder and kegs, no match." },
    ent_relic_trophy_seal_druid:                    { category: 'WARRIOR',   sfx: 'sfx_relic_nature',        pitch:   3, copy: true, does: "It lay in the Grove Keep: the Druid's Seal." },
    ent_relic_trophy_seal_sapper:                   { category: 'WARRIOR',   sfx: 'sfx_relic_anvil_one',     pitch:  -4, copy: true, does: "It lay in the Powder Works: Sapper's Seal." },
    ent_relic_seal_rainmaker:                       { category: 'WARRIOR',   sfx: 'sfx_relic_nature',   pitch:  -4, does: "The Rainmaker comes: clouds and lightning." },
    ent_relic_seal_lamplighter:                     { category: 'WARRIOR',   sfx: 'sfx_relic_synth_four',   pitch:   7, does: "The Lamplighter comes: hot lamps, flares." },
    ent_relic_seal_mason:                           { category: 'WARRIOR',   sfx: 'sfx_relic_anvil_one',   pitch:   5, does: "The Mason comes: walls, and a small keep." },
    ent_relic_trophy_seal_rainmaker:                { category: 'WARRIOR',   sfx: 'sfx_relic_nature',   pitch:  -4, copy: true, does: "It lay in the Cistern: Rainmaker's Seal." },
    ent_relic_trophy_seal_lamplighter:              { category: 'WARRIOR',   sfx: 'sfx_relic_synth_four',   pitch:   7, copy: true, does: "From the Lighthouse: Lamplighter's Seal." },
    ent_relic_trophy_seal_mason:                    { category: 'WARRIOR',   sfx: 'sfx_relic_anvil_one',   pitch:   5, copy: true, does: "It lay in the Quarry Keep: Mason's Seal." },
    ent_relic_seal_necromancer:                     { category: 'WARRIOR',   sfx: 'sfx_relic_forgotten',   pitch:  -5, does: "The Necromancer comes: bones, and a bell." },
    ent_relic_seal_houndmaster:                     { category: 'WARRIOR',   sfx: 'sfx_relic_nature',   pitch:   5, does: "The Houndmaster comes: a whistle, and meat." },
    ent_relic_trophy_seal_necromancer:              { category: 'WARRIOR',   sfx: 'sfx_relic_forgotten',   pitch:  -5, copy: true, does: "From the Ossuary: Necromancer's Seal." },
    ent_relic_trophy_seal_houndmaster:              { category: 'WARRIOR',   sfx: 'sfx_relic_nature',   pitch:   5, copy: true, does: "From the Kennels: Houndmaster's Seal." },
    ent_relic_seal_merchant:                        { category: 'WARRIOR',   sfx: 'sfx_relic_forgotten',   pitch:   7, does: "The Merchant Prince comes: a till on legs.", best: 'HOME' },
    ent_relic_trophy_seal_merchant:                 { category: 'WARRIOR',   sfx: 'sfx_relic_forgotten',   pitch:   7, copy: true, does: "From the Caravanserai: Merchant's Seal.", best: 'HOME' },
    ent_relic_colossus:                             { category: 'WARRIOR',   sfx: 'sfx_relic_thud_four',   pitch:  -5, copy: true, does: "A bed wants 40 loads. Then he wants a jolt.", best: 'HOME' },
    ent_relic_square:                               { category: 'WARRIOR',   sfx: 'sfx_relic_drums_one',   pitch:  -3, does: "Twenty pikes stand round one man. Steer him." },
    ent_relic_axe_day:                              { category: 'WARRIOR',   sfx: 'sfx_relic_anvil_one',   pitch:  -6, does: "Eight boys find ingots: now eight Headsmen." },
    ent_relic_last_rites:                           { category: 'WARRIOR',   sfx: 'sfx_relic_forgotten',   pitch:   3, does: "Fourteen coffins. Eight Paladins, six dead.", best: 'HOME' },
    ent_relic_toy_box:                              { category: 'WARRIOR',   sfx: 'sfx_relic_quirky_one',   pitch:   7, does: "Eight toy knights. Beaten, they open again." },
    ent_relic_long_roll:                            { category: 'WARRIOR',   sfx: 'sfx_relic_thud_four',   pitch:   2, does: "18 iron balls, three abreast, away from you.", aim: true, line: [ 40, 1 ], best: 'STRIKE' },
    ent_relic_great_web:                            { category: 'WARRIOR',   sfx: 'sfx_relic_bongo_two',   pitch:  -3, does: "A web grows. Then nine Widows wait in it." },
    ent_relic_pocket_orrery:                        { category: 'WARRIOR',   sfx: 'sfx_relic_deep_bass',   pitch:   9, does: "Moons and planets you steer, for two minutes." },

    // EXPLOSIVE - what blows up or burns: powder, mines, gas, fire, storms. A relic goes here if you have to stand back.
    ent_relic_powder_trail:                         { category: 'EXPLOSIVE', sfx: 'sfx_relic_thud_three',   pitch:   0, does: "He lays the powder. You step on the plunger.", aim: true, line: [ 42, 4 ] },
    ent_relic_hot_potato:                           { category: 'EXPLOSIVE', sfx: 'sfx_relic_quirky_one',   pitch:  -6, does: "Tag. They pass it on. Then they all blow up." },
    ent_relic_boom_flock:                           { category: 'EXPLOSIVE', sfx: 'sfx_relic_quirky_four',  pitch:  -6, does: "Eight sheep, eight big bangs. Keep away.", blast: 8 },
    ent_relic_chomper_burst:                        { category: 'EXPLOSIVE', sfx: 'sfx_relic_bongo_two',    pitch:  -6, does: "Eight chompers. They eat, split, then blow." },
    ent_relic_mine_halo:                            { category: 'EXPLOSIVE', sfx: 'sfx_relic_anvil_one',    pitch:  -6, does: "16 mines walk with you. One touch: boom.", best: 'KING' },
    ent_relic_bait_fort:                            { category: 'EXPLOSIVE', sfx: 'sfx_relic_anvil_one',    pitch:  -3, does: "They will come for it. Then you press E.", size: [ 9, 9 ], start: [ 4, 4 ], best: 'FRONT' },
    ent_relic_firebird:                             { category: 'EXPLOSIVE', sfx: 'sfx_relic_deep_bass',    pitch:   6, does: "A burning bird hunts. All it touches burns." },
    ent_relic_dwizard:                              { category: 'EXPLOSIVE', sfx: 'sfx_relic_deep_bass',    pitch:   0, copy: true, does: "A wizard charges up. Then he destroys." },
    ent_relic_thunderhead:                          { category: 'EXPLOSIVE', sfx: 'sfx_relic_drums_three',  pitch:  -6, does: "Ten storms go hunting. Woods will burn." },
    ent_relic_gas:                                  { category: 'EXPLOSIVE', sfx: 'sfx_relic_forgotten',    pitch:  -6, does: "It hunts. Then one spark, and it all goes." },
    ent_relic_black_hole:                           { category: 'EXPLOSIVE', sfx: 'sfx_relic_deep_bass',    pitch: -12, does: "It drags everything in. Then it bursts.", blast: 15 },
    ent_relic_cinder_heart:                         { category: 'EXPLOSIVE', sfx: 'sfx_relic_anvil_one',   pitch:  -3, does: "Fire runs out thirty cells, and leaves ash." },
    ent_relic_trophy_cinder:                        { category: 'EXPLOSIVE', sfx: 'sfx_relic_anvil_one',   pitch:  -3, copy: true, does: "It lay in the kiln: the Cinder Heart." },
    ent_relic_trophy_hole:                          { category: 'EXPLOSIVE', sfx: 'sfx_relic_deep_bass',    pitch: -12, copy: true, does: "It lay in the Dark Castle: a Black Hole." },
    ent_relic_high_noon:                            { category: 'EXPLOSIVE', sfx: 'sfx_relic_deep_bass',   pitch:   3, does: "Eight rays, forty cells. Get out of line!", blast: 40 },

    // WILD - the land and its beasts: woods that move, water that rises, ice, stone that grows, worms. A relic goes here if it is the ground
    // itself, or an animal, that does the work.
    ent_relic_overgrowth:                           { category: 'WILD',      sfx: 'sfx_relic_nature',       pitch:  -6, does: "A jungle, in six seconds. It strangles." },
    ent_relic_thumper:                              { category: 'WILD',      sfx: 'sfx_relic_thud_four',    pitch:   0, does: "THUMP. Worms, wolves and rats come. Run.", blast: 8 },
    ent_relic_truffle_worm:                         { category: 'WILD',      sfx: 'sfx_relic_quirky_two',   pitch:  -6, does: "It digs to casings and opens them for you.", best: 'CASING' },
    ent_relic_moat:                                 { category: 'WILD',      sfx: 'sfx_relic_nature',       pitch:  -9, does: "An island for a minute. Guards drown.", best: 'KING' },
    ent_relic_frost_flower:                         { category: 'WILD',      sfx: 'sfx_relic_synth_four',   pitch:  -6, does: "Ice, then crystal. Touch it and it shatters." },
    ent_relic_deluge:                               { category: 'WILD',      sfx: 'sfx_relic_deep_bass',    pitch:  -6, does: "All in the open drowns. Run, or shut a door.", blast: 28 },
    ent_relic_marching_forest:                      { category: 'WILD',      sfx: 'sfx_relic_nature',       pitch:  -3, does: "The wood gets up, fights, and roots again.", best: 'WOOD' },
    ent_relic_great_worm:                           { category: 'WILD',      sfx: 'sfx_relic_deep_bass',    pitch:  -9, does: "It hunts. It grows. It ends as gold." },
    ent_relic_living_stone:                         { category: 'WILD',      sfx: 'sfx_relic_anvil_four',   pitch:  -9, does: "A maze grows. Only you can walk it.", best: 'KING' },
    ent_relic_spore_crown:                          { category: 'WILD',      sfx: 'sfx_relic_nature',   pitch:  -9, does: "Your own rot: it eats the dead.", best: 'DEAD' },
    ent_relic_trophy_crownspore:                    { category: 'WILD',      sfx: 'sfx_relic_nature',   pitch:  -9, copy: true, does: "It grew on the Rot Heart: the Spore Crown.", best: 'DEAD' },
    ent_relic_little_maw:                           { category: 'WILD',      sfx: 'sfx_relic_nature',   pitch: -12, does: "It eats what is hostile, and spits casings.", best: 'FRONT' },
    ent_relic_trophy_maw:                           { category: 'WILD',      sfx: 'sfx_relic_nature',   pitch: -12, copy: true, does: "It was in the Maw: the Little Maw.", best: 'FRONT' },
    ent_relic_trophy_worm:                          { category: 'WILD',      sfx: 'sfx_relic_deep_bass',    pitch:  -9, copy: true, does: "The Worm Queen kept it: the Great Worm." },
    ent_relic_swarm:                                { category: 'WILD',      sfx: 'sfx_relic_quirky_two',   pitch:   5, does: "They eat metal and double. Not near yours!", best: 'METAL' },
    ent_relic_brood:                                { category: 'WILD',      sfx: 'sfx_relic_nature',   pitch:   7, does: "Four jellies fight. Killed, each is two.", best: 'FRONT' },
    ent_relic_quick_reef:                           { category: 'WILD',      sfx: 'sfx_relic_synth_four',   pitch:   2, does: "A reef in half a minute. Its flowers spit.", best: 'FRONT' },

    // KING - what happens to your king himself: his form, his faith, where he stands
    ent_relic_coronation:                           { category: 'KING',      sfx: 'sfx_relic_synth_four',   pitch:  -3, does: "Your king grows up. Ten knights follow." },
    ent_relic_faithaltar:                           { category: 'KING',      sfx: 'sfx_relic_nature',       pitch:   3, copy: true, does: "Your king touches it and fills his faith." },
    ent_relic_king_teleport:                        { category: 'KING',      sfx: 'sfx_relic_nature',       pitch:   0, copy: true, does: "Your king appears where you drop it.", best: 'PORTAL' },
    ent_relic_trophy_crown:                         { category: 'KING',      sfx: 'sfx_relic_synth_four',   pitch:  -3, copy: true, does: "The Warden kept it: the Coronation." },
    ent_relic_false_kings:                          { category: 'KING',      sfx: 'sfx_relic_synth_four',   pitch:   5, does: "Five puppets. What hunts you hunts them." },
    ent_relic_iron_court:                           { category: 'KING',      sfx: 'sfx_relic_anvil_four',   pitch:   5, does: "A cage that keeps them out, and walks along." },

    // UTILITY - tools for the rest of your team: seeing, digging, hiding, giving orders
    ent_relic_vision_flare:                         { category: 'UTILITY',   sfx: 'sfx_relic_quirky_two',   pitch:   0, copy: true, does: "One flash, and you see all round it.", best: 'DARK' },
    ent_relic_directional_digger:                   { category: 'UTILITY',   sfx: 'sfx_relic_quirky_four',  pitch:  -3, copy: true, does: "Miners tunnel off to its right, in a line.", best: 'ROCK' },
    ent_relic_masker_burst:                         { category: 'UTILITY',   sfx: 'sfx_relic_quirky_one',   pitch:   0, copy: true, does: "Runners go out and hide your team's scent.", best: 'CROWD' },
    ent_relic_movemrkr:                             { category: 'UTILITY',   sfx: 'sfx_relic_quirky_two',   pitch:  -3, copy: true, does: "An arrow. Your units go where it stands.", best: 'FRONT' },

    // MYSTERY - a tier relic in the stash, which drops as a tier relic and is found again as something else. One sound, a step
    // higher a tier.
    ent_relic_tier_one:                             { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:  -4, copy: true, does: "Drop it and get a tier 1 relic." },
    ent_relic_tier_two:                             { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:  -2, copy: true, does: "Drop it and get a tier 2 relic." },
    ent_relic_tier_three:                           { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   0, copy: true, does: "Drop it and get a tier 3 relic." },
    ent_relic_tier_four:                            { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   2, copy: true, does: "Drop it and get a tier 4 relic." },
    ent_relic_tier_five:                            { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   4, copy: true, does: "Drop it and get a tier 5 relic." },
    ent_relic_tier_six:                             { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   5, copy: true, does: "Drop it and get a relic that explodes." },
    ent_relic_tier_seven:                           { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   6, copy: true, does: "Drop it and get a relic that makes you rich." },
    ent_relic_tier_eight:                           { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   7, copy: true, does: "Drop it and get a relic that fights for you." },
    ent_relic_tier_nine:                            { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   8, copy: true, does: "Drop it and get a relic of the wild." },
    ent_relic_tier_ten:                             { category: 'MYSTERY',   sfx: 'sfx_relic_forgotten',    pitch:   9, copy: true, does: "Drop it and get a tool, or a gift for a king." }
};
