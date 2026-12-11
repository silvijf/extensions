chrome.storage.local.get("corner", result => {
    const corner = result.corner == undefined ? "bottom" : result.corner;
    window.postMessage({ source: "Magister Other Browser", message: {setting: "corner", corner} });
});

chrome.storage.local.get("enabled", result => {
    const enabled = result.enabled == undefined ? true : result.enabled; 
    window.postMessage({ source: "Magister Other Browser", message: {setting: "enabled", enabled} });
});
