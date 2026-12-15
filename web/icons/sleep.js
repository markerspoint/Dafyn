import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/><path d='M15.8 3.5h3.96l-3.96 4.45h3.96'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.8 3.5h3.96l-3.96 4.45h3.96'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.72A7.42 7.42 0 1 0 19.02 14.14 5.94 5.94 0 0 1 10.6 5.72z'/><path d='M15.8 3.5h3.96l-3.96 4.45h3.96'/></g>"};

register('sleep', drawings);

export default drawings;
