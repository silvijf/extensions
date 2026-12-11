var corner = "bottom";
window.addEventListener("message", content => {
    if (content.data?.source == "Magister Other Browser") {
        if (content.data.message.setting == "corner") {
            corner = content.data.message.corner;
        } else if (content.data.message.setting == "enabled" &&
            content.data.message.enabled == true) {
            window.open = url => {
                const a = document.createElement("a");
                a.innerText = url;
                a.href = url;
                a.style.position = "absolute";
                a.style.left = "0";
                if (corner == "top") a.style.top = "0";
                else a.style.bottom = "0";
                a.style.zIndex = "100";
                document.body.appendChild(a);
                setTimeout(() => {
                    a.remove();
                }, 10000)
            }
        }
    }
})
