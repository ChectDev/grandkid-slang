// =====================================================
//  THE WORD LIST
//  To add a new word, copy one { ... } block, paste it
//  at the end of the list, and change the text.
//  Each word shows up for one day, then the next one.
// =====================================================

const WORDS = [
  {
    word: "Rizz",
    sayIt: "RIZ",
    meaning: "Charm. The ability to attract someone or win them over.",
    history: "Short for \"charisma.\" Popularized by the streamer Kai Cenat around 2021. Oxford named it Word of the Year in 2023.",
    example: "Your grandpa had serious rizz back in 1968. That's how he got me."
  },
  {
    word: "No cap",
    sayIt: "noh KAP",
    meaning: "No lie. For real. I'm being honest.",
    history: "\"Cap\" has meant a lie in Black American slang for decades. Rappers made \"no cap\" famous around 2017.",
    example: "This is the best lasagna I've ever made, no cap."
  },
  {
    word: "Bussin'",
    sayIt: "BUSS-in",
    meaning: "Really, really good. Usually about food.",
    history: "Comes from Black American slang and spread across TikTok in 2020 through food review videos.",
    example: "Come over Sunday. Grandma's apple pie is bussin'."
  },
  {
    word: "Slay",
    sayIt: "SLAY",
    meaning: "To do something extremely well, or to look amazing.",
    history: "People said a comedian \"slayed\" an audience back in the 1920s. The modern use grew out of drag and ballroom culture.",
    example: "You slayed your piano recital, sweetheart!"
  },
  {
    word: "Bet",
    sayIt: "BET",
    meaning: "Okay. Sure. Sounds good. Deal.",
    history: "From \"you bet,\" shortened to one word. Common in hip-hop since the 1990s.",
    example: "Dinner at 6 on Friday? Bet."
  },
  {
    word: "Mid",
    sayIt: "MID",
    meaning: "Average. Not good, not bad. A little disappointing.",
    history: "Short for \"middle\" or \"mediocre.\" Became popular online around 2021.",
    example: "The new diner downtown was kind of mid."
  },
  {
    word: "Sus",
    sayIt: "SUSS",
    meaning: "Suspicious. Something seems off.",
    history: "Short for \"suspicious.\" It's been around a long time, but the 2020 video game Among Us made it hugely popular.",
    example: "The dog being this quiet in the kitchen is sus."
  },
  {
    word: "Lowkey",
    sayIt: "LOH-kee",
    meaning: "Kind of, a little bit, or secretly.",
    history: "Started as \"low-key,\" meaning quiet or relaxed. Young people now use it to soften a feeling.",
    example: "I lowkey miss you guys already."
  },
  {
    word: "Highkey",
    sayIt: "HI-kee",
    meaning: "Very much, and not hiding it. The opposite of lowkey.",
    history: "Created as the playful opposite of \"lowkey\" in the 2010s.",
    example: "I highkey want you all here for Thanksgiving."
  },
  {
    word: "It's giving",
    sayIt: "its GIV-ing",
    meaning: "It looks like or feels like something. It has that vibe.",
    history: "From drag and ballroom culture, where a look could be \"giving\" a certain style.",
    example: "Your new haircut? It's giving movie star."
  },
  {
    word: "GOAT",
    sayIt: "GOHT",
    meaning: "Greatest Of All Time. The very best.",
    history: "Muhammad Ali used it for his company in the 1990s. LL Cool J named an album G.O.A.T. in 2000.",
    example: "You're the GOAT of grandkids. Don't tell your cousins."
  },
  {
    word: "Delulu",
    sayIt: "deh-LOO-loo",
    meaning: "Delusional, in a silly way. Having unrealistic hopes.",
    history: "Started in K-pop fan communities and went mainstream on TikTok around 2023.",
    example: "Grandpa thinks he can still dunk a basketball. He's delulu."
  },
  {
    word: "Glow up",
    sayIt: "GLOH up",
    meaning: "A big improvement in how someone looks or how their life is going.",
    history: "Popularized by the rapper Chief Keef's 2012 song \"Glo Up,\" then spread on social media.",
    example: "Look at your glow up since high school. So proud of you!"
  },
  {
    word: "Salty",
    sayIt: "SAWL-tee",
    meaning: "Bitter or annoyed, usually over something small.",
    history: "This one has been around for decades. You might have used it yourself. Young people brought it back.",
    example: "Your uncle is still salty about losing at cards."
  },
  {
    word: "Extra",
    sayIt: "EK-struh",
    meaning: "Over the top. Doing way more than needed.",
    history: "Used for dramatic behavior since the early 2000s, and very popular by 2016.",
    example: "I made three desserts for four people. Is that extra?"
  },
  {
    word: "Touch grass",
    sayIt: "tuch GRASS",
    meaning: "Go outside. Take a break from your phone or the internet.",
    history: "Online gamers started telling each other to \"touch grass\" around 2020.",
    example: "You've been on that video game all weekend. Go touch grass!"
  },
  {
    word: "Main character",
    sayIt: "mayn KAIR-ik-ter",
    meaning: "Feeling like the star of your own movie.",
    history: "Spread on TikTok in 2020, when people filmed themselves having \"main character moments.\"",
    example: "Walking on the beach at sunset, I felt like the main character."
  },
  {
    word: "Understood the assignment",
    sayIt: "un-der-STOOD the uh-SINE-ment",
    meaning: "Did exactly what was needed, and did it really well.",
    history: "Started on Twitter and TikTok around 2020, often about great outfits.",
    example: "You brought the potato salad AND the rolls. You understood the assignment."
  },
  {
    word: "Slaps",
    sayIt: "SLAPS",
    meaning: "Sounds great. Usually about a song.",
    history: "Started in California hip-hop slang in the 2000s, then spread everywhere.",
    example: "That song you sent me slaps."
  },
  {
    word: "Drip",
    sayIt: "DRIP",
    meaning: "Stylish clothes or a sharp outfit.",
    history: "Came from hip-hop music in the 2010s, as in \"dripping\" with style.",
    example: "Check out Grandpa's drip in his new suit."
  },
  {
    word: "Fire",
    sayIt: "FY-er",
    meaning: "Amazing. Excellent. Really cool.",
    history: "Has meant \"great\" in slang since the 1990s, and it's still going strong.",
    example: "These photos from your trip are fire."
  },
  {
    word: "Ghosting",
    sayIt: "GOHST-ing",
    meaning: "Suddenly stopping all contact with someone, with no explanation.",
    history: "Became common with online dating in the 2010s, like a person \"disappearing like a ghost.\"",
    example: "You haven't called in two weeks. Are you ghosting me?"
  },
  {
    word: "Era",
    sayIt: "EER-uh",
    meaning: "A phase of your life, like a chapter.",
    history: "Taylor Swift's 2023 \"Eras Tour\" made everyone start saying they're in their \"___ era.\"",
    example: "I'm in my gardening era. Come see the tomatoes!"
  },
  {
    word: "Cooked",
    sayIt: "KOOKT",
    meaning: "In big trouble. Doomed. Out of luck.",
    history: "Became popular online around 2023, as in \"stick a fork in me, I'm done.\"",
    example: "I forgot your mom's birthday. I'm cooked."
  },
  {
    word: "Let him cook",
    sayIt: "let him KOOK",
    meaning: "Let them keep going. Give them a chance to do their thing.",
    history: "Started in sports and gaming talk, about letting a talented person show their skills.",
    example: "Grandpa is trying to fix the TV himself. Let him cook."
  },
  {
    word: "The ick",
    sayIt: "thee IK",
    meaning: "A sudden feeling of being turned off by something someone does.",
    history: "Used on the TV show Ally McBeal in the late 1990s, then made popular again on TikTok.",
    example: "Chewing with your mouth open gives me the ick."
  },
  {
    word: "Aura",
    sayIt: "OR-uh",
    meaning: "Coolness or presence. People joke about gaining or losing \"aura points.\"",
    history: "An old word for someone's energy. On TikTok in 2024 it became a way to rate how cool a moment was.",
    example: "You stayed so calm during that storm. Major aura."
  },
  {
    word: "W (and L)",
    sayIt: "DUB-ul-yoo (and EL)",
    meaning: "W means a win. L means a loss.",
    history: "From sports scoreboards, where W and L mean wins and losses.",
    example: "Free dessert at the restaurant? Huge W."
  },
  {
    word: "Bestie",
    sayIt: "BES-tee",
    meaning: "Best friend. Also a friendly way to address anyone.",
    history: "Around since the early 1990s. Today it's used warmly, even with people you just met.",
    example: "Thanks for the birthday card, bestie!"
  },
  {
    word: "Vibe check",
    sayIt: "VYBE chek",
    meaning: "Checking on someone's mood or the feeling in a room.",
    history: "Became a popular meme in 2019 and stuck around.",
    example: "Vibe check! How's everyone doing today?"
  },
  {
    word: "Ate",
    sayIt: "AYT",
    meaning: "Did something perfectly. Often said as \"ate and left no crumbs.\"",
    history: "From drag and ballroom culture, then spread widely on TikTok around 2022.",
    example: "Your graduation speech? You ate and left no crumbs."
  }
];
