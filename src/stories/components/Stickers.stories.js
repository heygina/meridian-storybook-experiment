import {icon, row, stack} from '../helpers.js';

const STATUS = ['primary', 'secondary', 'info', 'success', 'warning', 'danger'];

export default {
	title: 'Components/Stickers',
	parameters: {docs: {description: {component: 'Avatars, initials and icon markers. Tokens: **Stickers** category.'}}},
};

export const Colors = {
	render: () => row(STATUS.map((s) => `<span class="sticker sticker-${s}"><span class="inline-item">${s.slice(0, 2).toUpperCase()}</span></span>`).join('')),
};

export const Sizes = {
	render: () =>
		row(
			['sm', '', 'lg', 'xl']
				.map((s) => `<span class="sticker sticker-circle sticker-primary${s ? ' sticker-' + s : ''}"><span class="inline-item">GC</span></span>`)
				.join('')
		),
};

export const WithIcons = {
	name: 'With icons',
	render: () =>
		stack(
			row(
				[
					['secondary', 'user'],
					['info', 'info-circle'],
					['success', 'check'],
					['warning', 'warning-full'],
				]
					.map(([s, i]) => `<span class="sticker sticker-${s}"><span class="inline-item">${icon(i)}</span></span>`)
					.join('')
			) +
				row(`<span class="sticker sticker-circle sticker-secondary sticker-user-icon sticker-lg"><span class="inline-item">${icon('user')}</span></span>`)
		),
};
