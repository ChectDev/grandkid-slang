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
  },
  {
    "word": "Situationship",
    "sayIt": "sit-choo-AY-shun-ship",
    "meaning": "A romantic relationship that has no clear label. More than friends, less than official.",
    "history": "A mix of \"situation\" and \"relationship.\" It became common online around 2017.",
    "tip": "Ask about it gently. Young people are often unsure themselves.",
    "example": "So is she your girlfriend, or is it a situationship?"
  },
  {
    "word": "Red flag",
    "sayIt": "red FLAG",
    "meaning": "A warning sign that something or someone is bad news.",
    "history": "Red flags have meant danger for centuries. TikTok dating advice made the phrase hugely popular again.",
    "tip": "Use it for any warning sign, from a sketchy car dealer to a rude date.",
    "example": "He didn't hold the door for you? Red flag."
  },
  {
    "word": "Green flag",
    "sayIt": "green FLAG",
    "meaning": "A good sign. Something that shows a person is kind or trustworthy.",
    "history": "Created online as the happy opposite of a \"red flag.\"",
    "tip": "A sweet way to approve of someone's new partner.",
    "example": "He called to thank me for dinner. Green flag!"
  },
  {
    "word": "Gaslighting",
    "sayIt": "GAS-ly-ting",
    "meaning": "Tricking someone into doubting their own memory or judgment.",
    "history": "From the 1944 movie Gaslight, where a husband dims the lights and insists his wife is imagining it. Merriam-Webster made it Word of the Year in 2022.",
    "tip": "It's a serious word, but people also use it jokingly for tiny fibs.",
    "example": "You said you'd call Sunday, and now you say you never promised? Don't gaslight me!"
  },
  {
    "word": "Gatekeep",
    "sayIt": "GAYT-keep",
    "meaning": "To keep something good to yourself instead of sharing it.",
    "history": "A \"gatekeeper\" controls who gets in. Online in the 2010s it came to mean hiding a great secret, like a favorite restaurant.",
    "tip": "Use it when someone won't share a recipe or a great find.",
    "example": "Stop gatekeeping and tell me where you got that sweater."
  },
  {
    "word": "Clout",
    "sayIt": "KLOWT",
    "meaning": "Fame or influence, especially online.",
    "history": "Has meant power or influence for over a century. Social media made it about followers and attention.",
    "tip": "\"Clout chasing\" means doing something just to get attention.",
    "example": "Grandpa's fishing photo got 40 likes. He has clout now."
  },
  {
    "word": "Clapback",
    "sayIt": "KLAP-bak",
    "meaning": "A quick, clever comeback to criticism.",
    "history": "Popularized by Ja Rule's 2003 song \"Clap Back,\" then spread across social media.",
    "tip": "Perfect for a witty reply when someone teases you.",
    "example": "When your uncle joked about my cooking, I had the perfect clapback."
  },
  {
    "word": "Shade",
    "sayIt": "SHAYD",
    "meaning": "A subtle insult or a sly dig. \"Throwing shade\" means hinting at criticism.",
    "history": "From ballroom culture, made famous by the 1990 documentary Paris Is Burning.",
    "tip": "Say \"no shade\" before an honest opinion to show you don't mean it as an insult.",
    "example": "No shade, but your brother's chili needs more salt."
  },
  {
    "word": "Basic",
    "sayIt": "BAY-sik",
    "meaning": "Plain, predictable, or following every popular trend.",
    "history": "The slang meaning took off around 2014, often joking about pumpkin spice lattes.",
    "tip": "Fun to say about yourself when you love something everyone loves.",
    "example": "I got a pumpkin spice latte. I know, I'm basic."
  },
  {
    "word": "Cringe",
    "sayIt": "KRINJ",
    "meaning": "Awkward or embarrassing to watch.",
    "history": "\"Cringe\" once only meant to wince. Online in the 2010s it became a word for anything embarrassing.",
    "tip": "Grandkids may call your dance moves cringe. Own it.",
    "example": "I tried a TikTok dance. It was very cringe."
  },
  {
    "word": "Savage",
    "sayIt": "SAV-ij",
    "meaning": "Bold, blunt, or harsh in an impressive way.",
    "history": "Its slang meaning of fearless and brutally honest became popular in the 2010s.",
    "tip": "A compliment for a bold move or a sharp joke.",
    "example": "You told the referee he needed glasses? Savage."
  },
  {
    "word": "Squad",
    "sayIt": "SKWAD",
    "meaning": "Your group of close friends.",
    "history": "An old military word. \"Squad goals\" was everywhere online around 2015.",
    "tip": "Call your card club or church friends your squad.",
    "example": "My bridge squad is coming over Thursday."
  },
  {
    "word": "Fam",
    "sayIt": "FAM",
    "meaning": "Family, or close friends who feel like family.",
    "history": "Short for \"family.\" Common in hip-hop since the 1990s.",
    "tip": "Perfect for starting a family group text.",
    "example": "Love you, fam. See everyone at Christmas!"
  },
  {
    "word": "Bae",
    "sayIt": "BAY",
    "meaning": "Sweetheart. Your boyfriend, girlfriend, or spouse.",
    "history": "Probably short for \"babe.\" Some say it means \"before anyone else.\" It was huge around 2014.",
    "tip": "Calling your spouse of 50 years \"bae\" is guaranteed to get a laugh.",
    "example": "Bae and I are celebrating our 50th anniversary!"
  },
  {
    "word": "Dope",
    "sayIt": "DOHP",
    "meaning": "Cool or excellent.",
    "history": "Jazz musicians used it in the mid-1900s, and hip-hop kept it alive.",
    "tip": "A safe all-purpose compliment.",
    "example": "Your science fair project was dope."
  },
  {
    "word": "On fleek",
    "sayIt": "on FLEEK",
    "meaning": "Perfect. Flawless. Usually about looks.",
    "history": "Coined in a 2014 Vine video by Kayla Newman, who said her eyebrows were \"on fleek.\"",
    "tip": "A bit old-school now, which makes it extra funny coming from a grandparent.",
    "example": "My hair is on fleek for the wedding."
  },
  {
    "word": "Yeet",
    "sayIt": "YEET",
    "meaning": "To throw something hard. Also a shout of excitement.",
    "history": "Spread from a 2014 Vine dance video and became a word for flinging things.",
    "tip": "Say it when tossing something, like old leftovers.",
    "example": "That moldy bread? I yeeted it."
  },
  {
    "word": "Finsta",
    "sayIt": "FIN-stuh",
    "meaning": "A second, private Instagram account shared only with close friends.",
    "history": "A mix of \"fake\" and \"Instagram.\" Common since the mid-2010s.",
    "tip": "Ask about it jokingly. Most teens have one.",
    "example": "Do you post the real pictures on your finsta?"
  },
  {
    "word": "Lewk",
    "sayIt": "LOOK",
    "meaning": "A bold, stylish outfit or appearance.",
    "history": "A playful spelling of \"look,\" made popular by drag culture and TV's RuPaul's Drag Race.",
    "tip": "Use it for a memorable outfit.",
    "example": "Grandma's Easter hat? That's a lewk."
  },
  {
    "word": "Sending me",
    "sayIt": "SEN-ding mee",
    "meaning": "Making me laugh really hard.",
    "history": "Popular on Twitter in the 2010s, as in \"this is sending me to the moon.\"",
    "tip": "Reply with it when a grandkid sends a funny video.",
    "example": "That picture of the dog in sunglasses is sending me."
  },
  {
    "word": "No chill",
    "sayIt": "noh CHIL",
    "meaning": "No self-control. Doing too much.",
    "history": "From \"chill,\" meaning calm. \"No chill\" became popular in the 2010s.",
    "tip": "Great for teasing about over-the-top behavior.",
    "example": "Your grandpa yelled at the TV for three hours. He has no chill."
  },
  {
    "word": "OK boomer",
    "sayIt": "oh-KAY BOO-mer",
    "meaning": "A playful eye-roll at someone who sounds old-fashioned.",
    "history": "Went viral in 2019. A young New Zealand lawmaker even said it in Parliament.",
    "tip": "Beat the grandkids to the punch and say it about yourself.",
    "example": "I still print my emails. OK boomer, I know."
  },
  {
    "word": "Skibidi",
    "sayIt": "SKIB-ih-dee",
    "meaning": "A silly word with no real meaning. Kids use it for anything weird or funny.",
    "history": "From \"Skibidi Toilet,\" a popular 2023 YouTube cartoon series.",
    "tip": "Kids love hearing adults say it. It means nothing, so you can't get it wrong.",
    "example": "Is your homework done, or are you being skibidi?"
  },
  {
    "word": "NPC",
    "sayIt": "spelled out: N-P-C",
    "meaning": "Someone acting like a robot, going through the motions without thinking.",
    "history": "Stands for \"non-player character,\" the background people in video games.",
    "tip": "Use it for anyone on autopilot, including yourself before coffee.",
    "example": "Before my coffee, I'm basically an NPC."
  },
  {
    "word": "Rizzler",
    "sayIt": "RIZ-ler",
    "meaning": "Someone with lots of charm. A smooth talker.",
    "history": "Built from \"rizz\" around 2023.",
    "tip": "A fun nickname for a charming grandchild.",
    "example": "You got three dates to the dance? Look at the rizzler."
  },
  {
    "word": "Ohio",
    "sayIt": "oh-HY-oh",
    "meaning": "Weird or strange. As in \"only in Ohio.\"",
    "history": "Internet memes since about 2022 joke that bizarre things only happen in Ohio. It's a joke, not about the real state.",
    "tip": "Use it for anything bizarre. Apologies to everyone in Ohio.",
    "example": "A raccoon stole my sandwich off the porch. That's so Ohio."
  },
  {
    "word": "Chat",
    "sayIt": "CHAT",
    "meaning": "Talking to an imaginary audience, like a livestreamer.",
    "history": "Livestreamers talk to their viewers' chat box. Around 2024 people started saying \"chat\" in real life as a joke.",
    "tip": "Start a sentence with \"Chat,\" as if your friends are watching live.",
    "example": "Chat, is it normal to have six cats? Asking for me."
  },
  {
    "word": "Lock in",
    "sayIt": "lok IN",
    "meaning": "To focus completely and get serious.",
    "history": "Sports talk that went viral online around 2023.",
    "tip": "Encourage a grandkid before a test or a big game.",
    "example": "Finals are next week. Time to lock in!"
  },
  {
    "word": "Crash out",
    "sayIt": "KRASH owt",
    "meaning": "To lose your temper or make a reckless choice.",
    "history": "From hip-hop slang. It became hugely popular online in 2024.",
    "tip": "Use it jokingly for small meltdowns.",
    "example": "If the cable goes out during the game again, I'm crashing out."
  },
  {
    "word": "Mother",
    "sayIt": "MUH-ther",
    "meaning": "An iconic woman everyone looks up to.",
    "history": "From ballroom culture, where a \"house mother\" led and protected her group.",
    "tip": "A huge compliment for any woman who's amazing.",
    "example": "Grandma ran a 5K at 75. Mother."
  },
  {
    "word": "Iconic",
    "sayIt": "eye-KON-ik",
    "meaning": "Legendary. Unforgettable.",
    "history": "An old word that young people now use for anything memorable.",
    "tip": "Use it for great family stories and moments.",
    "example": "The time Grandpa fell in the lake at the reunion? Iconic."
  },
  {
    "word": "Valid",
    "sayIt": "VAL-id",
    "meaning": "Acceptable, fair, or understandable.",
    "history": "The everyday meaning of \"valid\" spread online in the 2010s as a casual way to agree.",
    "tip": "A kind way to say \"I get it.\"",
    "example": "You want to skip the party to sleep? Valid."
  },
  {
    "word": "Based",
    "sayIt": "BAYST",
    "meaning": "Confidently being yourself, no matter what others think.",
    "history": "The rapper Lil B gave it this positive meaning around 2010.",
    "tip": "Use it for someone proudly doing their own thing.",
    "example": "You wore socks with sandals to the mall? Based."
  },
  {
    "word": "Pookie",
    "sayIt": "POO-kee",
    "meaning": "A sweet nickname for someone you love.",
    "history": "An old pet name that went viral on TikTok in 2023.",
    "tip": "Perfect for grandkids of any age.",
    "example": "Good luck at your game today, pookie!"
  },
  {
    "word": "Hangry",
    "sayIt": "HANG-gree",
    "meaning": "Cranky because you're hungry.",
    "history": "A mix of \"hungry\" and \"angry.\" The Oxford English Dictionary added it in 2018.",
    "tip": "A gentle way to explain a grumpy mood before lunch.",
    "example": "Feed your grandfather, he's getting hangry."
  },
  {
    "word": "Adulting",
    "sayIt": "uh-DULT-ing",
    "meaning": "Doing grown-up chores like paying bills or cooking.",
    "history": "Became popular online in the mid-2010s.",
    "tip": "Praise young adults who are figuring it out.",
    "example": "You did your own taxes? Look at you adulting!"
  },
  {
    "word": "Dupe",
    "sayIt": "DOOP",
    "meaning": "A cheaper copy of an expensive product.",
    "history": "Short for \"duplicate.\" TikTok videos about bargain dupes took off around 2022.",
    "tip": "Brag about your bargain finds.",
    "example": "My purse is a dupe. Twelve dollars!"
  },
  {
    "word": "Doomscrolling",
    "sayIt": "DOOM-skroh-ling",
    "meaning": "Endlessly scrolling through bad news on your phone.",
    "history": "Became widely used in 2020.",
    "tip": "A gentle nudge to put the phone down.",
    "example": "Stop doomscrolling and come help me with the garden."
  },
  {
    "word": "Thirsty",
    "sayIt": "THUR-stee",
    "meaning": "Desperate for attention or approval.",
    "history": "Common slang since the 2000s.",
    "tip": "Joke about yourself fishing for compliments.",
    "example": "I posted three photos of my roses. Am I being thirsty?"
  },
  {
    "word": "Pressed",
    "sayIt": "PREST",
    "meaning": "Upset or bothered, usually over something small.",
    "history": "From Black American slang, spread widely online.",
    "tip": "Ask \"why are you so pressed?\" when someone overreacts.",
    "example": "Your brother is pressed because you ate the last cookie."
  },
  {
    "word": "Petty",
    "sayIt": "PET-ee",
    "meaning": "Holding a grudge over something small, often on purpose and for fun.",
    "history": "An old word for small or unimportant. Now people proudly admit to being petty.",
    "tip": "Fun to admit to your own tiny grudges.",
    "example": "I'm still not inviting the neighbor to the barbecue. I'm petty."
  },
  {
    "word": "Opps",
    "sayIt": "OPS",
    "meaning": "Your rivals or enemies. Usually said as a joke.",
    "history": "Short for \"opposition.\" From hip-hop slang.",
    "tip": "Use it for silly rivals, like the squirrels raiding your bird feeder.",
    "example": "The squirrels are back at the bird feeder. The opps are everywhere."
  },
  {
    "word": "Clutch",
    "sayIt": "KLUCH",
    "meaning": "Coming through right when it matters most.",
    "history": "Sports fans have called great pressure performances \"clutch\" since the mid-1900s.",
    "tip": "Praise anyone who saves the day.",
    "example": "You brought extra ice right when we ran out. Clutch!"
  },
  {
    "word": "Banger",
    "sayIt": "BANG-er",
    "meaning": "A really great song, usually one you want to dance to.",
    "history": "Music slang since the 2000s.",
    "tip": "Call your favorite old song a banger. Grandkids will love it.",
    "example": "\"Twist and Shout\" is still a banger."
  },
  {
    "word": "Chef's kiss",
    "sayIt": "shefs KISS",
    "meaning": "Perfect. Just right.",
    "history": "From the classic gesture of a chef kissing their fingertips. Now people say it out loud or type it.",
    "tip": "Use it for anything perfectly done.",
    "example": "Your thank-you note was chef's kiss."
  },
  {
    "word": "Living for it",
    "sayIt": "LIV-ing for it",
    "meaning": "Absolutely loving something.",
    "history": "From drag and ballroom culture, as in \"I'm living for this.\"",
    "tip": "Show big enthusiasm for good news.",
    "example": "You're coming home for the holidays? I'm living for it!"
  },
  {
    "word": "Gas up",
    "sayIt": "gas UP",
    "meaning": "To hype someone up with compliments.",
    "history": "From hip-hop slang, like filling someone's tank with confidence.",
    "tip": "Every grandparent is a professional at this.",
    "example": "Send me your graduation pictures so I can gas you up."
  },
  {
    "word": "Cheugy",
    "sayIt": "CHOO-gee",
    "meaning": "Out of date or trying too hard to be trendy.",
    "history": "Coined in 2013 by a student named Gaby Rasson. It went viral on TikTok in 2021.",
    "tip": "Call your own outdated stuff cheugy before anyone else does.",
    "example": "My Live Laugh Love sign is cheugy, but I love it."
  },
  {
    "word": "Sksksk",
    "sayIt": "SKSKSK (like a giggle)",
    "meaning": "The sound of excited laughter in a text.",
    "history": "A keyboard smash that became famous with the 2019 \"VSCO girl\" trend.",
    "tip": "Type it when you're giddy about something.",
    "example": "You're bringing the baby to visit?? Sksksk!"
  },
  {
    "word": "And I oop",
    "sayIt": "and eye OOP",
    "meaning": "A funny way to react to an awkward surprise.",
    "history": "From a 2019 viral video of drag performer Jasmine Masters.",
    "tip": "Say it after a small, embarrassing oops.",
    "example": "I waved at someone who was waving at the person behind me. And I oop."
  },
  {
    "word": "It's the ___ for me",
    "sayIt": "its the (blank) for mee",
    "meaning": "Pointing out the one detail that stands out, good or bad.",
    "history": "Became a popular phrase on TikTok and Twitter around 2019.",
    "tip": "Fill in the blank with the funny detail.",
    "example": "It's the matching sweaters for me. Adorable."
  },
  {
    "word": "Hit the griddy",
    "sayIt": "hit the GRID-ee",
    "meaning": "To do a happy, high-kneed celebration dance.",
    "history": "The dance was created by Allen \"Griddy\" Davis. NFL star Justin Jefferson made it famous around 2020.",
    "tip": "Say it when you're celebrating good news.",
    "example": "When the Vikings won, Grandpa hit the griddy."
  },
  {
    "word": "Ong",
    "sayIt": "ONG",
    "meaning": "\"On God.\" I swear it's true.",
    "history": "Short for \"on God,\" from Black American slang.",
    "tip": "Add it to a text when you're completely serious.",
    "example": "That was the biggest fish I've ever caught, ong."
  },
  {
    "word": "FR",
    "sayIt": "spelled out: F-R",
    "meaning": "\"For real.\" Seriously.",
    "history": "A texting shortcut. Saying it twice, \"fr fr,\" makes it extra serious.",
    "tip": "Add it to show you agree completely.",
    "example": "This weather is too cold, fr."
  },
  {
    "word": "NGL",
    "sayIt": "spelled out: N-G-L",
    "meaning": "\"Not gonna lie.\" Being honest.",
    "history": "A texting shortcut popular since the 2010s.",
    "tip": "Use it before an honest little confession.",
    "example": "NGL, I cried at your recital."
  },
  {
    "word": "TBH",
    "sayIt": "spelled out: T-B-H",
    "meaning": "\"To be honest.\"",
    "history": "A texting shortcut popular since the late 2000s.",
    "tip": "Works at the start or end of a sentence.",
    "example": "TBH, your cookies are better than mine now."
  },
  {
    "word": "SMH",
    "sayIt": "spelled out: S-M-H",
    "meaning": "\"Shaking my head.\" Disappointment or disbelief.",
    "history": "A texting shortcut that's been around since the late 2000s.",
    "tip": "Use it for playful disapproval.",
    "example": "You forgot your coat again? SMH."
  },
  {
    "word": "ILY",
    "sayIt": "spelled out: I-L-Y",
    "meaning": "\"I love you.\"",
    "history": "A texting shortcut that's been around since texting began.",
    "tip": "End every text to the grandkids with it.",
    "example": "Have a great first day of school. ILY!"
  },
  {
    "word": "WYD",
    "sayIt": "spelled out: W-Y-D",
    "meaning": "\"What you doing?\"",
    "history": "A texting shortcut popular since the 2010s.",
    "tip": "A casual way to check in.",
    "example": "WYD this weekend? Want to come for dinner?"
  },
  {
    "word": "Dip",
    "sayIt": "DIP",
    "meaning": "To leave, usually quickly.",
    "history": "Has meant to leave for decades. It's still common today.",
    "tip": "Use it when you're heading out.",
    "example": "Great party, but I've got to dip. Early church tomorrow."
  },
  {
    "word": "Facts",
    "sayIt": "FAKTS",
    "meaning": "\"That's true. I agree.\"",
    "history": "Popular in hip-hop and online since the 2000s.",
    "tip": "A one-word reply when you completely agree.",
    "example": "You said Grandma's gravy is the best? Facts."
  },
  {
    "word": "Sigma",
    "sayIt": "SIG-muh",
    "meaning": "Cool and independent, like a lone wolf. Kids often say it as a joke.",
    "history": "From internet memes about a \"sigma\" lone-wolf personality. Kids use it jokingly for anything cool.",
    "tip": "Say it with a straight face for maximum laughs.",
    "example": "Grandpa ate lunch alone and read the paper. Very sigma."
  },
  {
    "word": "Baddie",
    "sayIt": "BAD-ee",
    "meaning": "A confident, stylish woman.",
    "history": "Once meant a movie villain. Social media turned it into a compliment.",
    "tip": "A compliment, not an insult.",
    "example": "Grandma in her new sunglasses is a total baddie."
  },
  {
    "word": "Boo",
    "sayIt": "BOO",
    "meaning": "Sweetheart.",
    "history": "Popular in R&B music, like Usher and Alicia Keys' 2004 song \"My Boo.\"",
    "tip": "A sweet name for a partner or grandchild.",
    "example": "Happy birthday, boo!"
  },
  {
    "word": "Jit",
    "sayIt": "JIT",
    "meaning": "A kid or a young person.",
    "history": "Slang from Florida and the South that spread online.",
    "tip": "Use it for the youngest one in the family.",
    "example": "The little jit beat me at checkers again."
  },
  {
    "word": "Screaming",
    "sayIt": "SKREE-ming",
    "meaning": "Laughing really hard, in a text.",
    "history": "Texting slang. Saying \"I'm screaming\" means it's hilarious, not that anything's wrong.",
    "tip": "Reply to funny texts with it, or with \"I'm screaming.\"",
    "example": "Your cat in that Halloween costume? I'm screaming."
  }
];
