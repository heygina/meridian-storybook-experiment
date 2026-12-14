import {stack} from '../helpers.js';

const bar = (value, status = '') => `<div class="progress-group${status ? ' progress-' + status : ''}">
	<div class="progress"><div aria-valuemax="100" aria-valuemin="0" aria-valuenow="${value}" class="progress-bar" role="progressbar" style="width: ${value}%"></div></div>
	<div class="progress-group-addon">${value}%</div>
</div>`;

export default {
	title: 'Components/Progress bars',
	parameters: {docs: {description: {component: 'Shows completion of a task or upload.'}}},
};

export const Default = {
	render: () => `<div style="max-width: 32rem">${stack(bar(25) + bar(60, 'warning') + bar(100, 'success') + bar(40, 'danger'))}</div>`,
};
