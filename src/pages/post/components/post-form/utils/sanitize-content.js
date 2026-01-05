export const sanitizeContent = (content) =>
	content
		.replace(/ +/, ' ')
		.replaceAll('<div><br>', '\n')
		.replaceAll('<div>', '\n')
		.replaceAll('</div>', '')
		.replaceAll('<br>', '');
