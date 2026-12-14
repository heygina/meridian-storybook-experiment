export default {
	title: 'Components/Breadcrumbs',
	parameters: {docs: {description: {component: 'Shows where the current page sits in the site hierarchy.'}}},
};

export const Default = {
	render: () => `<nav aria-label="Breadcrumb">
	<ol class="breadcrumb">
		<li class="breadcrumb-item"><a class="breadcrumb-link" href="#"><span class="breadcrumb-text-truncate">Home</span></a></li>
		<li class="breadcrumb-item"><a class="breadcrumb-link" href="#"><span class="breadcrumb-text-truncate">Products</span></a></li>
		<li class="breadcrumb-item"><a class="breadcrumb-link" href="#"><span class="breadcrumb-text-truncate">Industrial sensors</span></a></li>
		<li class="breadcrumb-item active"><span class="breadcrumb-text-truncate" aria-current="page">MX-200 Pressure Sensor</span></li>
	</ol>
</nav>`,
};
