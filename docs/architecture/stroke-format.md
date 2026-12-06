# Vector Stroke Format

Every stroke is an immutable session object that retains ordered points. Point
fields include position, pressure, tilt, timestamp, and pointer identity.

Stroke conversion is always optional. The canonical stroke remains available
after recognition, erasing, replay, export, or editor insertion.
