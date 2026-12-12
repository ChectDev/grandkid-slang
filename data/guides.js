// TECH HELP GUIDES: big-text, step-by-step help for phones.
// Each guide has sections (usually iPhone and Android) with numbered steps, plus tips.
// After editing, rebuild: powershell -ExecutionPolicy Bypass -File build-pages.ps1

const GUIDES = [
  {
    "slug": "video-call-grandkids",
    "title": "How to Video Call Your Grandkids",
    "summary": "See their faces, not just their texts. Here's how to start a video call on an iPhone or an Android phone.",
    "intro": "A video call lets you see and talk to your grandkids face to face, for free, over Wi-Fi or your phone's data. Which app you use depends on what kind of phones you both have.",
    "sections": [
      {
        "heading": "iPhone or iPad to iPhone or iPad (FaceTime)",
        "steps": [
          "Open the FaceTime app. Its icon is green with a white video camera.",
          "Tap \"New FaceTime.\"",
          "Type your grandchild's name or phone number, then tap their name when it appears.",
          "Tap the green FaceTime button to start the video call.",
          "When you're done, tap the red button to hang up."
        ]
      },
      {
        "heading": "Android phones, or iPhone to Android (WhatsApp)",
        "steps": [
          "Make sure you both have the free WhatsApp app. You can get it from the Google Play Store or the Apple App Store.",
          "Open WhatsApp and tap your grandchild's name to open your chat with them.",
          "Tap the video camera icon at the top of the screen.",
          "Wait for them to answer. Their face will fill the screen.",
          "Tap the red button to hang up."
        ]
      }
    ],
    "tips": [
      "Sit facing a window or a lamp so they can see your face clearly.",
      "Lean your phone against something steady so you don't have to hold it the whole time.",
      "Use Wi-Fi when you can. Video calls use a lot of phone data.",
      "Text first to pick a time. Young people often don't answer surprise calls, but they'll happily schedule one."
    ]
  },
  {
    "slug": "send-a-photo",
    "title": "How to Send a Photo in a Text Message",
    "summary": "Share pictures of the garden, the dog, or your latest baking project in a few taps.",
    "intro": "Grandkids love getting photos from you. Here's how to send one from your phone's photo collection in a text message. Button names can look a little different depending on your phone's age.",
    "sections": [
      {
        "heading": "On an iPhone (Messages app)",
        "steps": [
          "Open the Messages app and tap the conversation with your grandchild.",
          "Tap the plus (+) button to the left of the typing box.",
          "Tap \"Photos.\"",
          "Tap the photo you want to send. It will appear in the typing box.",
          "Type a message if you'd like, then tap the blue arrow to send."
        ]
      },
      {
        "heading": "On an Android phone (Google Messages)",
        "steps": [
          "Open the Messages app and tap the conversation with your grandchild.",
          "Tap the plus (+) or picture icon next to the typing box.",
          "Choose \"Gallery\" or tap one of the photos shown.",
          "Tap the photo you want to send.",
          "Type a message if you'd like, then tap the send arrow."
        ]
      }
    ],
    "tips": [
      "To take a brand-new photo instead, tap the camera icon next to the typing box.",
      "You can select several photos at once and send them together.",
      "Videos work the same way, but they can take longer to send."
    ]
  },
  {
    "slug": "react-to-a-text",
    "title": "How to React to a Text Message",
    "summary": "Add a heart, a laugh, or an emoji to a message without typing a reply.",
    "intro": "A \"reaction\" is a little symbol you stick onto someone's message, like a heart or a laughing face. It's a quick way to say \"I saw this and I love it.\" Young people use reactions all the time.",
    "sections": [
      {
        "heading": "On an iPhone",
        "steps": [
          "Open the conversation in the Messages app.",
          "Touch and hold your finger on the message bubble you want to react to.",
          "A row of reactions pops up: heart, thumbs up, thumbs down, \"Ha ha,\" exclamation marks, and a question mark.",
          "Tap the one you want. It will appear on the corner of their message.",
          "On newer iPhones, you can tap the smiley face in that row to choose any emoji."
        ]
      },
      {
        "heading": "On an Android phone (Google Messages)",
        "steps": [
          "Open the conversation in the Messages app.",
          "Touch and hold your finger on the message you want to react to.",
          "A row of emojis appears at the top of the message.",
          "Tap the one you want. It will appear under their message."
        ]
      }
    ],
    "tips": [
      "To take a reaction back, touch and hold the message again and tap the same reaction.",
      "A heart is the warmest all-purpose reaction.",
      "Be careful with a lone thumbs up. Some young people read it as cold. See our Emoji Decoder for more."
    ]
  },
  {
    "slug": "copy-and-paste",
    "title": "How to Copy and Paste a Message",
    "summary": "Copy words from one place and paste them into a text, an email, or Facebook.",
    "intro": "Copying and pasting saves you from retyping. On Grandkid Slang, the \"Copy this sentence\" button does the copying for you. You just paste.",
    "sections": [
      {
        "heading": "Copying",
        "steps": [
          "On Grandkid Slang, tap \"Copy this sentence.\" You'll see a message saying it was copied.",
          "Anywhere else, touch and hold your finger on a word until it turns highlighted.",
          "Drag the little handles at each end to cover all the words you want.",
          "Tap \"Copy\" in the small menu that appears."
        ]
      },
      {
        "heading": "Pasting",
        "steps": [
          "Open the app you want to paste into, like Messages or Facebook.",
          "Tap the typing box once so the blinking line appears.",
          "Touch and hold inside the typing box until a small menu appears.",
          "Tap \"Paste.\" Your copied words appear.",
          "Tap send."
        ]
      }
    ],
    "tips": [
      "Your phone remembers only the most recent thing you copied.",
      "If \"Paste\" doesn't appear, tap the typing box once more and try holding again."
    ]
  },
  {
    "slug": "family-group-chat",
    "title": "How to Start a Family Group Chat",
    "summary": "One conversation with the whole family, so everyone sees the news and photos at once.",
    "intro": "A group chat is a single text conversation with several people. When anyone writes, everyone sees it. It's the easiest way to keep up with the whole family.",
    "sections": [
      {
        "heading": "On an iPhone",
        "steps": [
          "Open the Messages app.",
          "Tap the new message button in the top corner. It looks like a pencil on a square.",
          "In the \"To:\" line, type the first family member's name and tap it.",
          "Keep typing names and tapping them until everyone is added.",
          "Type your first message and tap the blue arrow to send. You've started the group!"
        ]
      },
      {
        "heading": "On an Android phone (Google Messages)",
        "steps": [
          "Open the Messages app.",
          "Tap \"Start chat.\"",
          "Tap \"Create group.\"",
          "Tap each family member you want to add, then tap \"Next.\"",
          "Give the group a name if you'd like, such as \"The Family,\" then type your first message and send."
        ]
      }
    ],
    "tips": [
      "Busy group chats can buzz a lot. You can mute just that conversation in its settings without leaving it.",
      "Start with a fun question, like \"What's everyone doing this weekend?\" Our Conversation Starters page has lots more.",
      "Ask a grandkid to add you to the group chat they already have with their parents."
    ]
  },
  {
    "slug": "make-text-bigger",
    "title": "How to Make the Text Bigger on Your Phone",
    "summary": "Stop squinting. Make the words on your phone larger and easier to read.",
    "intro": "Every smartphone lets you make the words bigger everywhere: in messages, menus, and most apps. It only takes a minute, and you can change it back anytime.",
    "sections": [
      {
        "heading": "On an iPhone",
        "steps": [
          "Open the Settings app. Its icon is gray with gears.",
          "Tap \"Display & Brightness.\"",
          "Tap \"Text Size.\"",
          "Drag the slider to the right until the text is comfortable to read.",
          "For even larger text, go to Settings, tap \"Accessibility,\" then \"Display & Text Size,\" then \"Larger Text.\""
        ]
      },
      {
        "heading": "On an Android phone",
        "steps": [
          "Open the Settings app.",
          "Tap \"Display.\" On some phones it's called \"Display and brightness.\"",
          "Tap \"Font size\" or \"Font size and style.\"",
          "Drag the slider to the right until the text is comfortable to read.",
          "Many phones also have \"Display size\" or \"Screen zoom,\" which makes buttons and icons bigger too."
        ]
      }
    ],
    "tips": [
      "On a website, you can also spread two fingers apart on the screen to zoom in.",
      "Turning on \"Bold Text\" makes words even easier to read.",
      "Menu names vary by phone. If you can't find it, type \"font size\" into the search bar at the top of Settings."
    ]
  },
  {
    "slug": "spot-scam-texts",
    "title": "How to Spot a Scam Text (and What to Do)",
    "summary": "Scammers often pretend to be a grandchild in trouble. Here's how to tell, and how to stay safe.",
    "intro": "Scammers send texts and make calls pretending to be a grandchild, a bank, or a delivery company. They want you to act fast, before you have time to think. The good news: once you know the warning signs, scams are much easier to spot.",
    "sections": [
      {
        "heading": "Warning signs",
        "steps": [
          "Someone says \"Hi Grandma, it's me!\" from a new or unknown number, and asks for money.",
          "The message says it's an emergency: an arrest, an accident, or being stuck in another country.",
          "They ask you to keep it a secret from the rest of the family.",
          "They want payment by gift cards, a wire transfer, cryptocurrency, or an app like Zelle.",
          "A text says there's a problem with your bank, a package, or a toll, and asks you to tap a link."
        ]
      },
      {
        "heading": "What to do",
        "steps": [
          "Don't reply, and don't tap any links in the message.",
          "Call your grandchild, or their parent, using the number you already have saved. Not the number that texted you.",
          "Ask a question only the real person would know, like the name of their first pet.",
          "Never send money or gift card numbers to someone you haven't confirmed.",
          "Forward scam texts to 7726 (it spells SPAM) to report them to your phone company, then delete the message."
        ]
      }
    ],
    "tips": [
      "A real grandchild will never be upset that you double-checked.",
      "Agree on a family \"safe word\" that only real family members know.",
      "Banks and government agencies will never ask for gift cards or your password by text.",
      "If you think you've been scammed, call your bank right away, then report it at reportfraud.ftc.gov."
    ]
  },
  {
    "slug": "send-a-voice-message",
    "title": "How to Send a Voice Message",
    "summary": "Let them hear your voice without a phone call. Grandkids love saving these.",
    "intro": "A voice message is a short recording you send in a text conversation. It's great when typing is hard, and grandkids can listen whenever they're free. Button names can look a little different depending on your phone.",
    "sections": [
      {
        "heading": "On an iPhone (Messages app)",
        "steps": [
          "Open the Messages app and tap the conversation with your grandchild.",
          "Tap the plus (+) button next to the typing box, then tap \"Audio.\" On older iPhones, look for a sound-wave or microphone button instead.",
          "Start talking. Your voice is being recorded.",
          "Tap the stop button when you're done.",
          "Tap the blue arrow to send it."
        ]
      },
      {
        "heading": "On an Android phone (Google Messages)",
        "steps": [
          "Open the Messages app and tap the conversation with your grandchild.",
          "Tap the microphone icon next to the typing box.",
          "Start talking. Your voice is being recorded.",
          "Tap the stop button when you're done.",
          "Tap the send arrow to send it."
        ]
      }
    ],
    "tips": [
      "Keep it short and sweet. Under a minute is perfect.",
      "Find a quiet spot so they can hear you clearly.",
      "Try singing \"Happy Birthday.\" It's a message they'll keep forever."
    ]
  },
  {
    "slug": "save-a-photo-from-a-text",
    "title": "How to Save a Photo From a Text Message",
    "summary": "Keep the pictures your grandkids send so you can look at them anytime.",
    "intro": "When a grandchild texts you a photo, it lives inside that conversation. Saving it puts a copy in your phone's photo collection, so you can find it easily, print it, or share it.",
    "sections": [
      {
        "heading": "On an iPhone",
        "steps": [
          "Open the conversation in the Messages app.",
          "Touch and hold your finger on the photo.",
          "Tap \"Save\" in the menu that appears.",
          "Open the Photos app. Your photo will be there with your newest pictures."
        ]
      },
      {
        "heading": "On an Android phone (Google Messages)",
        "steps": [
          "Open the conversation in the Messages app.",
          "Tap the photo to open it full-screen.",
          "Tap the three dots in the top corner, or the download arrow.",
          "Tap \"Save.\" The photo goes to your Gallery or Google Photos app."
        ]
      }
    ],
    "tips": [
      "Make a photo album just for the grandkids so their pictures are easy to find.",
      "Saved photos can be printed at most drugstores, often right from your phone."
    ]
  }
];
