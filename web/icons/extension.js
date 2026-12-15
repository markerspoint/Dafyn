import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.88a2 2 0 0 1 2 -2h3.25a2.25 2.25 0 1 1 4.5 0h3a2 2 0 0 1 2 2v3a2.25 2.25 0 1 1 0 4.5v3a2 2 0 0 1 -2 2H5.5a2 2 0 0 1 -2 -2z'/></g>"};

register('extension', drawings);

export default drawings;
