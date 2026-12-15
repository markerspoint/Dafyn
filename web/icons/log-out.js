import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 3.75H8.25a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4H11'/><path d='M15.25 8.25 19 12l-3.75 3.75M18.75 12H10'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 3.75H8.25a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4H11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 8.25 19 12l-3.75 3.75M18.75 12H10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11 3.75H8.25a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4H11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 3.75H8.25a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4H11'/><path d='M15.25 8.25 19 12l-3.75 3.75M18.75 12H10'/></g>"};

register('log-out', drawings);

export default drawings;
