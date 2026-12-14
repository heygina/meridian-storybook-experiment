import {icon, stack} from '../helpers.js';

const wrap = (html) => `<div style="max-width: 32rem">${html}</div>`;

export default {
	title: 'Components/Forms',
	parameters: {docs: {description: {component: 'Text inputs, selects, checkboxes, radios, toggles and validation states. Tokens: **Forms** category.'}}},
};

export const TextInputs = {
	name: 'Text inputs',
	render: () =>
		wrap(`<div class="form-group">
	<label for="f-name">Full name <span class="reference-mark">${icon('asterisk')}</span></label>
	<input class="form-control" id="f-name" placeholder="Jane Smith" type="text">
</div>
<div class="form-group">
	<label for="f-email">Email</label>
	<input class="form-control" id="f-email" type="email" value="jane@example.com">
	<div class="form-text">We'll only use this to send order updates.</div>
</div>
<div class="form-group">
	<label for="f-disabled">Disabled</label>
	<input class="form-control" disabled id="f-disabled" type="text" value="Can't change this">
</div>
<div class="form-group">
	<label for="f-msg">Message</label>
	<textarea class="form-control" id="f-msg" rows="3"></textarea>
</div>
<div class="form-group">
	<label for="f-select">Country</label>
	<select class="form-control" id="f-select"><option>United States</option><option>Spain</option><option>Japan</option></select>
</div>`),
};

export const Sizes = {
	render: () =>
		wrap(
			stack(
				['lg', '', 'sm']
					.map((s) => `<input aria-label="Size ${s || 'default'}" class="form-control${s ? ' form-control-' + s : ''}" placeholder="${s || 'default'}" type="text">`)
					.join(''),
				2
			)
		),
};

export const Validation = {
	render: () =>
		wrap(`<div class="form-group has-error">
	<label for="f-err">Password</label>
	<input aria-describedby="f-err-msg" class="form-control" id="f-err" type="password" value="123">
	<div class="form-feedback-group"><div class="form-feedback-item" id="f-err-msg"><span class="form-feedback-indicator">${icon('exclamation-full')}</span> Use at least 8 characters.</div></div>
</div>
<div class="form-group has-warning">
	<label for="f-warn">Username</label>
	<input class="form-control" id="f-warn" type="text" value="jane">
	<div class="form-feedback-group"><div class="form-feedback-item"><span class="form-feedback-indicator">${icon('warning-full')}</span> This name is similar to an existing account.</div></div>
</div>
<div class="form-group has-success">
	<label for="f-ok">Promo code</label>
	<input class="form-control" id="f-ok" type="text" value="WINTER25">
	<div class="form-feedback-group"><div class="form-feedback-item"><span class="form-feedback-indicator">${icon('check-circle-full')}</span> Code applied.</div></div>
</div>`),
};

export const InputGroups = {
	name: 'Input groups',
	render: () =>
		wrap(
			stack(`<div class="input-group">
	<div class="input-group-item input-group-item-shrink input-group-prepend"><span class="input-group-text">$</span></div>
	<div class="input-group-item input-group-append"><input aria-label="Amount" class="form-control" type="text" value="120.00"></div>
</div>
<div class="input-group">
	<div class="input-group-item">
		<input aria-label="Search" class="form-control input-group-inset input-group-inset-after" placeholder="Search products" type="text">
		<span class="input-group-inset-item input-group-inset-item-after"><button aria-label="Search" class="btn btn-unstyled" type="button">${icon('search')}</button></span>
	</div>
</div>
<div class="input-group input-group-lg">
	<div class="input-group-item"><input aria-label="Email" class="form-control" placeholder="Email address" type="email"></div>
	<div class="input-group-item input-group-item-shrink"><button class="btn btn-primary" type="button">Subscribe</button></div>
</div>`)
		),
};

export const CheckboxesAndRadios = {
	name: 'Checkboxes and radios',
	render: () => `<fieldset class="mb-3"><legend class="h6">Notifications</legend>
${['Email', 'SMS', 'Push (disabled)']
	.map(
		(l, i) => `<div class="custom-control custom-checkbox"><label><input class="custom-control-input" type="checkbox"${i === 0 ? ' checked' : ''}${i === 2 ? ' disabled' : ''}><span class="custom-control-label"><span class="custom-control-label-text">${l}</span></span></label></div>`
	)
	.join('\n')}
</fieldset>
<fieldset><legend class="h6">Shipping</legend>
${['Standard', 'Express', 'Pick up in store']
	.map(
		(l, i) => `<div class="custom-control custom-radio"><label><input class="custom-control-input" name="ship" type="radio"${i === 0 ? ' checked' : ''}><span class="custom-control-label"><span class="custom-control-label-text">${l}</span></span></label></div>`
	)
	.join('\n')}
</fieldset>`,
};

export const ToggleSwitch = {
	name: 'Toggle switch',
	render: () =>
		stack(
			['Dark mode', 'Email digest'].map(
				(l, i) => `<label class="toggle-switch"><span class="toggle-switch-check-bar"><input class="toggle-switch-check" role="switch" type="checkbox"${i ? ' checked' : ''}><span aria-hidden="true" class="toggle-switch-bar"><span class="toggle-switch-handle"></span></span></span><span class="toggle-switch-label">${l}</span></label>`
			).join(''),
			2
		),
};

export const Range = {
	render: () => wrap(`<div class="form-group"><label for="f-range">Volume</label><div class="clay-range"><input class="form-control-range" id="f-range" max="100" min="0" type="range" value="40"></div></div>`),
};
