# Stroke Engine

Low-latency vector stroke capture and rendering support.

The engine preserves timestamps and sensor dimensions, coalesces pointer events
without dropping the original samples, and emits immutable stroke updates for
rendering and recognition subscribers.
