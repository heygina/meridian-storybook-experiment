import tokens from '../../generated/tokens.json';
import icons from '../../generated/icons.json';
import {icon} from '../helpers.js';

const findCategory = (name) => tokens.find((c) => c.name === name);

const swatch = (t) => `
	<div class="mf-swatch">
		<div class="mf-swatch-chip" style="background: var(--${t.cssVar})"></div>
		<div class="mf-swatch-label">
			<strong>${t.label}</strong>
			<code>--${t.cssVar}</code>
			<span class="text-secondary">${t.value}</span>
		</div>
	</div>`;

const style = `<style>
	.mf-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); margin-bottom: 2rem; }
	.mf-swatch { border: 1px solid var(--gray-300); border-radius: var(--border-radius-lg); overflow: hidden; }
	.mf-swatch-chip { height: 4.5rem; border-bottom: 1px solid var(--gray-200); }
	.mf-swatch-label { display: flex; flex-direction: column; font-size: .75rem; gap: .125rem; padding: .5rem .75rem; }
	.mf-set-title { font-size: 1rem; margin: 1.5rem 0 .75rem; text-transform: capitalize; }
	.mf-table code { white-space: nowrap; }
	.mf-icon { align-items: center; border: 1px solid var(--gray-200); border-radius: var(--border-radius); display: flex; flex-direction: column; font-size: .6875rem; gap: .5rem; padding: .75rem .25rem; text-align: center; word-break: break-word; }
	.mf-icon .lexicon-icon { height: 1.5rem; width: 1.5rem; }
	.mf-icon.is-meridian { border-color: var(--primary-l1); background: var(--primary-l3); }
</style>`;

export default {
	title: 'Foundations',
	parameters: {
		docs: {
			description: {
				component:
					'Meridian foundations, read directly from `frontend-token-definition.json` in the Meridian repo. In Liferay, each of these tokens can be changed per site in the Style Book; the values here are the defaults.',
			},
			source: {code: null},
		},
	},
};

export const Colors = {
	render: () => {
		const cat = findCategory('colorSystem');
		return (
			style +
			cat.sets
				.map((set) => `<h3 class="mf-set-title">${set.label}</h3><div class="mf-grid">${set.tokens.map(swatch).join('')}</div>`)
				.join('')
		);
	},
};

export const Typography = {
	render: () => {
		const cat = findCategory('typography');
		const headings = [1, 2, 3, 4, 5, 6]
			.map((n) => `<div class="h${n} mb-3">Heading ${n} · The quick brown fox</div>`)
			.join('');
		const sizes = ['font-size-sm', 'font-size-base', 'font-size-lg']
			.map((v) => `<p style="font-size: var(--${v})"><code>--${v}</code> The quick brown fox jumps over the lazy dog.</p>`)
			.join('');
		const weights = cat.sets
			.find((s) => s.name === 'fontWeights')
			.tokens.map((t) => `<p style="font-weight: var(--${t.cssVar})"><code>--${t.cssVar}</code> (${t.value}) The quick brown fox</p>`)
			.join('');
		const table = cat.sets
			.map((set) =>
				set.tokens.map((t) => `<tr><td>${set.label}</td><td><code>--${t.cssVar}</code></td><td>${t.value}</td></tr>`).join('')
			)
			.join('');
		return `${style}
			<h3 class="mf-set-title">Headings</h3>${headings}
			<h3 class="mf-set-title">Body sizes</h3>${sizes}
			<h3 class="mf-set-title">Weights</h3>${weights}
			<h3 class="mf-set-title">Typography tokens</h3>
			<table class="table table-sm mf-table"><thead><tr><th>Set</th><th>Variable</th><th>Default</th></tr></thead><tbody>${table}</tbody></table>`;
	},
};

export const Spacing = {
	render: () => {
		const set = findCategory('spacing').sets[0];
		return `${style}<table class="table table-sm mf-table"><thead><tr><th>Token</th><th>Value</th><th>Preview</th></tr></thead><tbody>
			${set.tokens
				.map(
					(t) => `<tr><td><code>--${t.cssVar}</code></td><td>${t.value}</td><td><div style="background: var(--primary-l1); height: 1rem; width: var(--${t.cssVar})"></div></td></tr>`
				)
				.join('')}
		</tbody></table>`;
	},
	name: 'Spacing',
};

export const BorderRadius = {
	name: 'Border radius',
	render: () => {
		const set = findCategory('general').sets.find((s) => s.name === 'borderRadius');
		return `${style}<div class="mf-grid">${set.tokens
			.map(
				(t) => `<div class="text-center"><div style="background: var(--primary-l2); border: 1px solid var(--primary); border-radius: var(--${t.cssVar}); height: 5rem; margin-bottom: .5rem"></div><code>--${t.cssVar}</code><div class="text-secondary small">${t.value}</div></div>`
			)
			.join('')}</div>`;
	},
};

export const Icons = {
	render: () => {
		const wrap = document.createElement('div');
		const meridian = new Set([...icons.meridianOverrides, ...icons.meridianAdded]);
		wrap.innerHTML = `${style}
			<p>${icons.all.length} icons. Highlighted icons are Meridian's own (${icons.meridianOverrides.length} replace a Clay icon, ${icons.meridianAdded.length} are new). Use them with <code>&lt;svg class="lexicon-icon lexicon-icon-NAME"&gt;&lt;use href="spritemap.svg#NAME"/&gt;&lt;/svg&gt;</code>.</p>
			<div class="form-group" style="max-width: 24rem">
				<label for="icon-filter">Filter icons</label>
				<input class="form-control" id="icon-filter" placeholder="e.g. arrow" type="search">
			</div>
			<div class="custom-control custom-checkbox mb-3"><label><input class="custom-control-input" id="icon-only-meridian" type="checkbox"><span class="custom-control-label"><span class="custom-control-label-text">Only Meridian icons</span></span></label></div>
			<div class="mf-grid" style="grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr))" id="icon-grid"></div>`;
		const grid = wrap.querySelector('#icon-grid');
		const filter = wrap.querySelector('#icon-filter');
		const only = wrap.querySelector('#icon-only-meridian');
		const draw = () => {
			const q = filter.value.trim().toLowerCase();
			grid.innerHTML = icons.all
				.filter((n) => (!q || n.includes(q)) && (!only.checked || meridian.has(n)))
				.map((n) => `<div class="mf-icon${meridian.has(n) ? ' is-meridian' : ''}">${icon(n)}<span>${n}</span></div>`)
				.join('');
		};
		filter.addEventListener('input', draw);
		only.addEventListener('change', draw);
		draw();
		return wrap;
	},
};

export const AllTokens = {
	name: 'All tokens',
	render: () =>
		`${style}<p>Every token in <code>frontend-token-definition.json</code>, grouped the way Liferay's Style Book groups them.</p>` +
		tokens
			.map(
				(cat) => `<h3 class="mf-set-title">${cat.label}</h3>
				<table class="table table-sm mf-table"><thead><tr><th>Set</th><th>Label</th><th>CSS variable</th><th>Default</th><th>Editor</th></tr></thead><tbody>
				${cat.sets
					.map((set) =>
						set.tokens
							.map(
								(t) => `<tr><td>${set.label}</td><td>${t.label}</td><td><code>--${t.cssVar}</code></td><td>${
									t.editor === 'ColorPicker'
										? `<span style="display:inline-block;width:.875rem;height:.875rem;border-radius:2px;border:1px solid var(--gray-400);background:var(--${t.cssVar});vertical-align:middle;margin-right:.375rem"></span>`
										: ''
								}<code>${t.value}</code></td><td>${t.editor || ''}</td></tr>`
							)
							.join('')
					)
					.join('')}
				</tbody></table>`
			)
			.join(''),
};
