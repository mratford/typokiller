# Keep recording on this Mac unless the user shares it

This replaces the choice of listening addresses in [ADR 0001](0001-web-framework-job-runner-and-layout.md), [#79](https://github.com/mratford/typokiller/issues/79) and [#87](https://github.com/mratford/typokiller/issues/87). Both apps used to listen on all interfaces so the user could type on another computer.

## Why change it?

The apps have no login. Any device that could reach them could submit recordings or change keyboards. A device on the home network could connect directly even if Tailscale denied it access. The `Host` check protects against DNS rebinding, but a device can send an accepted address in that header.

## Decision

- typokiller listens on `127.0.0.1` on port 8000. With detailed recording enabled, keybr listens on `127.0.0.1` on both ports (3100 and 3101 in the installed service). Standalone keybr keeps its usual behaviour when recording is off.
- The user can share ports 3100 and 8000 with selected computers using [Tailscale Serve](https://tailscale.com/docs/reference/tailscale-cli/serve). The installer does not share them. Port 3101 stays on the Mac.
- Both apps still check `Host`. A local proxy can pass an existing `.local` name. Accepting that header does not open a network connection. In recording mode keybr skips the page redirect to its configured address, because `localhost` would point to the other computer. Sign-in and the sitemap still use the configured URL.

## Consequences

Programs on the Mac and computers allowed to connect can still use the apps without a login. The browser keeps progress separately for each address. The recordings stay in one database. [Setup and removal](../../README.md#type-on-another-computer) change sharing only. [Returning to the older code](../../README.md#return-to-the-previous-version) also restores direct access from the home network.
