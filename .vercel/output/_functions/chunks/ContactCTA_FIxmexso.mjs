import { c as createComponent } from './astro-component_nXRcVnd2.mjs';
import 'piccolore';
import { m as maybeRenderHead, h as addAttribute, n as renderSlot, r as renderTemplate, l as renderComponent } from './entrypoint_CYlt-X13.mjs';
import 'clsx';
import { b as $$Icon } from './BaseLayout_CpRdiWki.mjs';

const $$CallToAction = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$CallToAction;
  const { href } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")} data-astro-cid-balv45lp>${renderSlot($$result, $$slots["default"])}</a>`;
}, "/home/escure/portfolio/src/components/CallToAction.astro", void 0);

const $$ContactCTA = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<aside data-astro-cid-rcdzuq3a> <h2 data-astro-cid-rcdzuq3a>Intéressé par une collaboration ?</h2> ${renderComponent($$result, "CallToAction", $$CallToAction, { "href": "mailto:escurelaurent@gmail.com", "data-astro-cid-rcdzuq3a": true }, { "default": ($$result2) => renderTemplate`
Envoyez-moi un mail
${renderComponent($$result2, "Icon", $$Icon, { "icon": "paper-plane-tilt", "size": "1.2em", "data-astro-cid-rcdzuq3a": true })} ` })} </aside>`;
}, "/home/escure/portfolio/src/components/ContactCTA.astro", void 0);

export { $$ContactCTA as $, $$CallToAction as a };
