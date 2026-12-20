const form = document.getElementById("search-form");
const input = document.getElementById("search-input");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (query) {
        chrome.search.query({
            text: query,
            disposition: "CURRENT_TAB"
        });
    }
});
const clockFormat =  document.getElementById("clock-format");
clockFormat.value = localStorage.getItem("clockFormat") ?? "24";
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: clockFormat.value === "12"
    });

    const date = now.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long"

    });

    document.getElementById("clock").textContent = time;
    document.getElementById("date").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);
clockFormat.addEventListener("change", () => {
    localStorage.setItem("clockFormat", clockFormat.value);
    updateClock();
});

window.addEventListener("storage", (e) => {
    if (e.key === "clockFormat") {
        clockFormat.value = e.newValue ?? "24";
        updateClock();
    }
});

const dialog = document.getElementById("shortcut-dialog");

const addButton = document.getElementById("add-shortcut");

const cancelButton = document.getElementById("cancel-shortcut");

addButton.addEventListener("click", () => {
    dialog.showModal();
});

cancelButton.addEventListener("click", () => {
    dialog.close();
});

const shortcutForm = document.getElementById("shortcut-form");

const shortcutName = document.getElementById("shortcut-name");

const shortcutUrl = document.getElementById("shortcut-url");
const shortcutsList = document.getElementById("shortcuts-list");

let shortcuts =JSON.parse(
    localStorage.getItem("shortcuts") || "[]"
);

function saveShortcuts() {
    localStorage.setItem(
        "shortcuts",
        JSON.stringify(shortcuts)
    );
}

function renderShortcuts() {
    shortcutsList.replaceChildren();
    
    shortcuts.forEach((shortcut, index) => {
    const link = document.createElement("a");

    link.href = shortcut.url;
    link.className = "shortcut";
    link.title = shortcut.name;

    const icon = document.createElement("img");

    const faviconUrl = new URL(
        chrome.runtime.getURL("/_favicon/")
    );

    faviconUrl.searchParams.set("pageUrl", shortcut.url);
    faviconUrl.searchParams.set("size", "64");

    icon.src = faviconUrl.href;
    icon.alt = shortcut.name;

    link.appendChild(icon);
    link.draggable = true;
    icon.draggable = false;

    link.ondragstart = (e) => {
        e.dataTransfer.setData("text/plain",index);
        link.classList.add("dragging");
    };

    link.ondragend = () => {
        link.classList.remove("dragging");
    };

    link.ondragover = (e) => {
        e.preventDefault();
        link.classList.add("drag-over");
    };

    link.ondragleave = () => {
        link.classList.remove("drag-over");
    };
    
    link.ondrop = (e) => {
        e.preventDefault();
        link.classList.remove("drag-over");
    
    const from = Number(e.dataTransfer.getData("text/plain"));

    if (from === index || !Number.isInteger(from)) return;

    const [item] = shortcuts.splice(from, 1);
    shortcuts.splice(index, 0, item);

    saveShortcuts();
    renderShortcuts();
    };


    link.oncontextmenu = (e) =>{
        e.preventDefault();

        if (confirm("Remove shortcut?")) {
            shortcuts.splice(index, 1);
            saveShortcuts();
            renderShortcuts();
        }
    }; 

    shortcutsList.appendChild(link);
    });
}

renderShortcuts();
window.addEventListener("storage", (e) =>{
    if (e.key == "shortcuts") {
        shortcuts = JSON.parse(e.newValue || "[]");
        renderShortcuts();
    }
});

shortcutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = shortcutName.value.trim();
    const url = shortcutUrl.value.trim();

    if(!name || !url) return;

    const parsedUrl = new URL(url);

    if(!["http:", "https:"].includes(parsedUrl.protocol)) {
        alert("Enter a valid website URL");
        return;
}

if (shortcuts.some(s => s.url === parsedUrl.href)) {
    alert("Shortcut already exists");
    return;
}
shortcuts.push({
    name: name,
    url: parsedUrl.href
});

saveShortcuts();
renderShortcuts();

shortcutForm.reset();
dialog.close();

});

document.addEventListener("keydown", (e) => {
    if (e.key === "/" &&
    !dialog.open &&
    !settings.open &&
    !form.hidden &&
    document.activeElement !== input) {    

    e.preventDefault();
    input.focus();
 }
});

const settings = document.getElementById("settings-dialog");

document.getElementById("settings-button").onclick = () => {
    settings.showModal();
};
document.getElementById("close-settings").onclick =() => {
    settings.close();
};

const wallpaperInput = document.getElementById("wallpaper-input");

wallpaperInput.addEventListener("change", () => {
    const file =wallpaperInput.files[0];

    if (!file) return;

    const reader = new FileReader ();

    reader.onload = () => {
          document.body.style.setProperty("--wallpaper", `url("${reader.result}")`);
   
            try{
                localStorage.setItem("wallpaper", reader.result);
            } catch {
                alert("wallpaper too large too save");
            }
          };

 reader.readAsDataURL(file);
});

const savedWallpaper = localStorage.getItem("wallpaper");

if (savedWallpaper) {
    document.body.style.setProperty("--wallpaper", `url("${savedWallpaper}")`);
    
}

document.getElementById("reset-wallpaper").onclick = () => {
    localStorage.removeItem("wallpaper");
    document.body.style.removeProperty("--wallpaper");

    wallpaperInput.value = "";
};

const dimToggle = document.getElementById("dim-wallpaper");

function applyDimming(enabled) {
    dimToggle.checked = enabled;
    document.body.classList.toggle("dimmed", enabled);
}

applyDimming(localStorage.getItem("dimWallpaper") == "true");

dimToggle.addEventListener("change", () => {
    localStorage.setItem("dimWallpaper", dimToggle.checked);
    applyDimming(dimToggle.checked);
});

window.addEventListener("storage", (e) =>  {
    if (e.key === "dimWallpaper") {
        applyDimming(e.newValue === "true");
    }
});

window.addEventListener("storage", (e) => {
    if (e.key !== "wallpaper") return;

    if (e.newValue) {
        document.body.style.setProperty(
            "--wallpaper", `url("${e.newValue}")`
        );
    } else {
        document.body.style.removeProperty("--wallpaper");
    }
});

const dimIntensity = document.getElementById("dim-intensity");

function applyDimIntensity(value) {
    dimIntensity.value = value;

    document.body.style.setProperty(
        "--dim-intensity",
        value / 100
    );
}

applyDimIntensity(
    localStorage.getItem("dimIntensity") ?? 30

);
 
dimIntensity.addEventListener("input", () => {
    applyDimIntensity(dimIntensity.value);

    localStorage.setItem(
        "dimIntensity",
        dimIntensity.value
    );
});

window.addEventListener("storage", (e) => {
    if (e.key === "dimIntensity") {
        applyDimIntensity(e.newValue ?? 30);
    }
});

const appearance = document.getElementById("appearance");

function applyAppearance(mode) {
    appearance.value = mode;
    document.body.classList.toggle("plain", mode === "plain");
}

applyAppearance(localStorage.getItem("appearance") || "glass");

appearance.addEventListener("change", () => {
    applyAppearance(appearance.value);
    localStorage.setItem("appearance", appearance.value);
});

window.addEventListener("storage", (e) => {
    if (e.key === "appearance") {
        applyAppearance(e.newValue || "glass");
    }
});

const glassBlur = document.getElementById("glass-blur");
const glassOpacity = document.getElementById("glass-opacity");

function applyGlass() {
    document.body.style.setProperty(
        "--glass-blur", glassBlur.value +"px"
    );
    document.body.style.setProperty(
        "--glass-opacity", glassOpacity.value / 100
    );
}

glassBlur.value = localStorage.getItem("glassBlur") ?? 12;
glassOpacity.value = localStorage.getItem("glassOpacity") ?? 25;

applyGlass();

glassBlur.addEventListener("input", () => {
    localStorage.setItem("glassBlur", glassBlur.value);
    applyGlass();
});

glassOpacity.addEventListener("input", () => {
    localStorage.setItem("glassOpacity", glassOpacity.value);
    applyGlass();
});

window.addEventListener("storage", (e) => {
   if (e.key === "glassBlur") {
    glassBlur.value = e.newValue ?? 12;
    applyGlass();
   }

   if (e.key === "glassOpacity") {
    glassOpacity.value = e.newValue ?? 25;
    applyGlass();
   }
});

const clockSize = document.getElementById("clock-size");

function applyClockSize(value) {
    clockSize.value = value;
    document.body.style.setProperty(
        "--clock-size", value + "px"
    );
}

applyClockSize(localStorage.getItem("clockSize") ?? 64);

clockSize.addEventListener("input", () => {
    applyClockSize(clockSize.value);
    localStorage.setItem("clockSize", clockSize.value);
});

window.addEventListener("storage", (e) => {
    if (e.key === "clockSize") {
        applyClockSize(e.newValue ?? 64);
    }
});

const showClock = document.getElementById("show-clock");
const showDate = document.getElementById("show-date");

function applyVisibility() {
    document.getElementById("clock").hidden = !showClock.checked;
    document.getElementById("date").hidden = !showDate.checked;
    localStorage.setItem("showClock", showClock.checked);
    localStorage.setItem("showDate", showDate.checked);
}

showClock.addEventListener("change", applyVisibility);
showDate.addEventListener("change", applyVisibility);

showClock.checked = localStorage.getItem("showClock") !== "false";
showDate.checked = localStorage.getItem("showDate") !== "false";

applyVisibility();

window.addEventListener("storage", (e) => {
    if (e.key === "showClock" || e.key === "showDate") {
        showClock.checked = localStorage.getItem("showClock") !== "false";
        showDate.checked = localStorage.getItem("showDate") !== "false";
     applyVisibility();
    }
});

const showSearch = document.getElementById("show-search");
const showShortcuts = document.getElementById("show-shortcuts");
const shortcutsWidget = document.getElementById("shortcuts-widget");

function applyWidgetVisibility() {
    form.hidden = !showSearch.checked;
    shortcutsWidget.hidden = !showShortcuts.checked;
}

showSearch.checked = localStorage.getItem("showSearch") !=="false";
showShortcuts.checked = localStorage.getItem("showShortcuts") !=="false";

applyWidgetVisibility();

showSearch.addEventListener("change", () => {
    localStorage.setItem("showSearch", showSearch.checked);
    applyWidgetVisibility();
});

showShortcuts.addEventListener("change", () => {
    localStorage.setItem("showShortcuts", showShortcuts.checked);
    applyWidgetVisibility();
});

window.addEventListener("storage", (e) => {
    if (e.key === "showSearch") {
        showSearch.checked = e.newValue !== "false";
        applyWidgetVisibility();
    }

    if (e.key === "showShortcuts") {
        showShortcuts.checked = e.newValue !== "false";
        applyWidgetVisibility();
    }
});

