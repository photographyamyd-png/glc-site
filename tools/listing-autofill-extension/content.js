chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type !== "GLC_FILL_PAGE") return;

  chrome.storage.local.get(["listingPayload"], (data) => {
    const payload = data.listingPayload;
    if (!payload || !payload.autofill) {
      sendResponse({ ok: false, error: "No listing data saved. Open the extension popup and load JSON first." });
      return;
    }

    const result = globalThis.GLC_FILL_UTILS.fillFormOnPage(payload.autofill);
    sendResponse({ ok: true, result, platform: payload.platform, id: payload.id });
  });

  return true;
});
