// src/data/articles.ts
var ARTICLE_CONSTRAINTS = {
	MAX_SLUG_LENGTH: 100,
	SLUG_PATTERN: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
	MAX_TITLE_LENGTH: 140,
	MAX_CATEGORY_LENGTH: 60,
	MAX_EXCERPT_LENGTH: 320,
	MAX_CONTENT_LENGTH: 25e3,
	MAX_COVER_URL_LENGTH: 1e3,
	MAX_TAGS: 10,
	MAX_READING_MINUTES: 120,
	MAX_AUTHOR_NAME_LENGTH: 80
};
function estimateReadingTimeMinutes(content) {
	const words = content.trim().split(/\s+/).filter(Boolean).length;
	const minutes = Math.ceil(words / 200);
	return Math.max(1, Math.min(ARTICLE_CONSTRAINTS.MAX_READING_MINUTES, minutes));
}
function parseArticleContent(content) {
	const lines = content.replace(/\r\n/g, "\n").split("\n");
	const blocks = [];
	let i = 0;
	while (i < lines.length) {
		const trimmed = lines[i].trim();
		if (!trimmed) {
			i += 1;
			continue;
		}
		if (trimmed.startsWith("```")) {
			const lang = trimmed.slice(3).trim() || void 0;
			const codeLines = [];
			i += 1;
			while (i < lines.length && !lines[i].trim().startsWith("```")) {
				codeLines.push(lines[i]);
				i += 1;
			}
			if (i < lines.length) i += 1;
			blocks.push({
				type: "code",
				lang,
				code: codeLines.join("\n")
			});
			continue;
		}
		if (trimmed.startsWith("### ")) {
			blocks.push({
				type: "h3",
				text: trimmed.slice(4).trim()
			});
			i += 1;
			continue;
		}
		if (trimmed.startsWith("## ")) {
			blocks.push({
				type: "h2",
				text: trimmed.slice(3).trim()
			});
			i += 1;
			continue;
		}
		if (trimmed.startsWith("> ")) {
			const quoteLines = [];
			while (i < lines.length && lines[i].trim().startsWith("> ")) {
				quoteLines.push(lines[i].trim().slice(2).trim());
				i += 1;
			}
			blocks.push({
				type: "quote",
				text: quoteLines.join(" ")
			});
			continue;
		}
		if (/^[-*]\s+/.test(trimmed)) {
			const items = [];
			while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
				items.push(lines[i].trim().replace(/^[-*]\s+/, "").trim());
				i += 1;
			}
			blocks.push({
				type: "list",
				items
			});
			continue;
		}
		const paraLines = [trimmed];
		i += 1;
		while (i < lines.length) {
			const nextTrimmed = lines[i].trim();
			if (!nextTrimmed || nextTrimmed.startsWith("```") || nextTrimmed.startsWith("## ") || nextTrimmed.startsWith("### ") || nextTrimmed.startsWith("> ") || /^[-*]\s+/.test(nextTrimmed)) break;
			paraLines.push(nextTrimmed);
			i += 1;
		}
		blocks.push({
			type: "paragraph",
			text: paraLines.join(" ")
		});
	}
	return blocks;
}
export { estimateReadingTimeMinutes as n, parseArticleContent as r, ARTICLE_CONSTRAINTS as t };
