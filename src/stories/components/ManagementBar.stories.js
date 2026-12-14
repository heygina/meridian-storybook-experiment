import {icon} from '../helpers.js';

export default {
	title: 'Patterns/Management bar',
	parameters: {docs: {description: {component: 'Toolbar above lists and tables: select all, filter, search and add.'}}},
};

export const Default = {
	render: () => `<nav class="management-bar management-bar-light navbar navbar-expand-md">
	<div class="container-fluid container-fluid-max-xl">
		<ul class="navbar-nav">
			<li class="nav-item"><div class="custom-control custom-checkbox"><label><input aria-label="Select all" class="custom-control-input" type="checkbox"><span class="custom-control-label"></span></label></div></li>
			<li class="nav-item"><button class="nav-link btn btn-unstyled" type="button"><span class="navbar-text-truncate">Filter and order</span> ${icon('caret-bottom')}</button></li>
			<li class="nav-item"><button aria-label="Reverse sort" class="nav-link nav-link-monospaced btn btn-unstyled" type="button">${icon('order-arrow')}</button></li>
		</ul>
		<div class="navbar-form navbar-form-autofit">
			<div class="input-group">
				<div class="input-group-item">
					<input aria-label="Search" class="form-control input-group-inset input-group-inset-after" placeholder="Search for..." type="text">
					<span class="input-group-inset-item input-group-inset-item-after"><button aria-label="Search" class="btn btn-unstyled" type="button">${icon('search')}</button></span>
				</div>
			</div>
		</div>
		<ul class="navbar-nav">
			<li class="nav-item"><button aria-label="Add" class="nav-btn nav-btn-monospaced btn btn-monospaced btn-primary" type="button">${icon('plus')}</button></li>
		</ul>
	</div>
</nav>`,
};
