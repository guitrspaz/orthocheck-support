(() => {
  "use strict";
  // The fragment stays in the browser. Never send an invitation to a resolver,
  // analytics service or web storage. Only Apple handles the actual share.
  const open = document.getElementById("open");
  const help = document.getElementById("help");
  const status = document.getElementById("status");
  let appleLink = "";
  function showInvitation() {
    const match = /^#share=([A-Za-z0-9_-]{1,512})$/.exec(location.hash);
    const valid = Boolean(match && !location.search);
    status.textContent = "";
    help.open = false;
    open.removeAttribute("href");
    appleLink = valid ? "https://www.icloud.com/share/" + match[1] : "";
    if (valid) open.href = "orthocheck://invite/" + match[1];
    document.getElementById("missing").hidden = valid;
    document.getElementById("invite").hidden = !valid;
  }
  showInvitation();
  window.addEventListener("hashchange", showInvitation);

  // Ask to open the app only after a click. Never auto-navigate on load.
  // If Safari returns to this page, show the alternative without a redirect loop.
  const retryKey = "orthocheck-open-attempt";
  try {
    const age = Date.now() - Number(sessionStorage.getItem(retryKey));
    sessionStorage.removeItem(retryKey);
    if (age >= 0 && age < 30000) help.open = true;
  } catch { /* Private browsing can disable session storage. */ }
  open.addEventListener("click", () => {
    try { sessionStorage.setItem(retryKey, String(Date.now())); } catch {}
    help.open = true;
  });
  document.getElementById("copy").addEventListener("click", async () => {
    const url = appleLink;
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      if (url !== appleLink) return;
      status.textContent = "Link copied. Open Orthocheck Field to check it.";
    } catch {
      if (url !== appleLink) return;
      status.textContent = "Copy this link and paste it into Orthocheck Field.";
      const link = document.createElement("input");
      link.readOnly = true;
      link.setAttribute("aria-label", "iCloud invitation link");
      link.value = url;
      status.appendChild(link);
      link.focus();
      link.select();
    }
  });
})();
