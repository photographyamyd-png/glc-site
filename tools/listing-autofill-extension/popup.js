const statusEl = document.getElementById("status");
const jsonEl = document.getElementById("json");
const fileEl = document.getElementById("file");
const messageEl = document.getElementById("message");

function showMessage(text, isError) {
  messageEl.textContent = text;
  messageEl.className = isError ? "err" : "ok";
}

function updateStatus(payload) {
  if (!payload) {
    statusEl.textContent = "No listing loaded.";
    return;
  }
  statusEl.innerHTML = `<strong>${payload.platform}</strong><br/>ID: ${payload.id}<br/>Tier ${payload.tier} · ${payload.automationTier}`;
}

chrome.storage.local.get(["listingPayload"], (data) => {
  if (data.listingPayload) {
    updateStatus(data.listingPayload);
    jsonEl.value = JSON.stringify(data.listingPayload, null, 2);
  }
});

document.getElementById("save").addEventListener("click", () => {
  try {
    const payload = JSON.parse(jsonEl.value);
    if (!payload.autofill) {
      throw new Error("JSON must include autofill object (run npm run seo:next-listing -- --write)");
    }
    chrome.storage.local.set({ listingPayload: payload }, () => {
      updateStatus(payload);
      showMessage("Listing data saved.");
    });
  } catch (err) {
    showMessage(err.message || "Invalid JSON", true);
  }
});

fileEl.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    jsonEl.value = reader.result;
    showMessage(`Loaded ${file.name}`);
  };
  reader.readAsText(file);
});

document.getElementById("fill").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    showMessage("No active tab.", true);
    return;
  }

  chrome.tabs.sendMessage(tab.id, { type: "GLC_FILL_PAGE" }, (response) => {
    if (chrome.runtime.lastError) {
      showMessage("Could not reach page. Refresh the directory site and try again.", true);
      return;
    }
    if (!response?.ok) {
      showMessage(response?.error || "Fill failed.", true);
      return;
    }
    showMessage(`Filled ${response.result.filled} field(s) on ${response.platform}. Review and submit manually.`);
  });
});
