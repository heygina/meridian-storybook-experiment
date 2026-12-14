import {addons} from 'storybook/manager-api';
import {create} from 'storybook/theming';

addons.setConfig({
	theme: create({
		base: 'light',
		brandTitle: 'Meridian Storybook (experiment)',
		brandUrl: 'https://github.com/heygina/meridian-storybook-experiment',
		brandTarget: '_blank',
		colorPrimary: '#0b5fff',
		colorSecondary: '#0b5fff',
		fontBase: "'Inter', system-ui, sans-serif",
	}),
	sidebar: {showRoots: true},
});
