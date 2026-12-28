# SAMS attendance demo

[Open the demo](https://nikhilrathore-portfolio.netlify.app/attendance/)

This browser adaptation of Sheikh Siam Najat’s Flutter SAMS project follows the course and section choices, session editing and attendance percentage rules from `lib/profile_page/attendance_page.dart` and `lib/profile_page/reports_page.dart`. The browser download helper is adapted from `lib/web_file_saver.dart`. The [original MIT license](LICENSE) is included with both the source and the demo.

The web interface uses Dart and the browser DOM. There is no Firebase connection, sign-in, API, roster upload or shared database. It includes only fictional names. Use it for a demonstration and keep real student records out of it.

## Try it

1. Open Digital Logic Design, section A. Three sample sessions are available.
2. Change a mark and save. Select a saved date to edit it. Saving the same course, section and date updates that session.
3. Select Reports to filter the saved sessions by date. Each percentage counts present marks divided by all recorded present and absent marks. Unrecorded days are excluded.
4. Export CSV for the daily marks or use Print / Save PDF for a summary.
5. Reset demo restores the original samples for all classes in this browser.

Only the session dates, course and section indexes and P/A marks are stored under `sams.fictional.v1` in local storage on this origin. Clearing browser data removes the saved sessions. If storage is unavailable, the app displays a warning.

## Build and check

Run from `examples/sams` with Dart SDK 3.8.1 (no external packages required).

```sh
dart pub get
dart analyze
dart test/register_test.dart
dart compile js -O2 --no-source-maps -o ../../attendance/app.js lib/main.dart
```

Serve the repository root with `python3 -m http.server 8000` and open [the register](http://localhost:8000/attendance/). The HTML, CSS and SVG are maintained directly in `attendance/`. Commit the generated JavaScript with changes to the Dart source so Netlify can serve the repository root without a build command.
