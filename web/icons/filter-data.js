import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 4h8.5a1 1 0 0 1 .8 1.6l-4.3 5.65v6.5l-3 2v-8.5L9.95 5.6a1 1 0 0 1 .8-1.6z'/><path d='M3.5 5.25h3M3.5 10.5h5M3.5 15.75h6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 4h8.5a1 1 0 0 1 .8 1.6l-4.3 5.65v6.5l-3 2v-8.5L9.95 5.6a1 1 0 0 1 .8-1.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.25h3M3.5 10.5h5M3.5 15.75h6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.75 4h8.5a1 1 0 0 1 .8 1.6l-4.3 5.65v6.5l-3 2v-8.5L9.95 5.6a1 1 0 0 1 .8-1.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 4h8.5a1 1 0 0 1 .8 1.6l-4.3 5.65v6.5l-3 2v-8.5L9.95 5.6a1 1 0 0 1 .8-1.6z'/><path d='M3.5 5.25h3M3.5 10.5h5M3.5 15.75h6'/></g>"};

register('filter-data', drawings);

export default drawings;
