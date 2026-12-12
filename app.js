// =====================================================
//  HOW THE APP WORKS
//  1. Figure out what day it is.
//  2. Use that day to pick a word from the list in words.js.
//  3. Put the word on the page.
//  4. Make the buttons work (copy, share, previous/next day).
// =====================================================

const ONE_DAY = 24 * 60 * 60 * 1000;      // milliseconds in one day
let daysBack = 0;                          // 0 = today, 1 = yesterday, ...

// Turn a date into a day number, so everyone sees the same word on the same day.
function dayNumber(date) {
  const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round(midnight.getTime() / ONE_DAY);
}

function showWord() {
  const date = new Date(Date.now() - daysBack * ONE_DAY);
  const entry = WORDS[dayNumber(date) % WORDS.length];

  document.getElementById("date").textContent =
    (daysBack === 0 ? "Today, " : "") +
    date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  document.getElementById("word").textContent = entry.word;
  document.getElementById("sayIt").textContent = "Say it: " + entry.sayIt;
  document.getElementById("meaning").textContent = entry.meaning;
  document.getElementById("history").textContent = entry.history;
  document.getElementById("tip").textContent = entry.tip;
  // Link to this word's own page, e.g. words/rizz.html (same naming as build-pages.ps1)
  const slug = entry.word.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  document.getElementById("moreLink").href = "words/" + slug + ".html";
  document.getElementById("example").textContent = "“" + entry.example + "”";
  // What the "Hear it" button says: spell out abbreviations like "NGL", read "___" as "blank"
  document.getElementById("speakBtn").setAttribute("data-speak",
    entry.sayIt.indexOf("spelled out") === 0
      ? entry.word.replace(/[^A-Za-z]/g, "").split("").join(" ")
      : entry.word.replace(/\s*\(.*?\)/g, "").replace(/_+/g, "blank"));
  document.getElementById("copied").textContent = "";

  // You can't peek at future words. "Next day" only goes back toward today.
  document.getElementById("nextBtn").disabled = daysBack === 0;
}

function currentSentence() {
  const date = new Date(Date.now() - daysBack * ONE_DAY);
  return WORDS[dayNumber(date) % WORDS.length].example;
}

// Copy the sentence so it can be pasted into a text message or Facebook.
async function copySentence() {
  const text = currentSentence();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Backup method for older phones and browsers
    const box = document.createElement("textarea");
    box.value = text;
    document.body.appendChild(box);
    box.select();
    document.execCommand("copy");
    box.remove();
  }
  document.getElementById("copied").textContent =
    "✅ Copied! Now open your messages and paste it.";
}

// On phones, this opens the "share" menu (Messages, Facebook, email...).
async function shareSentence() {
  try {
    await navigator.share({ text: currentSentence() });
  } catch {
    // The person closed the share menu. That's fine, do nothing.
  }
}

document.getElementById("copyBtn").addEventListener("click", copySentence);
document.getElementById("prevBtn").addEventListener("click", () => { daysBack++; showWord(); });
document.getElementById("nextBtn").addEventListener("click", () => {
  if (daysBack > 0) { daysBack--; showWord(); }
});

// Only show the "Send it" button on devices that support sharing.
if (navigator.share) {
  const shareBtn = document.getElementById("shareBtn");
  shareBtn.hidden = false;
  shareBtn.addEventListener("click", shareSentence);
}

showWord();
