# ACSJZ Technical Portal

**R0001 — website foundation** for a future private technician portal.

The frontend is intentionally public and informational. It does not read Windows files, execute commands, launch services, contact a connector, authenticate users, or include customer records or credentials. The Gate Configurator, Gate Simulator and MEDAD SIP2 Manager remain separate standalone products.

## Prerequisites

Node.js 22+ and npm for development checks and the local preview. No npm packages are required. No Python, Java or .NET SDK is needed for this frontend. Windows PowerShell script restrictions can be respected by using `npm.cmd`.

## Local development (Windows PowerShell)

```powershell
Set-Location "D:\ACSJZ Technical Portal"
npm.cmd run check
npm.cmd run build
npm.cmd start
```

Open http://127.0.0.1:8765/ in a browser. Stop the local preview with Ctrl+C. The preview server binds to loopback only and serves the UI assets and index. It is not a client connector. The build creates a static `dist/` directory and SHA-256 manifest, but GitHub Pages can serve the source root directly.

## GitHub Pages

After reviewing and committing the public frontend, push the main branch. In the repository settings, configure Pages to deploy from the main branch, root folder. Use the live URL supplied by GitHub after deployment. The project uses relative asset URLs and hash navigation; no server-side routing or backend is required.

Do not publish the Windows application source, customer backups, credentials, private installer assets or access tokens in this public repository.

## Next revisions

1. Firebase authentication and explicit authorized-account checks (R0002 candidate).
2. Approved Local Connector, bound to local loopback, with independently verified authorization.
3. Integration of the existing engines behind restricted, audited local operations.

See [architecture notes](docs/ARCHITECTURE.md) and [changelog](CHANGELOG.md).
