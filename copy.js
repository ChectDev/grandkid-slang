// Makes every "Copy this sentence" button on a word page work.
document.querySelectorAll("[data-copy]").forEach(function (btn) {
  btn.addEventListener("click", async function () {
    const text = btn.getAttribute("data-copy");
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
    btn.parentElement.querySelector(".copied").textContent =
      "✅ Copied! Now open your messages and paste it.";
  });
});
