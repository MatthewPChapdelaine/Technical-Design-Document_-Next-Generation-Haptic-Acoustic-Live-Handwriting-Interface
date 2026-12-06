# Latency Budget

The target is 20 ms or less from stylus contact to visible ink and 25 ms or less
to audio playback modulation.

| Stage | Target budget |
| --- | ---: |
| Digitizer acquisition | 2 ms |
| Sensor fusion and transport | 2 ms |
| Stroke normalization | 1 ms |
| Platform dispatch | 3 ms |
| Ink render and present | 8 ms |
| Audio control | 4 ms |
| Total visual | 16 ms |

Jitter, not average latency, is the primary benchmark. Each platform adapter
must emit measurement traces for acquisition, dispatch, presentation, and
audio callback timestamps.
