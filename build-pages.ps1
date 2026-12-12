# =====================================================
#  BUILD THE WORD PAGES
#  Reads words.js and creates:
#    words/<word>.html  one page per word
#    words/index.html   the "All Words" page
#    sitemap.xml        a list of every page, for Google
#  Run it again after you add or change words:
#    powershell -ExecutionPolicy Bypass -File build-pages.ps1
# =====================================================

# The "\\?\" prefix lets Windows handle very long folder paths.
$root = $PSScriptRoot
if ($root.Length -gt 150 -and -not $root.StartsWith('\\?\')) { $root = '\\?\' + $root }
$site = "https://grandkidslang.com"
$cssVersion = "3"
$utf8 = New-Object System.Text.UTF8Encoding $false

# Read the word list out of words.js (everything between the first [ and the last ]).
$js = [IO.File]::ReadAllText([IO.Path]::Combine($root, "words.js"), [Text.Encoding]::UTF8)
$start = $js.IndexOf('[')
$json = $js.Substring($start, $js.LastIndexOf(']') - $start + 1)
$words = @(($json | ConvertFrom-Json) | ForEach-Object { $_ })

function Get-Slug([string]$w) { ($w.ToLower() -replace '[^a-z0-9]+', '-').Trim('-') }
function Enc([string]$s) { [System.Net.WebUtility]::HtmlEncode($s) }

$head = @"
  <link rel="stylesheet" href="../style.css?v=$cssVersion">
  <!-- Google AdSense -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5790605460668291"
       crossorigin="anonymous"></script>
"@

$top = @"
  <header>
    <h1><a href="../index.html">Grandkid Slang</a></h1>
    <p class="tagline">One new word a day. Surprise the grandkids!</p>
  </header>
"@

$footer = @"
  <footer>
    <a href="../index.html">Today's Word</a> &middot; <a href="index.html">All Words</a> &middot; <a href="../about.html">About</a> &middot; <a href="../privacy.html">Privacy Policy</a>
  </footer>
"@

$outDir = [IO.Path]::Combine($root, "words")
[IO.Directory]::CreateDirectory($outDir) | Out-Null
[IO.Directory]::GetFiles($outDir, "*.html") | ForEach-Object { [IO.File]::Delete($_) }

# ---------- One page per word ----------
for ($i = 0; $i -lt $words.Count; $i++) {
  $w = $words[$i]
  $prev = $words[($i - 1 + $words.Count) % $words.Count]
  $next = $words[($i + 1) % $words.Count]
  $word = Enc $w.word
  $page = @"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>What does "$word" mean? | Grandkid Slang</title>
  <meta name="description" content="What does &quot;$word&quot; mean? $(Enc $w.meaning) Learn where it came from and how to use it in a text to your grandkids.">
  <link rel="canonical" href="$site/words/$(Get-Slug $w.word).html">
$head
</head>
<body>
$top
  <main>
    <a class="back-link" href="index.html">&larr; All words</a>

    <article class="card">
      <h2>$word</h2>
      <p class="say-it">Say it: $(Enc $w.sayIt)</p>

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
      <p class="copied" role="status"></p>
    </section>

    <div class="ad-slot">Advertisement</div>

    <nav class="word-nav">
      <a class="big-btn secondary" href="$(Get-Slug $prev.word).html">&larr; $(Enc $prev.word)</a>
      <a class="big-btn secondary" href="$(Get-Slug $next.word).html">$(Enc $next.word) &rarr;</a>
    </nav>
  </main>

$footer
  <script src="../copy.js?v=$cssVersion"></script>
</body>
</html>
"@
  [IO.File]::WriteAllText(([IO.Path]::Combine($outDir, "$(Get-Slug $w.word).html")), $page, $utf8)
}

# ---------- The "All Words" page (alphabetical) ----------
$items = ($words | Sort-Object { $_.word } | ForEach-Object {
  "      <li><a href=""$(Get-Slug $_.word).html""><strong>$(Enc $_.word)</strong></a><span>$(Enc $_.meaning)</span></li>"
}) -join "`n"

$index = @"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>All Slang Words, A to Z | Grandkid Slang</title>
  <meta name="description" content="Every Gen Z slang word on Grandkid Slang, from A to Z, explained in plain English for grandparents.">
  <link rel="canonical" href="$site/words/">
$head
</head>
<body>
$top
  <main class="page">
    <a class="back-link" href="../index.html">&larr; Back to today's word</a>
    <h2>All Words, A to Z</h2>
    <p>Every slang word we've covered so far: $($words.Count) in all. Tap any word to learn what it means, where it came from, and how to use it.</p>
    <ul class="word-list">
$items
    </ul>
  </main>

$footer
</body>
</html>
"@
[IO.File]::WriteAllText(([IO.Path]::Combine($outDir, "index.html")), $index, $utf8)

# ---------- sitemap.xml, so Google can find every page ----------
$today = Get-Date -Format "yyyy-MM-dd"
$urls = @("$site/", "$site/words/", "$site/about.html", "$site/privacy.html") +
        ($words | ForEach-Object { "$site/words/$(Get-Slug $_.word).html" })
$sitemap = "<?xml version=""1.0"" encoding=""UTF-8""?>`n<urlset xmlns=""http://www.sitemaps.org/schemas/sitemap/0.9"">`n" +
  (($urls | ForEach-Object { "  <url><loc>$_</loc><lastmod>$today</lastmod></url>" }) -join "`n") + "`n</urlset>`n"
[IO.File]::WriteAllText(([IO.Path]::Combine($root, "sitemap.xml")), $sitemap, $utf8)

Write-Host "Built $($words.Count) word pages, words/index.html and sitemap.xml"
