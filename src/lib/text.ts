/**
 * Converts CMS descriptions into safe, readable preview text.
 * Blog descriptions are stored as Markdown/HTML-ish text, but are rendered
 * inside plain card paragraphs, so the markup must not leak into the UI.
 */
export const cleanPreviewText = (value?: string | null) => {
	if (!value) return "";

	return value
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
		.replace(/\*\*|__|~~|`/g, "")
		.replace(/<[^>]*>/g, " ")
		.replace(/&nbsp;?/gi, " ")
		.replace(/&amp;/gi, "&")
		.replace(/&quot;/gi, '"')
		.replace(/&#39;|&apos;/gi, "'")
		// Repair common UTF-8/Windows-1252 mojibake in imported CMS text.
		.replace(/\u00e2\u20ac\u2122/g, "\u2019")
		.replace(/\u00e2\u20ac\u0153/g, "\u201c")
		.replace(/\u00e2\u20ac\u009d/g, "\u201d")
		.replace(/\u00e2\u20ac\u201d/g, "\u2014")
		.replace(/\u00e2\u20ac\u0093/g, "\u2013")
		.replace(/\u00e2\u20ac\u00a6/g, "\u2026")
		.replace(/â€™/g, "’")
		.replace(/â€œ|â€/g, '"')
		.replace(/â€”/g, "—")
		.replace(/â€“/g, "–")
		.replace(/â€¦/g, "…")
		.replace(/\s+/g, " ")
		.trim();
};
