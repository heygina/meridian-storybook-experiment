// Builds the Meridian theme assets that the Storybook loads:
//   public/meridian/clay.css       Clay (Atlas) compiled with Meridian's variables
//   public/meridian/main.css       Meridian's own component and portlet styles
//   public/meridian/tokens.css     :root defaults for every frontend token
//   public/meridian/spritemap.svg  Clay icons with Meridian's icon overrides
//   src/generated/tokens.json      Token tree used by the Foundations pages
//   src/generated/icons.json       Icon names used by the Icons page
//
// Sources live in ./meridian (a copy of liferay/liferay-meridian's theme files).
// Run `npm run sync:meridian` to refresh that copy from GitHub.

import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import * as sass from 'sass';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const themeCss = path.join(root, 'meridian/theme-css/css');
const iconsDir = path.join(root, 'meridian/icons');
const outDir = path.join(root, 'public/meridian');
const genDir = path.join(root, 'src/generated');
const clayScss = path.join(path.dirname(require.resolve('@clayui/css/package.json')), 'src/scss');

fs.mkdirSync(outDir, {recursive: true});
fs.mkdirSync(genDir, {recursive: true});

// Liferay's theme builder exposes Clay's SCSS as "clay/...". Do the same here.
const clayImporter = {
	findFileUrl(url) {
		if (!url.startsWith('clay/')) return null;
		return new URL('file://' + path.join(clayScss, url.slice(5)));
	},
};

function compile(name, source) {
	const result = sass.compileString(source, {
		importers: [clayImporter],
		loadPaths: [themeCss],
		quietDeps: true,
		silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div', 'if-function'].filter(
			(id) => id in sass.deprecations
		),
		style: 'expanded',
		url: new URL('file://' + path.join(themeCss, `${name}.scss`)),
		logger: sass.Logger.silent,
	});
	fs.writeFileSync(path.join(outDir, `${name}.css`), result.css);
	console.log(`  ${name}.css  ${(result.css.length / 1024).toFixed(0)} KB`);
}

console.log('Building Meridian assets');

// clay.css: Meridian variables first, then Clay Atlas (what the theme's clay.scss produces)
compile(
	'clay',
	`@import 'functions/color-functions';
@import 'clay/functions/_global-functions';
@import 'clay_variables';
@import 'clay/atlas';`
);

// main.css: Meridian's component, commerce and portlet styles (the theme's main.scss)
compile(
	'main',
	`@import 'functions/color-functions';
@import 'clay/functions/_global-functions';
@import 'clay_variables';
@import 'clay/atlas-variables';
@import 'clay/cadmin-variables';
@import 'clay/mixins';
@import 'custom';`
);

// tokens.css + tokens.json from frontend-token-definition.json
const def = JSON.parse(
	fs.readFileSync(path.join(root, 'meridian/theme-css/frontend-token-definition.json'), 'utf8')
);
const lines = [];
const tree = [];
for (const category of def.frontendTokenCategories) {
	const cat = {name: category.name, label: category.label, sets: []};
	for (const set of category.frontendTokenSets) {
		const s = {name: set.name, label: set.label, tokens: []};
		for (const token of set.frontendTokens) {
			const cssVar = (token.mappings || []).find((m) => m.type === 'cssVariable')?.value;
			if (cssVar) lines.push(`\t--${cssVar}: ${token.defaultValue};`);
			s.tokens.push({
				name: token.name,
				label: token.label,
				cssVar,
				value: token.defaultValue,
				editor: token.editorType,
			});
		}
		cat.sets.push(s);
	}
	tree.push(cat);
}
fs.writeFileSync(
	path.join(outDir, 'tokens.css'),
	`/* Generated from frontend-token-definition.json. In Liferay these values come from the Style Book. */\n:root {\n${lines.join('\n')}\n}\n`
);
fs.writeFileSync(path.join(genDir, 'tokens.json'), JSON.stringify(tree, null, '\t'));
console.log(`  tokens.css  ${lines.length} tokens`);

// spritemap.svg: same logic as meridian/buildSpritemap.js
let sprite = fs
	.readFileSync(require.resolve('@clayui/css/lib/images/icons/icons.svg'), 'utf8')
	.replace('</svg>', '')
	.replace(/[\r\n]/gm, '')
	.replace(/\t/gm, '');
const overrides = [];
const added = [];
for (const file of fs.readdirSync(iconsDir).filter((f) => f.endsWith('.svg')).sort()) {
	const name = path.basename(file, '.svg');
	let content = fs.readFileSync(path.join(iconsDir, file), 'utf8');
	let attrs = (/<svg\s+([^>]+)>/m.exec(content) || [])[1] || '';
	attrs = attrs.replace(/id=".*"?/, '').replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/gm, '');
	content = content
		.replace(/<!--(.*)-->/s, '')
		.replace(/<\?xml.*?\?>/s, '')
		.replace(/<svg.*?>/gm, `<symbol id="${name}" ${attrs}>`)
		.replace(/<\/svg/gm, '</symbol')
		.replace(/[\r\n]/gm, '')
		.replace(/\t/gm, '');
	const existing = new RegExp(`<symbol\\b[^>]*\\bid="${name}".*?</symbol>`, 'gm');
	if (existing.test(sprite)) {
		sprite = sprite.replace(existing, content);
		overrides.push(name);
	} else {
		sprite += content;
		added.push(name);
	}
}
sprite += '</svg>';
fs.writeFileSync(path.join(outDir, 'spritemap.svg'), sprite);
const all = [...sprite.matchAll(/<symbol\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]).sort();
fs.writeFileSync(
	path.join(genDir, 'icons.json'),
	JSON.stringify({all, meridianOverrides: overrides, meridianAdded: added}, null, '\t')
);
console.log(`  spritemap.svg  ${all.length} icons (${overrides.length} overridden, ${added.length} added by Meridian)`);
