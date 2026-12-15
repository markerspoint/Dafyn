import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49c2.52 -1.55 4.85 -1.07 7.28 0s4.75 1.55 7.28 0v9.22c-2.52 1.55 -4.85 1.07 -7.28 0s-4.75 -1.55 -7.28 0z'/><path d='M4.73 4.49V20.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49c2.52 -1.55 4.85 -1.07 7.28 0s4.75 1.55 7.28 0v9.22c-2.52 1.55 -4.85 1.07 -7.28 0s-4.75 -1.55 -7.28 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49V20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.73 4.49c2.52 -1.55 4.85 -1.07 7.28 0s4.75 1.55 7.28 0v9.22c-2.52 1.55 -4.85 1.07 -7.28 0s-4.75 -1.55 -7.28 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.73 4.49c2.52 -1.55 4.85 -1.07 7.28 0s4.75 1.55 7.28 0v9.22c-2.52 1.55 -4.85 1.07 -7.28 0s-4.75 -1.55 -7.28 0z'/><path d='M4.73 4.49V20.5'/></g>"};

register('flag', drawings);

export default drawings;
