import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.12' width='15.5' height='11.01' rx='3.06'/><path d='M9.14 4.86 12 7.71 14.86 4.86'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.12' width='15.5' height='11.01' rx='3.06'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.14 4.86 12 7.71 14.86 4.86'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='8.12' width='15.5' height='11.01' rx='3.06'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='8.12' width='15.5' height='11.01' rx='3.06'/><path d='M9.14 4.86 12 7.71 14.86 4.86'/></g>"};

register('tv', drawings);

export default drawings;
