/* Add release URLs here after the game builds have been published. */
const release = { browser: "play.html", windows: "https://github.com/asadjafribaba-eng/skane-apocalypse/releases/download/v0.1.0/Skane-Apocalypse-Windows.zip" };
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

