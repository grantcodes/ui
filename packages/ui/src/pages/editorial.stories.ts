import { html } from 'lit';
import '../components/app-bar/app-bar.js';
import '../components/app-bar/nav-link.js';
import '../components/container/container.js';
import '../components/crop/crop.js';
import '../components/divider/divider.js';
import '../components/footer/footer.js';
import '../components/hero/hero.js';
import '../components/media-text/media-text.js';

/**
 * The grantina theme's editorial page: type-led, generous space, an arched portrait, the hairline divider
 * with a diamond, and a closing text link rather than a button band.
 */
const meta = {
  title: 'Pages/Editorial (grantina)',
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'grantina' },
};

export default meta;

export const Default = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/" style="font: var(--g-typography-h5-font);">Notes from Barcelona</a>
			<div slot="nav">
				<grantcodes-nav-link><a href="/essays">Essays</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
			</div>
		</grantcodes-app-bar>

		<main>
			<grantcodes-hero
				tone="plain"
				size="lg"
				title="Thirty thousand kilometres in a small white van"
				subtitle="An essay on the year I lived on the road across North America, and what I brought home to Barcelona."
			>
				<grantcodes-crop slot="media" style="max-inline-size: 20rem; margin-inline: auto;">
					<img src="https://backend.grant.codes/media/2018/05/17/salt-flats-200x200.jpg" alt="A white van parked on the Bonneville salt flats" width="600" height="800" />
				</grantcodes-crop>
			</grantcodes-hero>

			<grantcodes-divider></grantcodes-divider>

			<grantcodes-container align="prose" style="padding-block: var(--g-spacing-3xl);">
				<article>
					<p>
						The van was the best stupid idea I have ever had. I bought it with a bed frame already half built,
						finished the kitchen in a car park in Seattle, and drove until the odometer had added thirty
						thousand kilometres.
					</p>
					<p>
						Most days were quiet. Some were not: a hoedown in a field I wandered into by accident, a rodeo in
						Louisiana, the salt flats at dawn with nobody else for miles.
					</p>
					<h2>What the road taught me about building websites</h2>
					<p>
						Every campground had a different idea of what "Wi-Fi" meant. Pages that loaded on a single bar of
						signal were the ones I kept using. That is most of why I care about light, static pages now.
					</p>
				</article>
			</grantcodes-container>

			<grantcodes-media-text
				title="The kitchen, version three"
				text="Two crates, a camping stove and a board that folds down over the bed. It took three attempts to get right."
				media=${JSON.stringify({ src: 'https://backend.grant.codes/media/2017/06/06/i2m48bcggmilvad78pvi-200x200.jpg', alt: 'The wooden kitchen unit inside the van', width: 800, height: 600 })}
				tone="raised"
			></grantcodes-media-text>

			<grantcodes-container align="prose" style="padding-block: var(--g-spacing-3xl);">
				<p style="font: var(--g-typography-body-lg-font);">
					<a href="/essays">Read the other essays</a>
				</p>
			</grantcodes-container>
		</main>

		<grantcodes-footer>
			<div slot="bottom"><p>Written in Barcelona</p></div>
		</grantcodes-footer>
	`,
};
