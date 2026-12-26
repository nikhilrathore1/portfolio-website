import 'dart:convert';
import 'dart:js_interop';
import 'package:web/web.dart' as web;
import 'register.dart';
import 'web_file_saver.dart';

const storageKey = 'sams.fictional.v1';
final now = DateTime.now();
final today = dayKey(now);
Register book = Register.sample(now);
int course = 0, section = 0;
String date = today;
String marks = '';
bool dirty = false;
bool reviewing = false;
bool temporary = false;
List<String> range = [];

web.HTMLElement el(String id) =>
    web.document.getElementById(id)! as web.HTMLElement;
web.HTMLButtonElement button(String id) => el(id) as web.HTMLButtonElement;
web.HTMLSelectElement select(String id) => el(id) as web.HTMLSelectElement;
web.HTMLInputElement input(String id) => el(id) as web.HTMLInputElement;
void on(
  web.HTMLElement target,
  void Function() action, [
  String event = 'click',
]) {
  target.addEventListener(event, ((web.Event e) => action()).toJS);
}

web.HTMLElement child(
  web.HTMLElement root,
  String tag,
  String text, [
  String css = '',
]) {
  final node = web.document.createElement(tag) as web.HTMLElement;
  node.textContent = text;
  node.className = css;
  root.appendChild(node);
  return node;
}

void warn(String text) {
  el('warning')
    ..textContent = text
    ..hidden = text.isEmpty.toJS;
}

String pretty(String key) {
  final d = DateTime.parse(key);
  const labels = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  return '${d.day} ${labels[d.month - 1]} ${d.year}';
}

String get key => '$course/$section/$date';
bool get saved => book.sessions.containsKey(key);
bool discard() =>
    !dirty || web.window.confirm('Discard unsaved changes to this session?');

void persist() {
  try {
    web.window.localStorage.setItem(storageKey, jsonEncode(book.sessions));
    temporary = false;
    warn('');
  } catch (_) {
    temporary = true;
    warn(
      'Browser storage is unavailable. Changes will be lost on reload. Export a CSV to keep a copy.',
    );
  }
}

void save() {
  book.save(course, section, date, marks);
  dirty = false;
  persist();
  summary();
  el('notice').textContent =
      temporary ? 'Saved for this tab only.' : 'Saved in this browser.';
  history();
}

void summary() {
  int present = marks.split('P').length - 1;
  int rate = (100 * present / marks.length).round();
  el('present').textContent = '$present';
  el('absent').textContent = '${marks.length - present}';
  el('rate').textContent = '$rate%';
  el('gauge').style.setProperty('--rate', '$rate%');
  el('badge').textContent =
      dirty
          ? 'Unsaved'
          : saved
          ? 'Saved'
          : 'New';
  button('save').textContent = saved ? 'Update session' : 'Save attendance';
  button('save').disabled = saved && !dirty;
  el('notice').textContent =
      dirty
          ? 'Save to include changes in reports.'
          : saved
          ? ''
          : 'Sample marks are ready to edit.';
  for (int i = 0; i < marks.length; i++) {
    for (final status in ['P', 'A']) {
      button('$status$i').setAttribute('aria-pressed', '${marks[i] == status}');
    }
  }
}

void change(String next) {
  if (next == marks) return;
  marks = next;
  dirty = marks != book.sessions[key];
  summary();
}

void roster() {
  final list = el('students')..textContent = '';
  final names = rosters[section];
  el('size').textContent = names.length.toString();
  for (int i = 0; i < names.length; i++) {
    final row = child(list, 'li', '', 'line');
    final name = child(row, 'div', '', 'person');
    child(name, 'span', names[i][0], 'avatar hue${i % 4}');
    final label = child(name, 'div', names[i]);
    child(
      label,
      'small',
      '${sections[section]}-${(i + 1).toString().padLeft(2, "0")}',
    );
    final actions = child(row, 'div', '', 'marks');
    for (final state in ['Present', 'Absent']) {
      final code = state[0];
      final mark = child(actions, 'button', state, code)..id = '$code$i';
      mark.setAttribute('aria-label', '${names[i]} ${state.toLowerCase()}');
      on(mark, () => change(marks.replaceRange(i, i + 1, code)));
    }
  }
}

void history() {
  final previous = el('previous')..textContent = '';
  final dates = book.days(course, section).reversed;
  if (dates.isEmpty) child(previous, 'p', 'Save a class to revisit it here.');
  for (final d in dates) {
    final record = book.sessions['$course/$section/$d']!;
    final open = child(previous, 'button', '', 'line');
    child(open, 'span', pretty(d));
    child(
      open,
      'span',
      '${record.split("P").length - 1} / ${record.length}  ›',
    );
    open.setAttribute('aria-label', 'Edit ${pretty(d)}');
    if (d == date) open.setAttribute('aria-current', 'date');
    on(open, () {
      if (d != date && discard()) {
        date = d;
        showSession();
        el('day').focus();
      }
    });
  }
}

void showSession() {
  select('course').selectedIndex = course;
  select('section').selectedIndex = section;
  input('day').value = date;
  dirty = false;
  marks =
      book.sessions[key] ??
      (course == 0 && section == 0 && date == today
          ? 'PPAPPPAP'
          : 'P' * rosters[section].length);
  roster();
  summary();
  history();
  if (reviewing) report();
}

void choose() {
  final next = input('day').value;
  if (!validDay(next) || next.compareTo(today) > 0) {
    input('day').value = date;
    el('notice').textContent = 'Choose a date from 2000 through today.';
    return;
  }
  if (!discard()) {
    select('course').selectedIndex = course;
    select('section').selectedIndex = section;
    input('day').value = date;
    return;
  }
  course = select('course').selectedIndex;
  section = select('section').selectedIndex;
  date = next;
  showSession();
}

void report() {
  final from = input('from').value, to = input('to').value;
  final invalid =
      !input('from').validity.valid ||
      !input('to').validity.valid ||
      (to.isNotEmpty && from.compareTo(to) > 0);
  range = invalid ? [] : book.days(course, section, from: from, to: to);
  final count = range.length;
  final span =
      range.isEmpty
          ? ''
          : count == 1
          ? ' · ${pretty(range.first)}'
          : ' · ${pretty(range.first)} to ${pretty(range.last)}';
  el('subtitle').textContent =
      '${courses[course]} · Section ${sections[section]} · $count saved ${count == 1 ? "session" : "sessions"}$span';
  el('empty')
    ..hidden = range.isNotEmpty.toJS
    ..textContent =
        invalid
            ? 'Choose a valid date range ending today or earlier.'
            : 'No saved sessions in this range. Save attendance or choose other dates.';
  el('rows').parentElement!.toggleAttribute('hidden', range.isEmpty);
  button('csv').disabled = button('pdf').disabled = range.isEmpty;
  final body = el('rows')..textContent = '';
  if (range.isEmpty) return;
  for (final item in book.report(course, section, range)) {
    final tr = child(body, 'tr', '');
    final name = child(tr, 'th', item.name);
    child(name, 'small', item.roll);
    child(tr, 'td', '${item.present}');
    child(tr, 'td', '${item.absent}');
    final rate = child(tr, 'td', item.rate);
    child(rate, 'span', '', 'bar').style.setProperty('--pct', item.rate);
  }
}

void view(bool reports) {
  reviewing = reports;
  el('register').hidden = el('dayLabel').hidden = reports.toJS;
  el('reports').hidden = (!reports).toJS;
  button('take').setAttribute('aria-pressed', '${!reports}');
  button('review').setAttribute('aria-pressed', '$reports');
  if (reports) report();
}

void main() {
  try {
    final raw = web.window.localStorage.getItem(storageKey);
    if (raw != null) book = Register(today)..restore(jsonDecode(raw));
  } on FormatException {
    warn('Invalid demo records were ignored. Save a session to start fresh.');
  } catch (_) {
    warn('Storage unavailable. Your changes may only last in this tab.');
  }
  for (final c in courses) {
    child(select('course'), 'option', c);
  }
  for (final s in sections) {
    child(select('section'), 'option', s);
  }
  for (final control in ['day', 'from', 'to']) {
    input(control).max = today;
  }
  for (final control in ['course', 'section', 'day']) {
    on(el(control), choose, 'change');
  }
  for (final control in ['from', 'to']) {
    on(el(control), report, 'change');
  }
  on(button('all'), () => change('P' * marks.length));
  on(button('save'), save);
  on(button('take'), () => view(false));
  on(button('review'), () => view(true));
  on(button('clear'), () {
    input('from').value = input('to').value = '';
    report();
  });
  on(button('pdf'), () => web.window.print());
  on(
    button('csv'),
    () => saveFileWeb(
      book.csv(course, section, range),
      'SAMS-${sections[section]}-${range.last}.csv',
      'text/csv;charset=utf-8',
    ),
  );
  on(button('reset'), () {
    if (!web.window.confirm(
      'Reset all demo classes and restore the sample sessions in this browser?',
    )) {
      return;
    }
    book = Register.sample(now);
    course = section = 0;
    date = today;
    input('from').value = input('to').value = '';
    persist();
    view(false);
    showSession();
  });
  showSession();
}
