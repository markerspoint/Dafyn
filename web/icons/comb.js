import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.5' width='18.5' height='5.5' rx='2.25'/><path d='M5.75 11v7.25M9.25 11v7.25M12.75 11v7.25M16.25 11v7.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.5' width='18.5' height='5.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 11v7.25M9.25 11v7.25M12.75 11v7.25M16.25 11v7.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='5.5' width='18.5' height='5.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.5' width='18.5' height='5.5' rx='2.25'/><path d='M5.75 11v7.25M9.25 11v7.25M12.75 11v7.25M16.25 11v7.25'/></g>"};

register('comb', drawings);

export default drawings;
