/** @type {import('@storybook/html').Preview} */
const preview = {
	tags: ['autodocs'],
	parameters: {
		layout: 'padded',
		controls: {expanded: true},
		docs: {
			codePanel: true,
			source: {type: 'code', language: 'html'},
		},
		options: {
			storySort: {
				order: ['Introduction', 'Foundations', ['Colors', 'Typography', 'Spacing', 'Border radius', 'Icons', 'All tokens'], 'Components', 'Patterns'],
			},
		},
		a11y: {test: 'todo'},
	},
};

export default preview;
