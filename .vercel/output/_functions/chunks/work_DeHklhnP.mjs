import { c as createComponent } from './astro-component_nXRcVnd2.mjs';
import 'piccolore';
import { l as renderComponent, r as renderTemplate, m as maybeRenderHead } from './entrypoint_CYlt-X13.mjs';
import { g as getCollection } from './_astro_content_DLNgyBV-.mjs';
import { $ as $$BaseLayout, a as $$Hero } from './BaseLayout_CpRdiWki.mjs';
import { $ as $$ContactCTA } from './ContactCTA_FIxmexso.mjs';
import { $ as $$Grid, a as $$PortfolioPreview } from './Grid_vdo7Nb6T.mjs';

const $$Work = createComponent(async ($$result, $$props, $$slots) => {
  const projects = (await getCollection("work")).sort(
    (a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf()
  );
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Mes Projets| Laurent Escure", "description": "Découvrez les projets les plus récents ci-dessous pour avoir une idée de mon expérience passée" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="stack gap-20"> <main class="wrapper stack gap-8"> ${renderComponent($$result2, "Hero", $$Hero, { "title": "Mes Projets", "tagline": "Découvrez les projets les plus récents ci-dessous pour avoir une idée de mon expérience passée.", "align": "start" })} ${renderComponent($$result2, "Grid", $$Grid, { "variant": "offset" }, { "default": async ($$result3) => renderTemplate`${projects.map((project) => renderTemplate`<li> ${renderComponent($$result3, "PortfolioPreview", $$PortfolioPreview, { "project": project })} </li>`)}` })} </main> ${renderComponent($$result2, "ContactCTA", $$ContactCTA, {})} </div> ` })}`;
}, "/home/escure/portfolio/src/pages/work.astro", void 0);

const $$file = "/home/escure/portfolio/src/pages/work.astro";
const $$url = "/work";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Work,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
