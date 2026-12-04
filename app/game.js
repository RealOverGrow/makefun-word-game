/* WordQuest — a word guessing game you actually want to play.
   Campaign: words grow 4 -> 5 -> 6 letters as you climb levels.
   Blitz: 90 seconds, as many words as you can crack.
   100% offline. No network, no ads, no sign-up. */

// ---- Word lists (all valid guesses AND answers) ----
const WORDS_4 = [
  "ABLE","ACID","AGED","ALSO","AREA","ARMY","AWAY","BABY","BACK","BALL","BAND","BANK","BASE","BATH","BEAR","BEEN","BEER","BELL","BELT","BEND","BEST","BILL","BIRD","BITE","BLOW","BLUE","BOAT","BODY","BOLD","BOMB","BOND","BONE","BOOK","BOOM","BOOT","BORN","BOSS","BOTH","BOWL","BULK","BURN","BUSH","BUSY","CAKE","CALL","CALM","CAME","CAMP","CANE","CAPE","CARD","CARE","CART","CASE","CASH","CAST","CAVE","CELL","CHEF","CHIP","CITY","CLUB","COAL","COAT","CODE","COKE","COLD","COME","COOK","COOL","COPE","COPY","CORD","CORE","CORK","COST","CREW","CRY","CUBE","CURE","CURL","DARE","DARK","DART","DATA","DATE","DAWN","DAYS","DEAD","DEAL","DEAR","DEBT","DECK","DEED","DEEP","DEER","DEMO","DENT","DENY","DESK","DIAL","DIET","DIRT","DISH","DIVE","DOCK","DOES","DOG","DOLL","DONE","DOOR","DOSE","DOTS","DOUBT","DOVE","DOWN","DRAG","DRAW","DREW","DROP","DRUM","DUCK","DUDE","DULL","DUMP","DUST","DUTY","EACH","EAGER","EAGLE","EARLY","EARN","EARTH","EASE","EAST","EASY","EAT","EDGE","EDIT","EGGS","ELSE","END","ENEMY","ENERGY","ENGINE","ENOUGH","ENTER","ENTRY","ENVI","EPIC","EQUAL","EQUIP","ERROR","ESCAPE","ESSAY","EVEN","EVENT","EVERY","EXACT","EXAM","EXCEL","EXCEPT","EXCUSE","EXIST","EXIT","EXPAND","EXPECT","EXPERT","EXPORT","EXPOSE","EXTEND","EXTRA","EYE","FACE","FACT","FADE","FAIL","FAIR","FAITH","FALL","FALSE","FAME","FAMILY","FAMOUS","FAN","FANCY","FAR","FARM","FAST","FATE","FATHER","FAULT","FAVOR","FEAR","FEAST","FEED","FEEL","FEET","FELL","FELT","FENCE","FEW","FIELD","FIERCE","FIGHT","FILE","FILL","FILM","FINAL","FIND","FINE","FINGER","FINISH","FIRE","FIRM","FIRST","FISH","FIT","FIX","FLAG","FLAME","FLASH","FLAT","FLEET","FLESH","FLIGHT","FLOAT","FLOOD","FLOOR","FLOUR","FLOW","FLOWER","FLU","FLY","FOCUS","FOG","FOLD","FOLK","FOLLOW","FOOD","FOOL","FOOT","FOR","FORCE","FOREST","FORGET","FORK","FORM","FORMAL","FORMER","FORTH","FORTUNE","FORWARD","FOUND","FOUR","FRAME","FREE","FREEDOM","FREEZE","FRESH","FRIEND","FROM","FRONT","FROST","FRUIT","FUEL","FULL","FUN","FUND","FUNNY","FUR","FUTURE",
  "GAME","GAP","GARDEN","GAS","GATE","GATHER","GAVE","GEAR","GEM","GENERAL","GENTLE","GET","GHOST","GIANT","GIFT","GIRL","GIVE","GLAD","GLANCE","GLASS","GLEAM","GLIDE","GLOBAL","GLORY","GLOVE","GLOW","GOAL","GOAT","GOD","GOLD","GOLF","GONE","GOOD","GOT","GOVERN","GRAB","GRACE","GRADE","GRAIN","GRAND","GRANT","GRAPE","GRAPH","GRASP","GRASS","GRAVE","GRAY","GREAT","GREEN","GREET","GRIEF","GRIN","GRIP","GROW","GROWTH","GUARD","GUESS","GUEST","GUIDE","GUILT","GUITAR","GUN","GUY",
  "HABIT","HAIR","HALF","HALL","HAND","HANDLE","HANG","HAPPEN","HAPPY","HARD","HARM","HAT","HATE","HAVE","HAWK","HAZARD","HEAD","HEAL","HEALTH","HEAR","HEART","HEAT","HEAVY","HELD","HELL","HELLO","HELP","HERB","HERE","HERO","HIDE","HIGH","HILL","HINT","HIP","HIRE","HIS","HISTORY","HIT","HOBBY","HOLD","HOLE","HOLIDAY","HOLLOW","HOLY","HOME","HONEST","HONOR","HOOK","HOPE","HORN","HORSE","HOST","HOT","HOTEL","HOUR","HOUSE","HOW","HUGE","HUMAN","HUMOR","HUNT","HURRY","HURT","HUSBAND",
  "ICE","ICON","IDEA","IDEAL","IF","ILL","IMAGE","IMAGINE","IMPACT","IMPORT","IMPOSE","IN","INCH","INCOME","INDEED","INDEX","INFANT","INFORM","INK","INNER","INPUT","INSIDE","INSIST","INSPECT","INSTANT","INSTEAD","INTENSE","INTENT","INTO","INTRO","INVEST","INVITE","INVOLVE","IRON","ISLAND","ISSUE","IT","ITEM",
  "JACKET","JAZZ","JEAN","JEEP","JELLY","JEWEL","JOB","JOIN","JOINT","JOKE","JOY","JUDGE","JUICE","JUMP","JUNE","JUNIOR","JURY","JUST",
  "KEEN","KEEP","KEPT","KEY","KICK","KID","KILL","KIND","KING","KISS","KIT","KITE","KNEE","KNEW","KNIFE","KNOCK","KNOW",
  "LAB","LABEL","LABOR","LACK","LADY","LAKE","LAMP","LAND","LANE","LAP","LARGE","LAST","LATE","LAUGH","LAUNCH","LAW","LAWN","LAYER","LAZY","LEAD","LEADER","LEAF","LEAGUE","LEAN","LEARN","LEASE","LEAST","LEATHER","LEAVE","LECTURE","LEFT","LEG","LEGAL","LEMON","LEND","LENGTH","LENS","LESS","LESSON","LET","LETTER","LEVEL","LIBRARY","LIE","LIFE","LIFT","LIGHT","LIKE","LIKELY","LIME","LIMIT","LINE","LINK","LION","LIP","LIQUID","LIST","LISTEN","LITTLE","LIVE","LOAD","LOAN","LOCAL","LOCK","LOG","LOGIC","LONELY","LONG","LOOK","LOOSE","LORD","LOSE","LOSS","LOST","LOT","LOUD","LOVE","LOW","LUCK","LUNCH",
  "MACHINE","MAD","MAGIC","MAIL","MAIN","MAJOR","MAKE","MALE","MALL","MAN","MANAGE","MANNER","MANY","MAP","MARCH","MARK","MARKET","MARRY","MASS","MASTER","MATCH","MATE","MATH","MATTER","MAY","MAYBE","MAYOR","MEAL","MEAN","MEANT","MEASURE","MEAT","MEDIA","MEET","MELODY","MELT","MEMBER","MEMORY","MENTAL","MENTION","MENU","MERCY","MERGE","MERIT","MERRY","MESS","METAL","METHOD","MIDDLE","MIGHT","MILD","MILE","MILK","MILL","MIND","MINE","MINOR","MINUS","MINUTE","MIRROR","MISS","MIST","MIX","MODE","MODEL","MODERN","MODEST","MOMENT","MONEY","MONITOR","MONKEY","MONTH","MOOD","MOON","MORAL","MORE","MORNING","MOST","MOTHER","MOTION","MOTOR","MOUNT","MOUSE","MOUTH","MOVE","MOVIE","MUCH","MUD","MUSIC","MUST","MUTUAL","MYSELF",
  "NAIL","NAME","NARROW","NATION","NATIVE","NATURE","NEAR","NEAT","NECK","NEED","NEEDLE","NEIGHBOR","NERVE","NEST","NET","NEVER","NEW","NEWS","NEXT","NICE","NIGHT","NINE","NO","NOBLE","NOBODY","NOD","NOISE","NONE","NOON","NORM","NORTH","NOSE","NOTE","NOTHING","NOTICE","NOTION","NOVEL","NOW","NUCLEAR","NUMBER","NURSE","NUT"
];
const WORDS_5 = [
  "ABOUT","ABOVE","ABUSE","ACTOR","ACUTE","ADMIT","ADOPT","ADULT","AFTER","AGAIN","AGENT","AGREE","AHEAD","ALARM","ALBUM","ALERT","ALIGN","ALIKE","ALIVE","ALLOW","ALONE","ALONG","ALOUD","ALPHA","ALTAR","ALTER","AMAZE","AMBER","AMEND","AMONG","AMOUNT","AMPLE","ANGEL","ANGER","ANGLE","ANGRY","ANIMAL","ANKLE","ANNUAL","ANSWER","ANTIC","ANXIETY","APART","APPLE","APPLY","APRON","ARCADE","ARCH","ARENA","ARGUE","ARISE","ARMOR","AROMA","AROSE","ARROW","ASHES","ASIDE","ASKED","ASPECT","ASSAY","ASSET","ASSIGN","ASSIST","ASSUME","ATLAS","ATOM","ATTACH","ATTACK","ATTEMPT","ATTEND","AUDIO","AUDIT","AUTHOR","AUTUMN","AVAIL","AVENUE","AVOID","AWAKE","AWARD","AWARE","AWFUL","AXIOM",
  "BADGE","BADLY","BAGEL","BAKER","BALANCE","BALLOT","BANANA","BAND","BANK","BAR","BARE","BARGAIN","BARREL","BASE","BASIC","BASIL","BASIN","BASKET","BASS","BATCH","BATH","BATTERY","BATTLE","BAY","BEACH","BEACON","BEAD","BEAK","BEAM","BEAN","BEAR","BEARD","BEAST","BEAT","BEAUTY","BECAME","BECAUSE","BECKON","BED","BEEF","BEEN","BEEP","BEER","BEFORE","BEGAN","BEGIN","BEGUN","BEHALF","BEHAVE","BEHIND","BEING","BELIEF","BELL","BELLY","BELOW","BELT","BENCH","BEND","BENEFIT","BERRY","BESIDE","BEST","BET","BETTER","BEYOND","BIBLE","BID","BIG","BILL","BIND","BIO","BIRD","BIRTH","BISHOP","BITE","BITTER","BLACK","BLADE","BLAME","BLANK","BLAST","BLAZE","BLEND","BLESS","BLIND","BLOCK","BLOOD","BLOOM","BLUE","BLUES","BLUR","BOARD","BOAST","BOAT","BODY","BOIL","BOLD","BOLT","BOMB","BOND","BONE","BONUS","BOOK","BOOST","BOOT","BORDER","BORE","BORN","BOSS","BOTH","BOTTLE","BOTTOM","BOUGHT","BOUND","BOWL","BOX","BRACE","BRAIN","BRANCH","BRAND","BRAVE","BREAD","BREAK","BREATH","BREEZE","BRICK","BRIDE","BRIDGE","BRIEF","BRIGHT","BRING","BROAD","BROKE","BRONZE","BROOK","BROOM","BROTHER","BROWN","BRUSH","BUBBLE","BUCKET","BUDGET","BUILD","BULB","BULK","BULL","BUMP","BUNCH","BUNDLE","BUNK","BURDEN","BURN","BURST","BURY","BUS","BUSH","BUSY","BUT","BUTTER","BUTTON","BUY",
  "CABIN","CABLE","CAGE","CAKE","CALL","CALM","CAMEL","CAME","CAMERA","CAMP","CAN","CANAL","CANCEL","CANCER","CANDID","CANDLE","CANDY","CANE","CANOE","CANNOT","CANVAS","CAP","CAPABLE","CAPE","CAPITAL","CAPTAIN","CAPTURE","CAR","CARBON","CARD","CARE","CAREER","CAREFUL","CARGO","CARPET","CARRY","CART","CASE","CASH","CAST","CASTLE","CASUAL","CAT","CATCH","CATTLE","CAUSE","CEASE","CEILING","CELEBRATE","CELL","CEMENT","CENTER","CENTRAL","CENTURY","CEREMONY","CERTAIN","CHAIN","CHAIR","CHALK","CHANCE","CHANGE","CHANNEL","CHAOS","CHAPTER","CHARGE","CHARITY","CHARM","CHART","CHASE","CHEAP","CHECK","CHEESE","CHEF","CHEMICAL","CHESS","CHEST","CHICKEN","CHIEF","CHILD","CHILL","CHIP","CHOICE","CHOOSE","CHOP","CHORD","CHOSEN","CHURCH","CIRCLE","CITIZEN","CITY","CIVIL","CLAIM","CLASS","CLAUSE","CLAW","CLAY","CLEAN","CLEAR","CLERK","CLEVER","CLICK","CLIENT","CLIFF","CLIMB","CLINIC","CLOCK","CLOSE","CLOTH","CLOUD","CLUB","CLUE","CLUSTER","COACH","COAL","COAST","CODE","COFFEE","COIN","COLD","COLLAR","COLLECT","COLLEGE","COLONY","COLOR","COLUMN","COMBAT","COMBINE","COME","COMEDY","COMFORT","COMIC","COMMAND","COMMENT","COMMON","COMPACT","COMPANY","COMPARE","COMPASS","COMPETE","COMPLETE","COMPLEX","COMPOSE","COMPOUND","COMPUTER","CONCEPT","CONCERN","CONCERT","CONCLUDE","CONDITION","CONDUCT","CONFERENCE","CONFESS","CONFIDE","CONFIRM","CONFLICT","CONGRESS","CONNECT","CONSENT","CONSIDER","CONSIST","CONSTANT","CONTACT","CONTAIN","CONTENT","CONTEST","CONTEXT","CONTRACT","CONTROL","CONVERT","COOK","COOKIE","COOL","COOPERATE","COPE","COPY","CORD","CORE","CORK","CORN","CORNER","CORRECT","COST","COSTUME","COTTON","COUCH","COULD","COUNT","COUNTY","COUPLE","COURAGE","COURSE","COURT","COVER","CRACK","CRAFT","CRANE","CRASH","CRAZY","CREAM","CREATE","CREDIT","CREEK","CREW","CRICKET","CRIME","CRISIS","CRITICAL","CROWD","CROWN","CRUCIAL","CRY","CULTURE","CUP","CURE","CURIOUS","CURRENT","CURTAIN","CURVE","CUSTOM","CYCLE",
  "DAILY","DAIRY","DAMAGE","DANCE","DANGER","DARE","DARK","DATA","DATE","DAUGHTER","DAWN","DAY","DEAL","DEAR","DEATH","DEBATE","DEBT","DECADE","DECIDE","DECISION","DECLARE","DECLINE","DECORATE","DECREASE","DEED","DEEP","DEFEAT","DEFEND","DEFINE","DEGREE","DELAY","DELETE","DELIGHT","DELIVER","DEMAND","DEMOCRACY","DEMON","DENY","DEPART","DEPEND","DEPOSIT","DEPTH","DEPUTY","DERIVE","DESCRIBE","DESERT","DESIGN","DESIRE","DESK","DESPITE","DETAIL","DETECT","DETERMINE","DEVELOP","DEVICE","DEVOTE","DIAGRAM","DIAL","DIAMOND","DIARY","DICE","DICTIONARY","DIE","DIET","DIFFER","DIFFICULT","DIG","DIGITAL","DIMENSION","DINNER","DIRECT","DIRTY","DISABLE","DISCOVER","DISCUSS","DISEASE","DISH","DISK","DISPLAY","DISTANCE","DISTINCT","DISTRICT","DITCH","DIVERSE","DIVIDE","DO","DOCTOR","DOCUMENT","DOG","DOLL","DOMAIN","DONATE","DONE","DOOR","DOSE","DOT","DOUBLE","DOUBT","DOVE","DOWN","DOZEN","DRAFT","DRAG","DRAGON","DRAIN","DRAMA","DRAW","DREAM","DRESS","DRIFT","DRILL","DRINK","DRIVE","DRIVER","DROP","DRUM","DRY","DUCK","DUE","DUKE","DULL","DUMP","DURING","DUST","DUTY","DWELL",
  "EACH","EAGER","EAGLE","EAR","EARLY","EARN","EARTH","EASE","EAST","EASY","EAT","ECHO","ECONOMY","EDGE","EDIT","EDUCATION","EFFECT","EFFORT","EGG","EIGHT","EITHER","ELBOW","ELDER","ELECT","ELEGANT","ELEMENT","ELEPHANT","ELITE","ELSE","EMAIL","EMERGE","EMOTION","EMPIRE","EMPLOY","EMPTY","ENABLE","ENCHANT","END","ENEMY","ENERGY","ENGINE","ENGINEER","ENGLISH","ENJOY","ENOUGH","ENSURE","ENTER","ENTIRE","ENTRY","ENVELOPE","ENVY","EPIC","EQUAL","EQUIP","ERA","ERASE","ERROR","ESCAPE","ESSAY","ESSENTIAL","ESTATE","ESTIMATE","ETHICS","EVEN","EVENING","EVENT","EVERY","EVIDENCE","EVIL","EXACT","EXAM","EXAMINE","EXAMPLE","EXCEED","EXCEPT","EXCESS","EXCHANGE","EXCITE","EXCUSE","EXERCISE","EXHAUST","EXHIBIT","EXIST","EXIT","EXPAND","EXPECT","EXPENSE","EXPERT","EXPLAIN","EXPLODE","EXPLORE","EXPORT","EXPOSE","EXPRESS","EXTEND","EXTRA","EXTREME","EYE",
  "FACE","FACT","FACTOR","FACTORY","FADE","FAIL","FAIR","FAITH","FALL","FALSE","FAMILY","FAMOUS","FAN","FANCY","FAR","FARM","FASHION","FAST","FATE","FATHER","FAULT","FAVOR","FEAR","FEAST","FEATHER","FEATURE","FEBRUARY","FEDERAL","FEE","FEED","FEEL","FELLOW","FEMALE","FENCE","FESTIVAL","FETCH","FEVER","FEW","FIBER","FICTION","FIELD","FIERCE","FIFTH","FIGHT","FIGURE","FILE","FILL","FILM","FINAL","FINANCE","FIND","FINE","FINGER","FINISH","FIRE","FIRM","FIRST","FISCAL","FISH","FIT","FIX","FLAG","FLAME","FLASH","FLAT","FLAVOR","FLEET","FLESH","FLEXIBLE","FLIGHT","FLOAT","FLOOD","FLOOR","FLOUR","FLOW","FLOWER","FLU","FLY","FOCUS","FOG","FOLD","FOLK","FOLLOW","FOOD","FOOL","FOOT","FOR","FORCE","FOREIGN","FOREST","FORGET","FORK","FORM","FORMAL","FORMER","FORTH","FORTUNE","FORWARD","FOUND","FOUR","FRAME","FREE","FREEDOM","FREEZE","FREQUENT","FRESH","FRIEND","FROM","FRONT","FROST","FRUIT","FUEL","FULL","FUN","FUND","FUNNY","FUR","FUTURE"
];
const WORDS_6 = [
  "ABROAD","ABSENT","ABSORB","ACCENT","ACCEPT","ACCESS","ACCUSE","ACROSS","ACTION","ACTIVE","ACTUAL","ADAPT","ADD","ADDRESS","ADEPT","ADJUST","ADMIRE","ADMIT","ADOPT","ADVANCE","ADVICE","ADVISE","AFFAIR","AFFECT","AFFORD","AFRAID","AFTER","AGAIN","AGENCY","AGENDA","AGENT","AGREE","AHEAD","ALARM","ALBUM","ALERT","ALIKE","ALIVE","ALLEGE","ALLEY","ALLOW","ALMOST","ALONE","ALOUD","ALPHA","ALREADY","ALSO","ALTER","ALWAYS","AMAZE","AMAZING","AMOUNT","AMUSE","ANALYSIS","ANCIENT","ANGER","ANGLE","ANGRY","ANIMAL","ANNOUNCE","ANOTHER","ANSWER","ANXIETY","ANYONE","ANYWAY","APART","APOLOGY","APPEAL","APPEAR","APPLE","APPLY","APPOINT","APPROACH","APPROVE","APRIL","ARCH","AREA","ARGUE","ARISE","ARMOR","AROUND","ARREST","ARRIVE","ARROW","ARTICLE","ARTIST","ASIDE","ASLEEP","ASPECT","ASSAULT","ASSERT","ASSESS","ASSET","ASSIGN","ASSIST","ASSUME","ASSURE","ATHLETE","ATLAS","ATMOSPHERE","ATTACH","ATTACK","ATTEMPT","ATTEND","ATTITUDE","ATTRACT","AUCTION","AUDIO","AUDIT","AUGUST","AUTHOR","AUTUMN","AVAILABLE","AVENUE","AVERAGE","AVOID","AWAKE","AWARD","AWARE","AWFUL","AWKWARD",
  "BABY","BACK","BACKGROUND","BACKUP","BADGE","BADLY","BAG","BAKE","BALANCE","BALL","BAND","BANK","BAR","BARE","BARGAIN","BARREL","BASE","BASEBALL","BASIC","BASIS","BASKET","BATH","BATTLE","BEACH","BEAM","BEAR","BEAST","BEAT","BEAUTIFUL","BEAUTY","BECAME","BECAUSE","BECKON","BECOME","BED","BEEF","BEEN","BEER","BEFORE","BEGAN","BEGIN","BEGUN","BEHALF","BEHAVE","BEHIND","BEING","BELIEF","BELL","BELONG","BELOW","BELT","BENCH","BEND","BENEFIT","BESIDE","BEST","BET","BETTER","BETWEEN","BEYOND","BIBLE","BID","BIG","BILL","BIND","BIO","BIRD","BIRTH","BISHOP","BIT","BITE","BITTER","BLACK","BLADE","BLAME","BLANK","BLAST","BLAZE","BLEND","BLESS","BLIND","BLOCK","BLOOD","BLOOM","BLOW","BLUE","BLUES","BLUR","BOARD","BOAST","BOAT","BODY","BOIL","BOLD","BOLT","BOMB","BOND","BONE","BONUS","BOOK","BOOST","BOOT","BORDER","BORE","BORN","BORROW","BOSS","BOTH","BOTHER","BOTTLE","BOTTOM","BOUGHT","BOUND","BOWL","BOX","BOY","BRAIN","BRANCH","BRAND","BRAVE","BREAD","BREAK","BREATH","BREEZE","BRICK","BRIDGE","BRIEF","BRIGHT","BRING","BROAD","BROKE","BRONZE","BROOK","BROTHER","BROWN","BRUSH","BUBBLE","BUCKET","BUDGET","BUILD","BUILDING","BULB","BULLET","BULL","BUMP","BUNCH","BUNDLE","BURDEN","BURN","BURST","BURY","BUS","BUSH","BUSINESS","BUSY","BUT","BUTTER","BUTTON","BUY",
  "CABIN","CABLE","CAGE","CAKE","CALCULATE","CALL","CALM","CAMERA","CAMP","CAMPAIGN","CAN","CANAL","CANCEL","CANCER","CANDIDATE","CANDLE","CANDY","CANNOT","CANVAS","CAP","CAPABLE","CAPACITY","CAPITAL","CAPTAIN","CAPTURE","CAR","CARBON","CARD","CARE","CAREER","CAREFUL","CARGO","CARPET","CARRY","CART","CASE","CASH","CAST","CASTLE","CAT","CATCH","CATTLE","CAUSE","CEASE","CEILING","CELEBRATE","CELL","CENTER","CENTRAL","CENTURY","CERTAIN","CHAIN","CHAIR","CHALK","CHANCE","CHANGE","CHANNEL","CHAOS","CHAPTER","CHARGE","CHARITY","CHARM","CHART","CHASE","CHEAP","CHECK","CHEESE","CHEF","CHEMICAL","CHEST","CHICKEN","CHIEF","CHILD","CHILL","CHIP","CHOICE","CHOOSE","CHOP","CHORD","CHOSEN","CHURCH","CIRCLE","CITIZEN","CITY","CIVIL","CLAIM","CLASS","CLAUSE","CLAW","CLAY","CLEAN","CLEAR","CLERK","CLEVER","CLICK","CLIENT","CLIFF","CLIMB","CLINIC","CLOCK","CLOSE","CLOTH","CLOTHES","CLOUD","CLUB","CLUE","CLUSTER","COACH","COAL","COAST","CODE","COFFEE","COIN","COLD","COLLAPSE","COLLEAGUE","COLLECT","COLLEGE","COLONY","COLOR","COLUMN","COMBAT","COMBINE","COME","COMEDY","COMFORT","COMMAND","COMMENT","COMMON","COMMUNITY","COMPANY","COMPARE","COMPASS","COMPETE","COMPLETE","COMPLEX","COMPOSE","COMPOUND","COMPUTER","CONCEPT","CONCERN","CONCERT","CONCLUDE","CONDITION","CONDUCT","CONFERENCE","CONFESS","CONFIRM","CONFLICT","CONGRESS","CONNECT","CONSENT","CONSIDER","CONSIST","CONSTANT","CONTACT","CONTAIN","CONTENT","CONTEST","CONTEXT","CONTRACT","CONTROL","CONVERT","COOK","COOKIE","COOL","COPE","COPY","CORE","CORN","CORNER","CORRECT","COST","COTTON","COUCH","COULD","COUNT","COUNTY","COUPLE","COURAGE","COURSE","COURT","COVER","CRACK","CRAFT","CRANE","CRASH","CRAZY","CREAM","CREATE","CREDIT","CREEK","CREW","CRIME","CRISIS","CRITICAL","CRITIC","CROWD","CROWN","CRUCIAL","CRY","CULTURE","CUP","CURE","CURIOUS","CURRENT","CURTAIN","CURVE","CUSTOM","CUSTOMER","CUT","CYCLE",
  "DAILY","DAIRY","DAMAGE","DANCE","DANGER","DARE","DARK","DATA","DATE","DAUGHTER","DAWN","DAY","DEAD","DEAL","DEAR","DEATH","DEBATE","DEBT","DECADE","DECIDE","DECISION","DECLARE","DECLINE","DECREASE","DEED","DEEP","DEFEAT","DEFEND","DEFINE","DEGREE","DELAY","DELETE","DELIGHT","DELIVER","DEMAND","DEMOCRACY","DENY","DEPART","DEPEND","DEPOSIT","DEPTH","DERIVE","DESCRIBE","DESERT","DESIGN","DESIRE","DESK","DESPITE","DETAIL","DETECT","DETERMINE","DEVELOP","DEVICE","DEVOTE","DIAGRAM","DIAL","DIAMOND","DIARY","DICE","DIET","DIFFER","DIFFICULT","DIG","DIGITAL","DIMENSION","DINNER","DIRECT","DIRTY","DISCOVER","DISCUSS","DISEASE","DISH","DISPLAY","DISTANCE","DISTINCT","DISTRICT","DIVERSE","DIVIDE","DOCTOR","DOCUMENT","DOG","DOMAIN","DONATE","DONE","DOOR","DOSE","DOUBLE","DOUBT","DOWN","DOZEN","DRAFT","DRAG","DRAGON","DRAIN","DRAMA","DRAW","DREAM","DRESS","DRIFT","DRILL","DRINK","DRIVE","DRIVER","DROP","DRUM","DRY","DUCK","DUE","DUKE","DULL","DUMP","DURING","DUST","DUTY",
  "EACH","EAGER","EAGLE","EAR","EARLY","EARN","EARTH","EASE","EAST","EASY","EAT","ECHO","ECONOMY","EDGE","EDIT","EDUCATION","EFFECT","EFFORT","EGG","EIGHT","EITHER","ELBOW","ELDER","ELECT","ELEGANT","ELEMENT","ELEPHANT","ELITE","ELSE","EMAIL","EMERGE","EMOTION","EMPIRE","EMPLOY","EMPTY","ENABLE","END","ENEMY","ENERGY","ENGINE","ENGINEER","ENGLISH","ENJOY","ENOUGH","ENSURE","ENTER","ENTIRE","ENTRY","ENVELOPE","ENVY","EPIC","EQUAL","EQUIP","ERA","ERASE","ERROR","ESCAPE","ESSAY","ESSENTIAL","ESTATE","ESTIMATE","ETHICS","EVEN","EVENING","EVENT","EVERY","EVIDENCE","EVIL","EXACT","EXAM","EXAMINE","EXAMPLE","EXCEED","EXCEPT","EXCESS","EXCHANGE","EXCITE","EXCUSE","EXERCISE","EXHAUST","EXHIBIT","EXIST","EXIT","EXPAND","EXPECT","EXPENSE","EXPERT","EXPLAIN","EXPLODE","EXPLORE","EXPORT","EXPOSE","EXPRESS","EXTEND","EXTRA","EXTREME","EYE",
  "FACE","FACT","FACTOR","FACTORY","FADE","FAIL","FAIR","FAITH","FALL","FALSE","FAMILY","FAMOUS","FAN","FANCY","FAR","FARM","FASHION","FAST","FATE","FATHER","FAULT","FAVOR","FEAR","FEAST","FEATURE","FEBRUARY","FEDERAL","FEE","FEED","FEEL","FELLOW","FEMALE","FENCE","FESTIVAL","FETCH","FEVER","FEW","FICTION","FIELD","FIERCE","FIFTH","FIGHT","FIGURE","FILE","FILL","FILM","FINAL","FINANCE","FIND","FINE","FINGER","FINISH","FIRE","FIRM","FIRST","FISCAL","FISH","FIT","FIX","FLAG","FLAME","FLASH","FLAT","FLAVOR","FLEET","FLESH","FLIGHT","FLOAT","FLOOD","FLOOR","FLOUR","FLOW","FLOWER","FLY","FOCUS","FOG","FOLD","FOLK","FOLLOW","FOOD","FOOL","FOOT","FOR","FORCE","FOREIGN","FOREST","FORGET","FORK","FORM","FORMAL","FORMER","FORTH","FORTUNE","FORWARD","FOUND","FOUR","FRAME","FREE","FREEDOM","FREEZE","FRESH","FRIEND","FROM","FRONT","FROST","FRUIT","FUEL","FULL","FUN","FUND","FUNNY","FUTURE"
];
const ALL_WORDS = [...WORDS_4, ...WORDS_5, ...WORDS_6];
const wordsOfLength = n => [...new Set(ALL_WORDS.filter(w => w.length === n))];
const VALID = new Set(ALL_WORDS);

// ---- Sound (WebAudio, generated — no files) ----
let audioCtx = null, soundOn = true;
function beep(freq, dur, type, vol) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.08, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) { /* audio unavailable */ }
}
const sfx = {
  key: () => beep(520, 0.05, "square", 0.03),
  bad: () => beep(160, 0.18, "sawtooth", 0.06),
  flip: () => beep(660, 0.07, "sine", 0.05),
  win: () => { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.22, "sine", 0.09), i * 110)); },
  lose: () => { [392, 330, 262].forEach((f, i) => setTimeout(() => beep(f, 0.25, "triangle", 0.07), i * 140)); }
};

// ---- State ----
const MAX_TRIES = 6;
const state = {
  mode: "campaign",      // campaign | blitz
  level: 1,
  score: 0,
  streak: 0,
  best: 0,
  solved: 0,
  wordLen: 4,
  answer: "",
  row: 0,
  col: 0,
  guesses: [],           // [{word, marks[]}]
  current: "",
  over: false,
  hintsLeft: 2,
  revealed: {},          // position -> letter
  blitzLeft: 90,
  blitzTimer: null
};
let stats = { played: 0, won: 0, best: 0 };
try { stats = JSON.parse(localStorage.getItem("wordquest-stats") || "null") || stats; } catch (e) {}
function saveStats() { try { localStorage.setItem("wordquest-stats", JSON.stringify(stats)); } catch (e) {} }

const $ = id => document.getElementById(id);
const screens = ["start", "how", "game", "win", "lose"];
function show(name) {
  screens.forEach(s => $("screen-" + s).classList.toggle("hidden", s !== name));
}
function toast(msg, ms) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.add("hidden"), ms || 1600);
}
function updateHeader() {
  $("score").textContent = state.score;
  $("level").textContent = state.level;
  $("streak").textContent = state.streak;
}
function wordLenForLevel(level) {
  if (level <= 2) return 4;
  if (level <= 4) return 5;
  return 6;
}
function pickAnswer() {
  const pool = wordsOfLength(state.wordLen).filter(w => w !== state.answer);
  return pool[Math.floor(Math.random() * pool.length)];
}

// ---- Board & keyboard ----
function buildBoard() {
  const b = $("board");
  b.innerHTML = "";
  for (let r = 0; r < MAX_TRIES; r++) {
    const row = document.createElement("div");
    row.className = "board-row";
    row.id = "row-" + r;
    for (let c = 0; c < state.wordLen; c++) {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.id = "tile-" + r + "-" + c;
      row.appendChild(tile);
    }
    b.appendChild(row);
  }
}
const KB_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
function buildKeyboard() {
  const kb = $("keyboard");
  kb.innerHTML = "";
  KB_ROWS.forEach((letters, ri) => {
    const row = document.createElement("div");
    row.className = "kb-row";
    if (ri === 2) {
      const enter = document.createElement("button");
      enter.className = "key wide"; enter.textContent = "ENTER";
      enter.onclick = () => pressKey("ENTER");
      row.appendChild(enter);
    }
    [...letters].forEach(ch => {
      const k = document.createElement("button");
      k.className = "key"; k.textContent = ch; k.id = "key-" + ch;
      k.onclick = () => pressKey(ch);
      row.appendChild(k);
    });
    if (ri === 2) {
      const del = document.createElement("button");
      del.className = "key wide"; del.textContent = "⌫";
      del.onclick = () => pressKey("BACK");
      row.appendChild(del);
    }
    kb.appendChild(row);
  });
}
function paintKey(letter, cls) {
  const k = $("key-" + letter);
  if (!k) return;
  if (cls === "correct" || (cls === "present" && !k.classList.contains("correct"))) {
    k.classList.remove("present", "absent");
    k.classList.add(cls);
  } else if (cls === "absent" && !k.classList.contains("correct") && !k.classList.contains("present")) {
    k.classList.add("absent");
  }
}

// ---- Game flow ----
function startCampaign() {
  state.mode = "campaign";
  state.level = 1; state.score = 0; state.streak = 0; state.solved = 0;
  startLevel();
}
function startBlitz() {
  state.mode = "blitz";
  state.level = 1; state.score = 0; state.streak = 0; state.solved = 0;
  state.blitzLeft = 90;
  startLevel();
  $("blitz-timer").classList.remove("hidden");
  clearInterval(state.blitzTimer);
  state.blitzTimer = setInterval(() => {
    state.blitzLeft--;
    const t = $("blitz-timer");
    t.textContent = "⏱ " + state.blitzLeft;
    if (state.blitzLeft <= 10) t.classList.add("low");
    if (state.blitzLeft <= 0) { clearInterval(state.blitzTimer); blitzOver(); }
  }, 1000);
}
function startLevel() {
  state.wordLen = state.mode === "blitz" ? 5 : wordLenForLevel(state.level);
  state.answer = pickAnswer();
  state.row = 0; state.col = 0; state.guesses = []; state.current = "";
  state.over = false; state.hintsLeft = 2; state.revealed = {};
  $("level-label").textContent = state.mode === "blitz"
    ? "Blitz · 5 letters · word " + (state.solved + 1)
    : "Level " + state.level + " · " + state.wordLen + " letters";
  $("hint-count").textContent = "(" + state.hintsLeft + ")";
  $("btn-hint").disabled = false;
  $("guesses-left").textContent = MAX_TRIES + " guesses left";
  $("round-score").textContent = "Round: 0 pts";
  $("progress-bar").style.width = "0%";
  buildBoard();
  buildKeyboard();
  updateHeader();
  show("game");
}
function pressKey(k) {
  if (state.over) return;
  if (k === "ENTER") return submitGuess();
  if (k === "BACK") {
    if (state.current.length > 0) {
      state.current = state.current.slice(0, -1);
      state.col--;
      const tile = $("tile-" + state.row + "-" + state.col);
      tile.textContent = ""; tile.classList.remove("filled");
      sfx.key();
    }
    return;
  }
  if (state.current.length >= state.wordLen) return;
  state.current += k;
  const tile = $("tile-" + state.row + "-" + state.col);
  tile.textContent = k;
  tile.classList.add("filled");
  state.col++;
  sfx.key();
}
function markGuess(guess, answer) {
  const marks = Array(guess.length).fill("absent");
  const rest = {};
  for (let i = 0; i < answer.length; i++) {
    if (guess[i] === answer[i]) marks[i] = "correct";
    else rest[answer[i]] = (rest[answer[i]] || 0) + 1;
  }
  for (let i = 0; i < guess.length; i++) {
    if (marks[i] === "correct") continue;
    if (rest[guess[i]] > 0) { marks[i] = "present"; rest[guess[i]]--; }
  }
  return marks;
}
function submitGuess() {
  if (state.current.length < state.wordLen) {
    shakeRow();
    toast("Not enough letters");
    sfx.bad();
    return;
  }
  const guess = state.current;
  if (!VALID.has(guess) && guess.length === state.wordLen) {
    // Allow any real dictionary word; our list is the dictionary.
    shakeRow();
    toast("Not in word list");
    sfx.bad();
    return;
  }
  const marks = markGuess(guess, state.answer);
  state.guesses.push({ word: guess, marks });
  const r = state.row; // capture: state.row increments below, closures must use this row
  marks.forEach((m, i) => {
    setTimeout(() => {
      const tile = $("tile-" + r + "-" + i);
      tile.classList.remove("filled");
      tile.classList.add(m);
      paintKey(guess[i], m);
      sfx.flip();
    }, i * 120);
  });
  const used = state.row + 1;
  const won = guess === state.answer;
  state.row++; state.col = 0; state.current = "";
  $("guesses-left").textContent = (MAX_TRIES - used) + " guesses left";
  $("progress-bar").style.width = Math.round((used / MAX_TRIES) * 100) + "%";
  setTimeout(() => {
    if (won) onWin(used);
    else if (used >= MAX_TRIES) onLose();
  }, state.wordLen * 120 + 250);
}
function shakeRow() {
  const row = $("row-" + state.row);
  row.classList.remove("shake");
  void row.offsetWidth;
  row.classList.add("shake");
}
function roundPoints(used) {
  // Base 100 + 40 per unused guess + streak bonus, scaled by word length.
  return (100 + (MAX_TRIES - used) * 40 + state.streak * 15) * (state.wordLen - 3);
}
function onWin(used) {
  const pts = roundPoints(used);
  state.score += pts;
  state.streak++;
  state.solved++;
  stats.played++; stats.won++;
  if (state.score > stats.best) stats.best = state.score;
  saveStats();
  sfx.win();
  if (state.mode === "blitz") {
    toast("+" + pts + " pts! Next word…");
    updateHeader();
    setTimeout(startLevel, 900);
    return;
  }
  $("win-word").textContent = state.answer;
  $("win-title").textContent = state.level >= 9 ? "Word Master!" : "Level " + state.level + " Complete!";
  $("win-detail").textContent = "Solved in " + used + (used === 1 ? " guess" : " guesses") + " · +" + pts + " pts";
  $("win-score").textContent = state.score;
  $("win-streak").textContent = state.streak;
  $("win-best").textContent = stats.best;
  state.over = true;
  updateHeader();
  show("win");
}
function onLose() {
  stats.played++;
  saveStats();
  sfx.lose();
  state.over = true;
  clearInterval(state.blitzTimer);
  $("blitz-timer").classList.add("hidden");
  $("lose-word").textContent = state.answer;
  $("lose-detail").textContent = state.mode === "blitz"
    ? "Blitz over · " + state.solved + " words solved · " + state.score + " pts"
    : "You reached Level " + state.level + " · " + state.score + " pts";
  $("lose-score").textContent = state.score;
  $("lose-best").textContent = stats.best;
  $("lose-solved").textContent = state.solved;
  updateHeader();
  show("lose");
}
function blitzOver() {
  state.over = true;
  onLose();
}
function useHint() {
  if (state.over || state.hintsLeft <= 0) return;
  const hidden = [];
  for (let i = 0; i < state.wordLen; i++) {
    if (!state.revealed[i]) hidden.push(i);
  }
  if (!hidden.length) return;
  const pos = hidden[Math.floor(Math.random() * hidden.length)];
  state.revealed[pos] = state.answer[pos];
  state.hintsLeft--;
  state.score = Math.max(0, state.score - 50);
  $("hint-count").textContent = "(" + state.hintsLeft + ")";
  if (state.hintsLeft <= 0) $("btn-hint").disabled = true;
  const tile = $("tile-" + state.row + "-" + pos);
  tile.textContent = state.answer[pos];
  tile.classList.add("revealed");
  toast("Hint: position " + (pos + 1) + " is " + state.answer[pos] + "  (−50 pts)");
  updateHeader();
  beep(880, 0.15, "sine", 0.07);
}
function shareText() {
  const emoji = { correct: "🟩", present: "🟨", absent: "⬛" };
  const grid = state.guesses.map(g => g.marks.map(m => emoji[m]).join("")).join("\n");
  const head = state.mode === "blitz"
    ? "WordQuest ⚡ Blitz — " + state.solved + " words, " + state.score + " pts"
    : "WordQuest 🏆 Level " + state.level + " — " + state.score + " pts, streak " + state.streak;
  return head + "\n\n" + grid + "\n\nPlay WordQuest — the word game you actually want to play.";
}
function copyShare() {
  const text = shareText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast("Result copied — share it!"), () => toast("Copy failed"));
  } else {
    toast("Clipboard unavailable");
  }
}

// ---- Wiring ----
$("btn-play").onclick = startCampaign;
$("btn-blitz").onclick = startBlitz;
$("card-campaign").onclick = startCampaign;
$("card-blitz").onclick = startBlitz;
$("btn-how").onclick = () => show("how");
$("btn-how-back").onclick = startCampaign;
$("btn-next").onclick = () => { state.level++; startLevel(); };
$("btn-retry").onclick = () => { state.mode === "blitz" ? startBlitz() : startCampaign(); };
$("btn-menu").onclick = () => { clearInterval(state.blitzTimer); $("blitz-timer").classList.add("hidden"); show("start"); refreshBestLine(); };
$("btn-quit").onclick = () => { clearInterval(state.blitzTimer); $("blitz-timer").classList.add("hidden"); show("start"); refreshBestLine(); };
$("btn-hint").onclick = useHint;
$("btn-share-win").onclick = copyShare;
$("btn-share-lose").onclick = copyShare;
$("btn-sound").onclick = () => {
  soundOn = !soundOn;
  $("btn-sound").textContent = soundOn ? "🔊" : "🔇";
};
document.addEventListener("keydown", e => {
  if ($("screen-game").classList.contains("hidden")) {
    if (e.key === "Enter" && !$("screen-start").classList.contains("hidden")) startCampaign();
    return;
  }
  if (/^[a-zA-Z]$/.test(e.key)) pressKey(e.key.toUpperCase());
  else if (e.key === "Enter") pressKey("ENTER");
  else if (e.key === "Backspace") pressKey("BACK");
});
function refreshBestLine() {
  $("best-line").textContent = stats.best > 0
    ? "🏆 Best score: " + stats.best + " · " + stats.won + "/" + stats.played + " quests won"
    : "";
}
refreshBestLine();
// Debug/testing hook: lets automated screenshots read the current answer.
window.__WQ = state;

