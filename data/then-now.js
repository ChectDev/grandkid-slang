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
  { "then": "Don't have a cow", "era": "1990s", "now": "Why are you so pressed?", "link": "Pressed", "note": "Calm down, it's not a big deal." }
];
