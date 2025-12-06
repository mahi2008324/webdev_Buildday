// Show small message
    function show(message, isError = false) {
      const status = document.getElementById("status");
      status.style.color = isError ? "#ef4444" : "#10b981"; 
      status.textContent = message;

      setTimeout(() => {
        status.textContent = "";
      }, 1500);
    }

    // Copy text from textarea
    function copyText() {
      const text = document.getElementById("box").value;

      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        show("Clipboard copy not supported", true);
        return;
      }

      navigator.clipboard.writeText(text)
        .then(() => show("✔ Copied to clipboard"))
        .catch(() => show("Copy failed", true));
    }

    // Paste text into textarea (appends below)
    async function pasteText() {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        show("Clipboard paste not supported", true);
        return;
      }

      try {
        const text = await navigator.clipboard.readText();
        const area = document.getElementById("box");
        area.value += (area.value ? "\n" : "") + text; // add new line only if not empty
        show("✔ Pasted from clipboard");
      } catch (err) {
        show("Paste failed", true);
      }
    }