# Haptic & Acoustic Live-Handwriting Interface

An open engineering repository for a low-latency, vector-based handwriting and
cursive code interface combining:

- ultra-low-latency stylus and stroke capture,
- real-time pencil, crayon, marker, and pen acoustic synthesis,
- substrate and paper-feel modeling,
- optional cursive text and source-code recognition,
- ergonomic stainless-steel and titanium stylus hardware, and
- editor integrations for uninterrupted handwriting-based programming.

The complete product concept is in
[the technical design document](./Technical%20Design%20Document_%20Next-Generation%20Haptic%20%26%20Acoustic%20Live-Handwriting%20Interface.md).

## Repository layout

| Area | Purpose |
| --- | --- |
| [`apps/`](./apps) | Web, desktop, and editor-facing applications |
| [`packages/`](./packages) | Shared stroke, audio, recognition, protocol, and adapter libraries |
| [`firmware/`](./firmware) | Digitizer, haptic, and acoustic embedded firmware |
| [`hardware/`](./hardware) | Stylus, screen interface, CAD, electronics, and fixtures |
| [`manufacturing/`](./manufacturing) | Tolerances, sourcing, quality, and production specifications |
| [`schemas/`](./schemas) | Versioned data contracts for strokes and audio configuration |
| [`docs/`](./docs) | Architecture, implementation, hardware, roadmap, and operations |
| [`examples/`](./examples) | Runnable capture and recognition examples |
| [`tests/`](./tests) | Fixtures, contract tests, and latency benchmarks |

## Core data flow

```text
stylus sensors -> digitizer -> stroke engine -> ink renderer
                                   |-> acoustic engine -> audio output
                                   |-> recognizer -> editor adapter
```

## Implementation targets

- 120 Hz or faster display rendering
- single-digit to low-20 ms end-to-end visual latency
- pressure, tilt, velocity, and timestamp on every vector sample
- no destructive conversion of captured strokes
- deterministic, replayable stroke and audio sessions
- recognizer constraints for natural cursive and source-code grammars
- hardware latency and jitter budgets recorded at every integration boundary

## Getting started

This repository is intentionally organized as a monorepo. Use Node.js 20+ to
work on the TypeScript packages and applications:

```bash
corepack enable
npm install
npm run build
npm test
npm run benchmark
```

Package README files describe each subsystem. Hardware and firmware folders
contain build specifications rather than fabricated CAD binaries until those
designs are contributed and reviewed.

## Roadmap

1. **Prototype**: vector capture, procedural audio, and MyScript-compatible recognition.
2. **Hardware**: stainless-steel and titanium stylus prototypes and surface transducers.
3. **Integration**: desktop and online editor adapters with uninterrupted cursive code entry.
4. **Manufacturing**: CNC process qualification, sourcing, and commercial production.

See [the roadmap](./docs/roadmap/implementation-roadmap.md).
