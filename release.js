/* Add release URLs here after the game builds have been published. */
const release = { browser: "", windows: "" };
const play = document.getElementById("browser-play");
const download = document.getElementById("windows-download");
const note = document.getElementById("release-note");

if (release.browser) {
  play.href = release.browser;
  play.hidden = false;
}
if (release.windows) {
  download.href = release.windows;
  download.hidden = false;
}
if (release.browser || release.windows) {
  note.textContent = [
    release.browser && "Use a desktop browser for keyboard and mouse controls.",
    release.windows && "On Windows, extract the ZIP and open Skane Apocalypse.exe.",
  ].filter(Boolean).join(" ");
}
