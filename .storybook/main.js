/** @type {import('@storybook/html-vite').StorybookConfig} */
const config = {
	framework: '@storybook/html-vite',
	stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
	addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
	staticDirs: ['../public'],
	core: {disableTelemetry: true},
	docs: {defaultName: 'Docs'},
};

export default config;
