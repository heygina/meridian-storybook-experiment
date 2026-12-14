import {icon} from '../helpers.js';

const pagination = (size = '') => `<ul class="pagination${size ? ' pagination-' + size : ''}">
	<li class="page-item disabled"><a aria-label="Previous page" class="page-link" href="#" tabindex="-1">${icon('angle-left')}</a></li>
	<li class="page-item active"><a aria-current="page" class="page-link" href="#">1</a></li>
	<li class="page-item"><a class="page-link" href="#">2</a></li>
	<li class="page-item"><a class="page-link" href="#">3</a></li>
	<li class="page-item"><span class="page-link">…</span></li>
	<li class="page-item"><a class="page-link" href="#">12</a></li>
	<li class="page-item"><a aria-label="Next page" class="page-link" href="#">${icon('angle-right')}</a></li>
</ul>`;

export default {
	title: 'Components/Pagination',
	parameters: {docs: {description: {component: 'Page navigation for long lists. Tokens: **Pagination** category.'}}},
};

export const Default = {render: () => pagination()};

export const Sizes = {render: () => `${pagination('lg')}<br>${pagination('sm')}`};

export const PaginationBar = {
	name: 'Pagination bar',
	render: () => `<div class="pagination-bar">
	<div class="dropdown pagination-items-per-page">
		<button class="dropdown-toggle page-link" type="button">20 items <span class="inline-item inline-item-after">${icon('caret-double-l')}</span></button>
	</div>
	<div class="pagination-results">Showing 1 to 20 of 238 entries.</div>
	${pagination()}
</div>`,
};
