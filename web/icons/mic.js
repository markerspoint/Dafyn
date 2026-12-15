import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.74' y='3.5' width='6.52' height='10.71' rx='3.26'/><path d='M5.95 11.65a6.05 6.05 0 0 0 12.11 0M12 17.71v2.79'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.74' y='3.5' width='6.52' height='10.71' rx='3.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 11.65a6.05 6.05 0 0 0 12.11 0M12 17.71v2.79'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.74' y='3.5' width='6.52' height='10.71' rx='3.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.74' y='3.5' width='6.52' height='10.71' rx='3.26'/><path d='M5.95 11.65a6.05 6.05 0 0 0 12.11 0M12 17.71v2.79'/></g>"};

register('mic', drawings);

export default drawings;
