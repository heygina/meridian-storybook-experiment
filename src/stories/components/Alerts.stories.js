import {icon, stack} from '../helpers.js';

const alertIcon = {info: 'info-circle', success: 'check-circle-full', warning: 'warning-full', danger: 'exclamation-full'};
const cap = (s) => s[0].toUpperCase() + s.slice(1);

const alert = (type, {extra = '', dismissible = false, text} = {}) => `<div class="alert alert-${type}${dismissible ? ' alert-dismissible' : ''}${extra}" role="alert">
	<div class="alert-autofit-row autofit-row">
		<div class="autofit-col"><div class="autofit-section"><span class="alert-indicator">${icon(alertIcon[type])}</span></div></div>
		<div class="autofit-col autofit-col-expand"><div class="autofit-section"><strong class="lead">${cap(type)}:</strong> ${text || `This is a ${type} message.`}</div></div>
	</div>${dismissible ? `\n\t<button aria-label="Close" class="close" type="button">${icon('times')}</button>` : ''}
</div>`;

export default {
	title: 'Components/Alerts',
	parameters: {
		docs: {description: {component: 'Clay alerts with Meridian status colors. Tokens: **Alerts** and the status sets in **Color system**.'}},
	},
};

export const Default = {render: () => stack(['info', 'success', 'warning', 'danger'].map((t) => alert(t)).join(''), 2)};

export const Dismissible = {render: () => alert('info', {dismissible: true, text: 'Your changes were saved as a draft.'})};

export const Fluid = {
	parameters: {docs: {description: {story: 'Full-width banner, for the top of a page or section.'}}},
	render: () => alert('warning', {extra: ' alert-fluid', text: 'Scheduled maintenance on Saturday from 2 to 4 AM.'}),
};

export const Inline = {
	render: () => `<div class="alert alert-danger alert-inline" role="alert">
	<div class="alert-autofit-row autofit-row">
		<div class="autofit-col"><div class="autofit-section"><span class="alert-indicator">${icon('exclamation-full')}</span></div></div>
		<div class="autofit-col autofit-col-expand"><div class="autofit-section"><strong class="lead">Error:</strong> We couldn't save your changes.</div></div>
		<div class="autofit-col"><div class="autofit-section"><button class="btn btn-sm btn-alert" type="button">Retry</button></div></div>
	</div>
</div>`,
};
