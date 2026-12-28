// Adapted from the SAMS browser file saver. See LICENSE.
import 'dart:async';
// ignore_for_file: deprecated_member_use
import 'dart:html' as web;

void saveFileWeb(String content, String fileName, String mimeType) {
  final blob = web.Blob([content], mimeType);
  final url = web.Url.createObjectUrlFromBlob(blob);
  final anchor =
      web.AnchorElement()
        ..href = url
        ..download = fileName;
  web.document.body!.append(anchor);
  anchor.click();
  anchor.remove();
  Timer(const Duration(seconds: 2), () => web.Url.revokeObjectUrl(url));
}
