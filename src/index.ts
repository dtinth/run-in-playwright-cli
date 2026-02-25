import { execFileSync } from "child_process";
import type { Page } from "playwright-core";

/**
 * Runs a Playwright function with `playwright-cli`.
 *
 * Executes the provided function using the `playwright-cli run-code` command,
 * which runs in the browser context managed by the CLI daemon.
 *
 * **Important limitation**: The function cannot access any variables from the
 * calling scope. It is serialized to a string and executed in an isolated context.
 * Only the `page` parameter and `data` parameter are available inside the function.
 *
 * @param f - An async function that takes a Playwright Page and optional data.
 *           This function will be serialized and executed in the CLI daemon.
 *           Cannot reference external variables or closures.
 * @param data - Data to pass to the function. Can be accessed via the second parameter.
 *              Must be JSON-serializable.
 * @returns The raw stdout output from the playwright-cli run-code command.
 *         The caller is responsible for parsing this output.
 *
 * @example
 * ```typescript
 * const output = await runInPlaywrightCli(
 *   async (page, config) => {
 *     await page.goto(config.url);
 *     return JSON.stringify({ title: await page.title() });
 *   },
 *   { url: 'https://example.com' }
 * );
 * const result = JSON.parse(output);
 * ```
 */
export async function runInPlaywrightCli<TData>(
  f: (page: Page, data: TData) => any,
  data: TData,
): Promise<string> {
  const code = `async (__playwrightPage) => (${f.toString()})(__playwrightPage, ${JSON.stringify(data)})`;
  return execFileSync("playwright-cli", ["run-code", code], {
    encoding: "utf-8",
  });
}
