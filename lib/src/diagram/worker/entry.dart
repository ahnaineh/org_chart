import 'dart:convert';
import 'dart:js_interop';
import 'layout_protocol.dart';
import 'routing_protocol.dart';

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

Map<String, Object?> executeGeometryMessage(Map message) =>
    message['operation'] == 'routing'
    ? RoutingProtocol.execute(message)
    : LayoutProtocol.execute(message);
