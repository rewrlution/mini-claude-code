# Week 1: The Core Agent Loop + Tool Use

> **Goal:** Build a working CLI agent that can read files, write files, and run shell commands — in ~300 lines of TypeScript.

## Prerequisites: Environment Setup

Before writing any code, make sure your environment is ready.

### 1. Install Bun

Bun is our runtime. It executes TypeScript natively without a build step, has a fast package manager, and is what the real Claude Code uses.

**macOS / Linux:**
```bash
curl -fsSL https://bun.sh/install | bash
```

Then restart your terminal and verify:
```bash
bun --version  # should print >= 1.3.5
```

**Windows:** Use WSL2, then run the command above inside WSL. Bun's native Windows support is still experimental.

> Further reading: [Bun docs](https://bun.sh/docs) — worth skimming the "Runtime" and "Package manager" sections.

### 2. Get an Anthropic API Key

You need API access to Claude.

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an account and navigate to **API Keys**
3. Generate a new key
4. Set it as an environment variable:

```bash
export ANTHROPIC_API_KEY=sk-ant-...
```

Add that line to your `~/.zshrc` or `~/.bashrc` so it persists.

> API usage costs money. For this tutorial, you'll spend roughly $0.01–$0.10 per session depending on how much you test. Use `claude-haiku-3-5` during development to keep costs low, then switch to `claude-sonnet-4-5` for final testing.

### 3. Verify Your Setup

```bash
bun --version
echo $ANTHROPIC_API_KEY  # should print your key (not empty)
```

If both work, you're ready.

---

## What's Already Set Up in `week1/start`

Check out the starter branch:

```bash
git checkout week1/start
```

Here's what's pre-configured and why:

- **`package.json`** — Bun project with `@anthropic-ai/sdk` and `typescript` installed. We use the official Anthropic SDK rather than raw `fetch` because it handles streaming, retries, and type safety out of the box. [SDK docs](https://docs.anthropic.com/en/api/getting-started)
- **`tsconfig.json`** — TypeScript in strict mode with `ESNext` target. Strict mode catches real bugs. ESNext gives us top-level `await` which we'll use extensively.
- **`src/index.ts`** — Entry point with stubs and `TODO` comments. This is where you build everything in Week 1.
- **`.env.example`** — Shows what environment variables are needed. Copy to `.env` and fill in your key.

**What you build:** Everything inside `src/index.ts` — the agent loop, tool definitions, tool execution, and the REPL.

---

## Coming soon

Full lesson content in progress.
