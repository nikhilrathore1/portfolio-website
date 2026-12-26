import 'dart:convert';
import 'package:sams_demo/register.dart';

void check(bool result) {
  if (!result) throw StateError('Test failed');
}

void main() {
  final r = Register.sample(DateTime(2026, 3, 1));
  check(r.days(0, 0).join(',') == '2026-02-26,2026-02-27,2026-02-28');
  check(r.days(1, 0).isEmpty && r.days(0, 1).isEmpty);
  r.save(0, 0, r.today, 'AAAAAAAA');
  r.save(0, 0, r.today, 'PPPPPPPP');
  check(r.days(0, 0).length == 4);
  final dates = r.days(0, 0, from: '2026-02-27', to: '2026-02-28');
  check(dates.length == 2 && r.report(0, 0, dates).first.rate == '50.0%');
  check(r.report(0, 0, ['2026-01-03', r.today]).first.rate == '100.0%');
  check(r.report(0, 0, []).first.rate == '0.0%');
  final restored = Register(r.today)
    ..restore(jsonDecode(jsonEncode(r.sessions)));
  check(restored.csv(0, 0, dates) == r.csv(0, 0, dates));
  check(
    restored
        .csv(0, 0, dates)
        .contains('"A-01","Aarav","A","P","1","1","50.0%"'),
  );
  for (final bad in [
    {'0/0/2026-02-30': 'PPPPPPPP'},
    {'0/0/2026-03-02': 'PPPPPPPP'},
    {'0/0/2026-03-01': 'B'},
    {'7/3/2026-03-01': 'PPPPPPPP'},
  ]) {
    try {
      Register(r.today).restore(bad);
    } on FormatException {
      continue;
    }
    throw StateError('Accepted invalid record');
  }
  print(
    'Passed calendar boundaries, editing, isolation, reports, CSV, restore and validation.',
  );
}
