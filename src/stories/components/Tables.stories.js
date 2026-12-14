import {icon} from '../helpers.js';

const rows = [
	['MX-200 Pressure Sensor', 'SKU-10482', '$148.00', ['success', 'In stock']],
	['TX-90 Temperature Probe', 'SKU-10313', '$62.50', ['warning', 'Low stock']],
	['FL-4 Flow Meter', 'SKU-10021', '$420.00', ['danger', 'Backorder']],
	['CN-12 Controller', 'SKU-10777', '$1,240.00', ['success', 'In stock']],
];

const table = (cls) => `<div class="table-responsive">
<table class="table ${cls}">
	<thead>
		<tr>
			<th class="table-cell-expand">Product</th>
			<th>SKU</th>
			<th class="text-right">Price</th>
			<th>Status</th>
			<th><span class="sr-only">Actions</span></th>
		</tr>
	</thead>
	<tbody>
		${rows
			.map(
				([name, sku, price, [s, label]]) => `<tr>
			<td class="table-cell-expand table-title"><a href="#">${name}</a></td>
			<td class="text-nowrap">${sku}</td>
			<td class="text-right">${price}</td>
			<td><span class="label label-${s}"><span class="label-item label-item-expand">${label}</span></span></td>
			<td><button aria-label="Actions for ${name}" class="btn btn-monospaced btn-sm btn-unstyled component-action" type="button">${icon('ellipsis-v')}</button></td>
		</tr>`
			)
			.join('\n\t\t')}
	</tbody>
</table>
</div>`;

export default {
	title: 'Components/Tables',
	parameters: {docs: {description: {component: 'Data tables. Meridian adjusts header buttons, hover and selected rows (`components/_tables.scss`). Tokens: **Tables** category.'}}},
};

export const List = {render: () => table('table-autofit table-list table-hover')};

export const Striped = {render: () => table('table-autofit table-striped')};

export const Small = {render: () => table('table-autofit table-sm')};
