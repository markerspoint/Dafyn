import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/><path d='M6.18 9.32v8.95M17.82 9.32v8.95M6.18 13.79h11.63'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.18 9.32v8.95M17.82 9.32v8.95M6.18 13.79h11.63'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.74' width='17' height='3.58' rx='1.79'/><path d='M6.18 9.32v8.95M17.82 9.32v8.95M6.18 13.79h11.63'/></g>"};

register('table-furniture', drawings);

export default drawings;
