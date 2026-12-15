import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g>"};

register('chart-pie', drawings);

export default drawings;
