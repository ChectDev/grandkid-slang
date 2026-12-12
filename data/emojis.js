// EMOJI DECODER: what emojis mean to young people.
// Used by the Emoji pages and the Text Decoder.
// After editing, rebuild: powershell -ExecutionPolicy Bypass -File build-pages.ps1

const EMOJIS = [
  {
    "emoji": "💀",
    "name": "Skull",
    "meaning": "\"That's so funny I'm dead.\" It means laughing hard, not death.",
    "details": "Young people use the skull the way older folks use the laughing-crying face. In a text, it's never scary or sad.",
    "example": "Your cat in that sweater 💀",
    "tip": "Reply with it when a grandkid sends you something hilarious."
  },
  {
    "emoji": "😭",
    "name": "Loudly crying face",
    "meaning": "Usually laughing so hard you're crying, or being overwhelmed by something cute.",
    "details": "Despite the tears, it's rarely sad. The rest of the message tells you which.",
    "example": "The baby's first steps video 😭😭",
    "tip": "Use it for things that are adorable or hilarious."
  },
  {
    "emoji": "🧢",
    "name": "Billed cap",
    "meaning": "A lie. As in \"that's cap.\"",
    "details": "Comes from the slang word \"cap,\" meaning a lie. \"No 🧢\" means \"no lie.\"",
    "example": "You cleaned your whole room already? 🧢",
    "tip": "Tease a grandkid when a story sounds too good to be true."
  },
  {
    "emoji": "🐐",
    "name": "Goat",
    "meaning": "The GOAT: Greatest Of All Time.",
    "details": "A huge compliment. It has nothing to do with farm animals.",
    "example": "You're the 🐐 of grandkids",
    "tip": "Send it when someone does something amazing."
  },
  {
    "emoji": "🔥",
    "name": "Fire",
    "meaning": "Amazing, excellent, really cool.",
    "details": "The same as saying something is \"fire.\"",
    "example": "Those graduation pictures 🔥🔥",
    "tip": "Safe to use for anything you love."
  },
  {
    "emoji": "💯",
    "name": "Hundred points",
    "meaning": "Totally agree. 100% true.",
    "details": "It can also mean something is perfect.",
    "example": "Grandma's pie is the best 💯",
    "tip": "A quick way to say \"I agree completely.\""
  },
  {
    "emoji": "👀",
    "name": "Eyes",
    "meaning": "\"I'm watching this\" or \"I'm curious.\" Often used for gossip or something intriguing.",
    "details": "It can be playful or nosy, or hint that something interesting is going on.",
    "example": "I heard you have a new friend 👀",
    "tip": "Fun for playful teasing."
  },
  {
    "emoji": "🙂",
    "name": "Slightly smiling face",
    "meaning": "To young people, it often looks fake or passive-aggressive.",
    "details": "Many older adults use it as a friendly smile, but younger people read it as smiling through gritted teeth.",
    "example": "Sure, I'll wash the dishes again 🙂",
    "tip": "For a real, friendly smile, use 😊 or 😄 instead."
  },
  {
    "emoji": "👍",
    "name": "Thumbs up",
    "meaning": "Okay. But to younger people, a thumbs up on its own can feel cold or annoyed.",
    "details": "Many young adults say a single thumbs-up reply reads like \"whatever.\"",
    "example": "Dinner's at 6? 👍",
    "tip": "Add a few words or a warmer emoji, like \"Sounds great! 😊\""
  },
  {
    "emoji": "😂",
    "name": "Face with tears of joy",
    "meaning": "Laughing. It still works, but young people think it's a little old-fashioned.",
    "details": "Many younger people switched to the skull or the loudly crying face for laughing.",
    "example": "That joke 😂",
    "tip": "Totally fine to use. Try 💀 if you want to sound current."
  },
  {
    "emoji": "🤡",
    "name": "Clown",
    "meaning": "Someone acting foolish, or feeling foolish yourself.",
    "details": "Often used to poke fun at yourself after a silly mistake.",
    "example": "Drove to the store and forgot my wallet 🤡",
    "tip": "Best used on yourself, not on others."
  },
  {
    "emoji": "🫠",
    "name": "Melting face",
    "meaning": "Embarrassed, overwhelmed, or melting from the heat.",
    "details": "Added to phones in 2021 and an instant favorite.",
    "example": "I sent that text to the wrong person 🫠",
    "tip": "Use it for awkward moments."
  },
  {
    "emoji": "🫡",
    "name": "Saluting face",
    "meaning": "\"Yes, sir!\" Got it, will do.",
    "details": "A playful way to accept a task or show respect.",
    "example": "Pick up milk on the way home? 🫡",
    "tip": "Use it to say \"on it!\""
  },
  {
    "emoji": "✨",
    "name": "Sparkles",
    "meaning": "Adds emphasis or sparkle. Sometimes used sarcastically.",
    "details": "Putting sparkles around a word highlights it, often jokingly.",
    "example": "Another ✨wonderful✨ Monday",
    "tip": "Put sparkles on both sides of a word to give it extra flair."
  },
  {
    "emoji": "💅",
    "name": "Nail polish",
    "meaning": "Unbothered, confident, a little sassy.",
    "details": "Picture someone calmly painting their nails while chaos goes on around them.",
    "example": "They said I couldn't win at bingo. I won twice 💅",
    "tip": "Use it after a confident brag."
  },
  {
    "emoji": "🗿",
    "name": "Moai stone head",
    "meaning": "Deadpan, unimpressed, or keeping a straight face.",
    "details": "Based on the famous stone statues on Easter Island. Used for a blank, expressionless reaction.",
    "example": "Grandpa's joke 🗿",
    "tip": "Reply with it to a terrible pun."
  },
  {
    "emoji": "🥺",
    "name": "Pleading face",
    "meaning": "Cute begging, or feeling touched and emotional.",
    "details": "Puppy-dog eyes in emoji form.",
    "example": "Can you come visit this weekend? 🥺",
    "tip": "Great for asking grandkids to visit."
  },
  {
    "emoji": "😬",
    "name": "Grimacing face",
    "meaning": "Awkward, uh-oh, or yikes.",
    "details": "Like baring your teeth when something embarrassing happens.",
    "example": "I forgot your birthday by one day 😬",
    "tip": "Use it to admit a small mistake."
  },
  {
    "emoji": "🙃",
    "name": "Upside-down face",
    "meaning": "Sarcasm, irony, or being silly about something frustrating.",
    "details": "Often means \"everything is fine\" when it clearly isn't.",
    "example": "The dog ate my crossword 🙃",
    "tip": "Use it for small, funny frustrations."
  },
  {
    "emoji": "🤝",
    "name": "Handshake",
    "meaning": "Agreement, a deal, or teamwork.",
    "details": "It can also mean two things that go well together.",
    "example": "You do the dishes, I'll make dessert 🤝",
    "tip": "Seal a deal with it."
  },
  {
    "emoji": "🤌",
    "name": "Pinched fingers",
    "meaning": "\"Chef's kiss,\" perfection, or \"what do you mean?!\"",
    "details": "Borrowed from a classic Italian hand gesture.",
    "example": "This lasagna 🤌",
    "tip": "Perfect for praising great food."
  },
  {
    "emoji": "🫶",
    "name": "Heart hands",
    "meaning": "Love and thanks, like making a heart shape with your hands.",
    "details": "A popular way to show love, especially among younger people.",
    "example": "Thanks for the care package 🫶",
    "tip": "A warm way to say thank you."
  },
  {
    "emoji": "😤",
    "name": "Face with steam from nose",
    "meaning": "Determined and fired up, not just angry.",
    "details": "Young people often use it to mean \"let's go!\"",
    "example": "Big game today 😤",
    "tip": "Cheer someone on with it."
  },
  {
    "emoji": "🧍",
    "name": "Person standing",
    "meaning": "Standing there awkwardly with nothing to say.",
    "details": "Used for awkward silences, or not knowing how to react.",
    "example": "When you all started talking about crypto 🧍",
    "tip": "Use it when you're lost in a conversation."
  },
  {
    "emoji": "🥹",
    "name": "Face holding back tears",
    "meaning": "Touched, proud, or moved by something sweet.",
    "details": "Happy, emotional tears. Young people use it for heartwarming moments.",
    "example": "You saved your allowance to buy me flowers? 🥹",
    "tip": "Perfect when a grandkid does something thoughtful."
  },
  {
    "emoji": "🙄",
    "name": "Face with rolling eyes",
    "meaning": "Annoyed, unimpressed, or \"oh, please.\"",
    "details": "Often playful between family members, but it can come across as rude if the conversation is serious.",
    "example": "Grandpa told the fishing story again 🙄😂",
    "tip": "Pair it with a laughing emoji to keep it friendly."
  },
  {
    "emoji": "😏",
    "name": "Smirking face",
    "meaning": "Sly, cheeky, or \"I know something you don't.\"",
    "details": "It can also be flirty, so young people may read extra meaning into it.",
    "example": "Guess who made your favorite cookies 😏",
    "tip": "Fine for playful teasing. Skip it if you mean a plain smile."
  },
  {
    "emoji": "🙏",
    "name": "Folded hands",
    "meaning": "Please, thank you, or praying.",
    "details": "Some people see a high-five in it, but almost everyone uses it for \"please\" or \"thanks.\"",
    "example": "Can someone help me set up the new TV? 🙏",
    "tip": "A polite way to ask for a favor."
  },
  {
    "emoji": "👻",
    "name": "Ghost",
    "meaning": "Ghosting someone, disappearing, or just being playful and spooky.",
    "details": "Comes from \"ghosting,\" which means suddenly stopping all replies.",
    "example": "Haven't heard from you in weeks 👻",
    "tip": "A gentle, funny way to say \"where did you go?\""
  },
  {
    "emoji": "🚩",
    "name": "Red flag",
    "meaning": "A warning sign. Something about a person or situation is not okay.",
    "details": "Used a lot when talking about dating, or anything that seems suspicious.",
    "example": "He doesn't like dogs? 🚩🚩",
    "tip": "Use it jokingly about small things, like someone who hates pie."
  },
  {
    "emoji": "☕",
    "name": "Hot beverage",
    "meaning": "Gossip, or \"the tea.\" Sometimes it just means coffee.",
    "details": "Comes from the slang phrase \"spill the tea,\" which means sharing gossip.",
    "example": "I heard about the wedding drama ☕ Tell me everything!",
    "tip": "Send it when you want the latest family news."
  },
  {
    "emoji": "🫣",
    "name": "Face with peeking eye",
    "meaning": "Embarrassed, nervous, or scared to look.",
    "details": "Like peeking through your fingers during a scary movie.",
    "example": "Did you see my report card yet? 🫣",
    "tip": "Use it for nervous or slightly embarrassing moments."
  },
  {
    "emoji": "😮‍💨",
    "name": "Face exhaling",
    "meaning": "Relief, exhaustion, or a big sigh.",
    "details": "It can mean \"phew, that's over\" or \"I'm so tired.\"",
    "example": "Finally finished all the holiday shopping 😮‍💨",
    "tip": "Use it after finishing something hard."
  },
  {
    "emoji": "🤓",
    "name": "Nerd face",
    "meaning": "Being nerdy or a know-it-all, usually as a joke.",
    "details": "Young people often reply with it when someone corrects them or shares a very detailed fact.",
    "example": "Actually, a tomato is a fruit 🤓",
    "tip": "Fun to use on yourself when you share a fun fact."
  },
  {
    "emoji": "🫂",
    "name": "People hugging",
    "meaning": "A hug, comfort, and support.",
    "details": "Often sent when someone is sad or going through a hard time.",
    "example": "Sorry you had a rough day. Sending love 🫂",
    "tip": "A warm way to comfort a grandkid from far away."
  },
  {
    "emoji": "😩",
    "name": "Weary face",
    "meaning": "Fed up, exhausted, or wanting something badly.",
    "details": "It can also mean being overwhelmed by something delicious or great.",
    "example": "Homework all weekend 😩",
    "tip": "Use it to sympathize with a grandkid's long week."
  }
];
