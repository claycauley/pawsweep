// ✏️  EDIT THIS FILE to tell testers what changed. It's shown once per version in an "Update Notes" window
// after the splash screen (or right away on the website, where there's no splash).
//
// To publish new notes: change `version` (that's what makes it show again), update `date`, and rewrite `changes`.
// Players who already closed this version won't see it twice. Add ?notes to the page URL to force it open while testing.
//
// Notes can contain HTML. For an icon, use SINGLE quotes inside the text (double quotes would end the string):
//   "Added the Shield <img class='inline-icon' src='src/imgs/icons/shield.webp' alt=''> power-up."

export const UPDATE_NOTES = {
  version: "0.1.5a",
  date: "December 3rd, 2026",
  changes: [
    "Power Up Reset - Sorry! You get 2 of each as an apology.",
    "Reworked Power Ups: Now every 10 levels, you'll get to choose which power up you want.",
    "<strong>Find Pip!</strong> A new random mini-game where you have to find Pip before he escapes! Double tap a tile to look. You have 3 tries! A successful find gives you a free power-up.",
  ],
};

// Set to true to show the notes on every launch (handy while editing them), false to show once per version.
export const ALWAYS_SHOW = false;
