//basic searche and open website!what am i getting myself into
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");

form.addEventListener("submit", (event) => {
    event.preventDefault();
   
    const query = input.value.trim();

    if (!query) return;

    let address = query;

    if (isNaN(query) && !query.includes("://")) {
        address="https://" + query;
    }

    const url = URL.parse(address);

  if (url) {
    const hasDomain = query.includes(".") && url.hostname.includes(".");
    const isWebsite = url.protocol === "http:" || url.protocol === "https:";
    const hasLogin = url.username !== "" || url.password !== "";

    if (hasDomain && isWebsite && !hasLogin) {
        window.location.href = url.href;
        return;
    }
  } 
   

chrome.search.query({
    text: query,
    disposition: "CURRENT_TAB"
 });
});
// Glock and date
const clockFormat =  document.getElementById("clock-format");
clockFormat.value = localStorage.getItem("clockFormat") ?? "24";
const showSeconds = document.getElementById("show-seconds");
showSeconds.checked = localStorage.getItem("showSeconds") === "true";
const dateFormat = document.getElementById("date-format");
dateFormat.value = localStorage.getItem("dateFormat") ?? "short";
const clock = document.getElementById("clock");
const dateText = document.getElementById("date");

function updateClock() {
    const now = new Date();

    let time = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: showSeconds.checked ? "2-digit": undefined,
        hour12: clockFormat.value !== "24"
    });

    if (clockFormat.value === "12-no-period") {
        time= time.split(/\s/)[0];
    }

    let date;

    if (dateFormat.value === "numeric") {
        date = now.toLocaleDateString("en-GB");
    } else {
    let style = "long";

    if (dateFormat.value === "short") {
        style = "short";
    }

        date = now.toLocaleDateString("en-GB", {
            weekday: style,
            day: "numeric",
            month: style
        });
    }
    if (clock.textContent !== time) clock.textContent = time;
    if (dateText.textContent !== date) dateText.textContent = date;

}

updateClock();
let clockTimer = setInterval(updateClock, 1000);
// pause Glock when tabs hidden?
document.addEventListener("visibilitychange", () => {
    clearInterval(clockTimer);

    if (!document.hidden) {
        updateClock();
        clockTimer = setInterval(updateClock, 1000); 
    }
});

clockFormat.addEventListener("change", () => {
    
    localStorage.setItem("clockFormat", clockFormat.value);
    updateClock();
});

showSeconds.addEventListener("change", () => {
        localStorage.setItem("showSeconds", showSeconds.checked);
        updateClock();
    }); 
dateFormat.addEventListener("change", () => {
    localStorage.setItem("dateFormat", dateFormat.value);
    updateClock();
});
// Glock and date vibe and fancy bs
const clockFont = document.getElementById("clock-font");


clockFont.value = localStorage.getItem("clockFont") ?? "Arial, sans-serif";
clock.style.fontFamily = clockFont.value;

clockFont.addEventListener("change", () => {
     clock.style.fontFamily = clockFont.value;
     localStorage.setItem("clockFont", clockFont.value); 
});

const clockWeight = document.getElementById("clock-weight");

function applyClockWeight(value) {
    clockWeight.value = value;
    clock.style.fontWeight = value;
    document.getElementById("weight-value").textContent = value;
}

applyClockWeight(localStorage.getItem("clockWeight") ?? 300);

clockWeight.addEventListener("input", () => {
    applyClockWeight(clockWeight.value);
    localStorage.setItem("clockWeight", clockWeight.value);
});

const clockSize = document.getElementById("clock-size");

function applyClockSize(value) {
    clockSize.value = value;
    document.getElementById("clock-value").textContent = clockSize.value + "px";
    document.body.style.setProperty(
        "--clock-size", value + "px"
    );
}

applyClockSize(localStorage.getItem("clockSize") ?? 64);

clockSize.addEventListener("input", () => {
    applyClockSize(clockSize.value);
    localStorage.setItem("clockSize", clockSize.value);
});

const dateSize = document.getElementById("date-size");
const dateFont = document.getElementById("date-font");

function applyDateStyle() {
    dateText.style.fontSize = dateSize.value + "px";
    dateText.style.fontFamily = dateFont.value;
    document.getElementById("date-size-value").textContent = dateSize.value + "px";

}

dateSize.value = localStorage.getItem("date-size") ?? 18;
dateFont.value = localStorage.getItem("date-font") ?? "Arial, sans-serif";

applyDateStyle();

for (const setting of [dateSize, dateFont]) {
    setting.addEventListener("input", () => {
        localStorage.setItem(setting.id, setting.value);
        applyDateStyle();
    });
}

// sync cloc settings accros tabsss
window.addEventListener("storage", (e) => {
    if (e.key === "clockFormat") {
        clockFormat.value = e.newValue ?? "24";
        updateClock();
    }
if (e.key === "showSeconds") {
    showSeconds.checked = e.newValue === "true";
    updateClock();
}
if (e.key === "dateFormat") {
    dateFormat.value = e.newValue ?? "short";
    updateClock();
}

 if (e.key === "clockFont") {
    clockFont.value = e.newValue ?? "Arial, sans-serif";
    clock.style.fontFamily = clockFont.value;
 }

 if (e.key === "clockWeight") {
    applyClockWeight(e.newValue ?? 300);
 }

     if (e.key === "clockSize") {
        applyClockSize(e.newValue ?? 64);
    }
 if (e.key === "date-size") {
    dateSize.value = e.newValue ?? 18;
    applyDateStyle();
 }

 if(e.key === "date-font") {
    dateFont.value = e.newValue ?? "Arial, sans-serif";
    applyDateStyle();
 }

});
// website shrtcuts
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
const openNewTab = document.getElementById("open-new-tab");

openNewTab.checked = localStorage.getItem("openNewTab") === "true";

const showNames = document.getElementById("show-names");

showNames.checked = localStorage.getItem("showNames") === "true";   
// use of backup if sav dats invalid

function readJSON (value, fallback) {
    try {
        return JSON.parse(value) ?? fallback;
    } catch {
        return fallback;
    }
}

function readShortcuts(value) {
    const items = readJSON(value, []);
    return Array.isArray(items) ? items : [];
}

let shortcuts = readShortcuts(localStorage.getItem("shortcuts"));

function saveShortcuts() {
    localStorage.setItem(
        "shortcuts",
        JSON.stringify(shortcuts)
    );
}

function moveShortcut(from, to) {
    if (!Number.isInteger(from)) return;
    if (from < 0 || from >= shortcuts.length) return;
    if (to < 0 || to >= shortcuts.length) return;
    if (from === to) return;

    const item = shortcuts[from];
    shortcuts.splice(from, 1);
    shortcuts.splice(to, 0, item);

    saveShortcuts();
    renderShortcuts();

    shortcutsList.children[to].focus();
}

function removeShortcut(index) {
    if (!confirm("Remove shortcut")) return;

    shortcuts.splice(index, 1);

    saveShortcuts();
    renderShortcuts();

    const next = shortcutsList.children[index] || shortcutsList.lastElementChild;

    if (next) {
        next.focus();
    } else {
        addButton.focus();
    }
}

// Display rearange shrtcuts
function renderShortcuts() {
    shortcutsList.replaceChildren();
    
    shortcuts.forEach((shortcut, index) => {
    const link = document.createElement("a");

    link.href = shortcut.url;
    link.className = "shortcut";
    link.title = shortcut.name + " | Shift + Left/Right to move | Delete to remove";
    if (openNewTab.checked) {
        link.target = "_blank";
        link.rel = "noopener";
    }

    const icon = document.createElement("img");

    const faviconUrl = new URL(
        chrome.runtime.getURL("/_favicon/")
    );

    faviconUrl.searchParams.set("pageUrl", shortcut.url);
    faviconUrl.searchParams.set("size", "64");

    icon.src = faviconUrl.href;
    icon.alt = shortcut.name;

    link.appendChild(icon);
    if (showNames.checked) {
        const label = document.createElement("span");
        label.textContent = shortcut.name;
        link.appendChild(label);
    }
    link.draggable = true;
    icon.draggable = false;

    link.ondragstart = (e) => {
        e.dataTransfer.setData("application/x-mao-shortcut",index);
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
    
    const data = e.dataTransfer.getData("application/x-mao-shortcut");

    if(!data) return;
    const from = Number(data);
    moveShortcut(from, index);
};


    link.oncontextmenu = (e) =>{
        e.preventDefault();

       removeShortcut(index);
    }; 

    shortcutsList.appendChild(link);
    link.onkeydown = (e) => {
        if (editing || e.altKey || e.ctrlKey || e.metaKey) return;

        if (e.key === "Delete" && !e.repeat) {
            e.preventDefault();
            removeShortcut(index);
        }

        if (e.shiftKey && e.key === "ArrowLeft") {
            e.preventDefault();
            moveShortcut(index, index - 1);
        }

        if (e.shiftKey && e.key === "ArrowRight") {
            e.preventDefault();
            moveShortcut(index, index + 1);
        }
    }
    });
}

renderShortcuts();
window.addEventListener("storage", (e) =>{
    if (e.key === "shortcuts") {
        shortcuts = readShortcuts(e.newValue);
        renderShortcuts();
    }
    if (e.key === "openNewTab") {
    openNewTab.checked = e.newValue ==="true";
    renderShortcuts();
}
if (e.key === "showNames") {
    showNames.checked = e.newValue === "true";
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

for (const shortcut of shortcuts) {
    if (shortcut.url === parsedUrl.href) {
        alert("dumbo u have that shortcut already");
        return;
    }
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
// keyboard shrtcut for keyboard warriors
document.addEventListener("keydown", (e) => {
    if(editing) {
        if (e.key === "Escape") {
            finishEditing();
        }
        return;
    }

if (e.key !== "/")  return;
if (dialog.open || settings.open) return;
if (form.hidden || document.activeElement === input) return;

e.preventDefault();
input.focus();
});
// made settings menu into tab earlier was shity
const settings = document.getElementById("settings-dialog");

document.getElementById("settings-button").onclick = () => {
    settings.showModal();
};
document.getElementById("close-settings").onclick =() => {
    settings.close();
}

const tabs = document.querySelectorAll("#settings-tabs button");
const sections = document.querySelectorAll(".settings-section");

function changeTab(name) {
    for (const tab of tabs) {
        tab.classList.toggle("active", tab.dataset.tab === name);
    }

    for (const section of sections) {
        section.hidden = section.dataset.section !== name;
    }

    settings.scrollTop = 0;
} 

for (const tab of tabs) {
    tab.addEventListener("click", () => {
        changeTab(tab.dataset.tab);
    });
}

// heck yea wallpapers
const wallpaperInput = document.getElementById("wallpaper-input");
const wallpaperGallery = document.getElementById("wallpaper-gallery");
const defaultWallpapers = [
    "assets/wallpaper.webp",
    "assets/wallpaper2.webp",
    "assets/wallpaper3.webp"
];
// Each wallpaer has its own settings
function wallpaperKey() {
    const selected = localStorage.getItem("selectedWallpaper") ?? defaultWallpapers[0];

    return "wallpaperSettings:" + selected;
}
// store ur custom wallpaers upploaded in indexdb
let db;
const request = indexedDB.open("Mao", 1);

request.onupgradeneeded = () => {
    db = request.result;
    db.createObjectStore("wallpapers", { autoIncrement: true });
};

request.onsuccess = () => {
    db = request.result;
    loadWallpaper();
};

wallpaperInput.addEventListener("change", () => {
    const file =wallpaperInput.files[0];

    if (!file) return;

if (file.size > 12000000) {
    alert("Whachu tryna put here an Apache helicopter or smth? Keep it under 12 MB, big Brain")
    wallpaperInput.value = "";
    return;
}

if (db) {
    const transaction = db.transaction("wallpapers", "readwrite");
    const store = transaction.objectStore("wallpapers");
    
    const saved = store.add(file);

    transaction.oncomplete = () => {
        localStorage.removeItem("wallpaper");
        localStorage.setItem("selectedWallpaper", saved.result);
        loadWallpaper();
    };
}
 
  
});
let wallpaperUrl;

function applyWallpaper(file) {
    if (wallpaperUrl) {
        URL.revokeObjectURL(wallpaperUrl);
    }
    
    wallpaperUrl = URL.createObjectURL(file);
    document.body.style.setProperty("--wallpaper", `url("${wallpaperUrl}")`);
} 
// load wallpapers nd build gallery
    const wallpaperOptions = new Map();

    function setupWallpaperButton(button, key, file) {
        wallpaperOptions.set(key, {button, file});

        button.onclick = function () {
        if (button.classList.contains("selected")) return;
        localStorage.removeItem("wallpaper");
        localStorage.setItem("selectedWallpaper", key);
        showWallpaper(key);    

};
    }

    function showWallpaper(key) {
        const option = wallpaperOptions.get(key);
        if (!option) return;

        const previous = wallpaperGallery.querySelector(".selected");
        if (previous) previous.classList.remove("selected");
        option.button.classList.add("selected");
        if (option.file) {
            applyWallpaper(option.file);
        } else {
            if (wallpaperUrl) {
                URL.revokeObjectURL(wallpaperUrl);
                wallpaperUrl = null;
            }
            document.body.style.setProperty("--wallpaper", 'url("' + key + '")');
        } 

        loadWallpaperSettings();
    }
 
    function loadWallpaper() {
    if (!db) return;
    const transaction = db.transaction("wallpapers");
    const store = transaction.objectStore("wallpapers");
    const keys =store.getAllKeys();
    const images = store.getAll();

    images.onsuccess = () => {
wallpaperGallery.replaceChildren();
wallpaperOptions.clear();

let selected = localStorage.getItem("selectedWallpaper");

if (!selected && !localStorage.getItem("wallpaper")) {
    selected = defaultWallpapers[0];
}

defaultWallpapers.forEach((wallpaper, index) => {
    const button = document.createElement("button");
    const img = document.createElement("img");

    img.src = wallpaper;
    img.alt = "Wallpaper " + (index + 1);
    
    setupWallpaperButton(button, wallpaper);

       button.appendChild(img);
    wallpaperGallery.appendChild(button);
});


for (let i = 0; i < images.result.length; i++ ) {
    const file = images.result[i];
    const wallpaperID = keys.result[i];
    const button = document.createElement("button");
    const img = document.createElement("img");
    setupWallpaperButton(button, String(wallpaperID), file);
    img.src = URL.createObjectURL(file);
    img.alt = file.name;

    img.onload = () => {
        URL.revokeObjectURL(img.src);
    };

    img.onerror = img.onload;


 button.oncontextmenu = (e) => {
    e.preventDefault();
  
    if (confirm("Delete wallpaper?")) {
        const transaction = db.transaction("wallpapers", "readwrite");
        const store = transaction.objectStore("wallpapers");

        store.delete(wallpaperID);

       transaction.oncomplete = () => {
            localStorage.removeItem("wallpaperSettings:" + wallpaperID);
            const selectedWallpaper = Number(localStorage.getItem("selectedWallpaper"));

            if (wallpaperID === selectedWallpaper) {
                localStorage.removeItem( "selectedWallpaper");
            } else {
                localStorage.setItem("deletedWallpaper", wallpaperID);
            }
          loadWallpaper();  
        };
    }
 };
    button.appendChild(img);
    wallpaperGallery.appendChild(button);
}

if (selected) {
    showWallpaper(selected);
} else {
    loadWallpaperSettings();
}
document.body.classList.add("wallpaper-ready");
    };
}

const savedWallpaper = localStorage.getItem("wallpaper");

if (savedWallpaper) {
    document.body.style.setProperty("--wallpaper", `url("${savedWallpaper}")`);
    
}
// wallpaer adjustments!
const wallpaperSliders = document.querySelectorAll(
    'input[type="range"][id^="wallpaper-"]'
);

function applyWallpaperSlider(slider) {
    let unit= "%";

    if (slider.id === "wallpaper-blur") {
        unit = "px";
    }

    const value = slider.value + unit;

    document.getElementById(slider.id + "-value").textContent = value;
    document.body.style.setProperty("--" + slider.id, value);
}

function saveWallpaperSettings() {
    const values = {
        dimWallpaper: dimToggle.checked,
        dimIntensity: dimIntensity.value
    };

    for (const slider of wallpaperSliders) {
        values[slider.id] = slider.value;
    }

    localStorage.setItem(wallpaperKey(), JSON.stringify(values));
}

function loadWallpaperSettings() {
  const values = readJSON(localStorage.getItem(wallpaperKey()), {});
   
    applyDimming(values.dimWallpaper ?? false);
    applyDimIntensity(values.dimIntensity ?? dimIntensity.defaultValue);

    for (const slider of wallpaperSliders) {
        slider.value = values[slider.id] ?? slider.defaultValue;
        applyWallpaperSlider(slider);
    }
}

for (const slider of wallpaperSliders) {
   
    slider.addEventListener("input", () => {
       saveWallpaperSettings();
        applyWallpaperSlider(slider);
    });
}

document.getElementById("reset-wallpaper").onclick = () => {
    localStorage.removeItem(wallpaperKey());
    localStorage.removeItem("wallpaper");
    localStorage.removeItem("selectedWallpaper");
    wallpaperInput.value = "";
    loadWallpaper();
};
// wallpaper dimming ts is such a cool ft
const dimToggle = document.getElementById("dim-wallpaper");

function applyDimming(enabled) {
    dimToggle.checked = enabled;
    document.body.classList.toggle("dimmed", enabled);
}


dimToggle.addEventListener("change", () => {
    saveWallpaperSettings();
    applyDimming(dimToggle.checked);
});

window.addEventListener("storage", (e) =>  {
   if (e.key === wallpaperKey()) {
    loadWallpaperSettings();
   }

    if (e.key === "selectedWallpaper") {
        if (wallpaperOptions.has(e.newValue)) {
            showWallpaper(e.newValue);
        } else {
            loadWallpaper();
        }
    }

if (e.key === "deletedWallpaper") {
    loadWallpaper();
}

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
    document.getElementById("dim-value").textContent = dimIntensity.value + "%";

    document.body.style.setProperty(
        "--dim-intensity",
        value / 100
    );
}
// old wallpaer settings to new format
if (!localStorage.getItem("wallpaperSettingsMigrated")) {
    if (!localStorage.getItem(wallpaperKey())) {
        dimToggle.checked = localStorage.getItem("dimWallpaper") === "true";
        dimIntensity.value = localStorage.getItem("dimIntensity") ?? 30;
        for (const slider of wallpaperSliders) {
            slider.value = localStorage.getItem(slider.id) ?? slider.defaultValue;
        }
        saveWallpaperSettings();
    }
    localStorage.setItem("wallpaperSettingsMigrated", "true");
}

dimIntensity.addEventListener("input", () => {
    applyDimIntensity(dimIntensity.value);
    saveWallpaperSettings();
});

// more shit and GLASS EFFECT!!!!!!!!!!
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


const glassBlur = document.getElementById("glass-blur");
const glassOpacity = document.getElementById("glass-opacity");

function applyGlass() {
    document.getElementById("blur-value").textContent = glassBlur.value + "px";
    document.getElementById("opacity-value").textContent = glassOpacity.value + "%";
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
    if  (e.key === "appearance") {
        applyAppearance(e.newValue || "glass");
    }

   if (e.key === "glassBlur") {
    glassBlur.value = e.newValue ?? 12;
    applyGlass();
   }

   if (e.key === "glassOpacity") {
    glassOpacity.value = e.newValue ?? 25;
    applyGlass();
   }
});

// Widget visibilty
const showClock = document.getElementById("show-clock");
const showDate = document.getElementById("show-date");

function applyVisibility() {
    clock.hidden = !showClock.checked;
    dateText.hidden = !showDate.checked;
}

const showSearch = document.getElementById("show-search");
const showShortcuts = document.getElementById("show-shortcuts");
const shortcutsWidget = document.getElementById("shortcuts-widget");

function applyWidgetVisibility() {
    form.hidden = !showSearch.checked;
    shortcutsWidget.hidden = !showShortcuts.checked;
    loadPosition(form);
    loadPosition(shortcutsWidget);
}
function loadVisibility() {
    showClock.checked = localStorage.getItem("showClock") !== "false";
    showDate.checked = localStorage.getItem("showDate") !== "false";
    showSearch.checked = localStorage.getItem("showSearch") !== "false";
    showShortcuts.checked = localStorage.getItem("showShortcuts") !== "false";

    applyVisibility();
    applyWidgetVisibility();
}

loadVisibility();

showClock.addEventListener("change", () => {
    localStorage.setItem("showClock", showClock.checked);
    applyVisibility();
});

showDate.addEventListener("change", () => {
    localStorage.setItem("showDate", showDate.checked);
    applyVisibility();
});

showSearch.addEventListener("change", () => {
    localStorage.setItem("showSearch", showSearch.checked);
    applyWidgetVisibility();
});

showShortcuts.addEventListener("change", () => {
    localStorage.setItem("showShortcuts", showShortcuts.checked);
    applyWidgetVisibility();
});

const searchWidth = document.getElementById("search-width");
// search bar settings
function applySearchWidth(value) {
    searchWidth.value = value;
    form.style.setProperty("--search-width", value + "px");
    document.getElementById("width-value").textContent = value + "px";
    loadPosition(form);
}

applySearchWidth(localStorage.getItem("searchWidth") ?? 520);

searchWidth.addEventListener("input", () => {
    applySearchWidth(searchWidth.value);
    localStorage.setItem("searchWidth", searchWidth.value);
});

const searchHeight = document.getElementById("search-height");
const showSearchIcon = document.getElementById("show-search-icon");

function applySearchHeight(value) {
    searchHeight.value = value;
    document.body.style.setProperty("--search-height", value + "px");
    document.getElementById("height-value").textContent = value + "px";
    loadPosition(form);
}

function applySearchIcon(visible) {
    showSearchIcon.checked = visible;
    form.classList.toggle("hide-icon", !visible);
}

applySearchHeight(localStorage.getItem("searchHeight") ?? 54);
applySearchIcon(localStorage.getItem("showSearchIcon") !== "false");

searchHeight.addEventListener("input", () => {
    applySearchHeight(searchHeight.value);
    localStorage.setItem("searchHeight", searchHeight.value);
});

showSearchIcon.addEventListener("change", () => {
    applySearchIcon(showSearchIcon.checked);
    localStorage.setItem("showSearchIcon", showSearchIcon.checked);
});

window.addEventListener("storage", (e) => {
   if (e.key === "showClock" || e.key === "showDate" ||
       e.key === "showSearch" || e.key === "showShortcuts") {
        loadVisibility();
       }
   
    if (e.key === "searchWidth") {
        applySearchWidth(e.newValue ?? 520);
    }

    if (e.key === "searchHeight") {
        applySearchHeight(e.newValue ?? 54);
    }

    if (e.key === "showSearchIcon") {
        applySearchIcon(e.newValue !== "false");
    }
});
// Layout controls also cool!
const editLayout = document.getElementById("edit-layout");
const doneLayout = document.getElementById("done-layout");
const resetLayout = document.getElementById("reset-layout");
const clockWidget = document.getElementById("clock-widget");

const textWidget = document.getElementById("text-widget");
const widgets = [clockWidget, form, shortcutsWidget, textWidget];
let editing = false;
// Custom text for us/israel to bomb kind and loving people
const showText = document.getElementById("show-text");
const customText = document.getElementById("custom-text");
const textFont = document.getElementById("text-font");
const textSize = document.getElementById("text-size");
const textColor = document.getElementById("text-color");

function applyTitle() {
    textWidget.hidden = !showText.checked;
    textWidget.textContent = customText.value;
    textWidget.style.fontFamily = textFont.value;
    textWidget.style.fontSize = textSize.value + "px";
    textWidget.style.color = textColor.value;

    document.getElementById("text-size-value").textContent = textSize.value + "px";

    loadPosition(textWidget);
}

function loadTitle() {
    showText.checked = localStorage.getItem("show-text") === "true";
    customText.value = localStorage.getItem("custom-text") ?? "";
    textFont.value = localStorage.getItem("text-font") ?? "Arial, sans-serif";
    textSize.value = localStorage.getItem("text-size") ?? 24;
    textColor.value = localStorage.getItem("text-color") ?? "#ffffff";

    applyTitle();

}

loadTitle();

const titleSettings = [showText, customText, textFont, textSize, textColor];

for (const setting of titleSettings) {
    setting.addEventListener("input", () => {
        if (setting === showText) {
            localStorage.setItem(setting.id, setting.checked);
        } else {
            localStorage.setItem(setting.id, setting.value);
        }
        applyTitle();
    });
}
    
window.addEventListener("storage", (e) => {
    for (const setting of titleSettings) {
        if (e.key === setting.id) {
            loadTitle();
        }
    }
});
// layout eddit by draging also cool asf
editLayout.addEventListener("click", () =>{
    editing = true;
    settings.close();

    document.body.classList.add("editing");
    doneLayout.hidden = false;
});


doneLayout.addEventListener("click", finishEditing);

let activeWidget =null;
let offsetX = 0;
let offsetY = 0;

widgets.forEach((widget) =>{
    widget.addEventListener("pointerdown", (e) => {
        if (!editing || e.button !== 0 || !e.isPrimary) return;

        activeWidget = widget;

        const box = widget.getBoundingClientRect();

        offsetX = e.clientX - box.left;
        offsetY = e.clientY - box.top;

        widget.classList.add("moving");
        widget.setPointerCapture(e.pointerId);
    });
});


document.addEventListener("pointermove", (e) => {
    if (!activeWidget || !editing || !e.isPrimary) return;

    let x =e.clientX - offsetX;
    let y =e.clientY - offsetY;

const maxX = window.innerWidth - activeWidget.offsetWidth;
const maxY = window.innerHeight - activeWidget.offsetHeight;

const centerX = maxX / 2;
const centreY = maxY / 2;
// snap to centre when within 8px like how capitalists snap to third world
// country to brutally cripple the workers in conditions worse than slavery?
if (Math.abs(x - centerX) <= 8) {
    x = centerX;
}

if (Math.abs(y - centreY) <= 8) {
    y = centreY;
}


x = Math.max(0, Math.min(x, maxX));
y = Math.max(0, Math.min(y, maxY));

activeWidget.style.left = x + "px";
activeWidget.style.top = y + "px";
activeWidget.style.right = "auto";
activeWidget.style.transform ="none";
});



document.addEventListener("pointerup", stopDragging);
document.addEventListener("pointercancel", stopDragging);

function finishEditing() {
    stopDragging();
    editing = false;

    document.body.classList.remove("editing");
    doneLayout.hidden =true;
}
// Save relative pos so they work with diff scrn size
function savePosition(widget) {
    const maxX = window.innerWidth - widget.offsetWidth;
    const maxY = window.innerHeight - widget.offsetHeight;

    const position = {
        x: maxX > 0 ? widget.offsetLeft / maxX : 0,
        y: maxY > 0 ? widget.offsetTop / maxY : 0
    };

   localStorage.setItem(widget.id, JSON.stringify(position)); 
}
// Restore saved pos widget
function loadPosition(widget) {
    const position = readJSON(localStorage.getItem(widget.id), null);

    if (!position) return;

    if (position.x !== undefined) {
        const maxX = window.innerWidth - widget.offsetWidth;
        const maxY = window.innerHeight - widget.offsetHeight;

        widget.style.left = position.x * maxX + "px";
        widget.style.top = position.y * maxY + "px";
    } else {
        //support older saved postions
        widget.style.left = position.left; 
        widget.style.top = position.top;
    }

    widget.style.right = "auto";
    widget.style.transform = "none";

    keepInsideScreen(widget);
}
// reposition widgets when their size changes
widgets.forEach(loadPosition);
const widgetObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
        if (activeWidget !== entry.target) {
            loadPosition(entry.target);
        }
    }
});

widgetObserver.observe(clockWidget);
widgetObserver.observe(shortcutsWidget);

function stopDragging() {
    if (!activeWidget) return;

    if (activeWidget.style.left) {
        savePosition(activeWidget);
    }

    activeWidget.classList.remove("moving");
    activeWidget = null;
}
// reset widget position
function resetPosition(widget) {
    widget.style.left ="";
    widget.style.top ="";
    widget.style.right ="";
    widget.style.transform="";
}

resetLayout.addEventListener("click", () => {
    widgets.forEach((widget) => {
        localStorage.removeItem(widget.id);
        resetPosition(widget);
    });
});
// Syn widget pos accros tabs
window.addEventListener("storage", (e) =>{
    widgets.forEach((widget) => {
        if (e.key !== widget.id) return;
        if (e.newValue === null) {
            resetPosition(widget);
        } else {
            loadPosition(widget);
        }
    });
});
// keep widgets innside screen
function keepInsideScreen(widget) {
    if (!widget.style.left || widget.hidden) return;

    const box = widget.getBoundingClientRect();

    const maxX = window.innerWidth - widget.offsetWidth;
    const maxY = window.innerHeight - widget.offsetHeight;

    const x = Math.max(0, Math.min(box.left, maxX));
    const y = Math.max(0, Math.min(box.top, maxY));

    widget.style.left = x + "px";
    widget.style.top = y + "px";
}

window.addEventListener("resize", ()  => {
    widgets.forEach(loadPosition);
});// Shrtcut size, spacing and icon style 
const shortcutSize = document.getElementById("shortcut-size");
const shortcutSpacing = document.getElementById("shortcut-spacing");
const iconStyle = document.getElementById("icon-style");

function applyShortcutStyle() {
    const size = shortcutSize.value + "px";
    const spacing = shortcutSpacing.value + "px";

    document.body.style.setProperty("--shortcut-size", size);
    document.body.style.setProperty("--shortcut-spacing", spacing);

    document.getElementById("size-value").textContent = size;
    document.getElementById("spacing-value").textContent = spacing;
    document.body.classList.toggle("rounded", iconStyle.value === "rounded");
    document.body.classList.toggle("circle", iconStyle.value === "circle");

    loadPosition(shortcutsWidget);
}

shortcutSize.value = localStorage.getItem("shortcutSize") ?? 32;
shortcutSpacing.value = localStorage.getItem("shortcutSpacing") ?? 16;
iconStyle.value = localStorage.getItem("iconStyle") ?? "bare";

applyShortcutStyle();

shortcutSize.addEventListener("input", () => {
    localStorage.setItem("shortcutSize", shortcutSize.value);
    applyShortcutStyle();
});

shortcutSpacing.addEventListener("input", () => {
    localStorage.setItem("shortcutSpacing", shortcutSpacing.value);
    applyShortcutStyle();
});
iconStyle.addEventListener("change", () => {
    localStorage.setItem("iconStyle", iconStyle.value);
    applyShortcutStyle();
});

window.addEventListener("storage", (e) => {
    if (e.key === "shortcutSize") {
        shortcutSize.value = e.newValue ?? 32;
        applyShortcutStyle();
    }

    if(e.key === "shortcutSpacing") {
        shortcutSpacing.value = e.newValue ?? 16;
        applyShortcutStyle();
    }
    if (e.key === "iconStyle") {
        iconStyle.value = e.newValue ?? "bare";
        applyShortcutStyle();
    }
});// shortcut prefernce
openNewTab.addEventListener("change", () => {
    localStorage.setItem("openNewTab", openNewTab.checked);
    renderShortcuts();
});

showNames.addEventListener("change", () => {
    localStorage.setItem("showNames", showNames.checked);
    renderShortcuts();
});


