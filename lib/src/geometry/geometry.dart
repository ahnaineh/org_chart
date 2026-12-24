// Flutter runtimes choose engine geometry first. Standalone JS/native workers
// use the same numeric contract. The default keeps Flutter analyzer types stable.
export 'dart:ui'
    if (dart.library.ui) 'dart:ui'
    if (dart.library.js_interop) 'portable_geometry.dart'
    if (dart.library.io) 'portable_geometry.dart'
    show Offset, Size, Rect;
