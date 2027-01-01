import assert from "node:assert/strict";
import test from "node:test";
import { computeScreenshotTransform } from "./layout.ts";

test("preserves device aspect ratio when viewport height is smaller than device height", () => {
	const screenSize = { width: 430, height: 932 }; // iPhone 14 Pro Max
	const viewport = { width: 1440, height: 732 };
	const result = computeScreenshotTransform(screenSize, viewport);

	assert.ok(result.scale < 1);
	const renderedWidth = screenSize.width * result.scale;
	const renderedHeight = screenSize.height * result.scale;
	assert.ok(renderedHeight <= viewport.height + 1e-6);
	assert.ok(renderedWidth <= viewport.width + 1e-6);
	assert.ok(Math.abs(renderedWidth / renderedHeight - screenSize.width / screenSize.height) < 1e-6);
	assert.equal(result.transform, `scale(${result.scale})`);
	assert.equal(result.transformOrigin, "bottom center");
});

test("does not scale when device fits inside viewport", () => {
	const result = computeScreenshotTransform(
		{ width: 375, height: 667 },
		{ width: 1440, height: 900 },
	);
	assert.equal(result.scale, 1);
	assert.equal(result.transform, undefined);
});
