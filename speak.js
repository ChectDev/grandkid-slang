// "Hear it" buttons: reads a word or sentence out loud using the phone's built-in voice.
// Any button with a data-speak="..." attribute becomes a read-aloud button.
(function () {
  var canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  document.querySelectorAll("[data-speak]").forEach(function (btn) {
    if (!canSpeak) { btn.hidden = true; return; }
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-speak");
      if (!text) return;
      var voice = new SpeechSynthesisUtterance(text);
      voice.lang = "en-US";
      voice.rate = 0.85; // a little slower than normal, easier to follow
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(voice);
    });
  });
})();
