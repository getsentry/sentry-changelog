---
title: "Sentry CLI 4.0: It's just `sentry` now"
slug: sentry-cli-4
summary: Sentry CLI v4 is a ground-up rewrite of sentry-cli. The command is now just sentry, and it lets you and your agents work with Sentry data from the terminal.
broadcastCategory: announcement
published: false
---

Sentry CLI v4 is a ground-up rewrite of `sentry-cli`, now in TypeScript, and the command is just `sentry`. It still uploads your source maps and debug files. Now you and your agents can also work with Sentry data from the terminal.

## What's new

- **Easier login:** `sentry auth login` signs you in with a short code in your browser, so you don't have to make tokens by hand. Run it again to add another account. Commands pick the right account automatically.
- **Project detection:** the CLI finds your project from DSNs in your code, `.env` files, or `SENTRY_DSN`. You can also pass `<org>/<project>`.
- **`sentry api`:** make authenticated calls to the [Sentry API](https://docs.sentry.io/api/).
- **`sentry mcp`:** run a local MCP server that uses the same login.
- **Agent skills:** skills ship inside the binary, and `sentry cli setup` installs them. See [agentic usage](https://cli.sentry.dev/agentic-usage/).
- **`sentry local`:** see your app's errors, traces, and logs in the terminal or at [local.sentry.dev](https://local.sentry.dev/) while you develop. No account needed. It replaces Spotlight.
- **`sentry wizard`:** set up the Sentry SDK in your project. It replaces `@sentry/wizard`.
- **Dashboards in your terminal:** `sentry dashboard view` shows your Sentry dashboards.
- **Typed library:** use the CLI from Node with `import createSentrySDK from "sentry"`.

## Install

```bash
curl https://cli.sentry.dev/install | bash
# or
brew install getsentry/tools/sentry
# or
npm install sentry
```

## Upgrading from v3

v4 has breaking changes. The [migration guide](https://cli.sentry.dev/migrating-from-v3/) covers them, along with a [drop-in compatibility shim](https://cli.sentry.dev/migrating-from-v3/#drop-in-compatibility-shim) and a codemod for npm users:

```bash
npx codemod@latest @getsentry/cli3to4
```

See the [CLI documentation](https://cli.sentry.dev/) for everything else, and the [release notes](https://github.com/getsentry/toolkit/releases/tag/cli%404.0.0) for the full list of changes.
