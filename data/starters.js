// CONVERSATION STARTERS: questions to get grandkids talking, grouped by age.
// After editing, rebuild: powershell -ExecutionPolicy Bypass -File build-pages.ps1

const STARTERS = [
  {
    "group": "Little ones (ages 4 to 10)",
    "intro": "Keep it playful. Little kids love silly questions and \"what if\" games.",
    "questions": [
      "What was the best part of your day?",
      "If you could have any superpower, what would it be?",
      "What's your favorite animal, and why?",
      "If you could only eat one food forever, what would it be?",
      "What game should we play next time I visit?",
      "Who's your best friend at school?",
      "What makes you laugh the most?",
      "If you had a pet dragon, what would you name it?"
    ]
  },
  {
    "group": "Tweens and teens (ages 11 to 18)",
    "intro": "Ask about their world, and let them teach you something. Teens love being the expert.",
    "questions": [
      "What song are you obsessed with right now? Send it to me!",
      "What's a slang word I should know that I probably don't?",
      "What's the best show you've watched lately?",
      "If you could travel anywhere, where would you go?",
      "What's something you're proud of this week?",
      "Teach me one thing about your favorite video game.",
      "Who's the funniest person you follow online?",
      "What's one thing adults don't understand about being your age?"
    ]
  },
  {
    "group": "College students and young adults",
    "intro": "They're figuring out life on their own. Ask about their plans and share your own stories.",
    "questions": [
      "What's the most interesting class you're taking?",
      "What's your go-to meal to cook?",
      "Where do you see yourself five years from now?",
      "What's been the hardest part of living on your own?",
      "Who's a new friend I should hear about?",
      "What's something you wish you'd asked me sooner?",
      "What advice would you give your 15-year-old self?",
      "Want to hear the story of my first job?"
    ]
  },
  {
    "group": "Anyone, any age",
    "intro": "These work for the whole family, from the youngest to the oldest.",
    "questions": [
      "What's your favorite memory of us together?",
      "If we could take a trip together, where would we go?",
      "What should I learn to cook next?",
      "What's a family tradition you hope we never stop?",
      "What's one thing that made you smile today?",
      "Want to hear what life was like when I was your age?"
    ]
  },
  {
    "group": "At family gatherings",
    "intro": "Holidays and birthdays are the perfect time for stories. These questions get the whole table talking.",
    "questions": [
      "What's your favorite holiday food, and who makes it best?",
      "What's the funniest thing that's ever happened at a family get-together?",
      "If our family had a theme song, what would it be?",
      "Who in the family are you most like, and why?",
      "What's one thing you're thankful for this year?",
      "Should we start a new family tradition? What should it be?"
    ]
  },
  {
    "group": "Quick texts (easy to answer)",
    "intro": "Busy grandkids answer short, fun questions fastest. These take just a few seconds to reply to.",
    "questions": [
      "Pizza or tacos tonight?",
      "Send me a picture of what you're up to right now!",
      "On a scale of 1 to 10, how was your week?",
      "What's one word to describe your day?",
      "What song should I listen to today?",
      "Cats or dogs? Wrong answers only. 😄"
    ]
  }
];
