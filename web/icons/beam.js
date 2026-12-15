import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 3.5h13.5a1.75 1.75 0 0 1 0 3.5h-5v10h5a1.75 1.75 0 0 1 0 3.5H5.25a1.75 1.75 0 0 1 0-3.5h5V7h-5a1.75 1.75 0 0 1 0-3.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 3.5h13.5a1.75 1.75 0 0 1 0 3.5h-5v10h5a1.75 1.75 0 0 1 0 3.5H5.25a1.75 1.75 0 0 1 0-3.5h5V7h-5a1.75 1.75 0 0 1 0-3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.25 3.5h13.5a1.75 1.75 0 0 1 0 3.5h-5v10h5a1.75 1.75 0 0 1 0 3.5H5.25a1.75 1.75 0 0 1 0-3.5h5V7h-5a1.75 1.75 0 0 1 0-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 3.5h13.5a1.75 1.75 0 0 1 0 3.5h-5v10h5a1.75 1.75 0 0 1 0 3.5H5.25a1.75 1.75 0 0 1 0-3.5h5V7h-5a1.75 1.75 0 0 1 0-3.5z'/></g>"};

register('beam', drawings);

export default drawings;
