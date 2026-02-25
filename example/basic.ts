import { runInPlaywrightCli } from "../src/index.ts";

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
