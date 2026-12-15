import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='14.88' width='5.5' height='5.5' rx='1.75'/><path d='M16 3.63v8.5M12.25 5.78l7.5 4.2M19.75 5.78l-7.5 4.2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='14.88' width='5.5' height='5.5' rx='1.75'/><path d='M16 3.63v8.5M12.25 5.78l7.5 4.2M19.75 5.78l-7.5 4.2' fill='none' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='14.88' width='5.5' height='5.5' rx='1.75'/><path d='M16 3.63v8.5M12.25 5.78l7.5 4.2M19.75 5.78l-7.5 4.2' fill='none' stroke-width='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='14.88' width='5.5' height='5.5' rx='1.75'/><path d='M16 3.63v8.5M12.25 5.78l7.5 4.2M19.75 5.78l-7.5 4.2'/></g>"};

register('regex', drawings);

export default drawings;
