import { readFileSync } from "fs";
import Papa from "papaparse";
import { runInPlaywrightCli } from "../src/index.ts";

// Read and parse CSV
const csvContent = readFileSync("example/rpachallenge.csv", "utf-8");
const parsed = Papa.parse(csvContent, { header: true, skipEmptyLines: true });
const rows = parsed.data as Array<Record<string, string>>;

console.log(`Loaded ${rows.length} rows from CSV`);

const result = await runInPlaywrightCli(async (page, rows) => {
  // Click start button
  await page.getByRole("button", { name: "Start" }).click();
  await page.waitForTimeout(500);

  // For each row, fill and submit the form
  for (const [index, row] of rows.entries()) {
    console.log(
      `Filling form ${index + 1}/${rows.length} for ${row["First Name"]}`,
    );
    for (const [key, value] of Object.entries(row)) {
      await page
        .getByRole("textbox")
        .locator("..")
        .filter({ hasText: key, visible: true })
        .getByRole("textbox")
        .fill(value);
    }
    await page.getByRole("button", { name: "Submit" }).click();
  }

  // Return final page state
  return await page.textContent("body");
}, rows);

console.log("Result:", result);
