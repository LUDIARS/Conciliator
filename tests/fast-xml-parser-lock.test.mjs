import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { readFastXmlParserLock } from "./contracts/fast-xml-parser-lock.mjs";
import lockContract from "./contracts/fast-xml-parser-lock.contract.mjs";

it("locks fast-xml-parser to a patched 5.x release", () => {
  const lock = JSON.parse(readFileSync(new URL("../package-lock.json", import.meta.url), "utf8"));
  expect(lockContract.post(readFastXmlParserLock(lock))).toBe(true);
});
