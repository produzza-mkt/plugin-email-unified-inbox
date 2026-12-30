import type { MessageCounts } from "@mailflare/plugin-sdk/host/hooks/types";

type FolderCounts = MessageCounts["folders"];

/** Number beside a combined view. The icon rail shows only unread mail, on every view that can hold it. */
export function viewCount(href: string, folders: FolderCounts, minimal: boolean): number {
	switch (href) {
		case "/inbox":
			return folders.inbox.unread;
		case "/promotions":
			return folders.promotions.unread;
		case "/drafts":
			return minimal ? 0 : folders.drafts.total;
		case "/scheduled":
			return minimal ? 0 : folders.scheduled.total;
		case "/snoozed":
			return minimal ? folders.snoozed.unread : 0;
		case "/archived":
			return minimal ? folders.archived.unread : 0;
		case "/spam":
			return minimal ? folders.spam.unread : 0;
		default:
			return 0;
	}
}

/** Text of the number, or null when there is nothing to show. */
export function countText(count: number | undefined): string | null {
	if (!count || count < 0) return null;
	return count > 99 ? "99+" : String(count);
}
