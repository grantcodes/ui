import { html } from 'lit';
import '../components/app-bar/app-bar.js';
import '../components/app-bar/nav-link.js';
import '../components/button/button.js';
import '../components/cta/cta.js';
import '../components/divider/divider.js';
import '../components/footer/footer.js';
import '../components/hero/hero.js';
import '../components/media-text/media-text.js';
import '../components/shape/shape.js';

/**
 * The todomap theme's app landing page: playful on the outside, with map contours behind a plain hero, the
 * dotted route divider, the app shown in MediaText and the bright pink brand band as the close.
 */
const meta = {
  title: 'Pages/App Landing (todomap)',
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'todomap' },
};

export default meta;

export const Default = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/" style="font: var(--g-typography-h5-font);">TodoMap</a>
			<div slot="nav">
				<grantcodes-nav-link><a href="/how-it-works">How it works</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/lists">Shared lists</a></grantcodes-nav-link>
			</div>
			<div slot="actions">
				<grantcodes-button href="/signup">Start a list</grantcodes-button>
			</div>
		</grantcodes-app-bar>

		<main>
			<grantcodes-hero
				tone="plain"
				size="lg"
				title="Lists of places you want to visit"
				subtitle="Drop a pin on every cafe, viewpoint and bookshop you hear about, then find them again when you're nearby. Free, no account needed to start."
				button="Start a list"
				href="/signup"
			>
				<grantcodes-shape slot="background"></grantcodes-shape>
				<img
					slot="media"
					src="https://picsum.photos/seed/todomap-app/1200/900"
					alt="A list of cafes in Barcelona shown as pins on a map"
					width="1200"
					height="900"
				/>
			</grantcodes-hero>

			<grantcodes-divider></grantcodes-divider>

			<grantcodes-media-text
				title="Drop a pin from anywhere"
				text="Paste a link, search a name or tap the map. TodoMap saves the address, opening hours and a note about why you wanted to go."
				media=${JSON.stringify({ src: 'https://picsum.photos/seed/todomap-pin/960/720', alt: 'Adding a bookshop to a list from a pasted link', width: 960, height: 720 })}
			></grantcodes-media-text>

			<grantcodes-media-text
				title="Plan the route with friends"
				text="Share a list and everyone can add places. When you're out, TodoMap shows what's close and open right now."
				media=${JSON.stringify({ src: 'https://picsum.photos/seed/todomap-share/960/720', alt: 'A shared list with three people adding places', width: 960, height: 720 })}
				reverse
			></grantcodes-media-text>

			<grantcodes-cta
				title="Where are you going next?"
				text="Start a list in a few seconds. You can add an account later if you want to sync it."
				primary-action=${JSON.stringify({ label: 'Start a list', href: '/signup' })}
				tone="brand"
			></grantcodes-cta>
		</main>

		<grantcodes-footer>
			<div slot="bottom"><p>TodoMap · made in Barcelona</p></div>
		</grantcodes-footer>
	`,
};
