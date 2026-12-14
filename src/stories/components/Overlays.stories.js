export default {
	title: 'Components/Popovers and tooltips',
	parameters: {docs: {description: {component: 'Shown in place, without positioning scripts, so their styling can be reviewed.'}}},
};

export const Tooltips = {
	render: () => `<div class="d-flex flex-wrap" style="gap: 2rem; padding: 1rem 0">
	${['top', 'right', 'bottom', 'left']
		.map(
			(p) => `<div class="tooltip clay-tooltip-${p} show" role="tooltip" style="position: relative; opacity: 1"><div class="arrow"></div><div class="tooltip-inner">Tooltip ${p}</div></div>`
		)
		.join('\n\t')}
</div>`,
};

export const Popover = {
	render: () => `<div class="popover clay-popover-bottom show" role="dialog" style="position: relative; display: block; max-width: 18rem">
	<div class="arrow"></div>
	<div class="inline-scroller">
		<div class="popover-header">Need help?</div>
		<div class="popover-body">Popovers hold a little more content than a tooltip, like a short explanation and a link.</div>
	</div>
</div>`,
};
