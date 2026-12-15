import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='8.25' width='7.5' height='7.5' rx='2.5'/><path d='M5.5 8.75 3.5 12l2 3.25M18.5 8.75l2 3.25-2 3.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='8.25' width='7.5' height='7.5' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8.75 3.5 12l2 3.25M18.5 8.75l2 3.25-2 3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.25' y='8.25' width='7.5' height='7.5' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='8.25' width='7.5' height='7.5' rx='2.5'/><path d='M5.5 8.75 3.5 12l2 3.25M18.5 8.75l2 3.25-2 3.25'/></g>"};

register('pagination', drawings);

export default drawings;
