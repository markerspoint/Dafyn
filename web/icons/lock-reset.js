import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21 12A9 9 0 1 1 18.36 5.64M18.75 2.5V6h-3.5'/><rect x='9' y='11.5' width='6' height='5' rx='1.5'/><path d='M10.25 11.5v-1.25a1.75 1.75 0 0 1 3.5 0v1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9' y='11.5' width='6' height='5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21 12A9 9 0 1 1 18.36 5.64M18.75 2.5V6h-3.5'/><path d='M10.25 11.5v-1.25a1.75 1.75 0 0 1 3.5 0v1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9' y='11.5' width='6' height='5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21 12A9 9 0 1 1 18.36 5.64M18.75 2.5V6h-3.5'/><rect x='9' y='11.5' width='6' height='5' rx='1.5'/><path d='M10.25 11.5v-1.25a1.75 1.75 0 0 1 3.5 0v1.25'/></g>"};

register('lock-reset', drawings);

export default drawings;
