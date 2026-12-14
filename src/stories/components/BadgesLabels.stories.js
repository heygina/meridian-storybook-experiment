import {icon, row, stack} from '../helpers.js';

const STATUS = ['primary', 'secondary', 'info', 'success', 'warning', 'danger'];

export default {
	title: 'Components/Badges and labels',
	parameters: {
		docs: {
			description: {
				component:
					'**Badges** show counts; **labels** tag status or category. Meridian adds translucent variants. Tokens: **Labels** category and status colors.',
			},
		},
	},
};

export const Badges = {
	render: () =>
		stack(
			row(STATUS.map((s) => `<span class="badge badge-${s}"><span class="badge-item badge-item-expand">${s === 'danger' ? '99+' : '8'}</span></span>`).join('')) +
				row(STATUS.map((s) => `<span class="badge badge-translucent badge-${s}"><span class="badge-item badge-item-expand">12</span></span>`).join(''))
		),
};

export const Labels = {
	render: () =>
		stack(
			row(STATUS.map((s) => `<span class="label label-${s}"><span class="label-item label-item-expand">${s}</span></span>`).join('')) +
				row(STATUS.map((s) => `<span class="label label-translucent label-${s}"><span class="label-item label-item-expand">${s}</span></span>`).join('')) +
				row(STATUS.slice(0, 4).map((s) => `<span class="label label-lg label-${s}"><span class="label-item label-item-expand">Large ${s}</span></span>`).join(''))
		),
};

export const DismissibleLabels = {
	name: 'Dismissible labels',
	render: () =>
		row(
			['Accessories', 'In stock', 'Under $50']
				.map(
					(t) => `<span class="label label-dismissible label-secondary"><span class="label-item label-item-expand">${t}</span><span class="label-item label-item-after"><button aria-label="Remove ${t}" class="close" type="button">${icon('times-small')}</button></span></span>`
				)
				.join('')
		),
};
