import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='4' width='4' height='16' rx='2'/><rect x='15.5' y='4' width='4' height='16' rx='2'/><path d='M2.5 12h2M8.5 12h7M19.5 12h2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='4' width='4' height='16' rx='2'/><rect x='15.5' y='4' width='4' height='16' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 12h2M8.5 12h7M19.5 12h2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.5' y='4' width='4' height='16' rx='2'/><rect x='15.5' y='4' width='4' height='16' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='4' width='4' height='16' rx='2'/><rect x='15.5' y='4' width='4' height='16' rx='2'/><path d='M2.5 12h2M8.5 12h7M19.5 12h2'/></g>"};

register('weightlifting', drawings);

export default drawings;
