import { c as createComponent } from './astro-component_nXRcVnd2.mjs';
import 'piccolore';
import { m as maybeRenderHead, r as renderTemplate } from './entrypoint_CYlt-X13.mjs';
import 'clsx';
import { g as getCollection } from './_astro_content_DLNgyBV-.mjs';

const $$Debug = createComponent(async ($$result, $$props, $$slots) => {
  const projects = await getCollection("work");
  return renderTemplate`${maybeRenderHead()}<h1>Projects: ${projects.length}</h1>`;
}, "/home/escure/portfolio/src/pages/debug.astro", void 0);

const $$file = "/home/escure/portfolio/src/pages/debug.astro";
const $$url = "/debug";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Debug,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
