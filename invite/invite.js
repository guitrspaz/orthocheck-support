(() => {
  "use strict";
  // The fragment stays in the browser. Never send an invitation to a resolver,
  // analytics service or web storage. Only Apple handles the actual share.
  const open = document.getElementById("open");
  const help = document.getElementById("help");
  const status = document.getElementById("status");
  const singleStatus = document.getElementById("singleStatus");
  let copyLink = "";
  function showInvitation() {
    const match = /^#share=([A-Za-z0-9_-]{1,512})$/.exec(location.hash);
    const valid = Boolean(match && !location.search);
    const single = !location.search && /^#share=once\.[A-Za-z0-9_-]{1,2731}$/.test(location.hash);
    status.textContent = "";
    singleStatus.textContent = "";
    help.open = false;
    open.removeAttribute("href");
    copyLink = valid ? "https://www.icloud.com/share/" + match[1] : "";
    // Keep the complete one-time link on HTTPS. Never put it into the custom scheme.
    if (single) copyLink = "https://guitrspaz.github.io/orthocheck-support/invite/" + location.hash;
    if (valid) open.href = "orthocheck://invite/" + match[1];
    document.getElementById("single").hidden = !single;
    document.getElementById("missing").hidden = valid || single;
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
  async function copyInvitation(target) {
    const url = copyLink;
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      if (url !== copyLink) return;
      target.textContent = "Link copied. Open Orthocheck Field to check it.";
    } catch {
      if (url !== copyLink) return;
      target.textContent = "Copy this link and paste it into Orthocheck Field.";
      const link = document.createElement("input");
      link.readOnly = true;
      link.setAttribute("aria-label", "iCloud invitation link");
      link.value = url;
      target.appendChild(link);
      link.focus();
      link.select();
    }
  }
  document.getElementById("copy").addEventListener("click", () => copyInvitation(status));
  document.getElementById("copySingle").addEventListener("click", () => copyInvitation(singleStatus));
})();
