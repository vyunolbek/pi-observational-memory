import { describe, expect, it } from "vitest";

import { readGateFromLedger } from "../src/index.js";
import type { Entry } from "../src/ledger/index.js";

function gateEntry(id: string, enabled: boolean): Entry {
	return { type: "custom", customType: "om.enabled", data: { enabled }, id };
}

describe("observational memory gate", () => {
	it("defaults to enabled when no gate entry exists", () => {
		expect(readGateFromLedger([])).toBe(true);
	});

	it("preserves an explicitly disabled state", () => {
		expect(readGateFromLedger([gateEntry("off", false)])).toBe(false);
	});

	it("uses the latest gate entry", () => {
		expect(readGateFromLedger([gateEntry("off", false), gateEntry("on", true)])).toBe(true);
		expect(readGateFromLedger([gateEntry("on", true), gateEntry("off", false)])).toBe(false);
	});

	it("defaults to enabled for malformed gate data", () => {
		expect(
			readGateFromLedger([{ type: "custom", customType: "om.enabled", data: { enabled: "yes" }, id: "bad" }]),
		).toBe(true);
	});
});
