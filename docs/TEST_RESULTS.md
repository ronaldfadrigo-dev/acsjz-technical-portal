# R0001 — verification record

Executed in the development workspace (Linux, Node 24 and npm 11):

- JavaScript syntax checks: passed.
- Automated source and route tests: 8 passed, 0 failed, 0 skipped.
- Static build: passed; 6 static files including a SHA-256 manifest's input set.
- Loopback HTTP checks: 10 passed (5 approved assets returned 200, 4 private paths returned 404, POST returned 405).
- Chromium visual/browser interaction test: not completed; the installed launcher points to a missing browser executable.
- Windows preview, GitHub Pages deployment, Firebase and Local Connector verification: pending.

No customer accounts, live SIP2 sessions, vendor packages, or Windows configuration changes were used. The browser navigation and responsive layout still require acceptance on the target PC.

## Windows acceptance

1. Run `npm.cmd run check` and `npm.cmd run build`.
2. Run `npm.cmd start` and open http://127.0.0.1:8765/.
3. Open all three module pages, Documentation and Release notes.
4. At a narrow viewport, open and close the navigation menu, select each page, and check that content does not overflow.
5. Confirm the interface declares the connector and authentication unavailable. Do not enter credentials or change a customer workstation.
