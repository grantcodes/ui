import { html } from 'lit';
import '../components/app-bar/app-bar.js';
import '../components/menu-toggle/menu-toggle.js';
import '../components/app-bar/nav-link.js';
import '../components/button/button.js';
import '../components/hero/hero.js';
import '../components/shape/shape.js';
import '../components/logo-cloud/logo-cloud.js';
import '../components/feature-list/feature-list.js';
import '../components/stats/stats.js';
import '../components/person/person.js';
import '../components/testimonials/testimonials.js';
import '../components/pricing/pricing.js';
import '../components/newsletter/newsletter.js';
import '../components/footer/footer.js';

const meta = {
  title: 'Pages/SaaS Landing',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

const navLinks = html`
	<grantcodes-nav-link><a href="/">Home</a></grantcodes-nav-link>
	<grantcodes-nav-link><a href="/features">Features</a></grantcodes-nav-link>
	<grantcodes-nav-link><a href="/pricing">Pricing</a></grantcodes-nav-link>
	<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
`;

const footerContent = html`
	<grantcodes-footer-column>
		<h3>Flowbase</h3>
		<p>The modern platform for teams that move fast and ship great software.</p>
	</grantcodes-footer-column>

	<grantcodes-footer-column>
		<h3>Product</h3>
		<ul>
			<li><a href="/features">Features</a></li>
			<li><a href="/pricing">Pricing</a></li>
			<li><a href="/changelog">Changelog</a></li>
			<li><a href="/roadmap">Roadmap</a></li>
		</ul>
	</grantcodes-footer-column>

	<grantcodes-footer-column>
		<h3>Company</h3>
		<ul>
			<li><a href="/about">About</a></li>
			<li><a href="/blog">Blog</a></li>
			<li><a href="/careers">Careers</a></li>
			<li><a href="/press">Press</a></li>
		</ul>
	</grantcodes-footer-column>

	<grantcodes-footer-column>
		<h3>Legal</h3>
		<ul>
			<li><a href="/privacy">Privacy Policy</a></li>
			<li><a href="/terms">Terms of Service</a></li>
			<li><a href="/security">Security</a></li>
			<li><a href="/cookies">Cookie Policy</a></li>
		</ul>
	</grantcodes-footer-column>
`;

/**
 * Full SaaS product landing page. Demonstrates a realistic composition of
 * all block components from top to bottom: app-bar, hero, logo-cloud,
 * feature-list, stats, testimonials, pricing, newsletter, and footer.
 */
export const Default = {
  render: () => html`
		<grantcodes-app-bar sticky>
			<a slot="logo" href="/" style="font-weight: 700; font-size: 1.25rem; text-decoration: none; color: inherit;">
				Flowbase
			</a>
			<div slot="nav" style="display: flex; gap: 0.5rem;">
				${navLinks}
			</div>
			<div slot="actions" style="display: flex; gap: 0.5rem;">
				<grantcodes-button variant="ghost"><button type="button">Sign in</button></grantcodes-button>
				<grantcodes-button><button type="button">Get started</button></grantcodes-button>
			</div>
		  <grantcodes-menu-toggle slot="toggle"></grantcodes-menu-toggle>
		</grantcodes-app-bar>

		<grantcodes-hero
			size="lg"
			variant="plain"
		>
			<h1>Project tracking for small dev teams</h1>
			<p>Flowbase brings your team's tasks, docs, and deploys into one workspace. Free for up to 3 people.</p>
			<grantcodes-button><a href="/signup">Start for free</a></grantcodes-button>
			<grantcodes-shape slot="background"></grantcodes-shape>
			<img
				slot="media"
				src="https://picsum.photos/seed/flowbase-board/1200/900"
				alt="A team's task board in Flowbase"
				width="1200"
				height="900"
			/>
		</grantcodes-hero>

		<grantcodes-logo-cloud>
			<p>Used by teams at</p>
			<ul>
				<li><img src="https://cdn.simpleicons.org/vercel" alt="Vercel" /></li>
				<li><img src="https://cdn.simpleicons.org/linear" alt="Linear" /></li>
				<li><img src="https://cdn.simpleicons.org/stripe" alt="Stripe" /></li>
				<li><img src="https://cdn.simpleicons.org/notion" alt="Notion" /></li>
				<li><img src="https://cdn.simpleicons.org/figma" alt="Figma" /></li>
				<li><img src="https://cdn.simpleicons.org/loom" alt="Loom" /></li>
			</ul>
		</grantcodes-logo-cloud>

		<hr />

		<grantcodes-feature-list columns="3">
			<h2>Everything your team needs</h2>
			<p>Flowbase combines the tools you already love into a single, cohesive experience — so your team stays in flow.</p>
			<ul>
				<li><h3>Task management</h3><p>Create, assign, and track work across your entire team with a simple, powerful interface.</p></li>
				<li><h3>Real-time docs</h3><p>Write collaboratively without conflicts. Docs live next to the tasks they belong to.</p></li>
				<li><h3>CI/CD pipelines</h3><p>Trigger builds, run tests, and deploy to production without leaving your workspace.</p></li>
				<li><h3>Team inbox</h3><p>Pull in Slack, email, and GitHub notifications into one shared inbox your team can triage together.</p></li>
				<li><h3>Analytics</h3><p>Understand velocity, cycle time, and deployment frequency with built-in engineering metrics.</p></li>
				<li><h3>Access controls</h3><p>Fine-grained roles and SSO keep your data secure without slowing your team down.</p></li>
			</ul>
		</grantcodes-feature-list>

		<grantcodes-stats columns="4" variant="raised">
			<h2>Built for teams that care about output</h2>
			<dl>
				<div><dt>Faster shipping</dt><dd>12×</dd><dd>compared to teams using 4+ separate tools</dd></div>
				<div><dt>Uptime SLA</dt><dd>98%</dd><dd>backed by our enterprise plan</dd></div>
				<div><dt>Active teams</dt><dd>50k+</dd><dd>across 80 countries</dd></div>
				<div><dt>Customer rating</dt><dd>4.9 / 5</dd><dd>across G2, Capterra, and Product Hunt</dd></div>
			</dl>
		</grantcodes-stats>

		<grantcodes-testimonials layout="cards">
			<h2>What teams are saying</h2>
			<ul>
				<li><figure><blockquote><p>We cut our weekly planning meeting from 90 minutes to 15. Flowbase just… makes it obvious what needs to happen next.</p></blockquote><figcaption><grantcodes-person name="Maya Okafor" job="Engineering Lead" company="Pulse Labs" avatar="https://i.pravatar.cc/80?img=47" size="small"></grantcodes-person></figcaption></figure></li>
				<li><figure><blockquote><p>I've tried every project tool out there. Flowbase is the first one that didn't need a dedicated Ops person to keep it clean.</p></blockquote><figcaption><grantcodes-person name="Sam Torres" job="CTO" company="Stackform" avatar="https://i.pravatar.cc/80?img=12" size="small"></grantcodes-person></figcaption></figure></li>
				<li><figure><blockquote><p>The CI integration alone saved us four hours a week. The rest is just a bonus at this point.</p></blockquote><figcaption><grantcodes-person name="Priya Nair" job="Senior Developer" company="Mintcode" avatar="https://i.pravatar.cc/80?img=32" size="small"></grantcodes-person></figcaption></figure></li>
			</ul>
		</grantcodes-testimonials>

		<grantcodes-pricing>
			<h2>Simple, honest pricing</h2>
			<p>No per-seat surprises. No feature gating. Pick the plan that fits your team size.</p>
			<ul>
				<li>
					<h3>Starter</h3>
					<p><strong>Free</strong></p>
					<p>For solo developers and small side projects.</p>
					<ul><li>Up to 3 team members</li><li>Unlimited tasks</li><li>5 GB storage</li><li data-excluded>CI/CD pipelines</li><li data-excluded>SSO</li><li data-excluded>Priority support</li></ul>
					<grantcodes-button block variant="outline"><a href="/signup">Get started free</a></grantcodes-button>
				</li>
				<li data-highlighted>
					<h3>Team</h3>
					<p><strong>$49</strong> / month</p>
					<p>For growing teams that need to move fast.</p>
					<ul><li>Up to 20 team members</li><li>Unlimited tasks</li><li>50 GB storage</li><li>CI/CD pipelines</li><li data-excluded>SSO</li><li data-excluded>Priority support</li></ul>
					<grantcodes-button block><a href="/signup?plan=team">Start free trial</a></grantcodes-button>
				</li>
				<li>
					<h3>Enterprise</h3>
					<p><strong>$149</strong> / month</p>
					<p>For large teams with advanced security needs.</p>
					<ul><li>Unlimited team members</li><li>Unlimited tasks</li><li>500 GB storage</li><li>CI/CD pipelines</li><li>SSO</li><li>Priority support</li></ul>
					<grantcodes-button block variant="outline"><a href="/contact">Contact sales</a></grantcodes-button>
				</li>
			</ul>
		</grantcodes-pricing>

		<grantcodes-newsletter>
			<h2>Stay in the loop</h2>
			<p>Get product updates, engineering articles, and early access to new features. One email a week, no spam.</p>
			<form action="#" method="post">
				<label for="page-newsletter-email">Email address</label>
				<input id="page-newsletter-email" type="email" name="email" placeholder="you@company.com" autocomplete="email" required />
				<grantcodes-button><button type="submit">Subscribe</button></grantcodes-button>
			</form>
			<small>Unsubscribe any time. We never sell your data.</small>
		</grantcodes-newsletter>

		<grantcodes-footer columns="4">
			${footerContent}
			<div slot="bottom">
				<p>&copy; 2025 Flowbase, Inc. All rights reserved.</p>
			</div>
			<div slot="bottom" style="display: flex; gap: var(--g-spacing-md);">
				<a href="/privacy">Privacy</a>
				<a href="/terms">Terms</a>
				<a href="/security">Security</a>
			</div>
		</grantcodes-footer>
	`,
};
