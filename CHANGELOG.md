# Changelog

What changed in each release, newest first. Each edition has its own version number (Lite,
Standard, Extra; Windows and Mac). The download page always has the newest of each:
https://rojakiisme.github.io/stagio/

## 2026-12-15 · Windows Lite 1.10 · Standard 1.11 · Extra 1.12 · Mac 1.10 · 1.10 · 1.11

- **Licence**: Stagio is no longer open source. From this version on it has its own licence
  (LICENSE): every beta is free to use, with no time limit, on any number of computers, and Stagio
  Lite stays free after the beta. If Standard or Extra later need a paid licence, the download page
  and the app will say so first. The versions released up to 13 December 2026 stay under the
  GPL-3.0.
- **More in the pre-event check** (every edition, Windows and Mac): Stagio reads the saved
  presentation file and reports, besides the slow decorative text it found before (Windows):
  - **pictures stored far larger than they are shown** (a phone photo in a corner of a slide). Speed
    up… makes a copy with those pictures scaled down to what the slides need,
    "<name> (smaller pictures).pptx", saved next to the file and opened; the file itself stays as it
    is. Only the pictures change, and they keep more detail than a full HD projector shows;
  - **videos and sounds**: in a format PowerPoint plays on this computer (H.265 / HEVC phone videos
    need HEVC Video Extensions on Windows, WMV and AVI don't play on a Mac), 4K videos that can
    stutter, linked videos, sounds and pictures that are gone or only in OneDrive / iCloud, and
    online videos that need the internet. Details… lists each one with its slides;
  - **a very large file** (over 200 MB), and how much of it is video;
  - Extra: **run-of-show files only in the cloud**, which would need the internet to open.
  The green line now says what was checked ("No slow text or oversized pictures in this file")
  instead of "Nothing in this file slows PowerPoint down".

## 2026-12-13 · Windows Lite 1.9 · Standard 1.10 · Extra 1.11 · Mac 1.9 · 1.9 · 1.10

- **Videos in the slides** (Windows, every edition): when the slide on the projector has a video or
  a sound, a bar under Program plays and pauses it, starts it again, jumps to a moment (click the
  bar), and shows the time played, the length and the time left, amber in the last 10 seconds. On
  phones too. **Next slide when the video ends** (off by default) moves the show on by itself. The
  slide list and Preview show a slide's video length (▶ 2:35, ♪ for sound only). The stage display
  (Extra) shows the video's time left next to the slide number. The Mac follows after its check.
- **Rehearsal and reports** (Extra): **Rehearse** next to Start runs the run of show as a
  rehearsal. When a run stops, a report is kept: start and end, each part planned against actual
  (which ran over), and how long each slide was up. A slide show without a run of show leaves one
  too when it lasted a minute. **Reports** in the run bar lists them; a report can be copied as
  text, deleted, or its times used as the run's planned minutes (to the half minute). The newest
  40 are kept. Planned minutes can now be halves (2.5).
- **The logo where it belongs**: as the app opens, the logo plays over the console for about two
  seconds while the console loads underneath (a click or a key skips it); the window appears as
  quickly as before. The animated logo is on the phone's and the stage display's PIN screens and in
  Settings → About (click to play it again); the stage display's waiting screen has the logo. The
  Windows installer's side picture and the Mac disk image's window are made from the same logo
  (`build/make-art.js`), and the README starts with it.

## 2026-12-11 · Windows Lite 1.8 · Standard 1.9 · Extra 1.10 · Mac 1.8 · 1.8 · 1.9

- **The PowerPoint editing window stays where it is** (Windows): during a show changed from a
  phone, a cue or a clicker, PowerPoint used to take its editing window to every slide the show
  went to, so someone editing slides on the Stagio computer lost their place. Stagio now puts it
  back on the slide being edited. Settings → Projector → "PowerPoint editing window during the
  show": Stays on its slide (default) or Follows the show.
- **Slide pictures after an edit**: the slides someone just worked on in PowerPoint are read again
  first, a few seconds after they stop, instead of waiting their turn. A slide whose change the
  content check can't see (a colour, a swapped picture, a chart) is drawn again and compared, and
  gets a new version when it looks different, so phones fetch the new picture instead of keeping
  the one they had. The whole deck is still gone over in the background, now a few slides at a
  time. A phone retries a picture that didn't load.
- **Phones that can't connect**: the Remote window (and Check) says when Windows Firewall keeps
  phones out on the network the computer is on now, which is why phones connected at home but not
  at a venue (Windows asks once, and "public" networks are often left unticked). **Allow Stagio on
  this network…** fixes it with one administrator prompt: Stagio's own port, local network only,
  every kind of network. When the computer's address changes (another network, a new address from
  the router), the Remote window says that phones must scan the new code. After 10 seconds without
  a connection, a phone says what to check (with the Wi-Fi it was on). A phone that was in the
  background reconnects as soon as it is opened again, and the computer doesn't go to sleep while
  phones are connected.
- **The phone, easier to find your way**: a big Start show at the bottom (Prev, Black, White and
  Next during the show); a tapped slide opens big first and goes on the projector only with "Show
  this slide" (swipe it to look at the slides around it), so a brushed tile while scrolling no
  longer changes the projector; music and cues in a quick row on the Slides tab; the top bar keeps
  only the connection, Awake and the clock; **More** has Check (with a dot when something needs a
  look), the countdown, the stage display, Keep this screen on, Settings and a Quick tour, a five-step
  tour shown once the first time a phone connects.
- **Tutorial** on the site: https://rojakiisme.github.io/stagio/tutorial/ (English and Chinese),
  ten short lessons from installing to a rehearsal checklist. The phone's More links to it.
- **Wordmark**: "stagio" in one line, the i's dot is the red tally light, next to the same two-screen
  icon, in the console's top bar, on the phone's PIN screen and on the site. The logo, its
  animation and 1080p videos of it are in `design/logo/`.

## 2026-11-25 · Windows Lite 1.7.1 · Standard 1.8.1 · Extra 1.9.1 · Mac 1.7.1 · 1.7.1 · 1.8.1

- The project moved with its GitHub account to **Rojakiisme**: the download page and guide are now
  https://rojakiisme.github.io/stagio/ and the source https://github.com/Rojakiisme/stagio. The
  Bluetooth code, the update notice and the About text use the new addresses. Older versions
  still point to the old page address, which no longer works: update to this version.
- The Bluetooth remote page keeps working from the phone's copy when the site answers with an
  error, not only when there is no connection.

## 2026-11-25 · Windows Lite 1.7 · Standard 1.8 · Extra 1.9 · Mac 1.7 · 1.7 · 1.8

- **Signed requests**: a phone's key no longer travels on the network. The QR code's pairing code
  is after # (it stays on the phone); phone and computer each work out the phone's key, and every
  request is signed with it (HMAC-SHA256 over the address, time, a one-time value and the body).
  Someone watching the venue's Wi-Fi can no longer take over Stagio or replay what they recorded.
  (They can still see what the phones are shown: that would need HTTPS.) Phones paired before keep
  working without pairing again; a page that was open during the update asks to be reloaded.
  Pressing New PIN and keys once after updating is safer, since those phones used to send their key.
  The stage display works the same way.
- **Bluetooth remote**: signed commands too. Its QR code carries a Bluetooth key (after #), so
  nothing needs typing; the PIN still works when typed, and the Remote window says scanning is
  safer. The Bluetooth part of the Remote window now shows the PIN itself (before it said "the PIN
  above", and the nearest PIN above was the Stage PIN, which the computer refuses), says why
  Bluetooth didn't start, and says when a phone is locked out after 8 wrong tries (Stop and Start
  lets it in at once). The remote page now loads fresh whenever there is internet.
- **Stagio Wi-Fi with internet**: when the computer has internet, Stagio Wi-Fi turns on Windows'
  Mobile hotspot instead, with the name and password set in Windows (Stagio doesn't change them),
  so phones on it have internet too. Stagio starts it again if Windows turns it off, and Stop turns
  it off only if Stagio turned it on. Without internet it is Stagio's own network, as before.

## 2026-11-24 · Windows Lite 1.6 · Standard 1.7 · Extra 1.8 · Mac 1.6 · 1.6 · 1.7

- **New versions** (opt-in): Settings → About → "Tell me when a new version is out". Off by
  default. When on, once a day (and on "Check now") Stagio reads versions.json, the version numbers,
  from the download release, and says so in About, with one short notice, when a newer one is out.
  Nothing else is sent; nothing is downloaded or installed by itself; only the Stagio computer can
  turn it on.

## 2026-11-24 · Windows Lite 1.5.1 · Standard 1.6.1 · Extra 1.7.1 · Mac 1.5.1 · 1.5.1 · 1.6.1

- Wrong PINs are now also limited across the whole network: more than 30 within a minute, from any
  number of addresses, and PINs are refused for a minute (the QR code still works). The Stagio
  computer says so, and suggests New PIN and keys. A locked-out address no longer has its pairing
  code checked at all.
- With the mixer on, the system volume is shown once, as its Master fader; tooltips say which
  level each fader is (Music = the music app's own level, Master = the system volume).
- Privacy page on the site: what stays on the computer, what travels on the network, what reaches
  the internet (nothing from the app). The Mac version needs macOS 13 or later (now written down).
- Every installer and disk image has a build provenance attestation signed by GitHub
  (`gh attestation verify <file> --repo Rojakiisme/stagio`).

## 2026-11-23 · Windows Lite 1.5 · Standard 1.6 · Extra 1.7 · Mac 1.5 · 1.5 · 1.6

- **Try with sample slides**: on the empty console, opens two sample presentations that come with
  Stagio (Extra also gets a sample run of show), so everything can be tried without your own slides.
- **Stop a cue**: click a running cue to stop it. No further steps; a wait ends at once; a fade it
  started stops where it is. A fade that fails after its cue has finished is still reported.
- **Save diagnostics** (Settings → About, on the Stagio computer): a text file for a problem report,
  with the PIN, keys, pairing codes, the Wi-Fi password and your user name taken out.
- Pages run only the scripts Stagio itself sends (Content Security Policy); the desktop window only
  ever shows the console (other sites open in your browser).
- Checks: server checks for all three editions now run on every Windows build; a file name in
  Chinese with an emoji is checked end to end.
- Bug report and idea forms on GitHub.

## 2026-11-23 · Windows Lite 1.4 · Standard 1.5 · Extra 1.6 · Mac 1.4 · 1.4 · 1.5

- Every phone and tablet has a key of its own; the QR code carries a pairing code that works for
  10 minutes. The Remote window lists paired devices: Remove, and New PIN and keys.
- Next pressed on two phones at once moves one slide; a running cue is not started again.
- Run of show: moves on only once a part has started; a part that fails leaves the run where it was.
- The PIN is no longer written into the log.

## 2026-11-22 · Windows Lite 1.3.1 · Standard 1.4.1 · Extra 1.5.1 · Mac 1.3.1 · 1.3.1 · 1.4.1

- Settings (top right) in tabs: Layout, Projector, Sound (Extra), Keys, Screen, About. The top bar
  keeps Check, Countdown, Stage and Remote.

## 2026-11-22 · Windows Lite 1.3 · Standard 1.4 · Extra 1.5 · Mac 1.3 · 1.3 · 1.4

- Mixer (Windows; Standard basic, Extra full): the microphone to the speakers with EQ and a noise
  gate, faders and meters, the music dips while someone speaks; Extra adds an AUX output, the full
  EQ and scenes.
- Opening countdown in Standard; Lite got projector mode and the system volume.

## 2026-11-21 · Windows Lite 1.2.1 · Standard 1.3.1 · Extra 1.4.1

- Steadier and lighter: the state is rebuilt once per round, background checks slow down when
  nothing happens.

## 2026-11-21 · Windows Standard 1.3 · Extra 1.4

- Headphone preview (Windows; Standard basic, Extra full): other apps only in your headphones.

## 2026-11-21 · Lite 1.2 · Standard 1.2 · Extra 1.3

- Reorder slides by dragging; hidden slides marked; music from any player (no Spotify Premium mode).

## 2026-11-20 · Lite 1.1 · Standard 1.1 · Extra 1.2

- OneDesk is now **Stagio**, open source under the GPL-3.0. Installing over OneDesk keeps every
  setting.

## 2026-11-19 · Extra 1.1

- Stage display for the speaker, and messages from the console.

## 2026-11-18 · Beta 1.0 (all editions)

- Three editions: Lite, Standard, Extra. Extra: run of show and the opening countdown.

Before that: OneDesk 0.x (alpha).
