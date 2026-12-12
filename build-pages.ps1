# =====================================================
#  BUILD THE SITE'S PAGES
#  Reads the content files and creates:
#    words/      one page per slang word + the A-Z list
#    emoji/      one page per emoji + the Emoji Decoder list
#    guides/     the Tech Help guides
#    decoder.html, quiz.html, messages.html,
#    then-and-now.html, conversation-starters.html
#    sitemap.xml (a list of every page, for Google)
#  Content lives in words.js and the data/ folder.
#  Run it again after you change any of them:
#    powershell -ExecutionPolicy Bypass -File build-pages.ps1
#  (This file uses only plain ASCII characters on purpose: Windows
#   PowerShell 5 misreads emoji and arrows inside scripts.)
# =====================================================

# The "\\?\" prefix lets Windows handle very long folder paths.
$root = $PSScriptRoot
if ($root.Length -gt 150 -and -not $root.StartsWith('\\?\')) { $root = '\\?\' + $root }
$site = "https://grandkidslang.com"
$v = "5"   # bump this when style.css or the shared scripts change
$utf8 = New-Object System.Text.UTF8Encoding $false

# Read the list out of a content file (everything between the first [ and the last ]).
function Read-Data([string]$rel) {
  $js = [IO.File]::ReadAllText([IO.Path]::Combine($root, $rel.Replace('/', '\')),[Text.Encoding]::UTF8)
  $s = $js.IndexOf('[')
  $json = $js.Substring($s, $js.LastIndexOf(']') - $s + 1)
  return ,@(($json | ConvertFrom-Json) | ForEach-Object { $_ })
}

function Get-Slug([string]$w) { ($w.ToLower() -replace '[^a-z0-9]+', '-').Trim('-') }
function Enc([string]$s) { [System.Net.WebUtility]::HtmlEncode($s) }

function Save([string]$rel, [string]$html) {
  $p = [IO.Path]::Combine($root, $rel.Replace('/', '\'))
  [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($p)) | Out-Null
  [IO.File]::WriteAllText($p, $html, $utf8)
}

function Clear-Folder([string]$rel) {
  $p = [IO.Path]::Combine($root, $rel)
  [IO.Directory]::CreateDirectory($p) | Out-Null
  [IO.Directory]::GetFiles($p, "*.html") | ForEach-Object { [IO.File]::Delete($_) }
}

# Text to read aloud for a word: spell out abbreviations, skip "(and L)", read ___ as "blank".
function Get-SpeakText($w) {
  if ($w.sayIt -like 'spelled out:*') { return (($w.word -replace '[^A-Za-z]', '').ToCharArray() -join ' ') }
  return (($w.word -replace '\s*\(.*?\)', '') -replace '_+', 'blank')
}

# Footer links, shared by every page. $p is "" for top-level pages and "../" for pages in a folder.
function Get-Footer([string]$p) {
@"
  <footer>
    <a href="${p}index.html">Today's Word</a> &middot; <a href="${p}words/">All Words</a> &middot; <a href="${p}decoder.html">Text Decoder</a> &middot; <a href="${p}quiz.html">Slang Quiz</a> &middot; <a href="${p}messages.html">Message Maker</a> &middot; <a href="${p}emoji/">Emoji Decoder</a> &middot; <a href="${p}then-and-now.html">Then vs. Now</a> &middot; <a href="${p}guides/">Tech Help</a> &middot; <a href="${p}conversation-starters.html">Conversation Starters</a> &middot; <a href="${p}about.html">About</a> &middot; <a href="${p}privacy.html">Privacy Policy</a>
  </footer>
"@
}

# A whole page. $title and $desc must already be HTML-encoded.
function New-Page([string]$p, [string]$title, [string]$desc, [string]$canon, [string]$body, [string[]]$scripts) {
  $tags = ($scripts | ForEach-Object { "  <script src=""$p$_""></script>" }) -join "`n"
  $footer = Get-Footer $p
@"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>$title</title>
  <meta name="description" content="$desc">
  <link rel="canonical" href="$site/$canon">
  <link rel="stylesheet" href="${p}style.css?v=$v">
  <!-- Google AdSense -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5790605460668291"
       crossorigin="anonymous"></script>
</head>
<body>
  <header>
    <h1><a href="${p}index.html">Grandkid Slang</a></h1>
    <p class="tagline">One new word a day. Surprise the grandkids!</p>
    <nav class="top-nav">
      <a href="${p}index.html">Word of the Day</a>
      <a href="${p}decoder.html">Decode a Text</a>
      <a href="${p}quiz.html">Quiz</a>
      <a href="${p}words/">All Words</a>
    </nav>
  </header>
$body
$footer
$tags
</body>
</html>
"@
}

$words    = Read-Data "words.js"
$emojis   = Read-Data "data/emojis.js"
$thenNow  = Read-Data "data/then-now.js"
$guides   = Read-Data "data/guides.js"
$starters = Read-Data "data/starters.js"
$messages = Read-Data "data/messages.js"

$wordSlugs = @{}
foreach ($w in $words) { $wordSlugs[$w.word] = Get-Slug $w.word }

# Link to a word page if the word exists, otherwise plain text. $p is the folder prefix.
function Get-WordLink([string]$name, [string]$label, [string]$p) {
  if ($wordSlugs.ContainsKey($name)) { return "<a href=""${p}words/$($wordSlugs[$name]).html"">$(Enc $label)</a>" }
  return (Enc $label)
}

$sitemapPaths = New-Object System.Collections.Generic.List[string]
foreach ($u in @("", "about.html", "privacy.html")) { $sitemapPaths.Add($u) }

# =====================================================
#  WORD PAGES
# =====================================================
Clear-Folder "words"
for ($i = 0; $i -lt $words.Count; $i++) {
  $w = $words[$i]
  $prev = $words[($i - 1 + $words.Count) % $words.Count]
  $next = $words[($i + 1) % $words.Count]
  $word = Enc $w.word
  $slug = Get-Slug $w.word
  $body = @"
  <main>
    <a class="back-link" href="index.html">&larr; All words</a>

    <article class="card">
      <h2>$word</h2>
      <p class="say-it">Say it: $(Enc $w.sayIt)</p>
      <button class="speak-btn" data-speak="$(Enc (Get-SpeakText $w))">&#128264; Hear it</button>

      <h3>What it means</h3>
      <p>$(Enc $w.meaning)</p>

      <h3>Where it came from</h3>
      <p>$(Enc $w.history)</p>

      <h3>How to use it</h3>
      <p>$(Enc $w.tip)</p>
    </article>

    <section class="card send-card">
      <h3>Try it in a text</h3>
      <p class="example">&ldquo;$(Enc $w.example)&rdquo;</p>
      <button class="big-btn" data-copy="$(Enc $w.example)">&#128203; Copy this sentence</button>
      <button class="big-btn secondary" data-share="$(Enc $w.example)" hidden>&#128241; Send it to family</button>
      <button class="speak-btn" data-speak="$(Enc $w.example)">&#128264; Hear the sentence</button>
      <p class="copied" role="status"></p>
    </section>

    <div class="ad-slot">Advertisement</div>

    <nav class="word-nav">
      <a class="big-btn secondary" href="$(Get-Slug $prev.word).html">&larr; $(Enc $prev.word)</a>
      <a class="big-btn secondary" href="$(Get-Slug $next.word).html">$(Enc $next.word) &rarr;</a>
    </nav>
  </main>
"@
  $title = "What does &quot;$word&quot; mean? | Grandkid Slang"
  $desc = "What does &quot;$word&quot; mean? $(Enc $w.meaning) Learn where it came from and how to use it in a text to your grandkids."
  Save "words/$slug.html" (New-Page "../" $title $desc "words/$slug.html" $body @("copy.js?v=$v", "speak.js?v=$v"))
  $sitemapPaths.Add("words/$slug.html")
}

$items = ($words | Sort-Object { $_.word } | ForEach-Object {
  "      <li><a href=""$(Get-Slug $_.word).html""><strong>$(Enc $_.word)</strong></a><span>$(Enc $_.meaning)</span></li>"
}) -join "`n"
$body = @"
  <main class="page">
    <a class="back-link" href="../index.html">&larr; Back to today's word</a>
    <h2>All Words, A to Z</h2>
    <p>Every slang word we've covered so far: $($words.Count) in all. Tap any word to learn what it means, where it came from, and how to use it.</p>
    <ul class="word-list">
$items
    </ul>
  </main>
"@
Save "words/index.html" (New-Page "../" "All Slang Words, A to Z | Grandkid Slang" "Every Gen Z slang word on Grandkid Slang, from A to Z, explained in plain English for grandparents." "words/" $body @())
$sitemapPaths.Add("words/")

# =====================================================
#  EMOJI PAGES
# =====================================================
Clear-Folder "emoji"
for ($i = 0; $i -lt $emojis.Count; $i++) {
  $e = $emojis[$i]
  $prev = $emojis[($i - 1 + $emojis.Count) % $emojis.Count]
  $next = $emojis[($i + 1) % $emojis.Count]
  $slug = Get-Slug $e.name
  $body = @"
  <main>
    <a class="back-link" href="index.html">&larr; All emojis</a>

    <article class="card">
      <p class="big-emoji">$(Enc $e.emoji)</p>
      <h2>$(Enc $e.name)</h2>

      <h3>What young people mean</h3>
      <p>$(Enc $e.meaning)</p>

      <h3>Good to know</h3>
      <p>$(Enc $e.details)</p>

      <h3>How to use it</h3>
      <p>$(Enc $e.tip)</p>
    </article>

    <section class="card send-card">
      <h3>Example text</h3>
      <p class="example">&ldquo;$(Enc $e.example)&rdquo;</p>
      <button class="big-btn" data-copy="$(Enc $e.example)">&#128203; Copy this text</button>
      <p class="copied" role="status"></p>
    </section>

    <div class="ad-slot">Advertisement</div>

    <nav class="word-nav">
      <a class="big-btn secondary" href="$(Get-Slug $prev.name).html">&larr; $(Enc $prev.emoji) $(Enc $prev.name)</a>
      <a class="big-btn secondary" href="$(Get-Slug $next.name).html">$(Enc $next.emoji) $(Enc $next.name) &rarr;</a>
    </nav>
  </main>
"@
  $title = "What does the $(Enc $e.emoji) $(Enc $e.name) emoji mean? | Grandkid Slang"
  $desc = "What does the $(Enc $e.name) emoji mean when young people text it? $(Enc $e.meaning)"
  Save "emoji/$slug.html" (New-Page "../" $title $desc "emoji/$slug.html" $body @("copy.js?v=$v"))
  $sitemapPaths.Add("emoji/$slug.html")
}

$tiles = ($emojis | ForEach-Object {
  "      <a class=""emoji-tile"" href=""$(Get-Slug $_.name).html""><span class=""tile-emoji"">$(Enc $_.emoji)</span><strong>$(Enc $_.name)</strong><span>$(Enc $_.meaning)</span></a>"
}) -join "`n"
$body = @"
  <main class="page">
    <a class="back-link" href="../index.html">&larr; Back to today's word</a>
    <h2>Emoji Decoder</h2>
    <p>Emojis don't always mean what they look like. To young people, a skull can mean &ldquo;that's hilarious&rdquo; and a smiley face can seem sarcastic. Tap any emoji to learn what it really means.</p>

    <div class="emoji-grid">
$tiles
    </div>

    <section class="card caution">
      <h3>Emojis to be careful with</h3>
      <ul>
        <li><a href="slightly-smiling-face.html">&#128578; Slightly smiling face</a>: can look fake or annoyed to young people. Try &#128522; instead.</li>
        <li><a href="thumbs-up.html">&#128077; Thumbs up</a>: on its own, it can feel cold. Add a few warm words.</li>
        <li>&#127814; Eggplant and &#127825; peach: young people often use these as cheeky jokes about bodies. Best to skip them, even when you're talking about vegetables!</li>
      </ul>
    </section>

    <section class="card intro">
      <h3>Got a confusing text?</h3>
      <p>Paste the whole message into our Text Decoder and it will explain every emoji and slang word in it.</p>
      <a class="big-btn" href="../decoder.html">Open the Text Decoder</a>
    </section>
  </main>
"@
Save "emoji/index.html" (New-Page "../" "Emoji Decoder: What Emojis Mean to Young People | Grandkid Slang" "What do emojis really mean when grandkids text them? A plain-English guide to the skull, the crying face, the cap, and more." "emoji/" $body @())
$sitemapPaths.Add("emoji/")

# =====================================================
#  TECH HELP GUIDES
# =====================================================
Clear-Folder "guides"
foreach ($g in $guides) {
  $sections = ($g.sections | ForEach-Object {
    $steps = ($_.steps | ForEach-Object { "        <li>$(Enc $_)</li>" }) -join "`n"
@"
    <section class="card guide-section">
      <h3>$(Enc $_.heading)</h3>
      <ol class="steps">
$steps
      </ol>
    </section>
"@
  }) -join "`n"
  $tips = ($g.tips | ForEach-Object { "        <li>$(Enc $_)</li>" }) -join "`n"
  $body = @"
  <main class="page">
    <a class="back-link" href="index.html">&larr; All tech help guides</a>
    <h2>$(Enc $g.title)</h2>
    <p class="lead">$(Enc $g.intro)</p>
$sections
    <div class="ad-slot">Advertisement</div>
    <section class="card tips">
      <h3>Helpful tips</h3>
      <ul>
$tips
      </ul>
    </section>
  </main>
"@
  Save "guides/$($g.slug).html" (New-Page "../" "$(Enc $g.title) | Grandkid Slang" (Enc $g.summary) "guides/$($g.slug).html" $body @())
  $sitemapPaths.Add("guides/$($g.slug).html")
}

$list = ($guides | ForEach-Object {
  "      <li><a href=""$($_.slug).html""><strong>$(Enc $_.title)</strong></a><span>$(Enc $_.summary)</span></li>"
}) -join "`n"
$body = @"
  <main class="page">
    <a class="back-link" href="../index.html">&larr; Back to today's word</a>
    <h2>Tech Help</h2>
    <p>Simple, step-by-step guides for staying in touch with the grandkids. Big text, no jargon.</p>
    <ul class="word-list">
$list
    </ul>
  </main>
"@
Save "guides/index.html" (New-Page "../" "Tech Help for Grandparents | Grandkid Slang" "Simple, step-by-step phone guides for grandparents: video calls, sending photos, reacting to texts, group chats, and bigger text." "guides/" $body @())
$sitemapPaths.Add("guides/")

# =====================================================
#  THEN VS. NOW
# =====================================================
$rows = ($thenNow | ForEach-Object {
@"
      <div class="then-now">
        <div class="tn-then"><span class="era">$(Enc $_.era)</span><strong>$(Enc $_.then)</strong></div>
        <div class="tn-arrow" aria-hidden="true">&rarr;</div>
        <div class="tn-now"><span class="era">Today</span><strong>$(Get-WordLink $_.link $_.now "")</strong></div>
        <p class="tn-note">$(Enc $_.note)</p>
      </div>
"@
}) -join "`n"
$body = @"
  <main class="page">
    <a class="back-link" href="index.html">&larr; Back to today's word</a>
    <h2>Then vs. Now</h2>
    <p>Every generation has its own slang. Here's what you used to say, next to what your grandkids say today. Tap a new word to learn more.</p>
    <div class="then-now-list">
$rows
    </div>
    <div class="ad-slot">Advertisement</div>
    <section class="card send-card">
      <h3>Share it with the grandkids</h3>
      <p class="example">&ldquo;Did you know &quot;groovy&quot; was our version of &quot;fire&quot;? See what else we used to say: grandkidslang.com/then-and-now.html&rdquo;</p>
      <button class="big-btn" data-copy="Did you know &quot;groovy&quot; was our version of &quot;fire&quot;? See what else we used to say: https://grandkidslang.com/then-and-now.html">&#128203; Copy this message</button>
      <p class="copied" role="status"></p>
    </section>
  </main>
"@
Save "then-and-now.html" (New-Page "" "Then vs. Now: Old Slang vs. Gen Z Slang | Grandkid Slang" "Groovy is now fire, and going steady is now official. Compare the slang you grew up with to what your grandkids say today." "then-and-now.html" $body @("copy.js?v=$v"))
$sitemapPaths.Add("then-and-now.html")

# =====================================================
#  CONVERSATION STARTERS
# =====================================================
$groups = ($starters | ForEach-Object {
  $qs = ($_.questions | ForEach-Object {
@"
        <li class="starter">
          <p>$(Enc $_)</p>
          <button class="small-btn" data-copy="$(Enc $_)">&#128203; Copy</button>
          <span class="copied" role="status"></span>
        </li>
"@
  }) -join "`n"
@"
    <section class="card">
      <h3>$(Enc $_.group)</h3>
      <p>$(Enc $_.intro)</p>
      <ul class="starter-list">
$qs
      </ul>
    </section>
"@
}) -join "`n"
$body = @"
  <main class="page">
    <a class="back-link" href="index.html">&larr; Back to today's word</a>
    <h2>Conversation Starters</h2>
    <p>Not sure what to say? These questions get grandkids talking, whether you're on the phone, at the dinner table, or texting. Tap Copy to paste one into a message.</p>
$groups
    <div class="ad-slot">Advertisement</div>
  </main>
"@
Save "conversation-starters.html" (New-Page "" "Conversation Starters for Grandparents and Grandkids | Grandkid Slang" "Fun questions to ask your grandkids at every age, from little ones to college students. Copy them straight into a text." "conversation-starters.html" $body @("copy.js?v=$v"))
$sitemapPaths.Add("conversation-starters.html")

# =====================================================
#  MESSAGE MAKER
# =====================================================
$jump = ($messages | ForEach-Object { "      <a href=""#$($_.slug)"">$(Enc $_.icon) $(Enc $_.occasion)</a>" }) -join "`n"
$occasions = ($messages | ForEach-Object {
  $cards = ($_.messages | ForEach-Object {
    $links = ($_.words | ForEach-Object { Get-WordLink $_ $_ "" }) -join ", "
@"
      <div class="message-card">
        <p class="example">$(Enc $_.text)</p>
        <p class="slang-used">Slang used: $links</p>
        <button class="big-btn" data-copy="$(Enc $_.text)">&#128203; Copy</button>
        <button class="big-btn secondary" data-share="$(Enc $_.text)" hidden>&#128241; Send</button>
        <p class="copied" role="status"></p>
      </div>
"@
  }) -join "`n"
@"
    <section class="card occasion" id="$($_.slug)">
      <h3>$(Enc $_.icon) $(Enc $_.occasion)</h3>
$cards
    </section>
"@
}) -join "`n"
$body = @"
  <main class="page">
    <a class="back-link" href="index.html">&larr; Back to today's word</a>
    <h2>Message Maker</h2>
    <p>Ready-to-send messages with a sprinkle of slang. Pick an occasion, tap Copy, and paste it into a text or a Facebook message. Your grandkids will be amazed.</p>
    <nav class="jump-links">
$jump
    </nav>
$occasions
    <div class="ad-slot">Advertisement</div>
  </main>
"@
Save "messages.html" (New-Page "" "Message Maker: Texts for Your Grandkids | Grandkid Slang" "Ready-to-send messages for birthdays, good luck, congratulations and more, with a little Gen Z slang your grandkids will love." "messages.html" $body @("copy.js?v=$v"))
$sitemapPaths.Add("messages.html")

# =====================================================
#  TEXT DECODER
# =====================================================
$body = @"
  <main class="page">
    <a class="back-link" href="index.html">&larr; Back to today's word</a>
    <h2>Text Decoder</h2>
    <p>Got a text from a grandkid that makes no sense? Paste it below and tap Decode. We'll highlight the slang and emojis and explain each one in plain English.</p>

    <div class="card decoder">
      <label for="decodeInput" class="field-label">Paste or type the message:</label>
      <textarea id="decodeInput" rows="4" placeholder="Example: ngl that fit is fire fr"></textarea>
      <button id="decodeBtn" class="big-btn">&#128270; Decode this text</button>
      <button id="exampleBtn" class="big-btn secondary">Try an example</button>
      <p class="small-note">Your message stays on your phone or computer. Nothing you type is sent to us.</p>
    </div>

    <div id="decodeOutput" class="card" hidden>
      <h3>The message, with slang highlighted</h3>
      <p id="decodedText" class="decoded-text"></p>
      <h3 id="foundHeading"></h3>
      <div id="decodeResults"></div>
    </div>

    <div class="ad-slot">Advertisement</div>

    <section class="card intro">
      <h3>How it works</h3>
      <p>The decoder knows all $($words.Count) words in our dictionary and $($emojis.Count) popular emojis. It looks for them in your message and explains each one. Slang changes fast, so if it misses something, check back soon. We add new words regularly.</p>
      <a class="big-btn secondary" href="words/">Browse all $($words.Count) words</a>
    </section>
  </main>
"@
Save "decoder.html" (New-Page "" "Text Decoder: What Is My Grandkid Saying? | Grandkid Slang" "Paste a confusing text from your grandkids and get every slang word and emoji explained in plain English. Free and private." "decoder.html" $body @("words.js?v=$v", "data/emojis.js?v=$v", "decoder.js?v=$v"))
$sitemapPaths.Add("decoder.html")

# =====================================================
#  SLANG QUIZ
# =====================================================
$body = @"
  <main class="page">
    <a class="back-link" href="index.html">&larr; Back to today's word</a>
    <h2>The Grandkid Slang Quiz</h2>
    <p>Ten questions. How well do you know your grandkids' slang? Every quiz is different, so play as often as you like.</p>

    <div id="quiz" class="card quiz">
      <p id="qProgress" class="q-progress"></p>
      <h3 id="qText" class="q-text"></h3>
      <div id="qOptions" class="q-options"></div>
      <p id="qFeedback" class="q-feedback" role="status"></p>
      <button id="qNext" class="big-btn" hidden>Next question &rarr;</button>
    </div>

    <div id="quizEnd" class="card quiz-end" hidden>
      <h3>Your score</h3>
      <p id="scoreText" class="score"></p>
      <p id="scoreMsg" class="score-msg"></p>
      <button id="shareScore" class="big-btn">&#128228; Share my score</button>
      <a class="big-btn secondary" href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fgrandkidslang.com%2Fquiz.html" target="_blank" rel="noopener">Share on Facebook</a>
      <button id="playAgain" class="big-btn secondary">Play again</button>
      <p id="shareStatus" class="copied" role="status"></p>
    </div>

    <noscript><p>The quiz needs JavaScript turned on in your browser.</p></noscript>

    <div class="ad-slot">Advertisement</div>
  </main>
"@
Save "quiz.html" (New-Page "" "The Grandkid Slang Quiz: Can You Pass? | Grandkid Slang" "Think you know Gen Z slang? Take the 10-question Grandkid Slang Quiz and share your score with the family." "quiz.html" $body @("words.js?v=$v", "copy.js?v=$v", "quiz.js?v=$v"))
$sitemapPaths.Add("quiz.html")

# =====================================================
#  SITEMAP
# =====================================================
$today = Get-Date -Format "yyyy-MM-dd"
$sitemap = "<?xml version=""1.0"" encoding=""UTF-8""?>`n<urlset xmlns=""http://www.sitemaps.org/schemas/sitemap/0.9"">`n" +
  (($sitemapPaths | ForEach-Object { "  <url><loc>$site/$_</loc><lastmod>$today</lastmod></url>" }) -join "`n") + "`n</urlset>`n"
[IO.File]::WriteAllText([IO.Path]::Combine($root, "sitemap.xml"), $sitemap, $utf8)

Write-Host "Built $($words.Count) word pages, $($emojis.Count) emoji pages, $($guides.Count) guides, 5 feature pages and a sitemap with $($sitemapPaths.Count) pages."
