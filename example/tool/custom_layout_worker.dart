import 'package:dgramz/diagram_worker.dart';
import 'package:dgramz_example/layout_extensions/grid_layout.dart';

void main() {
  registerGridLayout(LayoutProtocol.registry);
  runLayoutWorker();
}
