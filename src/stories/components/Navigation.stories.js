import {icon} from '../helpers.js';

const links = ['Overview', 'Specifications', 'Reviews', 'Downloads'];
const nav = (cls) => `<ul class="nav ${cls}" role="tablist">
	${links
		.map(
			(l, i) => `<li class="nav-item" role="presentation"><a aria-selected="${i === 0}" class="nav-link${i === 0 ? ' active' : ''}${i === 3 ? ' disabled' : ''}" href="#" role="tab">${l}</a></li>`
		)
		.join('\n\t')}
</ul>`;

export default {
	title: 'Components/Navigation',
	parameters: {
		docs: {
			description: {
				component: 'Tabs, underline and pill navs, the navigation bar and the vertical menubar. Tokens: **Navs** and **Navigation bars** categories.',
			},
		},
	},
};

export const Tabs = {render: () => nav('nav-tabs')};

export const Underline = {render: () => nav('nav-underline')};

export const Pills = {render: () => nav('nav-pills')};

export const NavigationBar = {
	name: 'Navigation bar',
	render: () => `<nav class="navbar navbar-expand-md navbar-underline navigation-bar navigation-bar-light">
	<div class="container-fluid container-fluid-max-xl">
		<div class="collapse navbar-collapse show">
			<div class="container-fluid container-fluid-max-xl">
				<ul class="navbar-nav">
					${['Dashboard', 'Orders', 'Products', 'Accounts']
						.map(
							(l, i) => `<li class="nav-item"><a class="nav-link${i === 1 ? ' active' : ''}" href="#"${i === 1 ? ' aria-current="page"' : ''}><span class="navbar-text-truncate">${l}</span></a></li>`
						)
						.join('')}
				</ul>
			</div>
		</div>
	</div>
</nav>`,
};

export const VerticalMenubar = {
	name: 'Vertical menubar',
	render: () => `<nav class="menubar menubar-transparent menubar-vertical-expand-md" style="max-width: 16rem">
	<div class="collapse menubar-collapse show">
		<ul class="nav nav-nested">
			<li class="nav-item"><a class="nav-link active" href="#" aria-current="page">Account settings</a></li>
			<li class="nav-item"><a class="nav-link" href="#">Addresses</a></li>
			<li class="nav-item"><a class="nav-link" href="#">Payment methods</a></li>
			<li class="nav-item"><a class="nav-link" href="#">Notifications</a></li>
		</ul>
	</div>
</nav>`,
};

export const MultiStep = {
	name: 'Multi-step nav',
	parameters: {docs: {description: {story: 'Meridian restyles the step indicator (`components/_multi-step-nav.scss`).'}}},
	render: () => `<ol class="multi-step-nav multi-step-indicator-label-top">
	${['Cart', 'Shipping', 'Payment', 'Review']
		.map((l, i) => {
			const state = i < 1 ? ' complete' : i === 1 ? ' active' : '';
			return `<li class="multi-step-item multi-step-item-expand${state}">
		<div class="multi-step-divider"></div>
		<div class="multi-step-indicator">
			<div class="multi-step-indicator-label">${l}</div>
			<a class="multi-step-icon" data-multi-step-icon="${i + 1}" href="#"${i === 1 ? ' aria-current="step"' : ''}>${i < 1 ? icon('check') : ''}</a>
		</div>
	</li>`;
		})
		.join('\n\t')}
</ol>`,
};
