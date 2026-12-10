import { html } from 'lit';
import '../components/app-bar/app-bar.js';
import '../components/app-bar/nav-link.js';
import '../components/card/card.js';
import '../components/container/container.js';
import '../components/crop/crop.js';
import '../components/divider/divider.js';
import '../components/footer/footer.js';
import '../components/gallery/index.js';
import '../components/hero/hero.js';
import '../components/list/list.js';
import '../components/shape/shape.js';

/**
 * grant.codes rebuilt with the library: the grantcodes theme's personal homepage recipe from the
 * design-taste skill. A light hero with a blob portrait and background blobs, one squiggle divider, then
 * projects, photos and notes from the real site.
 */
const meta = {
  title: 'Pages/Personal Homepage (grantcodes)',
  parameters: { layout: 'fullscreen' },
  globals: { theme: 'grantcodes' },
};

export default meta;

const projects = [
  { name: 'Kinsta', text: 'Premium managed WordPress hosting.', logo: 'https://grant.codes/img/work/kinsta-logo.svg', href: 'https://grant.codes/websites/kinsta' },
  { name: 'TodoMap.xyz', text: 'A React app for lists of places you want to visit.', logo: 'https://grant.codes/img/work/todomap-logo.png', href: 'https://grant.codes/websites/todomap' },
  { name: 'Together', text: 'A social reader built for the IndieWeb.', logo: 'https://grant.codes/img/work/together-logo.jpg', href: 'https://grant.codes/websites/together' },
  { name: 'Klueles', text: 'A WordPress and WooCommerce vintage fashion store.', logo: 'https://grant.codes/img/work/klueles-logo.jpg', href: 'https://grant.codes/websites/klueles' },
];

const photos = [
  ['2018/05/17/salt-flats', 'My van on the Bonneville salt flats'],
  ['2018/03/22/8nrok', 'Sunset over the bayou in Louisiana'],
  ['2018/03/20/b6r9e', 'A rodeo arena from the stands'],
  ['2020/04/07/synced-wallpapers', 'Matching wallpapers on a phone and laptop'],
];

const notes = [
  { text: 'Eventually got around to finishing GTA V in 2024. Still a great game.', date: '2 Mar 2024' },
  { text: "I'm fully on board the web component train now.", date: '1 Mar 2024' },
  { text: 'Could 2024 be the year I get back to posting to my own website?', date: '1 Feb 2024' },
];

const section = (title: string, body: unknown, link?: [string, string]) => html`
	<section style="padding-block: var(--g-spacing-2xl);">
		<grantcodes-container>
			<h2 style="font: var(--g-typography-h3-font); margin-block-end: var(--g-spacing-lg);">${title}</h2>
			${body}
			${link ? html`<p style="margin-block-start: var(--g-spacing-lg);"><a href=${link[1]} style="font-weight: 700;">${link[0]}</a></p>` : null}
		</grantcodes-container>
	</section>
`;

export const Default = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/" style="font: var(--g-typography-h5-font);">grant.codes</a>
			<div slot="nav">
				<grantcodes-nav-link><a href="/websites">Projects</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/photos">Photos</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/updates">Updates</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
			</div>
		</grantcodes-app-bar>

		<main>
			<grantcodes-hero
				tone="plain"
				title="Hi! I'm Grant"
				subtitle="I'm a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites."
			>
				<grantcodes-shape slot="background"></grantcodes-shape>
				<grantcodes-crop slot="media" style="max-inline-size: 22rem; margin-inline: auto;">
					<img src="https://backend.grant.codes/background/me.jpg" alt="Grant smiling, wearing glasses" width="640" height="640" />
				</grantcodes-crop>
				<p style="display: flex; flex-wrap: wrap; gap: var(--g-spacing-md); font-weight: 700;">
					<a href="/about">More about me</a>
					<a href="/contact">Say hello</a>
					<a href="/where">Where am I?</a>
				</p>
			</grantcodes-hero>

			<grantcodes-divider></grantcodes-divider>

			${section(
        'Projects',
        html`<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(18rem, 100%), 1fr)); gap: var(--g-spacing-lg);">
					${projects.map(
            (p) => html`<grantcodes-card>
							<div style="display: flex; gap: var(--g-spacing-md); align-items: center;">
								<img src=${p.logo} alt="" width="64" height="64" style="flex-shrink: 0; inline-size: 4rem; block-size: 4rem; object-fit: contain;" />
								<div>
									<h3 style="font: var(--g-typography-h5-font); margin: 0;"><a href=${p.href}>${p.name}</a></h3>
									<p style="margin: 0; color: var(--g-color-content-subtle);">${p.text}</p>
								</div>
							</div>
						</grantcodes-card>`,
          )}
				</div>`,
        ['All projects', '/websites'],
      )}

			${section(
        'Photos',
        html`<grantcodes-gallery>
					${photos.map(
            ([path, alt]) => html`<grantcodes-gallery-image src="https://backend.grant.codes/media/${path}-200x200.jpg" alt=${alt} width="200" height="200"></grantcodes-gallery-image>`,
          )}
				</grantcodes-gallery>`,
        ['All photos', '/photos'],
      )}

			${section(
        'Notes',
        html`<grantcodes-list>
					${notes.map(
            (n) => html`<grantcodes-list-item href="/updates">
							${n.text}
							<span slot="description">Posted ${n.date}</span>
						</grantcodes-list-item>`,
          )}
				</grantcodes-list>`,
        ['All updates', '/updates'],
      )}
		</main>

		<grantcodes-footer>
			<div slot="bottom"><p>Grant Richmond · Barcelona</p></div>
		</grantcodes-footer>
	`,
};
