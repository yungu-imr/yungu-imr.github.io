(() => {
  const list = document.querySelector(".publications");
  if (!list) return;

  list.querySelectorAll(".pub-links button").forEach(toggle => {
    const citation = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      citation.hidden = !citation.hidden;
      toggle.setAttribute("aria-expanded", String(!citation.hidden));
    });
    const copy = citation.querySelector("button");
    const code = citation.querySelector("code");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        copy.textContent = "Copied";
      } catch {
        window.getSelection().selectAllChildren(code);
        copy.textContent = "Selected for copying";
      }
      setTimeout(() => { copy.textContent = "Copy BibTeX"; }, 2000);
    });
  });

  const dialog = list.querySelector(".pub-dialog");
  if (!dialog.showModal) return;
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  list.querySelectorAll(".pub-preview").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = dialog.querySelector("img");
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      dialog.querySelector("#pub-caption").textContent = image.alt;
      const source = dialog.querySelector(".pub-source");
      source.href = link.dataset.source;
      source.textContent = link.dataset.credit ? "Source · " + link.dataset.credit : "Source";
      dialog.showModal();
    });
  });
})();
