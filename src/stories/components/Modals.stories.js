import {icon} from '../helpers.js';

const modal = (size, title, body, primary = 'Save') => `<div class="modal-dialog${size ? ' modal-' + size : ''}" style="margin: 0; pointer-events: auto">
	<div class="modal-content">
		<div class="modal-header">
			<div class="modal-title">${title}</div>
			<button aria-label="Close" class="close" type="button">${icon('times')}</button>
		</div>
		<div class="modal-body">${body}</div>
		<div class="modal-footer">
			<div class="modal-item-last">
				<div class="btn-group">
					<div class="btn-group-item"><button class="btn btn-secondary" type="button">Cancel</button></div>
					<div class="btn-group-item"><button class="btn btn-primary" type="button">${primary}</button></div>
				</div>
			</div>
		</div>
	</div>
</div>`;

export default {
	title: 'Components/Modals',
	parameters: {
		docs: {description: {component: 'Modal dialogs, shown inline without the backdrop so they can be reviewed side by side. Tokens: **Modals** category.'}},
	},
};

export const Default = {
	render: () => modal('', 'Rename folder', `<div class="form-group mb-0"><label for="m-name">Name</label><input class="form-control" id="m-name" value="Brand assets"></div>`),
};

export const Small = {
	render: () => modal('sm', 'Delete item?', '<p class="mb-0">This can\'t be undone.</p>', 'Delete'),
};

export const Large = {
	render: () =>
		modal(
			'lg',
			'Terms and conditions',
			'<p>Longer content sits in a large modal. Use it for forms with several fields or content people need to read before confirming.</p><p class="mb-0">Keep the primary action on the right and the dismissive action beside it.</p>',
			'Accept'
		),
};
