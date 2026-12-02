import { c as createComponent } from './astro-component_nXRcVnd2.mjs';
import 'piccolore';
import { l as renderComponent, r as renderTemplate, m as maybeRenderHead } from './entrypoint_CYlt-X13.mjs';
import { $ as $$BaseLayout, a as $$Hero } from './BaseLayout_CpRdiWki.mjs';
import { $ as $$ContactCTA } from './ContactCTA_FIxmexso.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "A propos | Laurent Escure", "description": "A Propos de Laurent Escure", "data-astro-cid-kh7btl4r": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="stack gap-20" data-astro-cid-kh7btl4r> <main class="wrapper about" data-astro-cid-kh7btl4r> ${renderComponent($$result2, "Hero", $$Hero, { "title": "A Propos", "tagline": "Découvrez mon parcours et mon savoir-être.", "data-astro-cid-kh7btl4r": true }, { "default": ($$result3) => renderTemplate` <img width="517" height="445" src="/assets/portrait.jpg" alt="Laurent Escure au travail" data-astro-cid-kh7btl4r> ` })} <section data-astro-cid-kh7btl4r> <h2 class="section-title" data-astro-cid-kh7btl4r>Description</h2> <div class="content" data-astro-cid-kh7btl4r> <p data-astro-cid-kh7btl4r>
Après 18 ans d'expérience dans le domaine de la restauration, j'ai décidé de me reconvertir dans le développement web.
						Cette décision marque ma volonté de sortir de ma zone de confort et d'acquérir de nouvelles compétences
						dans un secteur qui m'a attiré ces dernières années et qui éveille mon intérêt.
</p><br data-astro-cid-kh7btl4r> <p data-astro-cid-kh7btl4r>
Je commence ainsi une formation de deux ans au Campus Numérique In The Alps à Annecy, axée sur le développement web et mobile.
						Cette formation se divise en trois phases : six mois consacrés à la culture numérique,
						six mois dédiés à l'apprentissage des langages de programmation et à des projets collaboratifs,
						et une année en entreprise pour mettre en pratique les compétences acquises.
</p><br data-astro-cid-kh7btl4r> <p data-astro-cid-kh7btl4r>
Ce qui me définit le mieux, c'est ma capacité à m'adapter rapidement à de nouveaux environnements et
						à assimiler de nouvelles technologies. Ouvert d'esprit et adepte du travail en équipe, je privilégie la communication
						et le partage des connaissances.
</p> </div> </section> <section data-astro-cid-kh7btl4r> <h2 class="section-title" data-astro-cid-kh7btl4r>Diplômes</h2> <div class="content" data-astro-cid-kh7btl4r> <p data-astro-cid-kh7btl4r>Bac+2 Developpeur web et web mobile (RNCP) (mars 2024).</p> </div> </section> <section data-astro-cid-kh7btl4r> <h2 class="section-title" data-astro-cid-kh7btl4r>Skills</h2> <div class="content" data-astro-cid-kh7btl4r> <p data-astro-cid-kh7btl4r>Curieux, créatif, autonome, organisé, dynamique, polyvalent, persévèrent, empathique, travail en équipe et l'humour me caractérise.</p> </div> </section> </main> ${renderComponent($$result2, "ContactCTA", $$ContactCTA, { "data-astro-cid-kh7btl4r": true })} </div> ` })}`;
}, "/home/escure/portfolio/src/pages/about.astro", void 0);

const $$file = "/home/escure/portfolio/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
