# Use Unii in T3 Code

[Unii](https://github.com/saenidev/Unii) is a self-hosted assistant. Each T3 thread keeps its own transcript, approvals and running work. Threads on one Unii account can recall completed work from other projects. Use separate accounts when projects must stay private from one another.

## Connect a Mac

1. Use the [desktop integration branch](https://github.com/saenidev/t3code/tree/jun/unii-release) on the Mac that runs the T3 server. The official download links in this repository point to upstream builds.
2. [Build and install Unii’s Mac launcher](https://github.com/saenidev/Unii/blob/main/T3.md#build-and-install-the-mac-client). To get the absolute command path, run `echo "$HOME/.config/uniichat/uniichat-acp"` on that Mac.
3. In **Settings → Providers → Add provider → Show more → Local ACP command**, paste the printed path without arguments. Name the provider **Unii**. Keep the executable name `uniichat-acp` so this fork recognizes it.
4. Choose **Unii** and a model in the composer. Send `/unii status` to check the account and `/unii harness status` to check the current mode. From a phone, [connect to the same server](./remote-access.md).

Devices you pair with this fork stay signed in until you revoke them in **Settings → Sharing & access**. The 30-day limit in the remote access guide applies to official builds. Tokens from `t3 auth session issue` still expire after 30 days unless you pass `--ttl`.

## Choose where tools run

The **Unii · Codex**, **Unii · Claude Code** and **Unii · Antigravity** options affect models selected through Unii. Only the row for the current model’s provider applies. T3’s standalone providers keep their own settings.

- **MCP only** is the default. Unii provides the workspace tools.
- **Native** runs the provider’s CLI in the Mac project. Unii still supplies account memory, on-demand services and tracked jobs. The CLI can perform some actions within the approved workspace without another prompt.

Both modes use ACP to connect T3 to Unii. Change modes between turns. For example, send `/unii harness codex native` to use Codex’s local tools and `/unii harness codex mcp` to switch back. If Native is unavailable, check the CLI installation and login on the Mac. **Effort** controls reasoning. **Runtime** determines [thread permissions](./permission-modes.md).

[Compare tools, approvals and Mac screen access](https://github.com/saenidev/Unii/blob/main/T3.md#choose-the-execution-mode). Pi Builder inside Unii receives only its assignment. The standalone [Pi provider](./providers-pi.md) is configured separately.

## Correct a running task

Send a correction while Unii is working. You can include an image. An action already in progress may finish before the model reads the correction. Use **Queue** for a separate turn or **Stop** to cancel active work.

For a long test run, try asking _“Run the tests as a tracked Unii shell job and tell me when they finish.”_ Expand the command to see its output and exit status. Keep the host app open. Closing the provider ends tracked jobs. After a disconnect, use `/unii recover` and check what ran before retrying.

## View artwork on a phone

The [mobile branch](https://github.com/saenidev/t3code/tree/jun/unii-mobile) adds inline previews for local SVG files and a Unii provider icon. Ask for the SVG as a Markdown image on its own line. The file must be accessible to the connected T3 server.
