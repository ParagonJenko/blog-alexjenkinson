interface FrontmatterParseOptions {
	arrayFields?: string[];
	numberFields?: string[];
	booleanFields?: string[];
}

export interface MarkdownContent {
	frontmatter: Record<string, any>;
	content: string;
	slug: string;
}



/**
 * Parses frontmatter from markdown content with type handling
 */
export const parseFrontmatter = (
	content: string,
	options: FrontmatterParseOptions = {}
): MarkdownContent => {
	const [, frontmatter = '', ...contentParts] = content.split('---');
	const mainContent = contentParts.join('---').trim();
	const frontmatterLines = frontmatter.trim().split('\n');
	const metadata: Record<string, any> = {};

	frontmatterLines.forEach((line) => {
		const [key, ...valueParts] = line.split(':').map((part) => part.trim());
		if (key && valueParts.length) {
			let value = valueParts.join(':').trim();

			// Remove quotes if present
			if (value.startsWith("'") && value.endsWith("'")) {
				value = value.slice(1, -1);
			}

			// Handle arrays
			if (options.arrayFields?.includes(key)) {
				metadata[key] =
					value.startsWith('[') && value.endsWith(']')
						? value
								.slice(1, -1)
								.split(',')
								.map((v) => v.trim().replace(/['"]/g, ''))
						: [];
			}
			// Handle numbers
			else if (options.numberFields?.includes(key)) {
				metadata[key] = !isNaN(Number(value)) ? Number(value) : 0;
			}
			// Handle booleans
			else if (options.booleanFields?.includes(key)) {
				metadata[key] = value === 'true';
			}
			// Default string handling
			else {
				metadata[key] = value;
			}
		}
	});

	return {
		frontmatter: metadata,
		content: mainContent,
		slug: '', // Will be set by the loading function
	};
};
