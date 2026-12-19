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

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit"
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
    
    shortcuts.forEach((shortcut) => {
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


    shortcutsList.appendChild(link);
    });
}

renderShortcuts();
window.addEventListener("storage", (e) =>{
    if (e.key === "shortcuts") {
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

shortcuts.push({
    name: name,
    url: parsedUrl.href
});

saveShortcuts();
renderShortcuts();

shortcutForm.reset();
dialog.close();

});
