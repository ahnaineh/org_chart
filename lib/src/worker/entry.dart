import 'dart:convert';
import 'dart:js_interop';
import 'geometry_protocol.dart';

@JS('self')
external _WorkerScope get _scope;
extension type _WorkerScope(JSObject _) implements JSObject {
  external set onmessage(JSFunction handler);
  external void postMessage(JSAny? message);
}
extension type _Message(JSObject _) implements JSObject {
  external JSAny? get data;
}

/// The web worker that is packaged as `assets/diagram_worker.js`. Build it with
/// `dart tool/build_worker.dart`.
void main() {
  _scope.onmessage = ((_Message event) {
    Map<String, Object?> reply;
    try {
      final request = jsonDecode((event.data as JSString).toDart) as Map;
      reply = executeGeometryMessage(request);
    } catch (error) {
      reply = {'error': error.toString()};
    }
    _scope.postMessage(jsonEncode(reply).toJS);
  }).toJS;
}
