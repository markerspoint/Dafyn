import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13'/><path d='M7.5 16.5v-4.25l3.5-4 3.25 3 4.25-4.75v10z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 16.5v-4.25l3.5-4 3.25 3 4.25-4.75v10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 16.5v-4.25l3.5-4 3.25 3 4.25-4.75v10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13'/><path d='M7.5 16.5v-4.25l3.5-4 3.25 3 4.25-4.75v10z'/></g>"};

register('chart-area', drawings);

export default drawings;
