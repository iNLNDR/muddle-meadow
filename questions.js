/* Question bank for Muddle Meadow.
   Levels: 0 = pre-school (3-6), 1 = Primary 1-2, 2 = Primary 3-4, 3 = Primary 5-6.
   Written lines are:  skill | question | right answer | wrong;wrong;wrong | explanation | picture | words to read aloud
   Picture and words are optional. Add your own lines in the same shape. */
const R = n => Math.floor(Math.random() * n), rint = (a, b) => a + R(b - a + 1), pick = a => a[R(a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };

const BANK = {
e: [
`First letters|What letter does this start with?|a|b;m|Apple starts with a.|🍎|Apple. What letter does apple start with?
First letters|What letter does this start with?|b|d;s|Ball starts with b.|⚽|Ball. What letter does ball start with?
First letters|What letter does this start with?|c|t;p|Cat starts with c.|🐱|Cat. What letter does cat start with?
First letters|What letter does this start with?|d|g;m|Dog starts with d.|🐶|Dog. What letter does dog start with?
First letters|What letter does this start with?|f|h;s|Fish starts with f.|🐟|Fish. What letter does fish start with?
First letters|What letter does this start with?|s|r;n|Sun starts with s.|☀️|Sun. What letter does sun start with?
First letters|What letter does this start with?|m|w;t|Moon starts with m.|🌙|Moon. What letter does moon start with?
First letters|What letter does this start with?|t|l;c|Tree starts with t.|🌳|Tree. What letter does tree start with?
Find the word|Tap the banana.|🍌|🍎;🍇|This one is the banana.
Find the word|Tap the car.|🚗|🚲;✈️|This one is the car.
Find the word|Tap the elephant.|🐘|🐭;🐔|The elephant has a long trunk.
Find the word|Tap the book.|📖|🪑;👟|We read a book.
Find the word|Tap the umbrella.|☂️|🎩;🔑|An umbrella keeps us dry.
Colours|Tap the red one.|🍓|🍋;🥦|A strawberry is red.
Colours|Tap the yellow one.|🍋|🍓;🥒|A lemon is yellow.
Colours|Tap the blue one.|🔵|🔴;🟢|This circle is blue.
Colours|Tap the green one.|🟢|🟠;🟣|This circle is green.
Rhymes|What rhymes with cat?|🎩 hat|🐶 dog;☀️ sun|Cat and hat both end with -at.|🐱
Rhymes|What rhymes with bee?|🌳 tree|🐟 fish;🚗 car|Bee and tree sound the same at the end.|🐝
Rhymes|What rhymes with star?|🚗 car|🐱 cat;🌙 moon|Star and car sound the same at the end.|⭐
Feelings|Who is happy?|😀|😢;😡|A happy face has a big smile.
Feelings|Who is sad?|😢|😀;😴|A sad face can have tears.
Opposites|What is the opposite of hot?|🧊 cold|🔥 fire;☀️ sun|Hot and cold are opposites.|🔥
Letters|Which small letter matches B?|b|d;p|Big B and small b are partners.|B|Which small letter matches big B?
Letters|Which small letter matches G?|g|c;q|Big G and small g are partners.|G|Which small letter matches big G?`,
`Vowel sounds|Which word matches the picture?|ship|shop;sheep;chip|The short i sound makes ship.|🚢
Vowel sounds|Which word matches the picture?|bed|bad;bud;bid|The short e sound makes bed.|🛏️
Spelling|Which word is spelled correctly?|frog|forg;frogg;frug|Listen to each sound: f-r-o-g.|🐸
Spelling|Which word is spelled correctly?|rain|rane;rayn;ran|The letters ai make the long a sound in rain.|🌧️
Spelling|Which word is spelled correctly?|house|hous;howse;huose|The letters ou make the "ow" sound in house.|🏠
Spelling|Which word is spelled correctly?|because|becos;becuase;becaus|Big Elephants Can Always Understand Small Elephants.
Plurals|One box, two ___|boxes|boxs;box;boxies|Words that end in x add -es.|📦📦
Plurals|One child, three ___|children|childs;childrens;child|Child changes to children.|🧒🧒🧒
Plurals|One baby, two ___|babies|babys;babyes;baby|Change y to i and add -es.|👶👶
Verbs|She ___ a red bag.|has|have;having;haves|Use has with he, she and it.|🎒
Verbs|They ___ playing football.|are|is;am;be|Use are with they, we and you.|⚽
Verbs|Yesterday I ___ to the park.|went|go;goed;going|The past tense of go is went.|🌳
Verbs|Last night we ___ rice for dinner.|ate|eat;eated;eating|The past tense of eat is ate.|🍚
Prepositions|The cat sleeps ___ the table.|under|between;through;of|Under means below something.|🐈
Prepositions|My birthday is ___ June.|in|on;at;by|Use in with months.|🎂
Opposites|What is the opposite of empty?|full|small;open;clean|A cup with no water is empty. A cup with no space left is full.|🥛
Opposites|What is the opposite of early?|late|soon;fast;quiet|If you do not come early, you may come late.|⏰
Rhymes|Which word rhymes with light?|night|late;let;lift|Light and night both end with -ight.|💡
Punctuation|Which one goes at the end? "Where is my hat__"|?|.;!;,|This is asking something, so it needs a question mark.|🎩|Where is my hat? What mark goes at the end?
Punctuation|Which sentence is written correctly?|My name is Siti.|my name is Siti.;My name is siti.;My name is Siti|Start with a capital, use a capital for names, and end with a full stop.
Word types|Which word is a doing word (verb)?|jump|table;happy;blue|You can do a jump, so jump is a verb.
Word types|Which word describes something (adjective)?|soft|run;chair;sing|Soft tells us how something feels.
Reading|Ben has a wet coat and a wet umbrella. What is the weather?|rainy|sunny;snowy;windy|Rain makes coats and umbrellas wet.|🧥☂️
Reading|Mia yawns and rubs her eyes. How does she feel?|sleepy|hungry;angry;excited|People often yawn when they are sleepy.|🥱
A or an|I would like ___ orange, please.|an|a;some;two|Use an before a vowel sound.|🍊`,
`Past tense|Mei ___ a beautiful picture last week.|drew|drawed;draw;drawn|The past tense of draw is drew.|🎨
Past tense|The bird ___ away before we could take a photo.|flew|flied;flown;fly|The past tense of fly is flew.|🐦
Comparing|A cheetah is ___ than a horse.|faster|fast;fastest;more fast|Use -er to compare two things.|🐆🐎
Comparing|This is the ___ book in the whole library.|best|better;good;goodest|Good, better, best. Best compares three or more.|📚
Comparing|Maths is ___ than I thought.|easier|more easy;easyer;easiest|Easy ends in y, so change y to i and add -er.
Conjunctions|I wore a coat ___ it was cold.|because|but;or;although|Because gives the reason.|🧥
Conjunctions|She was tired, ___ she finished the race.|but|because;or;so|But joins two ideas that contrast.|🏃
Homophones|The children lost ___ ball.|their|there;they're;them|Their means it belongs to them.|⚽
Homophones|The dog wagged ___ tail.|its|it's;it;is|Its shows belonging. It's means it is.|🐕
Homophones|I can ___ the sea from here.|see|sea;saw;seen|See is what your eyes do. The sea is water.|🌊
Synonyms|Which word means almost the same as enormous?|huge|tiny;heavy;round|Enormous and huge both mean very big.|🐘
Synonyms|Which word means almost the same as begin?|start|finish;stop;wait|Begin and start mean the same thing.
Prefixes|Which prefix makes the opposite of happy?|un-|re-;dis-;pre-|Unhappy means not happy.
Suffixes|A person who teaches is a ___|teacher|teaching;teachful;teached|The suffix -er can mean a person who does the job.|🧑‍🏫
Adverbs|Which word tells us HOW she sang?|sweetly|song;singer;sang|Adverbs often end in -ly and tell us how.|🎤|Which word tells us how she sang?
Punctuation|Which is correct?|I bought eggs, milk and bread.|I bought, eggs milk and bread.;I bought eggs milk, and, bread.;I, bought eggs milk and bread.|Commas separate the things in a list.|🥚🥛🍞
Punctuation|The toy belongs to Ravi. Which is correct?|Ravi's toy|Ravis toy;Ravis' toy;Ravi toy's|Add 's to show that something belongs to one person.
Agreement|Each of the boys ___ a ticket.|has|have;are having;were|Each is singular, so it takes has.|🎫
Agreement|There ___ many stars tonight.|are|is;was;be|Many stars is plural, so use are.|✨
Similes|Complete the simile: as brave as a ___|lion|mouse;stone;feather|A simile compares two things using as or like.|🦁
Reading|Tom's hands shook as he walked onto the stage. How did Tom feel?|nervous|bored;proud;sleepy|Shaking hands are a clue that someone is nervous.|🎭
Reading|"The path was slippery, so Ana walked slowly." Why did Ana walk slowly?|She might fall|She was late;She was lost;She was tired|A slippery path is easy to fall on.|🧊
Collective nouns|A ___ of birds flew over the school.|flock|herd;school;pack|We say a flock of birds and a herd of cows.|🐦🐦🐦
Spelling|Which word is spelled correctly?|friend|freind;frend;friennd|Friend ends with "end".
Pronouns|Give the pencil to Sam and ___.|me|I;my;mine|Take Sam away: "Give the pencil to me."|✏️`,
`Perfect tense|I have ___ my homework.|done|did;do;doing|After have, use the past participle: done.|📓
Perfect tense|She has lived here ___ 2019.|since|for;from;during|Use since with a starting point in time.
Passive voice|Which sentence is in the passive voice?|The cake was eaten by Lily.|Lily ate the cake.;Lily is eating the cake.;Lily will eat the cake.|In the passive, the thing receiving the action comes first.|🎂
Conditionals|If it rains, we ___ indoors.|will stay|stayed;would stayed;staying|First conditional: if + present, then will + verb.|🌧️
Conditionals|If I ___ a bird, I would fly to the mountains.|were|am;will be;be|Use were for an imaginary situation.|🏔️
Relative clauses|The man ___ lives next door is a doctor.|who|which;whose;whom|Use who for people when it is the subject.|🧑‍⚕️
Relative clauses|The girl ___ bicycle was stolen called the police.|whose|who;who's;which|Whose shows belonging.|🚲
Reported speech|"I am hungry," said Adi. Which is correct?|Adi said that he was hungry.|Adi said that I am hungry.;Adi said that he is hunger.;Adi said he were hungry.|In reported speech, am usually changes to was.|🍜
Synonyms|Which word is closest in meaning to reluctant?|unwilling|eager;careless;honest|Someone reluctant does not really want to do something.
Synonyms|Which word is closest in meaning to ancient?|very old|very large;very rare;very quiet|Ancient things are from long ago.|🏛️
Antonyms|What is the opposite of generous?|selfish|kind;wealthy;gentle|A generous person shares. A selfish person does not.
Antonyms|What is the opposite of expand?|shrink|stretch;explode;expect|Expand means get bigger. Shrink means get smaller.
Prefixes|Which word means "to understand wrongly"?|misunderstand|understanding;disunderstand;reunderstand|The prefix mis- means wrongly.
Prefixes|What is the opposite of possible?|impossible|unpossible;dispossible;inpossible|Before p, the prefix in- usually becomes im-.
Idioms|"It's raining cats and dogs" means it is...|raining heavily|raining lightly;about to stop;a noisy day|An idiom does not mean exactly what its words say.|🌧️
Idioms|"A piece of cake" means something is...|very easy|very sweet;shared fairly;expensive|We say this about something that takes little effort.|🍰
Figurative language|"The wind whispered through the trees." This is...|personification|a simile;alliteration;a rhyme|The wind is given a human action.|🍃
Figurative language|"Her smile was sunshine." This is a...|metaphor|simile;question;proverb|A metaphor says one thing is another, without like or as.
Connectives|___ he was ill, he went to school.|Although|Because;So;Unless|Although introduces a surprising contrast.|🤒
Connectives|You will be late ___ you hurry.|unless|because;although;so|Unless means "if you do not".|⏰
Agreement|Neither of the answers ___ correct.|is|are;were;be|Neither is singular in formal English.
Punctuation|Which is punctuated correctly?|"Stop!" she shouted.|"Stop"! she shouted.;"Stop! she shouted."|The exclamation mark belongs inside the speech marks.
Spelling|Which word is spelled correctly?|necessary|neccessary;necesary;neccesary|Necessary has one c and two s's.
Homophones|The weather can ___ our plans.|affect|effect;afect;effects|Affect is usually a verb. Effect is usually a noun.
Reading|Rani checked the clock again, tapped her foot and sighed. Rani was...|impatient|delighted;frightened;proud|Checking the clock, foot tapping and sighing are clues.|🕒`],
s: [
`Animals|Which one can fly?|🦅|🐟;🐢|A bird has wings to fly.
Animals|Which animal lives in the sea?|🐬|🐔;🐘|Dolphins live in the sea.
Animals|What does a cow give us?|🥛|🍎;🥕|Milk comes from cows.|🐮
Animals|Who is this baby's mummy?|🐔|🐶;🐱|A chick grows up to be a chicken.|🐥
Animals|Which animal says moo?|🐮|🦆;🐸|Cows say moo.
Senses|What do we use to see?|👁️|👂;👃|We see with our eyes.
Senses|What do we use to hear?|👂|👁️;👅|We hear with our ears.
Senses|What do we use to smell?|👃|👂;✋|We smell with our nose.|🌸
Living things|Which one is alive?|🐰|🪑;🚗|A rabbit eats, grows and moves by itself.
Living things|Which one can grow?|🌱|⚽;🥄|Plants are alive, so they grow.
Plants|What does a plant need?|💧|🍬;🧸|Plants need water and light.|🌱
Weather|What do we wear when it is sunny?|🕶️|🧤;🧣|Sunglasses help on a bright day.|☀️
Weather|What do we use when it rains?|☂️|🪁;🕶️|An umbrella keeps us dry.|🌧️
Day and night|What do we see at night?|🌙|☀️;🌈|The moon and stars shine at night.|🌃
Healthy me|Which food helps us stay healthy?|🥦|🍭;🍩|Vegetables help our bodies grow strong.
Healthy me|What do we use to clean our teeth?|🪥|🥄;✏️|We brush our teeth every day.|🦷
Hot and cold|Which one is cold?|🍦|🔥;☕|Ice cream is cold.
Hot and cold|Which one is very hot?|🔥|🧊;🍦|Fire is hot. Do not touch!
Materials|Which one is soft?|🧸|🪨;🔨|A teddy bear is soft.
Float and sink|Which one floats on water?|⛵|🪨;🔑|A boat floats. A rock and a key sink.|🌊
How things move|Which one has wheels?|🚌|⛵;🐟|A bus rolls along on wheels.`,
`Living things|Which one is NOT a living thing?|a rock|a tree;a cat;a mushroom|Living things grow and reproduce. A rock does not.|🪨
Living things|What do all animals need to stay alive?|food and water|toys and games;soil;shoes|Animals need food, water and air.|🐕
Plants|Which part of a plant takes in water from the soil?|roots|flower;leaves;fruit|Roots take in water and hold the plant in place.|🌱
Plants|Which part of a plant makes its food?|leaves|roots;seeds;flower|Leaves use sunlight to make food.|🍃
Plants|What does a seed grow into?|a new plant|a rock;an insect;soil|With water and warmth, a seed can grow into a plant.|🌰
Animals|Which animal is an insect?|butterfly|spider;frog;snail|Insects have six legs. Spiders have eight.|🦋
Animals|What covers a bird's body?|feathers|fur;scales;shell|All birds have feathers.|🐦
Animals|What does a tadpole grow into?|a frog|a fish;a duck;a snake|Tadpoles grow legs and become frogs.|🐸
Animals|Which animal lays eggs?|hen|cow;cat;goat|Hens lay eggs. Cows, cats and goats have live babies.|🥚
Animals|An animal that eats only plants is a...|herbivore|carnivore;omnivore;predator|Herb- means plant.|🐄
Human body|Which part of the body pumps blood?|heart|brain;stomach;lungs|Your heart beats to push blood around your body.|❤️
Human body|How many senses do we usually learn about?|5|3;4;10|Sight, hearing, smell, taste and touch.|✋
Materials|Which material is see-through?|glass|wood;metal;brick|Glass is transparent, so we use it for windows.|🪟
Materials|Which material is best for a raincoat?|plastic|paper;cotton;wool|A raincoat must be waterproof.|🧥
Materials|What is a towel good at?|soaking up water|keeping water out;being see-through;bending metal|Towels are absorbent.|🛁
Pushes and pulls|You open a drawer towards you. This is a...|pull|push;twist;bounce|A pull moves things towards you.|🗄️
Pushes and pulls|You kick a ball away. This is a...|push|pull;twist;float|A push moves things away from you.|⚽
Magnets|Which object will a magnet attract?|iron nail|plastic spoon;rubber ball;wooden ruler|Magnets attract iron and steel.|🧲
Light|Which one makes its own light?|the Sun|a mirror;the Moon;a window|The Moon only reflects light from the Sun.|💡
Light|When does a shadow form?|when light is blocked|when it rains;when it is windy;when it is totally dark|An object in the way of light makes a shadow.|🌳
Sound|How do you make a drum louder?|hit it harder|hit it softly;stop hitting it;cover it|More energy makes a louder sound.|🥁
Water|What happens to ice in a warm room?|it melts|it freezes;it grows;it burns|Warm ice turns into liquid water.|🧊
Water|What does water turn into when it freezes?|ice|steam;milk;sand|Very cold water becomes solid ice.|❄️
Electricity|Which one needs electricity to work?|television|book;spoon;ball|A television must be plugged in.|📺`,
`States of matter|Which one is a gas at room temperature?|oxygen|milk;salt;wood|Oxygen in the air is a gas.|🎈
States of matter|Which one keeps its own shape?|a solid|a liquid;a gas;water vapour|Liquids and gases change shape to fit their container.|🧊
States of matter|Water changing into water vapour is called...|evaporation|freezing;melting;condensation|Heat helps liquid water become a gas.|♨️
States of matter|Drops form outside a cold glass. This is...|condensation|evaporation;melting;leaking|Water vapour in the air cools and turns into liquid.|🥤
Life cycles|What comes right after the caterpillar in a butterfly's life cycle?|pupa|egg;butterfly;tadpole|Egg, caterpillar (larva), pupa, butterfly.|🐛
Life cycles|How many main stages are in a frog's life cycle: egg, tadpole, adult?|3|2;4;5|Egg, tadpole and adult make three stages.|🐸
Classifying|Which animal is a mammal?|whale|shark;penguin;crocodile|Whales breathe air and feed milk to their young.|🐋
Classifying|Which group do frogs belong to?|amphibians|reptiles;mammals;fish|Amphibians live part of their lives in water and part on land.|🐸
Classifying|An animal with a backbone is called a...|vertebrate|invertebrate;herbivore;insect|Fish, birds, reptiles, amphibians and mammals have backbones.|🦴
Food chains|In grass → rabbit → fox, what is the producer?|grass|rabbit;fox;all of them|Producers make their own food from sunlight.|🌾
Food chains|In grass → rabbit → fox, the fox is a...|predator|producer;plant;prey|The fox hunts the rabbit, so the fox is the predator.|🦊
Plants|What carries water up a plant?|stem|petal;fruit;seed|Tubes in the stem carry water from roots to leaves.|🌻
Digestion|Where does digestion begin?|mouth|stomach;small intestine;heart|Teeth and saliva start breaking food down in the mouth.|👄
Digestion|Where is most digested food absorbed into the blood?|small intestine|mouth;stomach;gullet|Its walls let digested food pass into the blood.
Skeleton|What does the skull protect?|brain|heart;lungs;stomach|The skull is a hard case for your brain.|💀
Skeleton|What do muscles do when they pull on bones?|make us move|make us grow hair;digest food;clean blood|Muscles contract and pull bones.|💪
Magnets|Two north poles of magnets are brought together. They...|repel|attract;melt;do nothing|Like poles repel. Different poles attract.|🧲
Forces|Which force slows a sliding box?|friction|magnetism;light;sound|Friction acts between surfaces that rub together.|📦
Heat|Which is the best conductor of heat?|metal|wood;plastic;wool|Heat travels through metal easily.|🍳
Light|Light travels in...|straight lines|circles;zigzags;curves|That is why light cannot bend around objects to fill a shadow.|🔦
Sound|All sounds are made by...|vibrations|shadows;magnets;colours|Touch your throat when you hum to feel it.|🎸
Electricity|What happens to the bulb if there is a gap in the circuit?|it goes off|it gets brighter;it changes colour;nothing|Electricity needs a complete path.|💡
Earth|What causes day and night?|the Earth spins|the Sun moves around us;clouds cover the Sun;the Moon blocks the Sun|The Earth makes one full turn in about 24 hours.|🌍
Fair test|You test which paper towel soaks up most. What should you change?|only the type of towel|the water and the towel;everything;nothing|In a fair test you change just one thing.|🧻`,
`Photosynthesis|Which gas do plants take in for photosynthesis?|carbon dioxide|oxygen;nitrogen;helium|Plants use carbon dioxide, water and light to make sugar.|🍃
Photosynthesis|Which gas is released during photosynthesis?|oxygen|carbon dioxide;hydrogen;nitrogen|Oxygen is given out when plants make food.|🌿
Reproduction in plants|Moving pollen from anther to stigma is called...|pollination|germination;fertilisation;dispersal|Insects and wind often help with pollination.|🐝
Reproduction in plants|What does a seed need to start germinating?|water, oxygen and warmth|soil and light only;fertiliser;wind|Most seeds can start growing without soil.|🌱
Reproduction in plants|A coconut is mainly dispersed by...|water|wind;animals eating it;splitting open|Its fibrous husk helps it float.|🥥
Circulation|What do red blood cells carry?|oxygen|food waste;sound;bones|Red blood cells carry oxygen from the lungs.|🩸
Circulation|Which blood vessels carry blood away from the heart?|arteries|veins;nerves;lungs|A for arteries, A for away.|❤️
Breathing|Where does oxygen pass into the blood?|air sacs in the lungs|windpipe;stomach;heart|The tiny air sacs have thin walls.|🫁
Cells|Which part is found in plant cells but not in animal cells?|cell wall|nucleus;cytoplasm;cell membrane|The cell wall gives a plant cell its shape.|🔬
Cells|Which part controls the activities of a cell?|nucleus|cell wall;cytoplasm;vacuole|The nucleus holds the genetic information.|🔬
Food webs|All the rabbits in a food chain grass → rabbit → fox disappear. What happens first to the foxes?|they have less food|there are more foxes;they turn green;nothing|Foxes in this chain depend on rabbits for food.|🦊
Adaptations|How does a camel's wide foot help it?|stops it sinking in sand|stores water;keeps it cool at night;helps it swim|A wider foot spreads the camel's weight.|🐪
Forces|Which force pulls objects towards the Earth?|gravity|friction;air resistance;magnetism|Gravity pulls things towards the centre of the Earth.|🍎
Forces|What unit do we use to measure force?|newton|kilogram;litre;metre|Force is measured in newtons (N). Mass is measured in kilograms.|⚖️
Forces|A parachute falls slowly because of...|air resistance|magnetism;light;electricity|Air pushes up on the large surface.|🪂
Electricity|More batteries are added to a simple circuit. The bulb becomes...|brighter|dimmer;colder;heavier|More batteries push a larger current through the bulb.|🔋
Electricity|Which material is an electrical insulator?|rubber|copper;iron;aluminium|Electricity does not flow easily through rubber.|🔌
Energy|What energy change happens in a torch?|chemical → electrical → light|light → sound;heat → chemical;sound → electrical|The battery stores chemical energy.|🔦
Energy|Which is a renewable energy source?|wind|coal;oil;natural gas|Wind will not run out. Fossil fuels will.|🌬️
Mixtures|How can you get salt back from salty water?|evaporate the water|use a magnet;filter it;freeze and shake it|The water leaves as vapour and the salt stays behind.|🧂
Mixtures|How would you separate sand from water?|filter it|use a magnet;stir it;add salt|Sand does not dissolve, so a filter traps it.|⏳
Changes|Which change cannot be reversed easily?|burning paper|melting ice;dissolving salt;freezing water|Burning makes new substances, like ash and smoke.|🔥
Space|Which planet is closest to the Sun?|Mercury|Venus;Earth;Mars|The order starts Mercury, Venus, Earth, Mars.|🪐
Space|How long does the Earth take to go around the Sun?|about 365 days|about 24 hours;about 28 days;about 10 years|One trip around the Sun is one year.|🌍
Water cycle|Clouds form when water vapour...|condenses|evaporates;melts;burns|Water vapour cools and turns into tiny droplets.|☁️`]
};

/* ---------- pictures for maths ---------- */
const reps = (x, n) => Array(n).fill(x).join('');
const bond = (whole, a, b) => `<svg viewBox="0 0 220 130" width="210" role="img" aria-label="number bond"><path d="M110 34 52 96M110 34l58 62" stroke="#12343b" stroke-width="5"/>${[[110, 32, whole, '#ffd23f'], [52, 96, a, '#8fdcf0'], [168, 96, b, '#8fdcf0']].map(([x, y, t, c]) => `<circle cx="${x}" cy="${y}" r="28" fill="${c}" stroke="#12343b" stroke-width="4"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="25" font-weight="700" fill="#12343b">${t}</text>`).join('')}</svg>`;
// bars([[label, [[units, text, colour?], ...]], ...], 'text underneath')
const bars = (rows, note) => { const mx = Math.max(...rows.map(r => r[1].reduce((s, p) => s + p[0], 0))); return `<div class="bars">${rows.map(([l, ps]) => `<div><b>${l}</b><span>${ps.map(([u, t, c]) => `<i style="width:${u / mx * 100}%;background:${c || '#8fdcf0'}">${t}</i>`).join('')}</span></div>`).join('')}${note ? `<p>${note}</p>` : ''}</div>` };
const units = (n, t, c) => Array.from({ length: n }, () => [1, t, c]);
const frame = (a, b) => `<div class="tens">${[0, 1].map(f => `<span>${Array.from({ length: 10 }, (_, i) => { const k = f * 10 + i; return `<i class="${k < a ? 'r' : k < a + b ? 'y' : ''}"></i>` }).join('')}</span>`).join('')}</div>`;
const clock = (h, m) => { const p = (deg, r) => { const t = (deg - 90) * Math.PI / 180; return `${60 + r * Math.cos(t)} ${60 + r * Math.sin(t)}` }; return `<svg viewBox="0 0 120 120" width="135" role="img" aria-label="clock"><circle cx="60" cy="60" r="55" fill="#fff" stroke="#12343b" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => { const [x, y] = p((i + 1) * 30, 43).split(' '); return `<text x="${x}" y="${+y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#12343b">${i + 1}</text>` }).join('')}<path d="M60 60L${p(h * 30 + m / 2, 24)}" stroke="#e2511b" stroke-width="6" stroke-linecap="round"/><path d="M60 60L${p(m * 6, 35)}" stroke="#12343b" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#12343b"/></svg>` };
const rect = (w, h, u) => { const s = 150 / Math.max(w, h); return `<svg viewBox="0 0 230 ${h * s + 40}" width="230" role="img" aria-label="rectangle ${w} by ${h} ${u}"><rect x="15" y="6" width="${w * s}" height="${h * s}" fill="#ffd23f" stroke="#12343b" stroke-width="4"/><g font-size="17" font-weight="700" fill="#12343b"><text x="${15 + w * s / 2}" y="${h * s + 28}" text-anchor="middle">${w} ${u}</text><text x="${w * s + 24}" y="${h * s / 2 + 12}">${h} ${u}</text></g></svg>` };
const SH = { circle: '<circle cx="50" cy="50" r="38"/>', square: '<rect x="14" y="14" width="72" height="72" rx="3"/>', triangle: '<path d="M50 12 90 84H10z"/>', rectangle: '<rect x="6" y="26" width="88" height="48" rx="3"/>', star: '<path d="M50 8l12 28 31 3-23 20 7 30-27-16-27 16 7-30L7 39l31-3z"/>' };
const shape = (n, c = '#ff7a2f') => `<svg viewBox="0 0 100 100" width="62" role="img" aria-label="${n}" fill="${c}" stroke="#12343b" stroke-width="5" stroke-linejoin="round">${SH[n]}</svg>`;

/* ---------- maths makers ---------- */
const mq = (k, q, v, a, near, x, say, n = 3) => { // builds a question, fills in sensible wrong answers
  const w = []; const add = z => { z = String(z); if (z !== String(a) && !w.includes(z) && w.length < n) w.push(z) };
  near.filter(z => typeof z !== 'number' || z >= 0).forEach(add);
  const num = +a; for (let i = 1; w.length < n && !isNaN(num); i++) { add(num + i); if (num - i >= 0) add(num - i) }
  return { k, q, v, a: String(a), w, x, say };
};
const THINGS = ['🍎', '🐞', '⭐', '🌸', '🐠', '🍪'], KIDS = ['Budi', 'Siti', 'Mei', 'Arjun', 'Emma', 'Omar', 'Rani', 'Ben'];
const two = () => shuf(KIDS).slice(0, 2);
const gcd = (a, b) => b ? gcd(b, a % b) : a, frac = (n, d) => { const g = gcd(n, d); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}` };
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const MATHS = [
[
  () => { const n = rint(2, 9), t = pick(THINGS); return mq('Counting', 'How many?', reps(t, n), n, [], `Point and count: ${NUMW.slice(1, n + 1).join(', ')}.`, 'How many can you count?', 2) },
  () => { const a = rint(4, 6), b = rint(1, a - 2), t = pick(THINGS); return { k: 'More and less', q: 'Which has more?', a: reps(t, a), w: [reps(t, b)], x: `${a} is more than ${b}.` } },
  () => { const n = shuf(Object.keys(SH)).slice(0, 3); return { k: 'Shapes', q: `Tap the ${n[0]}.`, a: shape(n[0]), w: [shape(n[1], '#8fdcf0'), shape(n[2], '#ffd23f')], x: `This shape is a ${n[0]}.` } },
  () => { const [a, b, c] = shuf(['🔴', '🔵', '🟡', '🟢']); return { k: 'Patterns', q: 'What comes next?', v: a + b + a + b + a + '❔', a: b, w: [a, c], x: 'The two colours take turns.' } },
  () => { const n = rint(1, 9); return mq('Number order', 'What comes next?', `<b class="big">${n > 1 ? n - 1 + ', ' : ''}${n}, ?</b>`, n + 1, [n + 2, Math.max(0, n - 1)], `After ${n} comes ${n + 1}.`, `What number comes after ${NUMW[n]}?`, 2) },
  () => { const a = rint(1, 3), b = rint(1, 2), t = pick(THINGS); return mq('Adding', 'How many altogether?', `${reps(t, a)} <b class="big">+</b> ${reps(t, b)}`, a + b, [], `${a} and ${b} make ${a + b}.`, `${NUMW[a]} and ${NUMW[b]}. How many altogether?`, 2) },
  () => { const w = rint(3, 5), a = rint(1, w - 1); return mq('Number bonds', 'Which number is missing?', bond(w, a, '?'), w - a, [], `${a} and ${w - a} make ${w}.`, `${NUMW[a]} and what make ${NUMW[w]}?`, 2) },
  () => { const n = rint(1, 10); return mq('Reading numbers', `Tap the number ${NUMW[n]}.`, '', n, [], `This is ${NUMW[n]}.`, '', 2) },
  () => { const a = rint(3, 5), t = pick(THINGS); return mq('Taking away', 'One goes away. How many are left?', `${reps(t, a - 1)}<s>${t}</s>`, a - 1, [a, a - 2], `${a} take away 1 is ${a - 1}.`, `There are ${NUMW[a]}. One goes away. How many are left?`, 2) }
], [
  () => { const w = pick([10, 10, 20, rint(11, 19)]), a = rint(1, w - 1); return mq('Number bonds', 'Find the missing part.', bond(w, a, '?'), w - a, [w - a + 1, w + a], `${a} + ${w - a} = ${w}`) },
  () => { const a = rint(6, 9), b = rint(11 - a, 9); return mq('Make ten', `${a} + ${b} = ?`, frame(a, b), a + b, [a + b - 1, a + b + 1, a + b - 10], `Fill the first frame to make 10. ${a} + ${10 - a} = 10, then ${b - 10 + a} more makes ${a + b}.`) },
  () => { const t = rint(2, 9), o = rint(1, 9); return mq('Place value', `${t} tens and ${o} ones make...`, '', t * 10 + o, [o * 10 + t, t + o, t * 10 + o + 10], `${t} tens is ${t * 10}. Add ${o} ones to get ${t * 10 + o}.`) },
  () => { const [n, m] = two(), a = rint(12, 40), b = rint(11, 35); return mq('Bar models', `${n} has ${a} stickers. ${m} has ${b} stickers. How many altogether?`, bars([['Total', [[a, a], [b, b, '#ffd23f']]]], 'Whole = ?'), a + b, [a + b + 10, a + b - 1, Math.abs(a - b)], `We know both parts, so add: ${a} + ${b} = ${a + b}.`) },
  () => { const [n, m] = two(), b = rint(8, 20), d = rint(3, 9); return mq('Bar models', `${n} has ${b + d} marbles. ${m} has ${b} marbles. How many more does ${n} have?`, bars([[n, [[b + d, b + d]]], [m, [[b, b, '#ffd23f'], [d, '?', '#fff']]]]), d, [d + 1, 2 * b + d, d + 10], `Find the difference: ${b + d} − ${b} = ${d}.`) },
  () => { const [n] = two(), w = rint(30, 80), a = rint(11, w - 12); return mq('Bar models', `${n} had ${w} beads and used ${a}. How many beads are left?`, bars([['Beads', [[a, a, '#ffd23f'], [w - a, '?']]]], `Whole = ${w}`), w - a, [w - a + 10, w - a - 1, w + a], `Whole − part = part. ${w} − ${a} = ${w - a}.`) },
  () => { const s = pick([2, 5, 10]), a = s * rint(1, 6); return mq('Number patterns', 'What comes next?', `<b class="big">${a}, ${a + s}, ${a + 2 * s}, ?</b>`, a + 3 * s, [a + 2 * s + 1, a + 4 * s], `The numbers go up by ${s}.`) },
  () => { const a = pick([2, 3, 4, 5, 10]), b = rint(2, 6), t = pick(THINGS); return mq('Equal groups', `${b} groups of ${a}. ${b} × ${a} = ?`, Array(b).fill(`<span class="grp">${reps(t, a)}</span>`).join(''), a * b, [a + b, a * b + a, a * b - a], `Count in ${a}s, ${b} times. ${b} × ${a} = ${a * b}.`) },
  () => { const h = rint(1, 12), half = R(2), nx = h % 12 + 1, pr = (h + 10) % 12 + 1; return mq('Telling time', 'What time is it?', clock(h, half * 30), half ? `half past ${h}` : `${h} o'clock`, half ? [`half past ${nx}`, `${h} o'clock`, `6 o'clock`] : [`half past ${h}`, `${nx} o'clock`, `${pr} o'clock`], half ? `The long hand is on 6, so it is half past. The short hand is just after ${h}.` : `The long hand is on 12, so it is o'clock. The short hand is on ${h}.`) },
  () => { const d = pick([2, 3, 4]), n = rint(1, d - 1); return mq('Fractions', 'What fraction is orange?', bars([['', [...units(n, '', '#ff9d5c'), ...units(d - n, '', '#fff')]]]), `${n}/${d}`, [`1/${d + 1}`, `${n}/${d + 2}`, `${d}/${d}`], `${n} out of ${d} equal parts ${n > 1 ? 'are' : 'is'} orange.`) }
], [
  () => { const a = rint(6, 9), b = rint(3, 9); return mq('Times tables', `${a} × ${b} = ?`, '', a * b, [a * b + a, a * b - b, a * b + 1], `${a} × ${b} = ${a * b}. A nearby fact helps: ${a} × ${b - 1} = ${a * b - a}, then add ${a}.`) },
  () => { const a = rint(3, 9), b = rint(4, 9), r = rint(1, a - 1); return mq('Division', `${a * b + r} ÷ ${a} = ?`, '', `${b} r ${r}`, [`${b + 1} r ${r}`, `${b} r ${r === 1 ? 2 : r - 1}`, `${b - 1} r ${r}`], `${a} × ${b} = ${a * b}, and ${r} is left over.`) },
  () => { const [n, m] = two(), u = rint(12, 35), k = rint(3, 5); return mq('Bar models', `${n} has ${k} times as many cards as ${m}. ${m} has ${u} cards. How many do they have altogether?`, bars([[n, units(k, u)], [m, units(1, u, '#ffd23f')]], 'Total = ?'), u * (k + 1), [u * k, u * (k - 1), u + k], `There are ${k + 1} equal units in all. ${k + 1} × ${u} = ${u * (k + 1)}.`) },
  () => { const [n, m] = two(), s = rint(20, 60), d = 2 * rint(4, 15), t = 2 * s + d; return mq('Bar models', `${n} and ${m} have $${t} in total. ${n} has $${d} more than ${m}. How much does ${m} have?`, bars([[n, [[s, '?'], [d, '$' + d, '#ff9d5c']]], [m, [[s, '?', '#ffd23f']]]], `Total = $${t}`), `$${s}`, [`$${s + d}`, `$${t / 2}`, `$${t - d}`], `Take away the extra: ${t} − ${d} = ${2 * s}. Share between 2 equal units: ${2 * s} ÷ 2 = ${s}.`) },
  () => { const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]), k = rint(2, 4); return mq('Equivalent fractions', `${n}/${d} = ?/${d * k}`, bars([['', [...units(n, '', '#ff9d5c'), ...units(d - n, '', '#fff')]], ['', [...units(n * k, '', '#ff9d5c'), ...units((d - n) * k, '', '#fff')]]]), n * k, [n + k, n, d * k - n * k], `Multiply the top and bottom by ${k}: ${n} × ${k} = ${n * k}.`) },
  () => { const w = rint(5, 12), h = rint(3, w - 1); return mq('Area', 'What is the area of this rectangle?', rect(w, h, 'cm'), `${w * h} cm²`, [`${2 * (w + h)} cm²`, `${w + h} cm²`, `${w * h + w} cm²`], `Area = length × width = ${w} × ${h} = ${w * h} cm².`) },
  () => { const w = rint(6, 14), h = rint(3, w - 2); return mq('Perimeter', 'What is the perimeter of this rectangle?', rect(w, h, 'm'), `${2 * (w + h)} m`, [`${w * h} m`, `${w + h} m`, `${2 * w + h} m`], `Go all the way round: ${w} + ${h} + ${w} + ${h} = ${2 * (w + h)} m.`) },
  () => { const n = rint(11, 98) * 100 + rint(1, 99), a = Math.round(n / 100) * 100; return mq('Rounding', `Round ${n} to the nearest hundred.`, '', a, [a + 100, a - 100, Math.round(n / 1000) * 1000], `${n} is closest to ${a}.`) },
  () => { const a = rint(230, 680), b = rint(130, 290); return mq('Adding', `${a} + ${b} = ?`, '', a + b, [a + b + 10, a + b - 100, a + b - 10], `Add hundreds, tens and ones, and regroup when needed: ${a + b}.`) },
  () => { const a = rint(400, 900), b = rint(120, 380); return mq('Subtracting', `${a} − ${b} = ?`, '', a - b, [a - b + 10, a - b - 10, a - b + 100], `Check by adding: ${a - b} + ${b} = ${a}.`) },
  () => { const d = pick([5, 7, 8, 9]), a = rint(1, d - 3), b = rint(1, d - a - 1); return mq('Fractions', `${a}/${d} + ${b}/${d} = ?`, bars([['', [...units(a, '', '#ff9d5c'), ...units(b, '', '#ffd23f'), ...units(d - a - b, '', '#fff')]]]), `${a + b}/${d}`, [`${a + b}/${2 * d}`, `${a + b + 1}/${d}`, `${a + b - 1 || a + b + 2}/${d}`], `The parts are the same size, so add the tops: ${a} + ${b} = ${a + b}.`) }
], [
  () => { const p = pick([10, 15, 20, 25, 30, 40, 60, 75]), n = 20 * rint(2, 15), a = p * n / 100; return mq('Percentages', `What is ${p}% of ${n}?`, bars([['', [[p, p + '%', '#ff9d5c'], [100 - p, '', '#fff']]]], `100% = ${n}`), a, [n - a, a + 10, a / 2], `1% of ${n} is ${n / 100}. Multiply by ${p} to get ${a}.`) },
  () => { const [n, m] = two(), [a, b] = pick([[2, 3], [3, 5], [1, 4], [2, 5], [3, 4], [4, 5]]), u = rint(4, 15); return mq('Ratio', `${n} and ${m} share ${(a + b) * u} beads in the ratio ${a} : ${b}. How many does ${m} get?`, bars([[n, units(a, '')], [m, units(b, '', '#ffd23f')]], `Total = ${(a + b) * u}`), b * u, [a * u, u, (a + b) * u / 2 % 1 ? b * u + u : (a + b) * u / 2], `${a + b} units = ${(a + b) * u}, so 1 unit = ${u}. ${m} has ${b} units: ${b * u}.`) },
  () => { const [n] = two(), d = pick([4, 5, 8]), k = rint(1, d - 2), u = rint(6, 20); return mq('Bar models', `${n} spent ${frac(k, d)} of some money and had $${(d - k) * u} left. How much was there at first?`, bars([['', [...units(k, '', '#ff9d5c'), ...units(d - k, '', '#8fdcf0')]]], `Blue = $${(d - k) * u} left`), `$${d * u}`, [`$${k * u}`, `$${(d - k) * u + k}`, `$${d * u + u}`], `${d - k} units = $${(d - k) * u}, so 1 unit = $${u}. The whole is ${d} units: $${d * u}.`) },
  () => { const a = rint(1, 4), b = rint(a + 1, 6), c = rint(1, 4), d = rint(c + 1, 6), A = frac(a * c, b * d); return mq('Multiplying fractions', `${a}/${b} × ${c}/${d} = ?`, '', A, [frac(a + c, b + d), frac(a * d, b * c), frac(a * c + 1, b * d), frac(a * c, b * d + 1), frac(a * c, b * d + 2)], `Multiply tops and bottoms: ${a * c}/${b * d}${A !== `${a * c}/${b * d}` ? ', which simplifies to ' + A : ''}.`) },
  () => { const a = rint(3, 20), b = rint(2, 9), c = rint(2, 9); return mq('Order of operations', `${a} + ${b} × ${c} = ?`, '', a + b * c, [(a + b) * c, a * b + c, a + b + c], `Multiply first: ${b} × ${c} = ${b * c}. Then add ${a}.`) },
  () => { const m = rint(8, 30), d = rint(1, 4), e = rint(1, 3), v = shuf([m - d, m + d, m - e, m + e]); return mq('Averages', `Find the average of ${v.join(', ')}.`, '', m, [4 * m, m + 1, m - 1], `The total is ${4 * m}. ${4 * m} ÷ 4 = ${m}.`) },
  () => { const s = 10 * rint(4, 9), t = rint(2, 5); return mq('Speed', `A car travels ${s * t} km in ${t} hours. What is its average speed?`, '<span class="em">🚗</span>', `${s} km/h`, [`${s + 10} km/h`, `${s * t - t} km/h`, `${s - 10} km/h`], `Speed = distance ÷ time = ${s * t} ÷ ${t} = ${s} km/h.`) },
  () => { const a = rint(3, 10), b = rint(2, 8), c = rint(2, 6); return mq('Volume', `A box is ${a} cm long, ${b} cm wide and ${c} cm high. What is its volume?`, '<span class="em">📦</span>', `${a * b * c} cm³`, [`${a * b + c} cm³`, `${a + b + c} cm³`, `${a * b} cm³`, `${a * b * c + a} cm³`], `Volume = ${a} × ${b} × ${c} = ${a * b * c} cm³.`) },
  () => { const x = rint(2, 12), k = rint(2, 7), c = rint(1, 15); return mq('Algebra', `${k}n + ${c} = ${k * x + c}. What is n?`, '', x, [x + 1, x + c, k * x], `Take away ${c} to get ${k}n = ${k * x}. Then divide by ${k}.`) },
  () => { const b = 2 * rint(2, 8), h = rint(3, 12); return mq('Area of a triangle', `A triangle has a base of ${b} cm and a height of ${h} cm. What is its area?`, shape('triangle', '#ffd23f'), `${b * h / 2} cm²`, [`${b * h} cm²`, `${b + h} cm²`, `${b * h / 2 + b} cm²`], `Area = ½ × ${b} × ${h} = ${b * h / 2} cm².`) },
  () => { const a = rint(12, 89), b = rint(11, 79), f = z => (z / 10).toFixed(1); return mq('Decimals', `${f(a)} + ${f(b)} = ?`, '', f(a + b), [f(a + b + 10), f(a + b - 1), f(a + b + 1)], `Line up the decimal points, then add: ${f(a + b)}.`) }
]];

/* ---------- choosing the next question ---------- */
const decks = {}, SUBJ = { e: 'English', s: 'Science', m: 'Maths' };
function draw(sub, lv) {
  const id = sub + lv; let d = decks[id];
  if (!d || !d.length) d = decks[id] = shuf(sub === 'm' ? MATHS[lv] : BANK[sub][lv].split('\n'));
  const it = d.pop(); let q;
  if (sub === 'm') q = it();
  else { const [k, t, a, w, x, v, say] = it.split('|'); q = { k, q: t, a, w: w.split(';'), x, v, say } }
  q.sub = sub; q.lv = lv; return q;
}
