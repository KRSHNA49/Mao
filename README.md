# Mao

Mao is smth that ill make ur Browser Homescreen coolasf and  barely uses any resources .It is an extension that can trnasform ur plain home page to smth btter

![Mao preview](./docs/Mao-demo.png)

## Why i made it

I recently switched from brave to opensourced chromium based browser and most them didnt have the abbility to add even a custom wallpaper . so i tried some alts. most of them were not up to my standards some were hiding basic features behind paywall and  was slow some. didnt look good . so i made Mao with the features i use the most.


## Features 

 Lemme warn u theres a lot. i also d
idnt add features that use too much resource srry :)


### Clock and Date
- 12-hour and 24-hour format
- Hide AM/PM
- Show or hide secondss(why)
- Multiple date formats
- Custom fonts, sizes and font weight(ohh fancyy)

### Wallpaper
- 3 built-in wallpapers(added that for jjba i love jjba )
- Upload and save cstom wallpapers
- Wallpaper gallery(anything according to ur mood)
- Adjustable dimming, blur and zoom(dimming is such a good ft)
- Horizontal and vertical positioning
- Individual settings for each wallpaper(easy)
- Reset and delete custom wallpapers(if u get tired)

### Search
- Uses your browser's default search engine(duck duck go superior)
- Open websites directly by entering URLs(obv)
- Adjustable search bar width and height
- Show or hide the search icon(nobody cares)
- Press / to focus search(/)

### Shortcuts
- Add and remove website shortcuts(if u wnna larp)
- Automatic website icons
- Drag and drop to reorder
- Keyboard controls for reordering and deleting
- Bare, rounded and circular icons
- Adjustable icon size and spacing
- Show or hide shortcut names
- Open shortcuts in a new tab

### Customisation
- Glass and plain appearance(cool)
- Adjustable glass blur and opacity(vry cool)
- Custom title with adjustable font, size and colour(extra cool)
- Show or hide individual widgets
- Drag widgets anywhere on the screen(hard to make but extra cool)
- Centre snapping
- Reset layout

### Other
- Settings saved locally
- Settings synced across open tabs
- Layout adapts to window resizing
- Clock pauses in inactive tabs
- Reduced motion support
- No account required(offline yippee)
- Built with vanilla HTML, CSS and JavaScript

## Installation

No external dependencies or build tools required.
All u need is a Chromium-based browser :)


https://github.com/user-attachments/assets/1588d791-8059-4773-adce-d479d2372874

[Download the installation video](https://github.com/KRSHNA49/Mao/releases/download/v0.1.0/Mao-install.mp4)


1. Go to [Releases](https://github.com/KRSHNA49/Mao/releases/latest) and download the Mao ZIP.
2. Extract it dawg
3. Open `chrome://extensions` in ur browser.
4. Turn on Developer mode.
5. Click Load unpacked at the top left.
6. Select the extracted folder containing `manifest.json`.
7. Make sure Mao is enabled.(obv pls enable it not malware i promise fake promise)
8. Open a new tab using `Ctrl + T`.

Dont delete the extracted folder afterwards or Mao will stop working :)

## How to use

Theres a evry feature that u probaly need pls forgive me if there is int dont bomb my house.
thers too much to write pls watch the video dont hurt me

https://github.com/user-attachments/assets/d55f4e1d-59d9-4e5c-922f-1881ee10ddb5

[Download the feature walkthrough](https://github.com/KRSHNA49/Mao/releases/download/v0.1.0/Mao-walkthrough.mp4)

## Keyboard shortcuts (for keyboard warriors)

memorise it or i will force u to watch avengers doomsday ew i would rather end myself (dune better)

- / to focus search
- Tab to move around without touching ur mouse
- Shift + Tab same thing but backwards
- Shift + ← to move a shortcut left
- Shift + → to move a shortcut right
- Delete to remove a shortcut (obv)
- Enter to search or open a shortcut
- Esc to close dialogs or exit edit mode

## Limitations
my next project gonna be another brower 

- Chromium focuses the address bar when opening a new tab,
  so click anywhere on the page before using `/`.(sad ik)
- Custom wallpapers must be under 12 MB.(dont torture my loved ones)
- Currently made for Chromium-based browsers.


## How i made it

I started with a simple clock and  search bar using vanilla HTML, CSS and JS.Then i kept adding features i thought were cool one by one thnigs were breaking and i was fixing them along the way

The most annoying part was storing custom wallpapers. I ended up usinf IndexedDB fro images and localStorage for settings

Making widgets draggable was another headache. the position handlinmg sysytem was bizzare

settings sync accros tab was also a major bs

and i klearened a ton of stuff :)
## Screenshots

![Mao screenshot](./docs/Mao-screenshot.png)

## AI Disclosure


alr i did use AI quite a bit making Mao so lemme explain how.

I used Codex to reverse engineer an extension called GNTD which heavily inspired Mao. I learned a bunch of neat tricks and made some random prototypes before actually starting this project.

I wrote most of the code myself using my own cognitive abilities (yes i have those), documentation, Google searches and AI tutoring.

The more complex stuff like wallpaper storage, widget positioning and cross-tab syncing involved  help from AI, including code suggestions. I did paste some CSS and JS here and there, dont remember exactly which bits tho.(annoying bits)

Since i kept adding random features without planning anything my code became an absolute mess. AI helped me identify my mistakes, debug and simplify things.

Anyways i genuinely learned a lot making this project and im pretty happy with how it turned out :)

## Privacy

Mao stores your settings and customisations locally in your browser. It doesn't collect personal data or use any analytics or tracking services.
