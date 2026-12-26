// Adapted from the SAMS browser file saver. See LICENSE.
import 'dart:async';
import 'dart:js_interop';
import 'package:web/web.dart' as web;

void saveFileWeb(String content, String fileName, String mimeType) {
  final blob = web.Blob(
    [content.toJS].toJS,
    web.BlobPropertyBag(type: mimeType),
  );
  final url = web.URL.createObjectURL(blob);
  final anchor =
      web.HTMLAnchorElement()
        ..href = url
        ..download = fileName;
  web.document.body!.appendChild(anchor);
  anchor.click();
  anchor.remove();
  Timer(const Duration(seconds: 2), () => web.URL.revokeObjectURL(url));
}
