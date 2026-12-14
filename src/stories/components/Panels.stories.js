import {icon} from '../helpers.js';

const panel = (title, body, open = true, cls = 'panel-secondary') => `<div class="panel ${cls}" role="tablist">
	<button aria-expanded="${open}" class="btn btn-unstyled collapse-icon panel-header panel-header-link${open ? '' : ' collapsed'}" role="tab" type="button">
		<span class="panel-title">${title}</span>
		<span class="collapse-icon-closed">${icon('angle-right')}</span>
		<span class="collapse-icon-open">${icon('angle-down')}</span>
	</button>
	<div class="panel-collapse collapse${open ? ' show' : ''}" role="tabpanel">
		<div class="panel-body">${body}</div>
	</div>
</div>`;

export default {
	title: 'Components/Panels',
	parameters: {docs: {description: {component: 'Collapsible panels and accordions. Tokens: **Panels** category.'}}},
};

export const Collapsible = {
	render: () =>
		`<div class="panel-group" style="max-width: 40rem">${panel('Shipping and returns', 'Free shipping on orders over $100. Returns accepted within 30 days.')}${panel(
			'Warranty',
			'Two-year limited warranty.',
			false
		)}${panel('Care instructions', 'Wipe clean with a dry cloth.', false)}</div>`,
};

export const Static = {
	render: () => `<div class="panel panel-secondary" style="max-width: 40rem">
	<div class="panel-header"><span class="panel-title">Order summary</span></div>
	<div class="panel-body">3 items · $248.00</div>
</div>`,
};
