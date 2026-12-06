# System Overview

The interface consists of five asynchronous stages:

1. sensor acquisition,
2. stroke normalization and vector retention,
3. visual ink rendering,
4. acoustic synthesis and haptic feedback, and
5. optional recognition and editor integration.

Visual and acoustic consumers subscribe to normalized stroke data. Recognition
runs only when requested or in a separately bounded background budget.
