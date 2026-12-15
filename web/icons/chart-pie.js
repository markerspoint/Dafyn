import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5z'/><path d='M13.25 3a7.5 7.5 0 0 1 7.5 7.5h-7.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5z'/><path d='M13.25 3a7.5 7.5 0 0 1 7.5 7.5h-7.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5z'/><path d='M13.25 3a7.5 7.5 0 0 1 7.5 7.5h-7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5z'/><path d='M13.25 3a7.5 7.5 0 0 1 7.5 7.5h-7.5z'/></g>"};

register('chart-pie', drawings);

export default drawings;
