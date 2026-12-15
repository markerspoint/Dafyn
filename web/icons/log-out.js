import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.41 4.25H8.83a3.76 3.76 0 0 0 -3.76 3.76v7.98a3.76 3.76 0 0 0 3.76 3.76H11.41'/><path d='M15.4 8.48 18.93 12l-3.52 3.52M18.69 12H10.47'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.41 4.25H8.83a3.76 3.76 0 0 0 -3.76 3.76v7.98a3.76 3.76 0 0 0 3.76 3.76H11.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.4 8.48 18.93 12l-3.52 3.52M18.69 12H10.47'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.41 4.25H8.83a3.76 3.76 0 0 0 -3.76 3.76v7.98a3.76 3.76 0 0 0 3.76 3.76H11.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.41 4.25H8.83a3.76 3.76 0 0 0 -3.76 3.76v7.98a3.76 3.76 0 0 0 3.76 3.76H11.41'/><path d='M15.4 8.48 18.93 12l-3.52 3.52M18.69 12H10.47'/></g>"};

register('log-out', drawings);

export default drawings;
