import { html } from 'lit';
import '../components/app-bar/app-bar.js';
import '../components/menu-toggle/menu-toggle.js';
import '../components/app-bar/nav-link.js';
import '../components/blob/blob.js';
import '../components/button/button.js';
import '../components/button-group/button-group.js';
import '../components/hero/hero.js';
import '../components/shape/shape.js';
import '../components/media-text/media-text.js';
import '../components/feature-list/feature-list.js';
import '../components/cta/cta.js';
import '../components/person/person.js';
import '../components/testimonials/testimonials.js';
import '../components/footer/footer.js';

const meta = {
  title: 'Pages/Agency',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

const footerContent = html`
	<grantcodes-footer-column>
		<h3>Studio North</h3>
		<p>A design and engineering studio building digital products that last.</p>
	</grantcodes-footer-column>

	<grantcodes-footer-column>
		<h3>Work</h3>
		<ul>
			<li><a href="/work">Case Studies</a></li>
			<li><a href="/services">Services</a></li>
			<li><a href="/process">Our Process</a></li>
		</ul>
	</grantcodes-footer-column>

	<grantcodes-footer-column>
		<h3>Studio</h3>
		<ul>
			<li><a href="/about">About Us</a></li>
			<li><a href="/team">Team</a></li>
			<li><a href="/careers">Careers</a></li>
			<li><a href="/contact">Contact</a></li>
		</ul>
	</grantcodes-footer-column>
`;

/**
 * Agency / studio marketing page. Uses media-text blocks to walk through
 * the studio's offering, with a CTA section and testimonials from clients.
 */
export const Default = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/" style="font-weight: 700; font-size: 1.25rem; text-decoration: none; color: inherit;">
				Studio North
			</a>
			<div slot="nav" style="display: flex; gap: 0.5rem;">
				<grantcodes-nav-link><a href="/work">Work</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/services">Services</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
			</div>
			<div slot="actions">
				<grantcodes-button><button type="button">Get in touch</button></grantcodes-button>
			</div>
		  <grantcodes-menu-toggle slot="toggle"></grantcodes-menu-toggle>
		</grantcodes-app-bar>

		<grantcodes-hero
			variant="plain"
		>
			<h1>Product design and engineering for startups</h1>
			<p>Studio North is a small, focused team of designers and engineers. We partner with founders and product teams to turn ideas into polished, scalable software.</p>
			<grantcodes-button><a href="/work">See our work</a></grantcodes-button>
			<grantcodes-shape slot="background"></grantcodes-shape>
			<grantcodes-blob slot="media" style="max-inline-size: 22rem; margin-inline: auto;">
				<img src="https://i.pravatar.cc/640?img=53" alt="Leo Hartmann, one of Studio North's founders" width="640" height="640" />
			</grantcodes-blob>
		</grantcodes-hero>

		<grantcodes-feature-list columns="3">
			<h2>What we do</h2>
			<ul>
				<li><h3>Product design</h3><p>UX research, interaction design, and visual design from concept to delivery.</p></li>
				<li><h3>Web development</h3><p>Fast, accessible front-ends built with modern tooling and a focus on longevity.</p></li>
				<li><h3>Brand identity</h3><p>Naming, logo, and visual language for startups that want to stand out from day one.</p></li>
			</ul>
		</grantcodes-feature-list>

		<grantcodes-media-text>
			<img slot="media" src="https://picsum.photos/seed/studio-north-workshop/960/720" alt="A team working through a discovery workshop on a whiteboard" width="960" height="720" />
			<h2>We start by understanding the problem, not the brief</h2>
			<p>Before we open Figma, we spend time with your users, your data, and your team. Good design solves real problems — that only happens when we deeply understand the context. Our discovery phase isn't a box-ticking exercise; it's where the real work starts.</p>
			<grantcodes-button><a href="/process">Our process</a></grantcodes-button>
		</grantcodes-media-text>

		<grantcodes-media-text reverse>
			<img slot="media" src="https://picsum.photos/seed/studio-north-team/960/720" alt="Designers and engineers collaborating on a project" width="960" height="720" />
			<h2>Design and engineering working side by side</h2>
			<p>We don't throw designs over a wall. Our designers and engineers work in the same room (or the same Slack channel) from day one. That means fewer surprises, faster iteration, and a product that actually looks like the designs.</p>
			<grantcodes-button><a href="/about">How we work</a></grantcodes-button>
		</grantcodes-media-text>

		<grantcodes-media-text>
			<img slot="media" src="https://picsum.photos/seed/studio-north-support/960/720" alt="A chart showing continuous product iteration over time" width="960" height="720" />
			<h2>We ship, then we stick around</h2>
			<p>Launch is not the finish line. We offer ongoing retainers for teams who want a trusted design and engineering partner after go-live — whether that's iterating on feedback, scaling the product, or training your internal team.</p>
			<grantcodes-button><a href="/services">Engagement options</a></grantcodes-button>
		</grantcodes-media-text>

		<hr />

		<grantcodes-testimonials layout="list" variant="raised">
			<h2>From our clients</h2>
			<ul>
				<li><figure><blockquote><p>Studio North turned a very messy brief into a product that exceeded what we imagined. They pushed back in the right places and delivered something genuinely special.</p></blockquote><figcaption><grantcodes-person name="Leo Hartmann" job="Founder" company="Archvault" avatar="https://i.pravatar.cc/80?img=53" size="small"></grantcodes-person></figcaption></figure></li>
				<li><figure><blockquote><p>Their process is tight. We always knew what was happening, what was coming next, and why. That clarity is rare in agency relationships.</p></blockquote><figcaption><grantcodes-person name="Chloe Bergstrom" job="VP Product" company="Meridian Health" avatar="https://i.pravatar.cc/80?img=25" size="small"></grantcodes-person></figcaption></figure></li>
			</ul>
		</grantcodes-testimonials>

		<grantcodes-cta variant="brand">
			<h2>Have a project in mind?</h2>
			<p>We take on a small number of projects each quarter so we can give each one the attention it deserves. If you're building something meaningful, we'd love to hear about it.</p>
			<grantcodes-button-group variant="spaced">
				<grantcodes-button><a href="/contact">Start a conversation</a></grantcodes-button>
				<grantcodes-button variant="ghost" color="inherit"><a href="/work">See case studies</a></grantcodes-button>
			</grantcodes-button-group>
		</grantcodes-cta>

		<grantcodes-footer columns="3">
			${footerContent}
			<div slot="bottom">
				<p>&copy; 2025 Studio North. All rights reserved.</p>
			</div>
			<div slot="bottom" style="display: flex; gap: var(--g-spacing-md);">
				<a href="/privacy">Privacy</a>
				<a href="/terms">Terms</a>
			</div>
		</grantcodes-footer>
	`,
};
