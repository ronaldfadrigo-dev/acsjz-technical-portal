# R0001 architecture

## Scope
The technician opens a website on a client's PC, either physically or through an independently authorized remote session. One approved local connector is planned to execute site-specific operations. This is not remote fleet management.

## Stage R0001
- Static GitHub Pages-compatible frontend using HTML, CSS, JS ES modules.
- No third-party runtime dependencies.
- Navigation is hash-based so no routing server is needed.
- Unimplemented functionality is clearly identified; no simulated authentication.
- Public code contains metadata only. Build output is explicit and hashed.

## Future security boundary
Firebase authentication is planned, not part of this release. The website being public means a login UI is not itself protection for private assets. Authorization must be verified by the actual protected service and each sensitive operation; no embedded GitHub token. Private distribution requires an authorized mechanism, not a hidden link.

Connector design must be reviewed before implementation: loopback-only, short-lived authenticated sessions, origin/Host validation, replay protection, approved local user confirmation for privileged writes, narrow allowlisted operations, secure logging without secrets, no arbitrary PowerShell/shell execution. Browser local-network restrictions must be tested rather than bypassed. Customer files, credentials and backups remain local. Client IT approval and policy compliance are mandatory.

## Reusable baseline
- Gate Configurator R0010-HF8: UTF-8 wire checksum and preview/backup/restore.
- Gate Simulator S0004-HF2: synthetic local TCP/SIP2; not hardware or Arabic response verification.
- MEDAD SIP2 Manager R0001-C5: exact JAR/config package, scoped process cleanup, port/health checks and service rollback.
- Full fresh install/reinstall and failure recovery must be tested on Windows.

## Acceptance
No portal feature is marked operational until actual connector or authentication integration is verified. R0001 is a visual foundation only.
