const enable = document.getElementById("enable");
const corner = document.getElementById("corner");
const refresh = document.getElementById("refresh");

chrome.storage.local.get("enabled", result => {
    if (result.enabled === false) enable.checked = false;
})

enable.addEventListener("change", () => {
    chrome.storage.local.set({ enabled: enable.checked });
    refresh.style.display = "block";
});

chrome.storage.local.get("corner", result => {
    if (result.corner) {
        corner.value = result.corner;
    }
})

corner.addEventListener("change", () => {
    chrome.storage.local.set({ corner: corner.value});
    refresh.style.display = "block";
})
