# run-in-playwright-cli

A library that runs a function with `playwright-cli`. May be useful for RPA scripts with human in the loop.

## Prerequisites

You must have `playwright-cli` installed and a browser session running:

```bash
# Install playwright-cli globally
npm install -g @playwright/cli

# Start a browser session
playwright-cli open https://rpachallenge.com --headed --persistent
```

## Usage

```typescript
import { runInPlaywrightCli } from "run-in-playwright-cli";

// Run Playwright code in the CLI daemon
const output = await runInPlaywrightCli(
  async (page, config) => {
    // The function is serialized and executed in the CLI daemon
    // Only page and config are available (no external variable closures!)
    await page.goto(config.url);
    return {
      title: await page.title(),
      url: page.url(),
    };
  },
  { url: "https://example.com" },
);

// Parse the output
console.log(output); // "Example Domain"
```

## Example

```sh
# Launch RPA challenge
playwright-cli open --headed https://rpachallenge.com

# Complete the challenge using the script
node example/rpachallenge.ts
```
