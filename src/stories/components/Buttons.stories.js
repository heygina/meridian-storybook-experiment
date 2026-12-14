import {icon, row} from '../helpers.js';

const VARIANTS = ['primary', 'secondary', 'outline-primary', 'outline-secondary', 'link', 'unstyled'];

export default {
	title: 'Components/Buttons',
	parameters: {
		docs: {
			description: {
				component:
					'Clay buttons styled by Meridian. Tokens: **Buttons** category in the Style Book (`--btn-*`). Meridian adds translucent buttons and a dark (inverted) set for use on dark backgrounds.',
			},
		},
	},
	argTypes: {
		label: {control: 'text'},
		variant: {control: 'select', options: VARIANTS},
		size: {control: 'inline-radio', options: ['default', 'lg', 'sm', 'xs']},
		disabled: {control: 'boolean'},
		iconBefore: {control: 'select', options: ['none', 'plus', 'check', 'download', 'shopping-cart']},
	},
	args: {label: 'Button', variant: 'primary', size: 'default', disabled: false, iconBefore: 'none'},
	render: ({label, variant, size, disabled, iconBefore}) =>
		`<button class="btn btn-${variant}${size !== 'default' ? ' btn-' + size : ''}" type="button"${disabled ? ' disabled' : ''}>${
			iconBefore !== 'none' ? `<span class="inline-item inline-item-before">${icon(iconBefore)}</span>` : ''
		}${label}</button>`,
};

export const Playground = {};

export const Variants = {
	render: () =>
		row(VARIANTS.map((v) => `<button class="btn btn-${v}" type="button">${v.replace('-', ' ')}</button>`).join('')),
};

export const Sizes = {
	render: () =>
		row(
			['lg', '', 'sm', 'xs']
				.map((s) => `<button class="btn btn-primary${s ? ' btn-' + s : ''}" type="button">${s || 'default'}</button>`)
				.join('')
		),
};

export const Disabled = {
	render: () =>
		row(VARIANTS.slice(0, 4).map((v) => `<button class="btn btn-${v}" disabled type="button">${v.replace('-', ' ')}</button>`).join('')),
};

export const WithIcons = {
	name: 'With icons',
	render: () =>
		row(`
			<button class="btn btn-primary" type="button"><span class="inline-item inline-item-before">${icon('plus')}</span>Add item</button>
			<button class="btn btn-secondary" type="button">Next<span class="inline-item inline-item-after">${icon('angle-right')}</span></button>
			<button aria-label="Add" class="btn btn-monospaced btn-primary" type="button">${icon('plus')}</button>
			<button aria-label="Settings" class="btn btn-monospaced btn-secondary" type="button">${icon('cog')}</button>
			<button aria-label="More actions" class="btn btn-monospaced btn-unstyled" type="button">${icon('ellipsis-v')}</button>`),
};

export const Translucent = {
	render: () =>
		row(
			['primary', 'secondary', 'info', 'success', 'warning', 'danger']
				.map((v) => `<button class="btn btn-translucent btn-${v}" type="button">${v}</button>`)
				.join('')
		),
};

export const DarkInverted = {
	name: 'Dark (inverted)',
	parameters: {docs: {description: {story: 'Wrap in `.clay-dark` (or add it to the button) on dark surfaces. Uses the `button-*-inverted` tokens.'}}},
	render: () =>
		`<div class="clay-dark p-4" style="background: var(--gray-900); border-radius: var(--border-radius-lg)">${row(
			['primary', 'secondary', 'outline-primary']
				.map((v) => `<button class="btn btn-${v}" type="button">${v.replace('-', ' ')}</button>`)
				.join('')
		)}</div>`,
};

export const ButtonGroup = {
	name: 'Button group',
	render: () => `
		<div class="btn-group" role="group" aria-label="View">
			<button class="btn btn-secondary active" type="button">Cards</button>
			<button class="btn btn-secondary" type="button">List</button>
			<button class="btn btn-secondary" type="button">Table</button>
		</div>`,
};
