export const normalizeText = (name: string): string =>
	name.toLowerCase().replace(/[^a-z]/g, '');
