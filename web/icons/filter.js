import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 3.66h15c0.85 0 1.3 1 0.75 1.65l-5.75 6.6v6.35c0 0.4 -0.25 0.75 -0.6 0.9l-2.5 1.1c-0.65 0.3 -1.4 -0.2 -1.4 -0.9v-7.45L3.75 5.31C3.2 4.66 3.65 3.66 4.5 3.66z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 3.66h15c0.85 0 1.3 1 0.75 1.65l-5.75 6.6v6.35c0 0.4 -0.25 0.75 -0.6 0.9l-2.5 1.1c-0.65 0.3 -1.4 -0.2 -1.4 -0.9v-7.45L3.75 5.31C3.2 4.66 3.65 3.66 4.5 3.66z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 3.66h15c0.85 0 1.3 1 0.75 1.65l-5.75 6.6v6.35c0 0.4 -0.25 0.75 -0.6 0.9l-2.5 1.1c-0.65 0.3 -1.4 -0.2 -1.4 -0.9v-7.45L3.75 5.31C3.2 4.66 3.65 3.66 4.5 3.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 3.66h15c0.85 0 1.3 1 0.75 1.65l-5.75 6.6v6.35c0 0.4 -0.25 0.75 -0.6 0.9l-2.5 1.1c-0.65 0.3 -1.4 -0.2 -1.4 -0.9v-7.45L3.75 5.31C3.2 4.66 3.65 3.66 4.5 3.66z'/></g>"};

register('filter', drawings);

export default drawings;
