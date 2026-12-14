export default {
	title: 'Patterns/Empty state',
	parameters: {docs: {description: {component: 'What people see when a list or search has nothing to show.'}}},
};

export const Default = {
	render: () => `<div class="c-empty-state">
	<div class="c-empty-state-title"><span class="text-truncate-inline"><span class="text-truncate">No results found</span></span></div>
	<div class="c-empty-state-text">Try a different search term or remove a filter.</div>
	<div class="c-empty-state-footer"><button class="btn btn-secondary" type="button">Clear filters</button></div>
</div>`,
};
