import assert from "node:assert/strict";
import { test } from "node:test";
import { countText, viewCount } from "../src/components/nav-counts.ts";

const folder = (total, unread) => ({ total, unread });
const folders = {
	inbox: folder(9, 1),
	promotions: folder(9, 2),
	starred: folder(9, 3),
	snoozed: folder(9, 4),
	sent: folder(9, 0),
	scheduled: folder(5, 0),
	drafts: folder(6, 0),
	archived: folder(9, 7),
	spam: folder(9, 8),
	trash: folder(9, 9),
};

test("the icon rail counts only unread mail", () => {
	const shown = (href) => viewCount(href, folders, true);
	assert.deepEqual(["/inbox", "/promotions", "/snoozed", "/archived", "/spam"].map(shown), [1, 2, 4, 7, 8]);
	assert.deepEqual(["/drafts", "/scheduled", "/starred", "/sent", "/trash", "/subscriptions"].map(shown), [0, 0, 0, 0, 0, 0]);
});

test("the wide menu keeps its numbers", () => {
	const shown = (href) => viewCount(href, folders, false);
	assert.deepEqual(["/inbox", "/promotions", "/drafts", "/scheduled"].map(shown), [1, 2, 6, 5]);
	assert.deepEqual(["/snoozed", "/archived", "/spam", "/trash"].map(shown), [0, 0, 0, 0]);
});

test("nothing unread shows nothing, and large numbers are cut", () => {
	assert.equal(countText(0), null);
	assert.equal(countText(undefined), null);
	assert.equal(countText(1), "1");
	assert.equal(countText(99), "99");
	assert.equal(countText(100), "99+");
});
