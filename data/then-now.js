// THEN VS. NOW: the slang grandparents grew up with, next to today's version.
// "link" is the name of a word in words.js (it becomes a link to that word's page).
// After editing, rebuild: powershell -ExecutionPolicy Bypass -File build-pages.ps1

const THEN_NOW = [
  { "then": "The bee's knees", "era": "1920s", "now": "The GOAT", "link": "GOAT", "note": "Both mean the very best." },
  { "then": "Swell", "era": "1940s", "now": "Dope", "link": "Dope", "note": "A swell party back then is a dope party now." },
  { "then": "Square", "era": "1950s", "now": "Basic", "link": "Basic", "note": "Someone plain and predictable." },
  { "then": "Going steady", "era": "1950s", "now": "Official", "link": "Situationship", "note": "If they're not official yet, it's a \"situationship.\"" },
  { "then": "Peachy keen", "era": "1950s", "now": "Chef's kiss", "link": "Chef's kiss", "note": "Everything is just perfect." },
  { "then": "Have a gas", "era": "1950s", "now": "It was lit", "link": "Lit", "note": "A really fun time." },
  { "then": "Out to lunch", "era": "1950s", "now": "NPC", "link": "NPC", "note": "Someone who isn't really paying attention." },
  { "then": "What's the scoop?", "era": "1950s", "now": "Spill the tea", "link": "Spill the tea", "note": "Tell me the gossip!" },
  { "then": "Groovy", "era": "1960s", "now": "Fire", "link": "Fire", "note": "Cool, excellent, the best." },
  { "then": "Far out!", "era": "1960s", "now": "Sheesh!", "link": "Sheesh", "note": "Wow, that's impressive." },
  { "then": "Outta sight", "era": "1960s", "now": "It slaps", "link": "Slaps", "note": "Usually about great music." },
  { "then": "I dig it", "era": "1960s", "now": "I'm living for it", "link": "Living for it", "note": "I really like this." },
  { "then": "Hip", "era": "1960s", "now": "Has drip", "link": "Drip", "note": "Stylish and in fashion." },
  { "then": "A real fox", "era": "1960s", "now": "Has rizz", "link": "Rizz", "note": "Attractive and charming." },
  { "then": "Bummer", "era": "1960s", "now": "Big L", "link": "W (and L)", "note": "Something disappointing." },
  { "then": "Ticked off", "era": "1970s", "now": "Salty", "link": "Salty", "note": "Annoyed about something." },
  { "then": "Show-off", "era": "Every decade", "now": "Flexing", "link": "Flex", "note": "Bragging about what you've got." },
  { "then": "Burn!", "era": "1980s", "now": "Savage", "link": "Savage", "note": "What you say after a sharp comeback." },
  { "then": "Gag me with a spoon", "era": "1980s", "now": "The ick", "link": "The ick", "note": "That's gross. No thank you." },
  { "then": "Make like a tree and leave", "era": "1980s", "now": "I'm gonna dip", "link": "Dip", "note": "Time to go." },
  { "then": "Don't have a cow", "era": "1990s", "now": "Why are you so pressed?", "link": "Pressed", "note": "Calm down, it's not a big deal." },
  { "then": "The big cheese", "era": "1920s", "now": "Main character", "link": "Main character", "note": "Someone who acts like the most important person in the room." },
  { "then": "Cut a rug", "era": "1940s", "now": "Hit the griddy", "link": "Hit the griddy", "note": "Show off your dance moves." },
  { "then": "A cool cat", "era": "1950s", "now": "Has aura", "link": "Aura", "note": "Someone who is effortlessly cool." },
  { "then": "Spiffy", "era": "1950s", "now": "A lewk", "link": "Lewk", "note": "A sharp, stylish outfit." },
  { "then": "Bad news", "era": "1950s", "now": "Red flag", "link": "Red flag", "note": "Someone you should stay away from." },
  { "then": "Ankle-biter", "era": "1950s", "now": "Jit", "link": "Jit", "note": "A little kid or youngster." },
  { "then": "Flipping your lid", "era": "1950s", "now": "Crashing out", "link": "Crash out", "note": "Losing your temper completely." },
  { "then": "Right on!", "era": "1960s", "now": "Facts", "link": "Facts", "note": "That's so true. I agree." },
  { "then": "Main squeeze", "era": "1970s", "now": "Bae", "link": "Bae", "note": "Your sweetheart." },
  { "then": "Rad", "era": "1980s", "now": "Iconic", "link": "Iconic", "note": "Seriously impressive and memorable." },
  { "then": "Talk to the hand", "era": "1990s", "now": "Say less", "link": "Say less", "note": "Both end the conversation, but \"say less\" actually means \"I'm in!\"" }
];
