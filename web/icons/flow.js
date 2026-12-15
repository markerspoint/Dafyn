import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='8' height='6' rx='2.25'/><rect x='12.5' y='14.5' width='8' height='6' rx='2.25'/><path d='M7.5 9.5v5a3 3 0 0 0 3 3h1M10 15.5l2 2-2 2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='8' height='6' rx='2.25'/><rect x='12.5' y='14.5' width='8' height='6' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 9.5v5a3 3 0 0 0 3 3h1M10 15.5l2 2-2 2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='8' height='6' rx='2.25'/><rect x='12.5' y='14.5' width='8' height='6' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='8' height='6' rx='2.25'/><rect x='12.5' y='14.5' width='8' height='6' rx='2.25'/><path d='M7.5 9.5v5a3 3 0 0 0 3 3h1M10 15.5l2 2-2 2'/></g>"};

register('flow', drawings);

export default drawings;
