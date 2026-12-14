import {icon} from '../helpers.js';

export default {
	title: 'Components/Dropdowns',
	parameters: {
		docs: {description: {component: 'Dropdown menus, shown open. In Liferay the toggling is done by Clay\'s JavaScript. Tokens: **Dropdowns** category.'}},
	},
};

export const Menu = {
	render: () => `<div class="dropdown" style="display: flex; flex-direction: column; align-items: flex-start; min-height: 17rem">
	<button aria-expanded="true" aria-haspopup="true" class="btn btn-secondary dropdown-toggle" type="button">Actions <span class="inline-item inline-item-after">${icon('caret-bottom')}</span></button>
	<ul class="dropdown-menu show" style="position: static; margin-top: .25rem">
		<li class="dropdown-subheader" role="presentation">Item</li>
		<li><a class="dropdown-item" href="#"><span class="inline-item inline-item-before">${icon('pencil')}</span>Edit</a></li>
		<li><a class="dropdown-item active" href="#" aria-current="true"><span class="inline-item inline-item-before">${icon('copy')}</span>Duplicate</a></li>
		<li><a class="dropdown-item disabled" aria-disabled="true" href="#"><span class="inline-item inline-item-before">${icon('share')}</span>Share</a></li>
		<li class="dropdown-divider" role="presentation"></li>
		<li><button class="dropdown-item text-danger" type="button"><span class="inline-item inline-item-before">${icon('trash')}</span>Delete</button></li>
	</ul>
</div>`,
};
