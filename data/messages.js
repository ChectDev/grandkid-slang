// MESSAGE MAKER: ready-to-send messages with a little slang, grouped by occasion.
// "words" lists the slang used (names from words.js), which become links.
// After editing, rebuild: powershell -ExecutionPolicy Bypass -File build-pages.ps1

const MESSAGES = [
  {
    "occasion": "Birthday",
    "slug": "birthday",
    "icon": "🎂",
    "messages": [
      { "text": "Happy birthday to the GOAT! 🐐 Hope your day is fire. Love you!", "words": ["GOAT", "Fire"] },
      { "text": "Happy birthday, pookie! Another year older and you still ate. 🎂", "words": ["Pookie", "Ate"] },
      { "text": "It's your birthday, so no cap, you deserve the best day ever. Love, Grandma and Grandpa", "words": ["No cap"] }
    ]
  },
  {
    "occasion": "Proud of you",
    "slug": "proud",
    "icon": "🌟",
    "messages": [
      { "text": "Just heard the news. You understood the assignment! So proud of you.", "words": ["Understood the assignment"] },
      { "text": "Not to be glazing, but you're the most impressive kid I know. Proud of you, always.", "words": ["Glazing"] },
      { "text": "You locked in and it paid off. Proud of you, fr.", "words": ["Lock in", "FR"] }
    ]
  },
  {
    "occasion": "Miss you",
    "slug": "miss-you",
    "icon": "💛",
    "messages": [
      { "text": "Lowkey miss you a lot. Highkey want a visit. 🥺", "words": ["Lowkey", "Highkey"] },
      { "text": "Vibe check! It's been too long. Call your grandma, bestie.", "words": ["Vibe check", "Bestie"] },
      { "text": "Are you ghosting me? 👀 Call me when you can. Miss you!", "words": ["Ghosting"] }
    ]
  },
  {
    "occasion": "Good luck",
    "slug": "good-luck",
    "icon": "🍀",
    "messages": [
      { "text": "Big game today! Lock in and go slay. Rooting for you! 😤", "words": ["Lock in", "Slay"] },
      { "text": "Good luck on your test! You've got this, no cap.", "words": ["No cap"] },
      { "text": "Let them cook! Good luck today, superstar.", "words": ["Let him cook"] }
    ]
  },
  {
    "occasion": "Congratulations",
    "slug": "congrats",
    "icon": "🎉",
    "messages": [
      { "text": "You graduated?! Sheesh! You ate and left no crumbs. Congratulations!", "words": ["Sheesh", "Ate"] },
      { "text": "New job? That's a huge W. So proud of you!", "words": ["W (and L)"] },
      { "text": "Congrats! Your glow up has been iconic to watch.", "words": ["Glow up", "Iconic"] }
    ]
  },
  {
    "occasion": "Thank you",
    "slug": "thank-you",
    "icon": "🙏",
    "messages": [
      { "text": "Thank you for the flowers, bestie! They're giving springtime. 🫶", "words": ["Bestie", "It's giving"] },
      { "text": "Thanks for helping with my phone. You're clutch!", "words": ["Clutch"] },
      { "text": "That visit was chef's kiss. Thank you for coming!", "words": ["Chef's kiss"] }
    ]
  },
  {
    "occasion": "Holidays",
    "slug": "holidays",
    "icon": "🎄",
    "messages": [
      { "text": "Merry Christmas, fam! Can't wait to see everyone. It's going to be lit. 🎄", "words": ["Fam", "Lit"] },
      { "text": "Happy Thanksgiving! Grandma's pie is bussin', so get here early.", "words": ["Bussin'"] },
      { "text": "Happy holidays! Hot cocoa by the fire just hits different. Love you all.", "words": ["Hits different"] }
    ]
  },
  {
    "occasion": "Feel better",
    "slug": "feel-better",
    "icon": "🍲",
    "messages": [
      { "text": "Get well soon, pookie. The family isn't the same without you.", "words": ["Pookie"] },
      { "text": "Rest up! Doctor's orders: no doomscrolling, just naps. Love you.", "words": ["Doomscrolling"] },
      { "text": "Sending soup and good vibes your way. Feel better soon! 🫶", "words": ["Vibe"] }
    ]
  },
  {
    "occasion": "Just because",
    "slug": "just-because",
    "icon": "☀️",
    "messages": [
      { "text": "Good morning! Just a reminder that you're the GOAT. Have a great day.", "words": ["GOAT"] },
      { "text": "Saw a cat napping in the sun and thought of you. Mood.", "words": ["Mood"] },
      { "text": "No reason, just wanted to say ILY!", "words": ["ILY"] }
    ]
  },
  {
    "occasion": "Valentine's Day",
    "slug": "valentines",
    "icon": "💝",
    "messages": [
      { "text": "Happy Valentine's Day to my favorite pookie! 💝", "words": ["Pookie"] },
      { "text": "Roses are red, violets are blue, you're the GOAT and I love you.", "words": ["GOAT"] },
      { "text": "Happy Valentine's Day, bestie! You live rent-free in my heart.", "words": ["Bestie", "Living rent-free"] }
    ]
  },
  {
    "occasion": "Back to school",
    "slug": "back-to-school",
    "icon": "🎒",
    "messages": [
      { "text": "First day of school! Go be the main character. 🎒", "words": ["Main character"] },
      { "text": "Lock in this year. You've got this, and I'm already proud of you!", "words": ["Lock in"] },
      { "text": "New school year, new era. Have the best first day!", "words": ["Era"] }
    ]
  },
  {
    "occasion": "New Year",
    "slug": "new-year",
    "icon": "🎆",
    "messages": [
      { "text": "Happy New Year! Here's to a year full of Ws. 🎆", "words": ["W (and L)"] },
      { "text": "New year, same iconic grandkid. Love you!", "words": ["Iconic"] },
      { "text": "Happy New Year, fam! This year is going to be lit.", "words": ["Fam", "Lit"] }
    ]
  }
];
