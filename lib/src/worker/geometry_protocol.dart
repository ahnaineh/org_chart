import 'branch_protocol.dart';
import 'geometry_json.dart';
import 'layout_protocol.dart';
import 'routing_protocol.dart';

/// What the web worker, or an isolate, does with a message.
Map<String, Object?> executeGeometryMessage(Map message) {
  if (message['version'] != protocolVersion) {
    throw FormatException('Unsupported version ${message['version']}');
  }
  return switch (message['operation']) {
    'layout' => LayoutProtocol.execute(message),
    'routing' => RoutingProtocol.execute(message),
    'branch' => BranchProtocol.execute(message),
    final operation => throw FormatException('Unknown operation $operation'),
  };
}
