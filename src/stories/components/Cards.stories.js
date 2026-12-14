import {icon, placeholderImage} from '../helpers.js';

const grid = (cards) => `<div style="display:grid;gap:1.5rem;grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))">${cards}</div>`;

const card = (variant, title, hue) => `<div class="card${variant ? ' ' + variant : ''}">
	<div class="aspect-ratio aspect-ratio-16-to-9 card-item-first">
		<img alt="" class="aspect-ratio-item aspect-ratio-item-center-middle aspect-ratio-item-fluid" src="${placeholderImage(title, hue)}">
	</div>
	<div class="card-body">
		<div class="card-row">
			<div class="autofit-col autofit-col-expand">
				<section class="autofit-section">
					<p class="card-title" title="${title}"><span class="text-truncate-inline"><a class="text-truncate" href="#">${title}</a></span></p>
					<p class="card-subtitle"><span class="text-truncate-inline"><span class="text-truncate">Updated 2 days ago</span></span></p>
					<p class="card-text">Short supporting text that describes the content of this card.</p>
				</section>
			</div>
		</div>
	</div>
</div>`;

export default {
	title: 'Components/Cards',
	parameters: {
		docs: {
			description: {
				component:
					'Clay cards plus Meridian\'s own `card-outline`, `card-flat`, `card-flush` and `image-card` variants (see `components/_cards.scss`). Tokens: **Cards** category.',
			},
		},
	},
};

export const Default = {render: () => grid(card('', 'Default card', 220) + card('card-interactive card-interactive-primary', 'Interactive card', 260))};

export const MeridianVariants = {
	name: 'Meridian variants',
	render: () => grid(card('card-outline', 'Outline', 190) + card('card-flat', 'Flat', 150) + card('card-flush', 'Flush', 30)),
};

export const ImageCard = {
	name: 'Image card (interactive)',
	parameters: {docs: {description: {story: 'Hover to see the image zoom from `image-card.card-interactive`.'}}},
	render: () => grid(card('image-card card-interactive', 'Hover me', 330)),
};

export const Horizontal = {
	render: () => `<div class="card card-horizontal" style="max-width:28rem">
	<div class="card-body">
		<div class="card-row">
			<div class="autofit-col"><span class="sticker sticker-secondary">${icon('folder')}</span></div>
			<div class="autofit-col autofit-col-expand autofit-col-gutters">
				<p class="card-title" title="Brand assets"><span class="text-truncate-inline"><span class="text-truncate">Brand assets</span></span></p>
			</div>
			<div class="autofit-col"><button aria-label="More actions" class="btn btn-monospaced btn-sm btn-unstyled component-action" type="button">${icon('ellipsis-v')}</button></div>
		</div>
	</div>
</div>`,
};
