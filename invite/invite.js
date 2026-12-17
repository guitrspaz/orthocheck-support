(() => {
  "use strict";
  // The fragment stays in the browser. Never send an invitation to a resolver,
  // analytics service or web storage. Only Apple handles the actual share.
  const open = document.getElementById("open");
  const help = document.getElementById("help");
  const status = document.getElementById("status");
  function showInvitation() {
    const match = /^#share=([A-Za-z0-9_-]{1,512})$/.exec(location.hash);
    const valid = Boolean(match && !location.search);
    status.textContent = "";
    help.open = false;
    open.removeAttribute("href");
    if (valid) open.href = "https://www.icloud.com/share/" + match[1];
    document.getElementById("missing").hidden = valid;
    document.getElementById("invite").hidden = !valid;
  }
  showInvitation();
  window.addEventListener("hashchange", showInvitation);

  // Use a real, user-initiated cross-domain link. Never auto-navigate on load.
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
    const url = open.getAttribute("href");
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = "Link copied. Open Orthocheck Field to check it.";
    } catch {
      status.textContent = "Press and hold or right-click the Open in Orthocheck button, then choose Copy Link.";
    }
  });
})();
