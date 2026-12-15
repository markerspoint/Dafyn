import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 4.5l12.2 4.3a1 1 0 0 1 0 1.9L6 15z'/><path d='M6 3v17.5M3.5 20.5h5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 4.5l12.2 4.3a1 1 0 0 1 0 1.9L6 15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 3v17.5M3.5 20.5h5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 4.5l12.2 4.3a1 1 0 0 1 0 1.9L6 15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 4.5l12.2 4.3a1 1 0 0 1 0 1.9L6 15z'/><path d='M6 3v17.5M3.5 20.5h5'/></g>"};

register('flag-travel', drawings);

export default drawings;
