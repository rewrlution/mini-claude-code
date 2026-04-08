import Anthropic from "@anthropic-ai/sdk"
import * as readline from "readline"

// ============================================================
// WEEK 1: The Core Agent Loop
// ============================================================
// Your goal: build a CLI agent that can read files, write files,
// and run shell commands — driven by Claude.
//
// By the end, running `bun start` should give you a REPL where
// you can type things like:
//   > read the file src/index.ts and summarize it
//   > create a file called hello.txt with "hello world" in it
//   > run `ls -la` and tell me what you see
//
// Work through the TODOs below in order. Each one builds on the last.
// ============================================================

const client = new Anthropic()

// ============================================================
// PART 1: Define your tools
// ============================================================
// Tools tell Claude what actions it can take. Each tool has:
//   - name: how Claude refers to it
//   - description: what it does (Claude reads this to decide when to use it)
//   - input_schema: JSON Schema defining the parameters
//
// TODO: Define three tools — read_file, write_file, bash
// Use the Anthropic SDK's Tool type: Anthropic.Tool[]
// ============================================================

const tools: Anthropic.Tool[] = [
  // TODO: read_file tool
  // input: { path: string }
  // description: reads the contents of a file at the given path

  // TODO: write_file tool
  // input: { path: string, content: string }
  // description: writes content to a file, creating it if it doesn't exist

  // TODO: bash tool
  // input: { command: string }
  // description: executes a shell command and returns its output
]

// ============================================================
// PART 2: Execute tools
// ============================================================
// When Claude calls a tool, you need to actually run it.
// This function receives a tool name + input, runs it, and returns the result.
//
// TODO: implement each case
// Hints:
//   - read_file: use Bun.file(path).text()
//   - write_file: use Bun.write(path, content)
//   - bash: use Bun.spawnSync(["bash", "-c", command])
// ============================================================

async function executeTool(name: string, input: Record<string, string>): Promise<string> {
  switch (name) {
    case "read_file": {
      // TODO
      throw new Error("not implemented")
    }
    case "write_file": {
      // TODO
      throw new Error("not implemented")
    }
    case "bash": {
      // TODO
      throw new Error("not implemented")
    }
    default:
      return `Unknown tool: ${name}`
  }
}

// ============================================================
// PART 3: The agent loop
// ============================================================
// This is the heart of the whole system. The loop:
//   1. Send messages + tools to Claude
//   2. If Claude returns text, print it and stop
//   3. If Claude calls a tool, execute it, append the result, go to 1
//
// This loop is what makes Claude an "agent" rather than just a chatbot —
// it can take actions and react to results before giving a final answer.
//
// TODO: implement the loop
// Type hint: messages is Anthropic.MessageParam[]
// ============================================================

async function runAgentLoop(messages: Anthropic.MessageParam[]): Promise<void> {
  // TODO:
  // - call client.messages.create() with your model, tools, and messages
  // - check response.stop_reason:
  //     "end_turn"   → print the text response, return
  //     "tool_use"   → find the tool_use blocks, execute each, collect results,
  //                    append assistant message + tool_result message, loop again
  //
  // Model to use: "claude-haiku-3-5-20241022" (cheap and fast for dev)
  // Max tokens: 4096 is fine for now
}

// ============================================================
// PART 4: The REPL
// ============================================================
// A simple read-eval-print loop so you can chat with your agent.
// This part is done for you — once Parts 1–3 work, this will work too.
// ============================================================

async function main() {
  const messages: Anthropic.MessageParam[] = []

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  console.log('Mini Claude Code — Week 1')
  console.log('Type your message, or "exit" to quit.\n')

  const ask = () => {
    rl.question("> ", async (input) => {
      const trimmed = input.trim()
      if (!trimmed || trimmed === "exit") {
        rl.close()
        return
      }

      messages.push({ role: "user", content: trimmed })

      try {
        await runAgentLoop(messages)
      } catch (err) {
        console.error("Error:", err)
      }

      ask()
    })
  }

  ask()
}

main()
