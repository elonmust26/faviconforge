/* faviconforge — background service worker */
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "faviconforge",
    title: "🔨 Generate favicon (faviconforge)",
    contexts: ["image"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "faviconforge") return;
  const url = encodeURIComponent(info.srcUrl);
  const forge = chrome.runtime.getURL(`forge.html?src=${url}`);
  chrome.tabs.create({ url: forge });
});
