const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
const infoToggle = document.querySelector("#infoToggle");
const infoDialog = document.querySelector("#infoDialog");
const infoClose = document.querySelector("#infoClose");
const webVersion = document.querySelector("#webVersion");
const webUpdateStatus = document.querySelector("#webUpdateStatus");
const webUpdateButton = document.querySelector("#webUpdateButton");
const webRollbackButton = document.querySelector("#webRollbackButton");
const appDownloadButton = document.querySelector("#appDownloadButton");
const CURRENT_WEB_VERSION = "0.1.1";
const WEBSITE_REPO = "Phoenix7377/Grouplink-website";
const APP_RELEASES_API = "https://api.github.com/repos/Phoenix7377/Grouplink/releases?per_page=2";

function compareVersion(a, b) {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    const difference = (left[i] || 0) - (right[i] || 0);
    if (difference) return difference;
  }
  return 0;
}

if (infoToggle && infoDialog) {
  infoToggle.addEventListener("click", () => {
    infoDialog.showModal();
    refreshWebInfo();
  });
  infoClose?.addEventListener("click", () => infoDialog.close());
  infoDialog.addEventListener("click", (event) => {
    if (event.target === infoDialog) infoDialog.close();
  });
}

async function refreshWebInfo() {
  webVersion.textContent = "Version " + CURRENT_WEB_VERSION;
  webUpdateStatus.textContent = "Checking…";
  webUpdateButton.disabled = true;
  webRollbackButton.hidden = true;
  appDownloadButton.hidden = true;
  try {
    const requests = await Promise.all([
      fetch("./version.json", { cache: "no-store" }),
      fetch(APP_RELEASES_API, { headers: { Accept: "application/vnd.github+json" } }),
      fetch("https://api.github.com/repos/" + WEBSITE_REPO + "/commits?path=index.html&per_page=2", { headers: { Accept: "application/vnd.github+json" } })
    ]);
    if (!requests[0].ok) throw new Error("Site version unavailable");
    const site = await requests[0].json();
    const latestWebVersion = String(site.version || CURRENT_WEB_VERSION);
    const updateNeeded = compareVersion(latestWebVersion, CURRENT_WEB_VERSION) > 0;
    webUpdateStatus.textContent = updateNeeded ? "Update available · " + latestWebVersion : "You are up to date";
    webUpdateButton.disabled = !updateNeeded;
    webUpdateButton.classList.toggle("is-update", updateNeeded);
    if (requests[2].ok) {
      const commits = await requests[2].json();
      if (commits[1]?.sha) {
        webRollbackButton.href = "https://cdn.jsdelivr.net/gh/" + WEBSITE_REPO + "@" + commits[1].sha + "/index.html";
        webRollbackButton.hidden = false;
      }
    }
    if (requests[1].ok) {
      const releases = await requests[1].json();
      const latest = releases.find((release) => !release.draft && !release.prerelease);
      const apk = latest?.assets?.find((asset) => asset.name === "grouplink-android.apk");
      if (apk?.browser_download_url) {
        appDownloadButton.href = apk.browser_download_url;
        appDownloadButton.hidden = false;
      }
    }
  } catch {
    webUpdateStatus.textContent = "Could not check right now";
  }
}

webUpdateButton?.addEventListener("click", () => {
  const url = new URL(window.location.href);
  url.searchParams.set("refresh", String(Date.now()));
  window.location.replace(url.toString());
});