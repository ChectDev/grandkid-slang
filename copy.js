// Copy and Send buttons used across the site.
//   data-copy="..."  copies the text, then shows a confirmation.
//   data-share="..." opens the phone's share menu (Messages, Facebook, email...).
//                    Hidden on devices that can't share.

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(fallbackCopy);
  }
  fallbackCopy();
  return Promise.resolve();

  function fallbackCopy() {
    // Backup method for older phones and browsers
    var box = document.createElement("textarea");
    box.value = text;
    document.body.appendChild(box);
    box.select();
    document.execCommand("copy");
    box.remove();
  }
}

document.querySelectorAll("[data-copy]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    copyText(btn.getAttribute("data-copy")).then(function () {
      var note = btn.parentElement.querySelector(".copied");
      if (note) note.textContent = "✅ Copied! Now open your messages and paste it.";
    });
  });
});

document.querySelectorAll("[data-share]").forEach(function (btn) {
  if (!navigator.share) { btn.hidden = true; return; }
  btn.hidden = false;
  btn.addEventListener("click", function () {
    navigator.share({ text: btn.getAttribute("data-share") }).catch(function () {
      // The person closed the share menu. That's fine.
    });
  });
});
