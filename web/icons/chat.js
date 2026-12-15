import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g>"};

register('chat', drawings);

export default drawings;
