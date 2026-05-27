const HOME_URL = "https://dewatermark.com";

function buildDeWatermarkUrl(imageUrl) {
  if (!imageUrl) return HOME_URL;
  const url = new URL(HOME_URL);
  url.searchParams.set("source", imageUrl);
  url.searchParams.set("utm_source", "chrome_extension");
  url.searchParams.set("utm_medium", "extension");
  url.searchParams.set("utm_campaign", "dewatermark_entity");
  return url.toString();
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "open-image-in-dewatermark",
    title: "Open image in DeWatermark.com",
    contexts: ["image"]
  });

  chrome.contextMenus.create({
    id: "open-dewatermark-page",
    title: "Open DeWatermark.com",
    contexts: ["page", "selection", "link"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  const targetUrl = info.menuItemId === "open-image-in-dewatermark"
    ? buildDeWatermarkUrl(info.srcUrl)
    : buildDeWatermarkUrl(null);

  chrome.tabs.create({ url: targetUrl });
});

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: buildDeWatermarkUrl(null) });
});
