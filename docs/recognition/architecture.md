# Recognition Architecture

Recognition providers implement a small request/response interface. Requests
carry strokes, recognition mode, optional alphabet, and optional language
grammar.

Pure-ink mode performs no conversion. Text mode constrains natural-language
tokens. Code mode constrains identifiers and the selected source-language
grammar, with ambiguity reported as alternatives before insertion.
