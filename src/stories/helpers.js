// Small helpers shared by the stories. Stories return Clay/Meridian HTML strings,
// which is exactly the markup Liferay renders, so the source tab is copy-pasteable.

export const icon = (name, extra = '') =>
	`<svg class="lexicon-icon lexicon-icon-${name}${extra ? ' ' + extra : ''}" focusable="false" role="presentation"><use href="meridian/spritemap.svg#${name}"></use></svg>`;

export const row = (content, gap = 3) =>
	`<div class="d-flex flex-wrap align-items-center" style="gap: var(--spacer-${gap})">${content}</div>`;

export const stack = (content, gap = 3) =>
	`<div class="d-flex flex-column" style="gap: var(--spacer-${gap})">${content}</div>`;

// Neutral placeholder image (no external requests)
export const placeholderImage = (label = 'Image', hue = 220) =>
	'data:image/svg+xml,' +
	encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},70%,92%)"/><stop offset="1" stop-color="hsl(${hue + 30},60%,80%)"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><text x="320" y="190" font-family="Inter,Arial" font-size="28" fill="hsl(${hue},30%,35%)" text-anchor="middle">${label}</text></svg>`
	);

export const STATUSES = ['primary', 'secondary', 'info', 'success', 'warning', 'danger'];
