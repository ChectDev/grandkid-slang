// TEXT DECODER
// Finds slang words (from words.js) and emojis (from data/emojis.js) in a pasted
// message, highlights them, and explains each one. Everything happens on the
// visitor's own device: nothing typed here is sent anywhere.

// Extra spellings people actually type, keyed by the word's name in words.js.
var EXTRA_SPELLINGS = {
  "Bussin'": ["bussin", "bussing"],
  "Slay": ["slayed", "slaying", "slays"],
  "No cap": ["cap", "capping"],
  "Lowkey": ["low key", "low-key"],
  "Highkey": ["high key", "high-key"],
  "GOAT": ["goated"],
  "Ghosting": ["ghosted", "ghost me", "ghosting me"],
  "Flex": ["flexing", "flexed"],
  "Stan": ["stanning", "stans"],
  "Vibe": ["vibes", "vibing"],
  "The ick": ["ick"],
  "I'm dead": ["im dead", "i'm deceased"],
  "Gatekeep": ["gatekeeping", "gatekeeper"],
  "Glazing": ["glaze", "glazed", "glazer"],
  "Yapping": ["yap", "yappin", "yapper"],
  "Rizz": ["rizzed", "unspoken rizz"],
  "Lock in": ["locked in", "locking in"],
  "Crash out": ["crashing out", "crashed out"],
  "Gas up": ["gassing", "gassed up", "gas me up"],
  "Sending me": ["sent me"],
  "Living for it": ["living for this", "i'm living"],
  "Slept on": ["sleeping on", "sleep on"],
  "Spill the tea": ["tea", "spill the tea"],
  "W (and L)": ["big w", "huge w", "take the l", "big l", "huge l"],
  "FR": ["fr fr"],
  "Let him cook": ["let her cook", "let them cook", "let me cook"],
  "Ate": ["ate that", "you ate"],
  "Screaming": ["im screaming", "i'm screaming"],
  "Opps": ["opp"],
  "Fit check": ["fit"]
};

function escapeForRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Turn a word's name into the text patterns we search for.
function patternsFor(entry) {
  var base = entry.word.replace(/\s*\(.*?\)\s*/g, " ").trim().toLowerCase();
  var list = [base];
  if (base.indexOf("'") !== -1) list.push(base.replace(/'/g, ""));
  (EXTRA_SPELLINGS[entry.word] || []).forEach(function (s) { list.push(s.toLowerCase()); });
  return list.map(function (p) {
    if (p.indexOf("___") !== -1) {
      // "It's the ___ for me": allow any few words in the blank
      return p.split("___").map(function (part) { return escapeForRegex(part.trim()); })
              .join(" [\\w' ]{1,30}? ");
    }
    if (p === "sheesh") return "she+sh";
    return escapeForRegex(p).replace(/\\?'/g, "'?");
  });
}

var WORD_RULES = WORDS.map(function (entry) {
  return { entry: entry, patterns: patternsFor(entry) };
});

// One big search pattern, longest phrases first so "no cap" wins over "cap".
var ALL_PATTERNS = [];
WORD_RULES.forEach(function (rule) {
  rule.patterns.forEach(function (p) { ALL_PATTERNS.push({ source: p, rule: rule }); });
});
ALL_PATTERNS.sort(function (a, b) { return b.source.length - a.source.length; });
var BIG_REGEX = new RegExp(
  "(^|[^a-z0-9])(" + ALL_PATTERNS.map(function (p) { return "(?:" + p.source + ")"; }).join("|") + ")(?=$|[^a-z0-9])",
  "gi"
);

function whichRule(matchedText) {
  for (var i = 0; i < ALL_PATTERNS.length; i++) {
    if (new RegExp("^(?:" + ALL_PATTERNS[i].source + ")$", "i").test(matchedText)) return ALL_PATTERNS[i].rule;
  }
  return null;
}

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function decode(rawText) {
  // Tidy the text: curly apostrophes become straight ones, and invisible emoji
  // "variation" characters are removed so emojis match reliably.
  var text = rawText.replace(/[‘’]/g, "'").replace(/️/g, "");
  var hits = []; // { start, end, kind, item }

  var m;
  BIG_REGEX.lastIndex = 0;
  while ((m = BIG_REGEX.exec(text)) !== null) {
    var start = m.index + m[1].length;
    var rule = whichRule(m[2]);
    if (rule) hits.push({ start: start, end: start + m[2].length, kind: "word", item: rule.entry });
    if (m[0].length === 0) BIG_REGEX.lastIndex++;
  }

  EMOJIS.forEach(function (e) {
    var symbol = e.emoji.replace(/️/g, "");
    var from = 0, at;
    while ((at = text.indexOf(symbol, from)) !== -1) {
      var end = at + symbol.length;
      var overlaps = hits.some(function (h) { return at < h.end && end > h.start; });
      if (!overlaps) hits.push({ start: at, end: end, kind: "emoji", item: e });
      from = end;
    }
  });

  hits.sort(function (a, b) { return a.start - b.start; });
  return { text: text, hits: hits };
}

function showResults(result) {
  var out = document.getElementById("decodeOutput");
  var textBox = document.getElementById("decodedText");
  var list = document.getElementById("decodeResults");
  var heading = document.getElementById("foundHeading");
  textBox.textContent = "";
  list.textContent = "";

  // The message, with slang highlighted
  var pos = 0;
  result.hits.forEach(function (h) {
    textBox.appendChild(document.createTextNode(result.text.slice(pos, h.start)));
    var mark = document.createElement("mark");
    mark.textContent = result.text.slice(h.start, h.end);
    textBox.appendChild(mark);
    pos = h.end;
  });
  textBox.appendChild(document.createTextNode(result.text.slice(pos)));

  // One explanation card per different word or emoji
  var seen = {};
  var unique = result.hits.filter(function (h) {
    var key = h.kind + ":" + (h.item.word || h.item.emoji);
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  });

  if (unique.length === 0) {
    heading.textContent = "We didn't spot any slang we know. It may be plain English, or a word we haven't added yet.";
  } else {
    heading.textContent = "We found " + unique.length + (unique.length === 1 ? " slang word or emoji:" : " slang words and emojis:");
  }

  unique.forEach(function (h) {
    var card = document.createElement("div");
    card.className = "result-card";
    var title = document.createElement("h4");
    var link = document.createElement("a");
    if (h.kind === "word") {
      link.textContent = h.item.word;
      link.href = "words/" + slugify(h.item.word) + ".html";
    } else {
      link.textContent = h.item.emoji + " " + h.item.name;
      link.href = "emoji/" + slugify(h.item.name) + ".html";
    }
    title.appendChild(link);
    var meaning = document.createElement("p");
    meaning.textContent = h.item.meaning;
    card.appendChild(title);
    card.appendChild(meaning);
    list.appendChild(card);
  });

  if (unique.length > 0) {
    var note = document.createElement("p");
    note.className = "small-note";
    note.textContent = "Some of these are also everyday words, so read them in context.";
    list.appendChild(note);
  }

  out.hidden = false;
  out.scrollIntoView({ behavior: "smooth", block: "start" });
}

var EXAMPLES = [
  "ngl that fit is fire fr, you ate 💀",
  "lowkey cooked for this test but its giving main character energy no cap",
  "bro got the rizz 🐐 my opps are pressed",
  "bet, omw. that pizza was bussin 😭"
];

document.getElementById("decodeBtn").addEventListener("click", function () {
  var text = document.getElementById("decodeInput").value.trim();
  if (!text) {
    document.getElementById("decodeInput").focus();
    return;
  }
  showResults(decode(text));
});

document.getElementById("exampleBtn").addEventListener("click", function () {
  var box = document.getElementById("decodeInput");
  box.value = EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)];
  showResults(decode(box.value));
});
