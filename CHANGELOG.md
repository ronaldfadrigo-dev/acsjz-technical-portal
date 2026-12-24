# Changelog

## R0003
- Local Connector R0003-A7-HF1 distribution.
- Gate Configurator available locally.
- Physical RFID hardware validation pending.

## R0002-D1 — Connector distribution preview
- Add a dedicated Local Connector page, pinned ZIP and checksum download links, and manual local-workspace launcher.
- Retain the original design, static-site security policy, and standalone modules.
- Requires publishing the verified Windows bundle and checksum to GitHub Releases under tag connector-r0002 before deployment.
- Does not enable direct public-to-local API communication or authentication.

## R0001 — 2026-12-24
- Add dependency-free responsive dashboard and hash navigation.
- Add informational pages for Gate Configurator R0010-HF8, Gate Simulator S0004-HF2 and MEDAD SIP2 Manager R0001-C5.
- Add public documentation and development boundaries.
- Add loopback-only static preview, source tests, deterministic static build and hash manifest.
- No user authentication, connector, customer configuration or installation actions implemented.
- Existing standalone applications remain unchanged.

Acceptance: run source checks, build and Windows browser smoke test. Publication is separate from verification. Future tool operations require authentication, connector validation, client authorization and additional integration tests.

## R0002-D2
- Add revision-based asset cache busting.
- Synchronize build manifest revision.
- Add cache consistency regression test.
- Verification: 10 passed, 0 failed.
- Preserve existing Local Connector and UI design.
