// Course list and attendance calculations adapted from SAMS. See LICENSE.
const courses = [
  "Digital Logic Design",
  "Discrete Mathematics",
  "Electrical and Electronic Engineering",
  "Humanities",
  "Mathematics",
];

const sections = ["A", "B", "C"];

const rosters = [
  ['Aarav', 'Diya', 'Kabir', 'Meera', 'Ishaan', 'Tara', 'Zoya', 'Dev'],
  ['Ira', 'Ravi', 'Ali', 'Asha', 'Neel', 'Ruhi', 'Yash', 'Rhea'],
  ['Ria', 'Anay', 'Rohan', 'Maya', 'Sam', 'Mira', 'Nia', 'Ayan'],
];

String dayKey(DateTime date) => date.toIso8601String().substring(0, 10);
bool validDay(String day) {
  final date = DateTime.tryParse(day);
  return date != null &&
      dayKey(date) == day &&
      date.year >= 2000 &&
      date.year <= 9999;
}

class Register {
  final Map<String, String> sessions = {};
  final String today;
  Register(this.today);

  Register.sample(DateTime now) : today = dayKey(now) {
    const samples = ['PPAPPAPP', 'AAPPPPPP', 'PPAPPPPP'];
    for (int i = 0; i < samples.length; i++) {
      save(
        0,
        0,
        dayKey(DateTime(now.year, now.month, now.day - i - 1)),
        samples[i],
      );
    }
  }

  void save(int course, int section, String day, String marks) {
    if (course < 0 ||
        course >= courses.length ||
        section < 0 ||
        section >= sections.length ||
        !validDay(day) ||
        day.compareTo(today) > 0 ||
        marks.length != rosters[section].length ||
        marks.contains(RegExp('[^PA]'))) {
      throw FormatException('Invalid session');
    }
    sessions['$course/$section/$day'] = marks;
  }

  void restore(Object? raw) {
    if (raw is! Map<String, dynamic>) throw FormatException('Invalid register');
    for (final entry in raw.entries) {
      final parts = entry.key.split('/');
      if (parts.length != 3 || entry.value is! String) {
        throw FormatException('Invalid record');
      }
      save(int.parse(parts[0]), int.parse(parts[1]), parts[2], entry.value);
    }
  }

  List<String> days(
    int course,
    int section, {
    String from = '',
    String to = '',
  }) {
    final prefix = '$course/$section/';
    return sessions.keys
        .where((k) => k.startsWith(prefix))
        .map((k) => k.substring(prefix.length))
        .where(
          (d) => d.compareTo(from) >= 0 && (to.isEmpty || d.compareTo(to) <= 0),
        )
        .toList()
      ..sort();
  }

  List<StudentReport> report(int course, int section, List<String> dates) {
    return List.generate(rosters[section].length, (id) {
      final marks = [
        for (final date in dates)
          sessions['$course/$section/$date']?[id] ?? '-',
      ];
      return StudentReport(
        '${sections[section]}-${(id + 1).toString().padLeft(2, "0")}',
        rosters[section][id],
        marks,
      );
    });
  }

  String csv(int course, int section, List<String> dates) {
    final lines = <List<String>>[
      [
        'Course',
        'Section',
        'Roll',
        'Student',
        ...dates,
        'Present',
        'Absent',
        'Attendance',
      ],
      for (final row in report(course, section, dates))
        [
          courses[course],
          sections[section],
          row.roll,
          row.name,
          ...row.marks,
          row.present.toString(),
          row.absent.toString(),
          row.rate,
        ],
    ];
    return '${lines.map((r) => r.map((v) => '"${v.replaceAll('"', '""')}"').join(',')).join('\r\n')}\r\n';
  }
}

class StudentReport {
  final String roll;
  final String name;
  final List<String> marks;
  StudentReport(this.roll, this.name, this.marks);
  int get present => marks.where((s) => s == 'P').length;
  int get absent => marks.where((s) => s == 'A').length;
  // As in SAMS reports_page.dart, unrecorded days do not count as absences.
  double get percentage {
    final totalSessions = present + absent;
    return totalSessions > 0 ? (present / totalSessions) * 100 : 0.0;
  }

  String get rate => '${percentage.toStringAsFixed(1)}%';
}
