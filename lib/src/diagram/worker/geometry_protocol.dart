import 'branch_protocol.dart';
import 'layout_protocol.dart';
import 'routing_protocol.dart';

/// Shared dispatch contract for browser workers and native geometry isolates.
/// Version-one layout messages predate the operation field and remain valid.
Map<String, Object?> executeGeometryMessage(Map message) =>
    switch (message['operation']) {
      null || 'layout' => LayoutProtocol.execute(message),
      'routing' => RoutingProtocol.execute(message),
      'branch' => BranchProtocol.execute(message),
      final operation => throw FormatException(
        'Unknown geometry operation $operation',
      ),
    };
