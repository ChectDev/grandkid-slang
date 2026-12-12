// =====================================================
//  THE WORD LIST
//  To add a new word, copy one { ... } block, paste it
//  at the end of the list, and change the text.
//  Keep the "quotes" around every name and value, and a
//  comma between blocks. Each word shows up for one day.
//
//  After changing words, rebuild the word pages:
//    powershell -ExecutionPolicy Bypass -File build-pages.ps1
// =====================================================

const WORDS = [
  {
    "word": "Rizz",
    "sayIt": "RIZ",
    "meaning": "Charm. The ability to attract someone or win them over.",
    "history": "Short for \"charisma.\" Popularized by the streamer Kai Cenat around 2021. Oxford named it Word of the Year in 2023.",
    "tip": "Usually about flirting or dating, but it works for anyone who is smooth and likable. Grandkids love hearing it about their grandparents' love story.",
    "example": "Your grandpa had serious rizz back in 1968. That's how he got me."
  },
  {
    "word": "No cap",
    "sayIt": "noh KAP",
    "meaning": "No lie. For real. I'm being honest.",
    "history": "\"Cap\" has meant a lie in Black American slang for decades. Rappers made \"no cap\" famous around 2017.",
    "tip": "Put it at the end of a sentence to show you really mean it. If someone is exaggerating, you can say \"that's cap!\"",
    "example": "This is the best lasagna I've ever made, no cap."
  },
  {
    "word": "Bussin'",
    "sayIt": "BUSS-in",
    "meaning": "Really, really good. Usually about food.",
    "history": "Comes from Black American slang and spread across TikTok in 2020 through food review videos.",
    "tip": "Save it for food you're proud of. Saying it about your own cooking gets a laugh.",
    "example": "Come over Sunday. Grandma's apple pie is bussin'."
  },
  {
    "word": "Slay",
    "sayIt": "SLAY",
    "meaning": "To do something extremely well, or to look amazing.",
    "history": "People said a comedian \"slayed\" an audience back in the 1920s. The modern use grew out of drag and ballroom culture.",
    "tip": "Perfect for cheering someone on after a game, a recital, or a new outfit. You can also just say \"Slay!\" by itself.",
    "example": "You slayed your piano recital, sweetheart!"
  },
  {
    "word": "Bet",
    "sayIt": "BET",
    "meaning": "Okay. Sure. Sounds good. Deal.",
    "history": "From \"you bet,\" shortened to one word. Common in hip-hop since the 1990s.",
    "tip": "Use it as a one-word reply when someone makes a plan. It's casual, so keep it for texts with family.",
    "example": "Dinner at 6 on Friday? Bet."
  },
  {
    "word": "Mid",
    "sayIt": "MID",
    "meaning": "Average. Not good, not bad. A little disappointing.",
    "history": "Short for \"middle\" or \"mediocre.\" Became popular online around 2021.",
    "tip": "Use it for movies, restaurants, or anything that didn't live up to the hype. It's a gentle way to say something was just okay.",
    "example": "The new diner downtown was kind of mid."
  },
  {
    "word": "Sus",
    "sayIt": "SUSS",
    "meaning": "Suspicious. Something seems off.",
    "history": "Short for \"suspicious.\" It's been around a long time, but the 2020 video game Among Us made it hugely popular.",
    "tip": "Great for playful teasing, like when the cookie jar is suddenly empty.",
    "example": "The dog being this quiet in the kitchen is sus."
  },
  {
    "word": "Lowkey",
    "sayIt": "LOH-kee",
    "meaning": "Kind of, a little bit, or secretly.",
    "history": "Started as \"low-key,\" meaning quiet or relaxed. Young people now use it to soften a feeling.",
    "tip": "Put it before a feeling you're a little shy to admit.",
    "example": "I lowkey miss you guys already."
  },
  {
    "word": "Highkey",
    "sayIt": "HI-kee",
    "meaning": "Very much, and not hiding it. The opposite of lowkey.",
    "history": "Created as the playful opposite of \"lowkey\" in the 2010s.",
    "tip": "Use it when you want to say something loud and proud.",
    "example": "I highkey want you all here for Thanksgiving."
  },
  {
    "word": "It's giving",
    "sayIt": "its GIV-ing",
    "meaning": "It looks like or feels like something. It has that vibe.",
    "history": "From drag and ballroom culture, where a look could be \"giving\" a certain style.",
    "tip": "Follow it with what something reminds you of. Sometimes people just say \"It's giving\" on its own to mean \"it looks great.\"",
    "example": "Your new haircut? It's giving movie star."
  },
  {
    "word": "GOAT",
    "sayIt": "GOHT",
    "meaning": "Greatest Of All Time. The very best.",
    "history": "Muhammad Ali used it for his company in the 1990s. LL Cool J named an album G.O.A.T. in 2000.",
    "tip": "Often written in all capitals, or with a goat emoji 🐐. A big compliment.",
    "example": "You're the GOAT of grandkids. Don't tell your cousins."
  },
  {
    "word": "Delulu",
    "sayIt": "deh-LOO-loo",
    "meaning": "Delusional, in a silly way. Having unrealistic hopes.",
    "history": "Started in K-pop fan communities and went mainstream on TikTok around 2023.",
    "tip": "It's playful, not mean. Use it to tease yourself or a family member about a big dream.",
    "example": "Grandpa thinks he can still dunk a basketball. He's delulu."
  },
  {
    "word": "Glow up",
    "sayIt": "GLOH up",
    "meaning": "A big improvement in how someone looks or how their life is going.",
    "history": "Popularized by the rapper Chief Keef's 2012 song \"Glo Up,\" then spread on social media.",
    "tip": "A warm compliment for someone who has grown up, gotten healthy, or redone a room.",
    "example": "Look at your glow up since high school. So proud of you!"
  },
  {
    "word": "Salty",
    "sayIt": "SAWL-tee",
    "meaning": "Bitter or annoyed, usually over something small.",
    "history": "This one has been around for decades. You might have used it yourself. Young people brought it back.",
    "tip": "Great for board game nights and sports rivalries.",
    "example": "Your uncle is still salty about losing at cards."
  },
  {
    "word": "Extra",
    "sayIt": "EK-struh",
    "meaning": "Over the top. Doing way more than needed.",
    "history": "Used for dramatic behavior since the early 2000s, and very popular by 2016.",
    "tip": "Works on yourself too. Admitting you're being extra is half the fun.",
    "example": "I made three desserts for four people. Is that extra?"
  },
  {
    "word": "Touch grass",
    "sayIt": "tuch GRASS",
    "meaning": "Go outside. Take a break from your phone or the internet.",
    "history": "Online gamers started telling each other to \"touch grass\" around 2020.",
    "tip": "A funny way to nudge someone off their screen. Grandkids will be shocked you know it.",
    "example": "You've been on that video game all weekend. Go touch grass!"
  },
  {
    "word": "Main character",
    "sayIt": "mayn KAIR-ik-ter",
    "meaning": "Feeling like the star of your own movie.",
    "history": "Spread on TikTok in 2020, when people filmed themselves having \"main character moments.\"",
    "tip": "Use it for a perfect moment, like a sunset walk or a great hair day.",
    "example": "Walking on the beach at sunset, I felt like the main character."
  },
  {
    "word": "Understood the assignment",
    "sayIt": "un-der-STOOD the uh-SINE-ment",
    "meaning": "Did exactly what was needed, and did it really well.",
    "history": "Started on Twitter and TikTok around 2020, often about great outfits.",
    "tip": "Praise for anyone who shows up and nails it, whether it's a costume, a dish, or a speech.",
    "example": "You brought the potato salad AND the rolls. You understood the assignment."
  },
  {
    "word": "Slaps",
    "sayIt": "SLAPS",
    "meaning": "Sounds great. Usually about a song.",
    "history": "Started in California hip-hop slang in the 2000s, then spread everywhere.",
    "tip": "Use it when a grandkid shares music with you. It can describe food too.",
    "example": "That song you sent me slaps."
  },
  {
    "word": "Drip",
    "sayIt": "DRIP",
    "meaning": "Stylish clothes or a sharp outfit.",
    "history": "Came from hip-hop music in the 2010s, as in \"dripping\" with style.",
    "tip": "Compliment someone's outfit or show off your own Sunday best.",
    "example": "Check out Grandpa's drip in his new suit."
  },
  {
    "word": "Fire",
    "sayIt": "FY-er",
    "meaning": "Amazing. Excellent. Really cool.",
    "history": "Has meant \"great\" in slang since the 1990s, and it's still going strong.",
    "tip": "Works for almost anything you love. Add the fire emoji 🔥 for extra points.",
    "example": "These photos from your trip are fire."
  },
  {
    "word": "Ghosting",
    "sayIt": "GOHST-ing",
    "meaning": "Suddenly stopping all contact with someone, with no explanation.",
    "history": "Became common with online dating in the 2010s, like a person \"disappearing like a ghost.\"",
    "tip": "A playful way to say \"call your grandmother!\"",
    "example": "You haven't called in two weeks. Are you ghosting me?"
  },
  {
    "word": "Era",
    "sayIt": "EER-uh",
    "meaning": "A phase of your life, like a chapter.",
    "history": "Taylor Swift's 2023 \"Eras Tour\" made everyone start saying they're in their \"___ era.\"",
    "tip": "Fill in the blank with your latest hobby: gardening era, baking era, pickleball era.",
    "example": "I'm in my gardening era. Come see the tomatoes!"
  },
  {
    "word": "Cooked",
    "sayIt": "KOOKT",
    "meaning": "In big trouble. Doomed. Out of luck.",
    "history": "Became popular online around 2023, as in \"stick a fork in me, I'm done.\"",
    "tip": "Use it for small, funny disasters, not serious ones.",
    "example": "I forgot your mom's birthday. I'm cooked."
  },
  {
    "word": "Let him cook",
    "sayIt": "let him KOOK",
    "meaning": "Let them keep going. Give them a chance to do their thing.",
    "history": "Started in sports and gaming talk, about letting a talented person show their skills.",
    "tip": "Change \"him\" to \"her\" or \"them\" as needed. It's encouraging, even when it's a little sarcastic.",
    "example": "Grandpa is trying to fix the TV himself. Let him cook."
  },
  {
    "word": "The ick",
    "sayIt": "thee IK",
    "meaning": "A sudden feeling of being turned off by something someone does.",
    "history": "Used on the TV show Ally McBeal in the late 1990s, then made popular again on TikTok.",
    "tip": "Usually about dating, but it works for any little habit that bugs you.",
    "example": "Chewing with your mouth open gives me the ick."
  },
  {
    "word": "Aura",
    "sayIt": "OR-uh",
    "meaning": "Coolness or presence. People joke about gaining or losing \"aura points.\"",
    "history": "An old word for someone's energy. On TikTok in 2024 it became a way to rate how cool a moment was.",
    "tip": "Say someone has \"aura\" when they handle something calmly. Doing something embarrassing means \"minus aura.\"",
    "example": "You stayed so calm during that storm. Major aura."
  },
  {
    "word": "W (and L)",
    "sayIt": "DUB-ul-yoo (and EL)",
    "meaning": "W means a win. L means a loss.",
    "history": "From sports scoreboards, where W and L mean wins and losses.",
    "tip": "Say \"that's a W\" for good news and \"take the L\" when you have to accept a loss.",
    "example": "Free dessert at the restaurant? Huge W."
  },
  {
    "word": "Bestie",
    "sayIt": "BES-tee",
    "meaning": "Best friend. Also a friendly way to address anyone.",
    "history": "Around since the early 1990s. Today it's used warmly, even with people you just met.",
    "tip": "Calling a grandchild \"bestie\" is sweet and a little funny.",
    "example": "Thanks for the birthday card, bestie!"
  },
  {
    "word": "Vibe check",
    "sayIt": "VYBE chek",
    "meaning": "Checking on someone's mood or the feeling in a room.",
    "history": "Became a popular meme in 2019 and stuck around.",
    "tip": "A fun way to start a family group chat or ask how everyone is doing.",
    "example": "Vibe check! How's everyone doing today?"
  },
  {
    "word": "Ate",
    "sayIt": "AYT",
    "meaning": "Did something perfectly. Often said as \"ate and left no crumbs.\"",
    "history": "From drag and ballroom culture, then spread widely on TikTok around 2022.",
    "tip": "Pure praise. Say \"you ate\" after any great performance.",
    "example": "Your graduation speech? You ate and left no crumbs."
  },
  {
    "word": "Periodt",
    "sayIt": "PEER-ee-ud-T",
    "meaning": "End of discussion. That's final.",
    "history": "From Black Southern slang. The extra \"t\" adds emphasis. It spread widely online around 2019.",
    "tip": "Put it at the very end of a statement you won't budge on.",
    "example": "Nobody makes stuffing better than your grandmother. Periodt."
  },
  {
    "word": "Sheesh",
    "sayIt": "SHEESH",
    "meaning": "Wow! Said when something is impressive.",
    "history": "The word is decades old, but a 2021 TikTok trend made people stretch it out: \"sheeeeesh.\"",
    "tip": "The longer you stretch it, the more impressed you sound.",
    "example": "You got an A on your chemistry test? Sheeeesh!"
  },
  {
    "word": "Vibe",
    "sayIt": "VYBE",
    "meaning": "A feeling or atmosphere. Also, to get along well.",
    "history": "Short for \"vibrations,\" a word from 1960s hippie culture.",
    "tip": "Say something is \"a vibe\" when you like the feeling, or that two people \"vibe\" when they get along.",
    "example": "Your new apartment is such a vibe."
  },
  {
    "word": "Shook",
    "sayIt": "SHOOK",
    "meaning": "Shocked, surprised, or rattled.",
    "history": "Popular in 1990s hip-hop, like the 1995 Mobb Deep song \"Shook Ones.\"",
    "tip": "Use it for big surprises, good or bad.",
    "example": "When you said you're engaged, I was shook!"
  },
  {
    "word": "Stan",
    "sayIt": "STAN",
    "meaning": "A huge fan. Also, to be a huge fan of someone.",
    "history": "From Eminem's 2000 song \"Stan,\" about an obsessed fan. Dictionaries added it in 2019.",
    "tip": "Say \"I stan\" for anything you adore.",
    "example": "I stan your soccer team. Go Tigers!"
  },
  {
    "word": "Spill the tea",
    "sayIt": "spil the TEE",
    "meaning": "Share the gossip. Tell me everything.",
    "history": "From Southern Black drag culture, where \"T\" stood for \"truth.\"",
    "tip": "\"Tea\" alone means gossip. Ask for the tea after a wedding or a party.",
    "example": "How was the family reunion? Spill the tea!"
  },
  {
    "word": "Receipts",
    "sayIt": "ree-SEETS",
    "meaning": "Proof. Usually screenshots or photos.",
    "history": "Spread on social media in the 2010s, where people \"show receipts\" to back up a story.",
    "tip": "Ask for receipts when a grandkid tells a story that sounds too good to be true.",
    "example": "You caught a fish THAT big? I need receipts."
  },
  {
    "word": "Flex",
    "sayIt": "FLEKS",
    "meaning": "To show off.",
    "history": "Like flexing your muscles. Popular in hip-hop since the 1990s.",
    "tip": "Joke about your own small flexes, like a perfect crossword.",
    "example": "Not to flex, but I finished the crossword in pen."
  },
  {
    "word": "Hits different",
    "sayIt": "hits DIF-rent",
    "meaning": "Feels special or better than usual.",
    "history": "Became popular on Twitter and TikTok around 2019.",
    "tip": "Use it for things that are extra good in the right moment.",
    "example": "Hot cocoa on a snow day just hits different."
  },
  {
    "word": "IYKYK",
    "sayIt": "spelled out: I-Y-K-Y-K",
    "meaning": "\"If you know, you know.\" An inside joke.",
    "history": "Became a popular abbreviation on social media around 2019.",
    "tip": "Use it for family inside jokes only the right people will get.",
    "example": "Grandma's famous \"surprise casserole.\" IYKYK."
  },
  {
    "word": "Big yikes",
    "sayIt": "big YIKES",
    "meaning": "Very awkward or embarrassing.",
    "history": "\"Yikes\" has been around since the 1940s. Adding \"big\" became popular online around 2018.",
    "tip": "Use it for funny little disasters.",
    "example": "I sent that text to the whole church group. Big yikes."
  },
  {
    "word": "Boujee",
    "sayIt": "BOO-jee",
    "meaning": "Fancy, high-class, or a little bit luxurious.",
    "history": "From \"bourgeois.\" Made famous by Migos' 2016 hit \"Bad and Boujee.\"",
    "tip": "Fun for treats and splurges, like a nice hotel or real cloth napkins.",
    "example": "We used the good china tonight. Very boujee."
  },
  {
    "word": "Caught in 4K",
    "sayIt": "kawt in FOR-kay",
    "meaning": "Caught red-handed, with clear proof.",
    "history": "4K is a very sharp video quality. The phrase became a meme around 2020.",
    "tip": "Perfect when you have a photo of someone doing something silly.",
    "example": "Sneaking cookies before dinner? Caught in 4K."
  },
  {
    "word": "Living rent-free",
    "sayIt": "LIV-ing rent FREE",
    "meaning": "Something you can't stop thinking about.",
    "history": "Popular online around 2018, as in a thought \"living in your head rent-free.\"",
    "tip": "Use it for a song, a memory, or a meal you can't forget.",
    "example": "That pie from the county fair is living in my head rent-free."
  },
  {
    "word": "Mood",
    "sayIt": "MOOD",
    "meaning": "Relatable. \"That's exactly how I feel.\"",
    "history": "Became popular on Twitter around 2016, usually posted with a funny picture.",
    "tip": "Reply \"mood\" to any picture or message you relate to.",
    "example": "A cat napping in the sun? Mood."
  },
  {
    "word": "Say less",
    "sayIt": "say LESS",
    "meaning": "\"You don't have to convince me. I'm in.\"",
    "history": "Popular in hip-hop and texting slang in the 2010s.",
    "tip": "Use it when someone offers something you instantly agree to.",
    "example": "You want me to babysit this weekend? Say less."
  },
  {
    "word": "Snatched",
    "sayIt": "SNATCHT",
    "meaning": "Looking great, sharp, or fit.",
    "history": "From drag and ballroom culture, then spread widely in the 2010s.",
    "tip": "A compliment for a great outfit, hairstyle, or makeup.",
    "example": "Your hair for prom was snatched!"
  },
  {
    "word": "FOMO",
    "sayIt": "FOH-moh",
    "meaning": "Fear Of Missing Out.",
    "history": "Coined in 2004 by Patrick McGinnis in a Harvard Business School student newspaper.",
    "tip": "Use it when you wish you were somewhere fun.",
    "example": "Seeing your beach pictures is giving me serious FOMO."
  },
  {
    "word": "Ratio",
    "sayIt": "RAY-shee-oh",
    "meaning": "When an online post gets more disagreeing replies than likes.",
    "history": "Started on Twitter around 2017.",
    "tip": "Mostly an internet word. Jokingly say \"ratio\" when the family outvotes someone.",
    "example": "You wanted pineapple on the pizza? Ratio. Everyone voted pepperoni."
  },
  {
    "word": "Yapping",
    "sayIt": "YAP-ing",
    "meaning": "Talking a lot, often about nothing important.",
    "history": "\"Yap\" once meant a dog's bark. \"Yapping\" took off on TikTok around 2023.",
    "tip": "Great for poking fun at yourself after a long phone call.",
    "example": "Sorry for the long voicemail. I was yapping."
  },
  {
    "word": "Fanum tax",
    "sayIt": "FAN-um taks",
    "meaning": "Taking a bite of someone else's food.",
    "history": "Named after Fanum, a streamer in Kai Cenat's group, who jokingly \"taxes\" his friends' food. It went viral in 2023.",
    "tip": "Say it right before you steal a french fry. Grandkids will be amazed you know this one.",
    "example": "I'm taking one of your fries. Fanum tax."
  },
  {
    "word": "Unc",
    "sayIt": "UNK",
    "meaning": "Short for \"uncle.\" Also teasing someone for acting old.",
    "history": "Long used as a friendly nickname. In 2024 it became a way to tease anyone who seems out of touch.",
    "tip": "Beat the grandkids to it and call yourself unc first.",
    "example": "I had to ask what a podcast is. I'm officially unc."
  },
  {
    "word": "Demure",
    "sayIt": "dih-MYOOR",
    "meaning": "Modest, polite, and classy. Often said as a joke.",
    "history": "An old word made viral by creator Jools Lebron's 2024 \"very demure, very mindful\" videos. Dictionary.com named it Word of the Year in 2024.",
    "tip": "Say \"very demure, very mindful\" about anything calm and proper.",
    "example": "Tea and crossword at 7 a.m. Very demure, very mindful."
  },
  {
    "word": "Brat",
    "sayIt": "BRAT",
    "meaning": "Confident, carefree, and a little messy, in a fun way.",
    "history": "From Charli XCX's 2024 album \"Brat\" and the \"brat summer\" trend. Collins Dictionary made it Word of the Year in 2024.",
    "tip": "It's a compliment now, not an insult. Use it for a bold, fun attitude.",
    "example": "Ice cream for dinner? That's so brat of me."
  },
  {
    "word": "Glazing",
    "sayIt": "GLAY-zing",
    "meaning": "Praising someone way too much.",
    "history": "Like covering a donut in glaze. It became popular online around 2024.",
    "tip": "Joke that you're glazing when you brag about your grandkids, which you totally should.",
    "example": "I told everyone at church about your report card. Sorry, I'm glazing."
  },
  {
    "word": "Bruh",
    "sayIt": "BRUH",
    "meaning": "Said when something is unbelievable or disappointing.",
    "history": "A form of \"bro.\" Long used in Black American speech, then a huge meme in the 2010s.",
    "tip": "The flatter you say it, the funnier it is.",
    "example": "The power went out right before the Super Bowl. Bruh."
  },
  {
    "word": "Fit check",
    "sayIt": "FIT chek",
    "meaning": "Showing off your outfit. \"Fit\" is short for outfit.",
    "history": "Became popular through TikTok and YouTube videos around 2019.",
    "tip": "Send a photo of your outfit with \"fit check\" before a big event.",
    "example": "Fit check before your wedding! How do I look?"
  },
  {
    "word": "Slept on",
    "sayIt": "SLEPT on",
    "meaning": "Underrated. Not getting enough attention.",
    "history": "From hip-hop in the 1990s. To \"sleep on\" something means to not notice it.",
    "tip": "Use it to recommend something people don't appreciate enough.",
    "example": "Prune juice is so slept on."
  },
  {
    "word": "Lit",
    "sayIt": "LIT",
    "meaning": "Exciting, fun, or full of energy.",
    "history": "In the early 1900s, \"lit\" meant drunk. By the 2010s it meant exciting.",
    "tip": "Use it for parties and celebrations.",
    "example": "The bingo hall was lit last night!"
  },
  {
    "word": "Beige flag",
    "sayIt": "BAYZH flag",
    "meaning": "A quirky habit that isn't good or bad, just odd.",
    "history": "Started on TikTok in 2022 as a joke between \"red flags\" (warning signs) and \"green flags\" (good signs).",
    "tip": "Admit your own beige flags. Everyone has some.",
    "example": "Grandpa names every squirrel in the yard. It's a beige flag."
  },
  {
    "word": "I'm dead",
    "sayIt": "im DED",
    "meaning": "That's so funny I can't handle it.",
    "history": "People have said something \"killed\" them with laughter for ages. Texting made \"I'm dead\" a go-to reply.",
    "tip": "Reply with it, or the skull emoji 💀, when a grandkid sends something funny. It's never serious.",
    "example": "That video of the goat on the trampoline? I'm dead."
  },
  {
    "word": "Bop",
    "sayIt": "BOP",
    "meaning": "A really catchy song.",
    "history": "Has meant a song you can dance to for decades, and young people still say it constantly.",
    "tip": "Use it when someone shares a song you like.",
    "example": "That new song you showed me is a bop."
  }
];
