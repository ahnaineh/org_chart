import 'dart:convert';
import 'dart:js_interop';
import 'geometry_protocol.dart';
export 'geometry_protocol.dart' show executeGeometryMessage;

@JS('self')
external WorkerScope get scope;
extension type WorkerScope(JSObject _) implements JSObject {
  external set onmessage(JSFunction handler);
  external void postMessage(JSAny? message);
}
extension type Message(JSObject _) implements JSObject {
  external JSAny? get data;
}
void main() => runLayoutWorker();

/// Install application codecs before starting the message loop.
void runLayoutWorker() {
  scope.onmessage = ((Message event) {
    try {
      scope.postMessage(
        jsonEncode(
          executeGeometryMessage(
            jsonDecode((event.data as JSString).toDart) as Map,
          ),
        ).toJS,
      );
    } catch (error) {
      scope.postMessage(jsonEncode({'error': error.toString()}).toJS);
    }
  }).toJS;
}
