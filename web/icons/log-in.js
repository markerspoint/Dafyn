import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 3.75h2.5a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4h-2.5'/><path d='M7.75 8.25 11.5 12l-3.75 3.75M11.25 12H3.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 3.75h2.5a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4h-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 8.25 11.5 12l-3.75 3.75M11.25 12H3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.25 3.75h2.5a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4h-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 3.75h2.5a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4h-2.5'/><path d='M7.75 8.25 11.5 12l-3.75 3.75M11.25 12H3.75'/></g>"};

register('log-in', drawings);

export default drawings;
