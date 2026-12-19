'use strict';

const INTRO=[
  'Beneath the green hills of Vael there once burned the Dawnheart, a living ember that taught the sun how to rise.',
  'For nine hundred years the Keepers fed it songs, and it gave back mornings. Then King Orrec the Kind broke it with his own hands.',
  'No one agrees on why. They agree on what came after: short days, long nights, and neighbours who walked out into the dark and came home hollow.',
  'Tonight, at the last cold shrine, a spark fell out of the ashes. It had a heartbeat. It had a name it could not remember.',
  'It was you.'
];
const LORE=[
  ['The Kindling','In the first night a traveller, freezing, struck two stones together and begged for one more hour. The spark that answered never went out. We built a shrine around it and called it the Dawnheart. We called ourselves its Keepers, as if a fire that size could be kept.'],
  ['The Kind King','Orrec opened the granaries in the hungry year and slept in the stables so the sick could have his hall. Remember that. When you hear what he did, remember the stables first.'],
  ['Vesper','The princess Vesper is nine and cannot get warm. She draws moths on every wall of the palace, because moths, she says, always know where the light is. The physicians have stopped using the word "when".'],
  ['The Chisel','An ember that can warm a world could surely warm one child. The King asked the Keepers for a piece. Six of us refused him. The seventh gave him the chisel.'],
  ['Three Shards','The Dawnheart did not chip. It screamed, and broke in three. One shard went into the girl, and she grew wings. One fell down the forge shaft, and the old fire-wyrm swallowed it. The last went through the King, and out the other side, and took everything in between.'],
  ['What the Dark Wants','The hollow ones are not cruel. They are cold. They walk toward any warmth they see, and they do not remember that hands can be gentle.'],
  ['The Seventh Keeper','I write this so someone will know. It was not three shards. There was a fourth, small as a seed. I hid it in the ashes of the shrine and I have sat beside it for a hundred years, waiting for it to wake and forgive me.   M.']
];

const QUESTS=[
  {t:'A voice in the ashes',d:'Talk to Maren beside the shrine. Right click them, or press E.',goal:()=>[F.met?1:0,1]},
  {t:'Before dark',d:'Chop trees with your axe, then craft a Workbench in your backpack (Tab).',goal:()=>[F.made.bench?1:0,1]},
  {t:'Fire and stone',d:'Dig stone and ore. Build a Furnace at the Workbench and smelt an Iron Bar.',goal:()=>[F.made.ironbar?1:0,1]},
  {t:'The Mourning Lantern',d:'Gloamlings fly on the surface at night. Take 5 Gloam Dust and craft the Mourning Lantern at a Workbench.',goal:()=>[F.made.lantern?1:0,1]},
  {t:'Vesper',d:'Use the Mourning Lantern on the surface at night. Bring arrows, armor and potions.',goal:()=>[F.vesper?1:0,1]},
  {t:'The wyrm below',d:'Make a gold pickaxe, dig to the Cinder Deep at the bottom of the world, and craft an Ember Lure. Use it there.',goal:()=>[F.wyrm?1:0,1]},
  {t:'The Dawn Sigil',d:'A gold pickaxe can now mine Emberite in the Cinder Deep. Forge the Dawn Sigil at an Anvil.',goal:()=>[F.made.sigil?1:0,1]},
  {t:'The Hollow King',d:'Use the Dawn Sigil on the surface at night. Orrec will come.',goal:()=>[F.king?1:0,1]},
  {t:'The last ember',d:'Return to the shrine in the middle of the world and touch the Dawnheart.',goal:()=>[F.ending?1:0,1]},
  {t:'Vael endures',d:'The story is told. The world is yours to dig, build and explore.',goal:()=>[0,0]}
];
const MAREN=[
  ['You have a face. I had not expected that. Forgive an old Keeper for staring.\n\nI am Maren. This cold stone was the Dawnheart once, and I think you are what is left of it.','The nights belong to the hollow now. Cut wood. Build a Workbench, then walls and a door between you and the dark. We will speak of kings when you are safe.'],
  ['Wood first. Hold your axe to the foot of a tree and the whole thing comes down. Then press Tab to craft.'],
  ['Good. Now go down. Copper lies shallow and iron a little deeper. A Furnace takes stone, wood and torches. Place your torches often; what you light, you can find again.'],
  ['Have you seen the small moths at night? They are pieces of grief. Hers.\n\nGather their dust, and with iron and gel you can build a Mourning Lantern. She will think it is a window left lit for her.'],
  ['Her name is Vesper. She was nine years old.\n\nShe dives three times, then rests. Strike while she rests. And please, be quick about it.'],
  ['She asked you if it was morning? ... Give me a moment.\n\nThe second shard is at the bottom of the world, in the belly of the King\'s old forge-wyrm. Tablets lie in the ruins on the way down. Read them. I would rather you heard it from stone than from me.'],
  ['Two shards. I can feel them from here, like standing near a stove.\n\nForge them into a Dawn Sigil with Emberite. It is the King\'s own seal. He will not be able to ignore it.'],
  ['He was kind. I need you to know that before you meet what he is now.\n\nWatch his hands. They fall where you were standing, so do not be standing there. When the light draws a line on the ground, leave it.'],
  ['You have all three. And you know, by now, where the fourth one is.\n\nI gave him the chisel. I thought mercy was simple. Go to the Dawnheart. I will not tell you what to choose. I have done enough choosing for this world.'],
  ['The shrine is warm to the touch. I keep forgetting, and putting my hand there, and remembering.']
];
const PELL=['Pell the Peddler! I sell to the living, the lost and the undecided. Coins only, no souls.','Business is better since you lit up. Monsters drop coins, you drop by, everyone is happy.','Found any stone tablets down there? I tried to sell one once. It hummed at me until I put it back.'];
const ENDINGS={
  dawn:['You kneel, and put your hands into the ashes, and let go.','It does not hurt. It is like setting down something you have carried so long that you had mistaken it for your own weight.','Three shards and one seed close together without a seam. Under the hills of Vael, something takes a breath.','Somewhere, a girl who drew moths on the walls is finally warm. Somewhere, a king lays down his crown and goes to sleep in the stables.','And in the east, a little late and entirely new, the sun comes up. You are there to see it. The Dawnheart, it turns out, knows how to be kind too.'],
  carry:['You close your hand around the shards, and they sink into your palm like rain into soil.','The shrine stays cold. The nights of Vael will stay long. But there is a light walking in them now.','You will go where the dark is thickest, and the hollow ones will come to you, and one at a time you will send them home.','Maren watches you leave, and for the first time in a hundred years does not sit back down to wait.','They will not tell stories about the sun. They will tell stories about you.']
};
const BOSSLINES={
  volt:['"A SPARK. IN MY SKY."','The storm breaks, and behind it there are stars. "Keep it, then," says Volthrane, fading into rain. "Keep it better than I did."'],
  auric:['"On your guard, little dawn."','Ser Auric laughs, kneels, and holds out the sword, hilt first. "I am relieved," he says, and he means both things.'],
  bell:['"VISITING HOURS ARE OVER."','The great bell cracks from lip to crown. "Shift... ended," it says, sounding very tired, and very glad.'],
  gloamheart:['When the Dawnheart screamed, something under these roots learned to beat.','The great heart slows, sighs, and stops. For one moment, the whole wood is quiet.'],
  vesper:['A window... someone left a window lit...','"Father? Is it morning?"  The wings fold. On the grass lies a warm stone, and a drawing of a moth.'],
  wyrm:['The ground is breathing.','The forge-wyrm shudders and goes still. Its fire gutters out around a shard of gold.'],
  king:['KEEPER... GIVE ME ONE MORE PIECE... SHE IS SO COLD...','"Is she warm?" asks the King. You tell him yes. The crown falls, and there is nobody under it.']
};
