import {icon} from '../helpers.js';

const item = (initials, title, subtitle, status) => `<li class="list-group-item list-group-item-flex">
		<div class="autofit-col"><span class="sticker sticker-circle sticker-secondary"><span class="inline-item">${initials}</span></span></div>
		<div class="autofit-col autofit-col-expand">
			<p class="list-group-title text-truncate"><a href="#">${title}</a></p>
			<p class="list-group-subtitle text-truncate">${subtitle}</p>
			<div class="list-group-detail"><span class="label label-${status[0]}"><span class="label-item label-item-expand">${status[1]}</span></span></div>
		</div>
		<div class="autofit-col"><button aria-label="More actions" class="btn btn-monospaced btn-sm btn-unstyled component-action" type="button">${icon('ellipsis-v')}</button></div>
	</li>`;

export default {
	title: 'Components/List group',
	parameters: {docs: {description: {component: 'Lists of records. Meridian adjusts `list-group-flush` and notification lists.'}}},
};

export const Default = {
	render: () => `<ul class="list-group" style="max-width: 40rem">
	<li class="list-group-header"><h3 class="list-group-header-title">Recent orders</h3></li>
	${item('AC', 'Order #10482 · Acme Corp', 'Placed Dec 9, 2026 · 14 items', ['success', 'Shipped'])}
	${item('NW', 'Order #10481 · Northwind', 'Placed Dec 8, 2026 · 3 items', ['warning', 'Pending'])}
	${item('KS', 'Order #10477 · Kessler', 'Placed Dec 5, 2026 · 1 item', ['danger', 'On hold'])}
</ul>`,
};

export const Flush = {
	render: () => `<ul class="list-group list-group-flush" style="max-width: 40rem">
	${item('AR', 'Alex Rivera', 'Product owner', ['info', 'Reviewer'])}
	${item('SP', 'Sam Patel', 'Platform engineering', ['secondary', 'Viewer'])}
</ul>`,
};
